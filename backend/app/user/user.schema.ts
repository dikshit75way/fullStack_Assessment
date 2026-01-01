import mongoose from "mongoose";
import type { IUser } from "./user.dto";

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
    walletBalance: {
      type: Number,
      default: 500,
    },
    refreshToken: {
      type: String,
    },


  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model<IUser>("User", userSchema);
