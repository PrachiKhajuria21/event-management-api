import mongoose from "mongoose";
import { config } from "dotenv";
import { ENV } from "../constant";

config();
let isConnected: boolean = false;
export const connectDB = async () => {
  if (isConnected) {
    return;
  }
  try {
    const mongoUri = ENV.MONGODB_CONNECTION_URL;
    console.log("mongoUri :>>> ", mongoUri);
    if (!mongoUri) {
      throw new Error(
        "MONGODB_CONNECTION_URL is not defined in environment variables"
      );
    }
    console.log("Connecting to MongoDB...");
    const db = await mongoose.connect(mongoUri);
    if (db) {
      console.log(`* * * MongoDB Connection Successfully..! * * *`);
    } else {
      console.log(`* * * MongoDB Connection Failure..! * * *`);
    }
    isConnected = db.connections[0].readyState === 1;
  } catch (error) {
    console.log("error :>> ", error);
    throw error;
  }
};
