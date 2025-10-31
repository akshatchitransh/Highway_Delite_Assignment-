import { Request, Response } from "express";
import { Booking } from "../model/booking.model";
import { BookingDate } from "../model/bookingDate.model";
import Experience from "../model/experience.model";
import z from "zod";

export const zodBookingSchema = z.object({
    experienceId: z.string({ message: "Experience ID is required" }),
    date: z.preprocess((arg) => {
        if (typeof arg === "string" || arg instanceof Date) return new Date(arg);
      }, z.date()), 
    slotId: z.string({ message: "Slot ID is required" }),
    quantity: z.number({ message: "Quantity is required" }).min(1),
})

export const confirmBooking = async (req: Request, res: Response) => {
  try {
    const {data, success, error} = zodBookingSchema.safeParse(req.body);
    if(!success) {
        return res.status(400).json({ message: error.message });
    }

    const { experienceId, date, slotId, quantity } = data;

    // Validate Experience
    const experience = await Experience.findById(experienceId);
    if (!experience) return res.status(404).json({ message: "Experience not found" });

    //  Validate Booking Date and Slot
    const bookingDate = await BookingDate.findOne({ experience: experienceId, date });
    if (!bookingDate) return res.status(404).json({ message: "Booking date not found" });
    console.log(bookingDate.slots[0]?._id?.toString()); 

    const slot = bookingDate.slots.find((s) => s?._id?.toString() === slotId);
    console.log(slot);
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    //  Check availability
    const available = slot.capacity - slot.bookedCount;
    if (available < quantity) {
      return res.status(400).json({ message: `Only ${available} spots left for this slot.` });
    }

    // Calculate Price
    const pricePerUnit = experience.price;
    const subtotal = pricePerUnit * quantity;
    const taxAmount = (18 / 100) * subtotal;
    const totalAmount = subtotal + taxAmount;

    //  Create Booking
    const booking = await Booking.create({
      experience: experienceId,
      date,
      slotId,
      quantity,
      pricePerUnit,
      taxAmount,
      totalAmount,
    });

    //  Update Slot Count
    await BookingDate.updateOne(
      { _id: bookingDate._id, "slots._id": slotId },
      { $inc: { "slots.$.bookedCount": quantity } }
    );

    //  Return Confirmation
    res.status(201).json({
      message: "Booking confirmed successfully!",
      booking: {
        id: booking._id,
        experience: experience.title,
        date: booking.date,
        slotTime: slot.startTime,
        quantity,
        subtotal,
        taxAmount,
        totalAmount,
      },
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
