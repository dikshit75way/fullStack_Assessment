import type { Request, Response } from "express"
import expressAsyncHandler from "express-async-handler"
import { createResponse } from "../common/helper/response.helper"
import { PurchaseService } from "./purchase.service"


export class PurchaseController {
  static buyProject = expressAsyncHandler(async (req: Request, res: Response) => {
    console.log("Purchase request received:", {
      userId: req.user?._id,
      projectId: req.params.projectId
    })
    const purchase = await PurchaseService.buyProject(
      req.user!._id,
      req.params.projectId
    )
    res.send(createResponse(purchase, "purchase success..."))
  })

  static getHistory = expressAsyncHandler(async (req: Request, res: Response) => {
    const purchases = await PurchaseService.getPurchaseHistory(req.user!._id)
    res.send(createResponse(purchases, "purchase success..."))
  })

  static hasPurchased = expressAsyncHandler(async (req: Request, res: Response) => {
    const hasPurchased =
      await PurchaseService.hasUserPurchasedProject(
        req.user!._id,
        req.params.projectId
      )

    res.send(createResponse(hasPurchased, "purchase status"))
  })

}
