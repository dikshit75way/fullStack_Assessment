import mongoose from "mongoose";
import { baseSchema } from "../common/dto/base.dto";

export interface IModule extends baseSchema  {
  projectId : mongoose.Types.ObjectId ;
  name : string ;
  description: string 
}

export interface IProjects extends baseSchema {
  ownerId : mongoose.Types.ObjectId ;
  title: string
  description: string
  price: number
  zipUrl: string
  screenshots: string[]
  status: "DRAFT" | "PUBLISHED"
  avgRating: number
  ratingCount: number
  totalSales: number

}

