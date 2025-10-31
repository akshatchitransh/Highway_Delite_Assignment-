import { Schema, model, Document } from "mongoose";
export interface ISlot {
  _id?: Schema.Types.ObjectId;
  startTime: Date;
  capacity: number;
  bookedCount: number;
}

export interface IBookingDate  {
  _id?: Schema.Types.ObjectId;
  experience: Schema.Types.ObjectId;
  date: Date;
  slots: ISlot[];
}

const SlotSchema = new Schema<ISlot>({
  startTime: { type: Date, required: true },
  capacity: { type: Number, required: true, default: 5 },
  bookedCount: { type: Number, required: true, default: 0 },
});

const BookingDateSchema = new Schema<IBookingDate>({
  experience: { type: Schema.Types.ObjectId, ref: "Experience", required: true },
  date: { type: Date, required: true },
  slots: [SlotSchema],
});

export const BookingDate = model<IBookingDate>(
  "BookingDate",
  BookingDateSchema
);
