import mongoose  from "mongoose"

export enum TransactionType {
  CREDIT = "CREDIT",
  DEBIT = "DEBIT"
}

export enum TransactionSource {
  PURCHASE = "PURCHASE",
  COMMISSION = "COMMISSION",
  WITHDRAWAL = "WITHDRAWAL"
}

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId
  amount: number
  type: TransactionType
  source: TransactionSource
  referenceId?: mongoose.Types.ObjectId
}