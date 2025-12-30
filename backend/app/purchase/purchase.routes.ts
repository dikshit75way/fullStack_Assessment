import { Router } from "express"
import { PurchaseController } from "./purchase.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"

const router = Router()

router.post("/buy/:projectId", jwtAuth, PurchaseController.buyProject)
router.get("/history", jwtAuth, PurchaseController.getHistory)
router.get(
  "/:projectId/has-purchased",
  jwtAuth,
  PurchaseController.hasPurchased
)


export default router
