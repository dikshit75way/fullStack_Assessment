import { Request ,  Response } from "express"
import expressAsyncHandler from "express-async-handler"
import { createResponse } from "../common/helper/response.helper"
import { WalletService } from "./wallet.service"


export class WalletController {
  static withdraw = expressAsyncHandler(async (req: Request, res: Response) => {
    const txn = await WalletService.withdraw(
      req.user!._id,
      req.body.amount
    )
   res.send(createResponse(txn , "api success.."))
  })

  static history =expressAsyncHandler(async (req: Request, res: Response) => {
    const txns = await WalletService.history(req.user!._id)
   res.send(createResponse(txns , "api success.."))
  })
}
