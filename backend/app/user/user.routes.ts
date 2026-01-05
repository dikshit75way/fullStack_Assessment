import { Router } from "express";
import * as UserController from "./user.controller";
import { jwtAuth } from "../common/middleware/jwt-auth.middleware";
import { requireRole } from "../common/middleware/role-auth.middleware";

const router = Router();

router.get(
  "/me",
  jwtAuth,
  requireRole(["User", "Admin"]),
  UserController.me
);

export default router;
