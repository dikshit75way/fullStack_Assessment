import createHttpError from "http-errors"
import * as userService from "../user/user.service"
import { Transaction } from "./wallet.schena"
import { TransactionSource, TransactionType } from "./wallet.dto"

export class WalletService {
  // ---------------------------------------
  // Withdraw (no transactions)
  // ---------------------------------------
  static async withdraw(userId: string, amount: number) {
    if (amount <= 0) {
      throw createHttpError(400, "Invalid amount")
    }

    // Debit user wallet
    let user
    try {
      user = await userService.debitWallet(userId, amount)
    } catch {
      throw createHttpError(400, "Insufficient balance")
    }

    // Record transaction
    const [txn] = await Transaction.create([
      {
        userId,
        amount,
        type: TransactionType.DEBIT,
        source: TransactionSource.WITHDRAWAL
      }
    ])

    return txn
  }

  // ---------------------------------------
  // Wallet History
  // ---------------------------------------
  static async history(userId: string) {
    return Transaction.find({ userId }).sort({ createdAt: -1 })
  }
}
