import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reportedItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      default: null,
      index: true,
    },
    reportedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Reporter user is required"],
      index: true,
    },
    reason: {
      type: String,
      enum: [
        "spam",
        "fake_listing",
        "inappropriate_content",
        "duplicate",
        "scam",
        "other",
      ],
      required: [true, "Report reason is required"],
    },
    details: {
      type: String,
      trim: true,
      maxlength: [800, "Details cannot exceed 800 characters"],
      default: "",
    },
    status: {
      type: String,
      enum: ["open", "reviewed", "resolved", "dismissed"],
      default: "open",
      index: true,
    },
    adminNote: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

reportSchema.index({ status: 1, createdAt: -1 });

const Report = mongoose.model("Report", reportSchema);
export default Report;
