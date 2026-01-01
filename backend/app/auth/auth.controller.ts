import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import AuthService from "./auth.service";
import { createResponse } from "../common/helper/response.helper";
import { IUser } from "../user/user.dto";
import { createUserTokens } from "../common/service/passport-jwt.service";
import * as userService from "../user/user.service";
import { redisClient } from "../common/service/redis.service";
import { logger } from "../common/helper/logger.helper";


// Register
export const register = asyncHandler(async (req: Request, res: Response) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).send(createResponse(user, "Registration successful"));
  } catch (err: any) {
    res
      .send(createResponse(400, err.message || "Registration failed"));
  }
});

// Login
export const login = asyncHandler(async (req: Request, res: Response) => {
  console.log("are we hititng the login controller")
  const user = req.user as IUser;

  const { password, ...userWithoutPassword } = user;
  logger.info("usr in login", user)
  const tokens = createUserTokens(userWithoutPassword);
  if (!tokens.refreshToken) {
    throw new Error("Refresh token is undefined!");
  }

  // Store refreshToken in DB
  const update: Partial<IUser> & Record<string, any> = {
    refreshToken: tokens.refreshToken,
  };
  await userService.updateUser(user._id!, update);

  // Store refreshToken in Redis
  // Key: `refreshToken:<userId>`, Value: refreshToken, optional TTL: 7 days
  // const redisKey = `refreshToken:${user._id}`;
  // const ttlInSeconds = 7 * 24 * 60 * 60; // 7 days
  // await redisClient.set(redisKey, tokens.refreshToken, "EX", ttlInSeconds);

  res.send(
    createResponse(
      {
        user: userWithoutPassword,
        tokens,
      },
      "Login successful"
    )
  );
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new Error("Refresh token is required");
  }

  const result = await AuthService.refreshToken(refreshToken);

  res.send(createResponse(result, "Token refreshed successfully"));
});



