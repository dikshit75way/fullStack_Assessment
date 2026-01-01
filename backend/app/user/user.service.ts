import { User } from "./user.schema"
import { IUser } from "./user.dto"
import { ProjectionFields, UpdateQuery } from "mongoose"
import bcrypt from "bcryptjs"

// --------------------------------------------------
// Fetch User By ID
// --------------------------------------------------
export const findUserById = async (id: string) => {
  return User.findById(id).select("-password")
}

// --------------------------------------------------
// Fetch User By Email
// --------------------------------------------------
export const getUserByEmail = async (
  email: string,
  projection: ProjectionFields<IUser> = {}
) => {
  return await User.findOne({ email }, projection).lean()
}

// --------------------------------------------------
// Atomic Wallet Debit (prevents overdraft)
// --------------------------------------------------
export const debitWallet = async (userId: string, amount: number) => {
  const user = await User.findOneAndUpdate(
    {
      _id: userId,
      walletBalance: { $gte: amount } // prevents overdraft
    },
    { $inc: { walletBalance: -amount } },
    { new: true }
  )

  if (!user) {
    throw new Error("INSUFFICIENT_BALANCE")
  }

  return user
}

// --------------------------------------------------
// Generic Update User
// --------------------------------------------------
export const updateUser = async (id: string, update: UpdateQuery<IUser>) => {
  return User.findByIdAndUpdate(id, update, { new: true })
}

// --------------------------------------------------
// Update User Login (hash password if provided)
// --------------------------------------------------
export const updateUserLogin = async (id: string, data: Partial<IUser>) => {
  if (data.password) {
    const salt = await bcrypt.genSalt(10)
    data.password = await bcrypt.hash(data.password, salt)
  }

  return User.findByIdAndUpdate(id, data, {
    new: true,
    select: "-password -refreshToken",
  })
}
