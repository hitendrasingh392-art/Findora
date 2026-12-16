import mongoose from "mongoose";
import { env } from "./env.js";

/**
 * Connects Express to MongoDB Atlas using Mongoose.
 * Uses MONGO_URI from server/.env so credentials are never hardcoded.
 */
export async function connectDB() {
  if (!env.mongoUri) {
    console.warn(
      "[Findora DB] MONGO_URI is not set in server/.env. Skipping MongoDB connection."
    );
    return null;
  }

  try {
    const conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(
      `[Findora DB] MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
    );
    return conn;
  } catch (error) {
    console.error("[Findora DB] MongoDB connection error:", error.message);
    throw error;
  }
}

export function getDbStatus() {
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return states[mongoose.connection.readyState] || "unknown";
}
