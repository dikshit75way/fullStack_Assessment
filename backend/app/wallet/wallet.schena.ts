import mongoose , {Schema} from "mongoose";
import  { ITransaction , TransactionSource , TransactionType } from "./wallet.dto";


const walletSchema = new mongoose.Schema<ITransaction>(
   {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: Object.values(TransactionType), required: true },
    source: { type: String, enum: Object.values(TransactionSource), required: true },
    referenceId: { type: Schema.Types.ObjectId }
  },
  { timestamps: true }
)

export const Transaction = mongoose.model<ITransaction>(
  "Transaction",
  walletSchema
)