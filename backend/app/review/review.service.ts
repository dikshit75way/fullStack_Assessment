import mongoose from "mongoose"
import createHttpError from "http-errors"

import { Review } from "./review.schema"
import { PurchaseService } from "../purchase/purchase.service"
import { ProjectService } from "../project/project.service"

export class ReviewService {
  // ----------------------------------------
  // Add Review (no transactions)
  // ----------------------------------------
  static async addReview(
    userId: string,
    projectId: string,
    rating: number,
    comment?: string
  ) {
    const hasPurchased =
      await PurchaseService.hasUserPurchasedProject(userId, projectId)

    if (!hasPurchased) {
      throw createHttpError(403, "You must purchase before reviewing")
    }

    // Create the review
    let review;
    try {
      [review] = await Review.create([{ userId, projectId, rating, comment }])
    } catch (error: any) {
      if (error.code === 11000) {
        throw createHttpError(400, "You have already reviewed this project")
      }
      throw error
    }

    // Recalculate project rating stats
    const stats = await Review.aggregate([
      { $match: { projectId: new mongoose.Types.ObjectId(projectId) } },
      {
        $group: {
          _id: "$projectId",
          avgRating: { $avg: "$rating" },
          count: { $sum: 1 }
        }
      }
    ])

    if (stats.length > 0) {
      await ProjectService.updateRatingStats(
        projectId,
        stats[0].avgRating,
        stats[0].count
      )
    }

    return review
  }

  // ----------------------------------------
  // Get Project Reviews
  // ----------------------------------------
  static async getProjectReviews(projectId: string) {
    return Review.find({ projectId })
      .populate("userId", "name")
      .sort({ createdAt: -1 })
  }
}
