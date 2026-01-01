import { Router } from "express"
import { ReviewController } from "./review.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"

const router = Router()

router.post("/project/:projectId", jwtAuth, ReviewController.addReview)
router.get("/project/:projectId", jwtAuth, ReviewController.getProjectReviews)

export default router
