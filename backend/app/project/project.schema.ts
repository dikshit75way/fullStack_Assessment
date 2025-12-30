import mongoose , {Schema} from "mongoose";
import type { IProjects } from "./project.dto";

const projectSchema = new mongoose.Schema<IProjects>(
   {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    zipUrl: {
      type: String,
      required: true
    },
    screenshots: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ["DRAFT" , "PUBLISHED"],
      default: "PUBLISHED"
    },
    avgRating: {
      type: Number,
      default: 0
    },
    ratingCount: {
      type: Number,
      default: 0
    },
    totalSales: {
      type: Number,
      default: 0
    } ,
  },
  { timestamps: true }
)

export const Project = mongoose.model<IProjects>("Project" , projectSchema)