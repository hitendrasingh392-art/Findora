import { connectDB } from "../config/db.js";
import { seedDefaultCategories } from "./seedCategories.js";
import mongoose from "mongoose";

async function runSeed() {
  const conn = await connectDB();
  if (!conn) {
    console.error("Cannot seed: please set MONGO_URI in server/.env first.");
    process.exit(1);
  }

  await seedDefaultCategories();
  console.log("[Findora Seed] Default categories seeded successfully.");
  await mongoose.disconnect();
  process.exit(0);
}

runSeed().catch((err) => {
  console.error("[Findora Seed] Error:", err.message);
  process.exit(1);
});
