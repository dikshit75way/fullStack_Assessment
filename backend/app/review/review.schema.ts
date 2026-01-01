import mongoose , {Schema} from "mongoose";
import type { IReview } from "./review.dto";

const reviewSchema = new mongoose.Schema<IReview>(
    {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    comment: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
)
reviewSchema.index({ projectId: 1, userId: 1 }, { unique: true })

export const Review = mongoose.model<IReview>("Review" , reviewSchema);
