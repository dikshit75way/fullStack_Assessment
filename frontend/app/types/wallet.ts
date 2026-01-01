export enum TransactionType {
  CREDIT = "CREDIT",
  DEBIT = "DEBIT",
}

export enum TransactionSource {
  PURCHASE = "PURCHASE",
  COMMISSION = "COMMISSION",
  WITHDRAWAL = "WITHDRAWAL",
}

export interface ITransaction {
  _id: string
  userId: string
  amount: number
  type: TransactionType
  source: TransactionSource
  referenceId?: string
  createdAt: string
  updatedAt: string
}
