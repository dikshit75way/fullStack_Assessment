import mongoose , {Schema} from "mongoose";
import type { IPurchase } from "./purchase.dto";
import { PurchaseStatus } from "./purchase.types";

const purchaseSchema = new mongoose.Schema<IPurchase>(
  {
    buyerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    sellerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    commission: { type: Number, required: true },
    status: { type: String, enum: Object.values(PurchaseStatus), default: PurchaseStatus.PENDING }
  },
  { timestamps: true }
)

export const Purchase = mongoose.model<IPurchase>("Purchase" , purchaseSchema)

