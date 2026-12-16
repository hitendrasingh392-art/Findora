import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [80, "Name cannot exceed 80 characters"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },
    role: {
      type: String,
      enum: ["student", "teacher", "staff", "admin"],
      default: "student",
      index: true,
    },
    department: {
      type: String,
      trim: true,
      default: "General",
      maxlength: 100,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
      maxlength: 25,
    },
    contactPreference: {
      type: String,
      enum: [
        "College Email & In-app",
        "College Email Only",
        "In-app Notifications Only",
        "Campus Security Desk",
      ],
      default: "College Email & In-app",
    },
    avatarUrl: {
      type: String,
      default: "",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isBlocked: {
      type: Boolean,
      default: false,
      index: true,
    },
    otpCode: {
      type: String,
      select: false,
    },
    otpExpiresAt: {
      type: Date,
      select: false,
    },
    resetOtpCode: {
      type: String,
      select: false,
    },
    resetOtpExpiresAt: {
      type: Date,
      select: false,
    },
  },
  { timestamps: true }
);

userSchema.index({ createdAt: -1 });

const User = mongoose.model("User", userSchema);
export default User;
