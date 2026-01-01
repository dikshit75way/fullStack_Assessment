// types/review.ts

export interface IReview {
  _id: string
  projectId: string | { _id: string; title: string }
  userId: {
    _id: string
    name: string
    email?: string
  }
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
}
