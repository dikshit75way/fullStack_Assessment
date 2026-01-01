"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface Review {
  id: string
  projectId: string
  userId: string
  userName: string
  rating: number
  comment: string
  helpful: number
  verified: boolean
  createdAt: Date
}

interface ReviewsContextType {
  reviews: Review[]
  addReview: (projectId: string, userId: string, userName: string, rating: number, comment: string) => void
  markHelpful: (reviewId: string) => void
  deleteReview: (reviewId: string) => void
  getProjectReviews: (projectId: string) => Review[]
  getAverageRating: (projectId: string) => number
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined)

const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    projectId: "1",
    userId: "u1",
    userName: "Sarah Dev",
    rating: 5,
    comment: "Excellent template! Saved me weeks of development time. Great documentation and support from the author.",
    helpful: 24,
    verified: true,
    createdAt: new Date("2024-11-15"),
  },
  {
    id: "r2",
    projectId: "1",
    userId: "u2",
    userName: "Mike Johnson",
    rating: 4,
    comment: "Good project overall. Would be perfect with more UI components included.",
    helpful: 12,
    verified: true,
    createdAt: new Date("2024-11-10"),
  },
  {
    id: "r3",
    projectId: "1",
    userId: "u3",
    userName: "Emma Wilson",
    rating: 5,
    comment: "Best e-commerce template I've used. Highly recommend to anyone building online stores.",
    helpful: 18,
    verified: true,
    createdAt: new Date("2024-11-05"),
  },
  {
    id: "r4",
    projectId: "2",
    userId: "u4",
    userName: "Alex Chen",
    rating: 4,
    comment: "Solid API boilerplate with good authentication patterns. Documentation could be better.",
    helpful: 8,
    verified: true,
    createdAt: new Date("2024-11-12"),
  },
]

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("reviews")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setReviews(parsed.map((r: any) => ({ ...r, createdAt: new Date(r.createdAt) })))
      } catch (error) {
        console.error("Failed to load reviews:", error)
      }
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews))
  }, [reviews])

  const addReview = (projectId: string, userId: string, userName: string, rating: number, comment: string) => {
    const newReview: Review = {
      id: `r${Date.now()}`,
      projectId,
      userId,
      userName,
      rating,
      comment,
      helpful: 0,
      verified: true,
      createdAt: new Date(),
    }
    setReviews((prev) => [newReview, ...prev])
  }

  const markHelpful = (reviewId: string) => {
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r)))
  }

  const deleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId))
  }

  const getProjectReviews = (projectId: string) => {
    return reviews
      .filter((r) => r.projectId === projectId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  }

  const getAverageRating = (projectId: string) => {
    const projectReviews = getProjectReviews(projectId)
    if (projectReviews.length === 0) return 0
    const sum = projectReviews.reduce((acc, r) => acc + r.rating, 0)
    return Number((sum / projectReviews.length).toFixed(1))
  }

  return (
    <ReviewsContext.Provider
      value={{
        reviews,
        addReview,
        markHelpful,
        deleteReview,
        getProjectReviews,
        getAverageRating,
      }}
    >
      {children}
    </ReviewsContext.Provider>
  )
}

export function useReviews() {
  const context = useContext(ReviewsContext)
  if (context === undefined) {
    throw new Error("useReviews must be used within a ReviewsProvider")
  }
  return context
}
