import { Purchase } from "./purchase.schema"
import { PurchaseStatus } from "./purchase.types"
import { ProjectService } from "../project/project.service"
import createHttpError from "http-errors"
import * as userService from "../user/user.service"

const ADMIN_USER_ID = "69539f6c8fe9ddb1945d9b6e" // replace with actual admin ID

export class PurchaseService {
  // ----------------------------------------
  // Create a purchase (no transactions)
  // ----------------------------------------
  static async buyProject(buyerId: string, projectId: string) {
    const result = await ProjectService.getProjectDetails(projectId)
    if (!result.project || result.project.status !== "PUBLISHED") {
      throw createHttpError(404, "Project not available for purchase")
    }

    if (result.project.ownerId.toString() === buyerId) {
      throw createHttpError(400, "Owner cannot buy own project")
    }

    const commissionRate = 0.1
    const commission = result.project.price * commissionRate
    const sellerAmount = result.project.price - commission

    // Debit buyer wallet first (Atomic check)
    try {
      await userService.debitWallet(buyerId, result.project.price)
    } catch (e: any) {
      if (e.message === "INSUFFICIENT_BALANCE") {
        throw createHttpError(400, "Insufficient wallet balance")
      }
      throw e
    }

    // Extract seller ID correctly (handle populated field)
    const sellerId = (result.project.ownerId as any)._id || result.project.ownerId

    // Create purchase record
    const [purchase] = await Purchase.create([
      {
        buyerId,
        projectId,
        sellerId: sellerId,
        amount: result.project.price,
        commission,
        status: PurchaseStatus.COMPLETED
      }
    ])

    // Update seller wallet
    await userService.updateUser(
      sellerId.toString(),
      { $inc: { walletBalance: sellerAmount } }
    )

    // Update Admin wallet
    await userService.updateUser(
      ADMIN_USER_ID,
      { $inc: { walletBalance: commission } }
    )
    
    // RECORD TRANSACTIONS
    const { Transaction } = await import("../wallet/wallet.schena")
    const { TransactionType, TransactionSource } = await import("../wallet/wallet.dto")

    await Transaction.create([
      // 1. Buyer Debit
      {
        userId: buyerId,
        amount: result.project.price,
        type: TransactionType.DEBIT,
        source: TransactionSource.PURCHASE,
        referenceId: purchase._id
      },
      // 2. Seller Credit
      {
        userId: sellerId,
        amount: sellerAmount,
        type: TransactionType.CREDIT,
        source: TransactionSource.PURCHASE,
        referenceId: purchase._id
      },
      // 3. Admin Commission
      {
        userId: ADMIN_USER_ID,
        amount: commission,
        type: TransactionType.CREDIT,
        source: TransactionSource.COMMISSION,
        referenceId: purchase._id
      }
    ])

    // Increment total sales
    result.project.totalSales += 1
    await result.project.save()

    return purchase
  }

  // ----------------------------------------
  // Check if user purchased a project
  // ----------------------------------------
  static async hasUserPurchasedProject(
    userId: string,
    projectId: string
  ): Promise<boolean> {
    const exists = await Purchase.exists({
      buyerId: userId,
      projectId,
      status: PurchaseStatus.COMPLETED
    })
    return Boolean(exists)
  }

  // ----------------------------------------
  // Get purchase history for a user
  // ----------------------------------------
  static async getPurchaseHistory(userId: string) {
    return Purchase.find({ buyerId: userId })
      .populate("projectId", "title price")
      .sort({ createdAt: -1 })
  }
}
