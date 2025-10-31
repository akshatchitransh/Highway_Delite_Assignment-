import { Schema, model, Document } from "mongoose";

export interface IExperience extends Document {
  title: string;
  description: string;
  location: string;
  price: number;
  imageUrl: string;
  about: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const experienceSchema = new Schema<IExperience>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    about: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const Experience = model<IExperience>("Experience", experienceSchema);

export default Experience;
