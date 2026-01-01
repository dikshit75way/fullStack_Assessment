import { Router } from "express"
import { ProjectController } from "./project.controller"
import { jwtAuth } from "../common/middleware/jwt-auth.middleware"
import { upload } from "../common/helper/file-upload.helper"

const router = Router()

// Seller routes
router.post("/", jwtAuth, upload.fields([
  { name: "zipFile", maxCount: 1 },
  { name: "screenshots", maxCount: 5 }
]), ProjectController.createProject)
router.patch(
  "/:id/publish",
  jwtAuth,
  ProjectController.publishProject
)

// Secured routes
router.get("/", jwtAuth, ProjectController.listProjects)
router.get("/:id", jwtAuth, ProjectController.getProjectDetails)
router.get(
  "/:projectId/download",
  jwtAuth,
  ProjectController.downloadProject
)

export default router
