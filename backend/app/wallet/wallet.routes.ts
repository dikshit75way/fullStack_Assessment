import { Router } from "express"
import { WalletController } from "./wallet.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"
import { requireRole } from "../common/middleware/role-auth.middleware"

const router = Router()

router.post("/withdraw", jwtAuth, requireRole(["User" , "Admin"]), WalletController.withdraw)
router.get("/history", jwtAuth, requireRole(["User"]), WalletController.history)

export default router
