// types/review.ts

export interface IReview {
  _id: string
  projectId: {
    _id: string
    title?: string
  } | string
  userId: {
    _id: string
    name: string
  } | string
  rating: number
  comment: string
  helpful?: number // optional, if you track helpful counts
  createdAt: string
  updatedAt: string
}
