import { Router } from "express"
import { PurchaseController } from "./purchase.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"
import { requireRole } from "../common/middleware/role-auth.middleware"
import { buyProjectValidation } from "./purchase.validation"
import { catchError } from "../common/middleware/catch-error.middleware"

const router = Router()

router.post("/buy/:projectId", jwtAuth, requireRole(["User"]), buyProjectValidation, catchError, PurchaseController.buyProject)
router.get("/history", jwtAuth, requireRole(["User"]), PurchaseController.getHistory)
router.get(
  "/:projectId/has-purchased",
  jwtAuth,
  requireRole(["User"]),
  PurchaseController.hasPurchased
)


export default router
