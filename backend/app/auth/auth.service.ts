import { User } from "../user/user.schema";
import bcrypt from "bcryptjs";



class AuthService {
static async register(payload: any) {
  const { email, password, name, role } = payload;
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already registered");
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ 
    name, 
    email, 
    password: hashed, 
    role: role || "User" // use payload.role if provided, otherwise default to "USER"
  });
  user.password = undefined as any;
  return user;
}

}

export default AuthService;
