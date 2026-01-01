
import { Router } from "express";
import { ModuleController } from "./module.controller";
import { jwtAuth } from "../common/middleware/jwt-auth.middleware";

const router = Router();

router.post("/", jwtAuth, ModuleController.addModule);
router.delete("/:id", jwtAuth, ModuleController.deleteModule);

export default router;
