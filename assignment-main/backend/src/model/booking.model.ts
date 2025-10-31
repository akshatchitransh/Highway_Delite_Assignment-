
import { Schema, model } from "mongoose";
export interface IBooking extends Document {
  experience: Schema.Types.ObjectId;
  date: Date;
  slotId: Schema.Types.ObjectId;
  quantity: number;
  pricePerUnit: number;
  taxAmount: number;
  totalAmount: number;
  createdAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    experience: { type: Schema.Types.ObjectId, ref: "Experience", required: true },
    date: { type: Date, required: true },
    slotId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Number, required: true, default: 1 },
    pricePerUnit: { type: Number, required: true },
    taxAmount: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Booking = model<IBooking>("Booking", BookingSchema);
