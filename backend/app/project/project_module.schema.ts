import mongoose , {Schema} from "mongoose";
import type { IModule } from "./project.dto";

const moduleSchema = new mongoose.Schema<IModule>( {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
)

export const Module = mongoose.model<IModule>("Module" , moduleSchema)