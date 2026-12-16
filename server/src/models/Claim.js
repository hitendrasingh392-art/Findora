import mongoose from "mongoose";

const claimHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "withdrawn"],
      required: true,
    },
    note: {
      type: String,
      trim: true,
      default: "",
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const claimSchema = new mongoose.Schema(
  {
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: [true, "Target item is required"],
      index: true,
    },
    claimant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Claimant user is required"],
      index: true,
    },
    itemOwner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Item owner/reporter is required"],
      index: true,
    },
    // Private proof is hidden by default so it is never leaked in public queries
    privateProof: {
      type: String,
      required: [true, "Private identifying proof is required"],
      trim: true,
      minlength: [10, "Proof must be at least 10 characters"],
      maxlength: [1000, "Proof cannot exceed 1000 characters"],
      select: false,
    },
    contactPhone: {
      type: String,
      trim: true,
      default: "",
      maxlength: 25,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "withdrawn"],
      default: "pending",
      index: true,
    },
    reviewerNote: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    history: {
      type: [claimHistorySchema],
      default: [],
    },
  },
  { timestamps: true }
);

claimSchema.index({ item: 1, claimant: 1 });
claimSchema.index({ status: 1, createdAt: -1 });

const Claim = mongoose.model("Claim", claimSchema);
export default Claim;
