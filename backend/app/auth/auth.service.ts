import { User } from "../user/user.schema";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUserTokens } from "../common/service/passport-jwt.service";
import * as userService from "../user/user.service";



class AuthService {
  static async register(payload: any) {
    const { email, password, name, role, walletBalance } = payload;
    const existing = await User.findOne({ email });
    if (existing) throw new Error("Email already registered");
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      walletBalance: walletBalance || 0,
      role: role || "User" // use payload.role if provided, otherwise default to "USER"
    });
    user.password = undefined as any;
    return user;
  }

  static async refreshToken(token: string) {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "TOP_SECRET");
    const user = await User.findById(decoded._id);

    if (!user || user.refreshToken !== token) {
      throw new Error("Invalid refresh token");
    }

    const { password, ...userWithoutPassword } = user.toObject();
    const tokens = createUserTokens(userWithoutPassword);

    await userService.updateUser(user._id as string, { refreshToken: tokens.refreshToken });

    return { user: userWithoutPassword, tokens };
  }

}

export default AuthService;
