import { baseSchema } from "../common/dto/base.dto";
import mongoose from "mongoose";
import { PurchaseStatus } from "./purchase.types";

export interface IPurchase extends baseSchema {
 buyerId: mongoose.Types.ObjectId
  projectId: mongoose.Types.ObjectId
  sellerId: mongoose.Types.ObjectId
  amount: number
  commission: number
  status: PurchaseStatus
}