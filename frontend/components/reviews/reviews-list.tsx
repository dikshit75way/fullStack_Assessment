"use client"

import { useState } from "react"
import ReviewCard from "./review-card"
import { useGetProjectReviewsQuery, useDeleteReviewMutation, useMarkHelpfulMutation } from "@/app/redux/api/reviewApi"
import { useAppSelector } from "@/app/redux/hooks"

interface ReviewsListProps {
  projectId: string
}

export default function ReviewsList({ projectId }: ReviewsListProps) {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth)
  const { data: reviews = [], isLoading } = useGetProjectReviewsQuery(projectId)
  const [deleteReview] = useDeleteReviewMutation()
  const [markHelpful] = useMarkHelpfulMutation()
  const [sortBy, setSortBy] = useState<"newest" | "helpful" | "rating">("newest")

  const sortedReviews = [...reviews]
  if (sortBy === "helpful") sortedReviews.sort((a, b) => (b.helpful || 0) - (a.helpful || 0))
  else if (sortBy === "rating") sortedReviews.sort((a, b) => b.rating - a.rating)

  if (isLoading) return <p>Loading reviews...</p>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Reviews ({reviews.length})</h3>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "newest" | "helpful" | "rating")}
          className="px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="newest">Newest First</option>
          <option value="helpful">Most Helpful</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      <div>
        {sortedReviews.length > 0 ? (
          sortedReviews.map((review) => (
            <ReviewCard
              key={review._id}
              id={review._id}
              userName={review.userId.name}
              rating={review.rating}
              comment={review.comment}
              helpful={review.helpful || 0}
              verified={true}
              createdAt={new Date(review.createdAt)}
              onMarkHelpful={(id) => markHelpful(id)}
              onDelete={isAuthenticated && user?._id === review.userId._id ? (id) => deleteReview(id) : undefined}
              canDelete={isAuthenticated && user?._id === review.userId._id}
            />
          ))
        ) : (
          <p className="text-center py-8 text-muted-foreground">No reviews yet. Be the first to review!</p>
        )}
      </div>
    </div>
  )
}
