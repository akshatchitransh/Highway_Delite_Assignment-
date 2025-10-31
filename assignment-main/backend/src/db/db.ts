import mongoose from "mongoose";

const DB_URI = process.env.DB_URI || "mongodb://127.0.0.1:27017/test";
export const connectDB = async () => {
  await mongoose.connect(DB_URI);
  console.log(`database connected !`);
};
