export type ProjectStatus = "DRAFT" | "PUBLISHED"

export interface Project {
  _id: string
  ownerId: string | { _id: string; name: string }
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
