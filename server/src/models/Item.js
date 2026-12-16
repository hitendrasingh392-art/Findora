import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["lost", "found"],
      required: [true, "Item report type (lost or found) is required"],
      index: true,
    },
    title: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
      minlength: [3, "Item name must be at least 3 characters"],
      maxlength: [120, "Item name cannot exceed 120 characters"],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    description: {
      type: String,
      required: [true, "Item description is required"],
      trim: true,
      minlength: [10, "Description must be at least 10 characters"],
      maxlength: [1500, "Description cannot exceed 1500 characters"],
    },
    imageUrl: {
      type: String,
      default: "",
    },
    imagePublicId: {
      type: String,
      default: "",
    },
    // Reserved for future AI image embedding / visual similarity matching
    aiTags: {
      type: [String],
      default: [],
    },
    eventDate: {
      type: Date,
      required: [true, "Lost or found date is required"],
      index: true,
    },
    locationName: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: 140,
      index: true,
    },
    coordinates: {
      lat: { type: Number, default: 28.6139 },
      lng: { type: Number, default: 77.209 },
    },
    // Kept private unless explicitly selected for owner/admin verification
    identifyingDetails: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
      select: false,
    },
    contactPreference: {
      type: String,
      trim: true,
      default: "In-app messaging & College Email",
    },
    status: {
      type: String,
      enum: ["open", "matched", "claimed", "resolved", "rejected"],
      default: "open",
      index: true,
    },
    moderationStatus: {
      type: String,
      enum: ["approved", "flagged", "rejected"],
      default: "approved",
      index: true,
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Reporter reference is required"],
      index: true,
    },
  },
  { timestamps: true }
);

itemSchema.index({ type: 1, status: 1, createdAt: -1 });
itemSchema.index({ title: "text", description: "text", locationName: "text" });

const Item = mongoose.model("Item", itemSchema);
export default Item;
