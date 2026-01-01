import type { Request, Response } from "express"
import expressAsyncHandler from "express-async-handler"
import { createResponse } from "../common/helper/response.helper"
import { ReviewService } from "./review.service"


export class ReviewController {
  static addReview = expressAsyncHandler(async (req: Request, res: Response) => {
    const { rating, comment } = req.body

    const review = await ReviewService.addReview(
      req.user!._id,
      req.params.projectId,
      rating,
      comment
    )

    res.send(createResponse(review, "review created.."))
  })

  static getProjectReviews = expressAsyncHandler(async (req: Request, res: Response) => {
    const reviews = await ReviewService.getProjectReviews(req.params.projectId)
    res.send(createResponse(reviews, "all the reveiws fetch successfully"))
  })
}
