export type UserRole = "User" | "Admin"

export interface User {
  _id: string
  name: string
  email: string
  role: UserRole
  walletBalance: number
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  data: any
  user: User
  accessToken: string
  refreshToken: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface SignupRequest {
  name: string
  email: string
  password: string
  walletBalance?: number
  role?: string
}
