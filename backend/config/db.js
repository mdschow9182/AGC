import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
  try {
    console.log("Mongo URI:", env.mongoUri);

    await mongoose.connect(env.mongoUri);

    console.log("Connected Database:", mongoose.connection.name);
    console.log("Connected Host:", mongoose.connection.host);

    console.log("✅ MongoDB Atlas Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error);
    process.exit(1);
  }
}