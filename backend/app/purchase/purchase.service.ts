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

    // Create purchase record
    const [purchase] = await Purchase.create([
      {
        buyerId,
        projectId,
        sellerId: result.project.ownerId,
        amount: result.project.price,
        commission,
        status: PurchaseStatus.COMPLETED
      }
    ])

    // Update seller wallet
    await userService.updateUser(
      result.project.ownerId.toString(),
      { $inc: { walletBalance: sellerAmount } }
    )

    // Update Admin wallet
    await userService.updateUser(
      ADMIN_USER_ID,
      { $inc: { walletBalance: commission } }
    )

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
