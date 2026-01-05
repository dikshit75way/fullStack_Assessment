import { Router } from "express"
import { WalletController } from "./wallet.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"
import { requireRole } from "../common/middleware/role-auth.middleware"
import { withdrawValidation } from "./wallet.validation"
import { catchError } from "../common/middleware/catch-error.middleware"

const router = Router()

router.post("/withdraw", jwtAuth, requireRole(["User" , "Admin"]), withdrawValidation, catchError, WalletController.withdraw)
router.get("/history", jwtAuth, requireRole(["User"]), WalletController.history)

export default router
