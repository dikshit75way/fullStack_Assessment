export type ProjectStatus = "DRAFT" | "PUBLISHED"

export interface Project {
  _id: string
  ownerId: string
  title: string
  description: string
  price: number
  zipUrl: string
  screenshots: string[]
  status: ProjectStatus
  avgRating: number
  ratingCount: number
  totalSales: number
  createdAt: string
  updatedAt: string
}
