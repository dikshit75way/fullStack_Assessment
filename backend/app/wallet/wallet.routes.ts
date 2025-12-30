import { Router } from "express"
import { WalletController } from "./wallet.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"

const router = Router()

router.post("/withdraw", jwtAuth, WalletController.withdraw)
router.get("/history", jwtAuth, WalletController.history)

export default router
