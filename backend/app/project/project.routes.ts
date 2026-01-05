import { Router } from "express";
import { ProjectController } from "./project.controller";
import { jwtAuth } from "../common/middleware/jwt-auth.middleware";
import { upload } from "../common/helper/file-upload.helper";
import { requireRole } from "../common/middleware/role-auth.middleware";

const router = Router();

// Routes
router.post(
  "/",
  jwtAuth,
  requireRole(["User", "Admin"]),
  upload.fields([
    { name: "zipFile", maxCount: 1 },
    { name: "screenshots", maxCount: 5 },
  ]),
  ProjectController.createProject
);

// Public routes
router.get("/", ProjectController.listProjects);
router.get("/:id", ProjectController.getProjectDetails);
router.get(
  "/:projectId/download",
  jwtAuth,
  requireRole(["User", "Admin"]),
  ProjectController.downloadProject
);

export default router;
