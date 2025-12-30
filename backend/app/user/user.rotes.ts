import { Router } from "express";
import * as UserController from "./user.controller";
import { body } from "express-validator";
import passport from "passport";
import { catchError } from "../common/middleware/catch-error.middleware";

const router = Router();

router.get(
  "/me",
  passport.authenticate("jwt", { session: false }),
  UserController.me
);



export default router;
