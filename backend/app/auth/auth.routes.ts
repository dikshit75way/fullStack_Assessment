import { Router } from "express";
import { body } from "express-validator";
import { catchError } from "../common/middleware/catch-error.middleware";
import * as AuthController from "./auth.controller";
import passport from "passport";
// import { loginRateLimiter, apiRateLimiter } from "../config/rateLimiter";
import { loginRateLimiter } from "../common/middleware/rateLimiter";
const router = Router();

router.post("/register",
  catchError,
  AuthController.register
);

router.post("/refresh-token", catchError, AuthController.refreshToken);


router.post(
  "/login",
  (req, res, next) => {
    console.log("Login route hit", req.body);
    next();
  },
  loginRateLimiter,
  catchError,
  passport.authenticate("login", { session: false }),
  AuthController.login
);


export default router;
