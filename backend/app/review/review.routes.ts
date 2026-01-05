import { Router } from "express"
import { ReviewController } from "./review.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"
import { requireRole } from "../common/middleware/role-auth.middleware"
import { addReviewValidation } from "./review.validation"
import { catchError } from "../common/middleware/catch-error.middleware"

const router = Router()

router.post("/project/:projectId", jwtAuth, requireRole(["User" ,  "Admin"]), addReviewValidation, catchError, ReviewController.addReview)
router.get("/project/:projectId", ReviewController.getProjectReviews)

export default router
