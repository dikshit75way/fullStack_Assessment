import { baseSchema } from "../common/dto/base.dto";
import mongoose from "mongoose";

export interface IReview extends baseSchema {
    projectId: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  rating: number
  comment?: string

}