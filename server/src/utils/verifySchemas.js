import mongoose from "mongoose";
import {
  User,
  Category,
  Item,
  Claim,
  Notification,
  Report,
} from "../models/index.js";

async function verifySchemas() {
  const userId = new mongoose.Types.ObjectId();
  const categoryId = new mongoose.Types.ObjectId();
  const itemId = new mongoose.Types.ObjectId();
  const claimId = new mongoose.Types.ObjectId();

  const sampleDocs = [
    new User({
      name: "Aarav Sharma",
      email: "aarav@college.edu",
      password: "hashed_password_placeholder",
      role: "student",
    }),
    new Category({
      name: "Electronics",
      slug: "electronics",
      createdBy: userId,
    }),
    new Item({
      type: "lost",
      title: "Blue Silicone AirPods Case",
      category: categoryId,
      description: "Lost on the 2nd floor of the Central Library.",
      eventDate: new Date("2026-12-08"),
      locationName: "Central Library - 2nd Floor",
      identifyingDetails: "Engraved initials A.S.",
      reportedBy: userId,
    }),
    new Claim({
      item: itemId,
      claimant: userId,
      itemOwner: userId,
      privateProof: "Engraved initials A.S. inside the lid.",
      history: [{ status: "pending", note: "Submitted", changedBy: userId }],
    }),
    new Notification({
      recipient: userId,
      type: "match",
      title: "94% Smart Match",
      message: "Found item matches your AirPods case.",
      relatedItem: itemId,
      relatedClaim: claimId,
    }),
    new Report({
      reportedItem: itemId,
      reporter: userId,
      reason: "duplicate",
      details: "Duplicate report posted twice.",
    }),
  ];

  for (const doc of sampleDocs) {
    await doc.validate();
  }

  console.log("All 6 Mongoose schemas validated successfully:");
  for (const doc of sampleDocs) {
    console.log(
      `- ${doc.constructor.modelName}: ${doc.schema.indexes().length} custom index(es)`
    );
  }
}

verifySchemas()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Schema validation failed:", err);
    process.exit(1);
  });
