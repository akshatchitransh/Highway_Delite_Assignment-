
import { Request, Response } from "express";
import z from "zod";
import Experience from "../model/experience.model";
import { BookingDate } from "../model/bookingDate.model";
import { generateSlotsForDay } from "../lib/generateSlotsForDay";
import mongoose from "mongoose";


export const zodBookingDateSchema = z.object({
  date: z.preprocess((arg) => {
    if (typeof arg === "string" || arg instanceof Date) return new Date(arg);
  }, z.date()), 
  startHour: z.number({ message: "Start hour is required" }).min(0).max(23),
  endHour: z.number({ message: "End hour is required" }).min(0).max(23),
  capacity: z.number({ message: "Capacity is required" }).min(0),
  interval: z.number({ message: "Interval is required" }).min(0).max(1440), // minutes between slots
});

export const addBookingDate = async (req: Request, res: Response) => {
  try {
    const { experienceId } = req.params;

    if(typeof experienceId !== "undefined" &&  !mongoose.Types.ObjectId.isValid(experienceId)) {
      return res.status(400).json({ message: "Invalid experience ID" });
    }

    const { data, success, error } = zodBookingDateSchema.safeParse(req.body);

    if (!success) {
      return res.status(400).json({ message: error.message });
    }

    const { date, startHour, endHour, capacity, interval } = data;

    // Validate activity
    const activity = await Experience.findById(experienceId);
    if (!activity) return res.status(404).json({ message: "Activity not found" });

    // Check for duplicate date
    const existing = await BookingDate.findOne({ experience: experienceId, date });
    if (existing)
      return res.status(400).json({ message: "Booking date already exists for this activity" });

    const slots = generateSlotsForDay(new Date(date), startHour, endHour, interval, capacity);

    const newBookingDate = await BookingDate.create({
      experience: experienceId,
      date,
      slots,
    });

    res.status(201).json({
      message: "Booking date added successfully",
      bookingDate: newBookingDate,
    });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


 