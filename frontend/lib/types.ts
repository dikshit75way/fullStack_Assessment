export type UserRole = "buyer" | "seller" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  bio?: string
  walletBalance: number
  createdAt: Date
}

export interface Project {
  id: string
  title: string
  description: string
  author: User
  price: number
  rating: number
  reviews: number
  downloads: number
  tags: string[]
  screenshots: string[]
  zipUrl: string
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  projectId: string
  userId: string
  rating: number
  comment: string
  createdAt: Date
}

export interface Transaction {
  id: string
  buyerId: string
  sellerId: string
  projectId: string
  amount: number
  status: "pending" | "completed" | "failed"
  createdAt: Date
}

export interface CartItem {
  projectId: string
  quantity: number
}
