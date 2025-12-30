"use client"

import { useState } from "react"
import { Star, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { useAppSelector } from "@/app/redux/hooks"
import { useAddReviewMutation } from "@/app/redux/api/reviewApi"

interface ReviewFormProps {
  projectId: string
  onReviewAdded?: () => void
}

export default function ReviewForm({ projectId, onReviewAdded }: ReviewFormProps) {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth)
  const [addReview] = useAddReviewMutation()

  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!isAuthenticated || !user) {
      setError("You must be logged in to leave a review")
      return
    }
    if (rating === 0) {
      setError("Please select a rating")
      return
    }
    if (!comment.trim()) {
      setError("Please write a comment")
      return
    }

    setIsSubmitting(true)
    try {
      await addReview({ projectId, rating, comment }).unwrap()
      setRating(0)
      setComment("")
      onReviewAdded?.()
    } catch (err: any) {
      setError(err.data?.message || "Failed to submit review")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isAuthenticated) return (
    <Card>
      <CardContent className="pt-6 text-center">
        <p className="text-muted-foreground mb-4">Sign in to leave a review</p>
      </CardContent>
    </Card>
  )

  return (
    <Card>
      <CardHeader className="border-b border-border">
        <CardTitle>Leave a Review</CardTitle>
        <CardDescription>Share your experience with this project</CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg border border-destructive/30">{error}</div>}

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium mb-3">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition"
                >
                  <Star size={32} className={star <= (hoveredRating || rating) ? "fill-accent text-accent" : "text-muted"} />
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div>
            <label htmlFor="comment" className="block text-sm font-medium mb-2">Your Review</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your thoughts about this project..."
              rows={4}
              maxLength={500}
              disabled={isSubmitting}
              className="w-full px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">{comment.length}/500</p>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <>
              <Loader2 className="size-4 animate-spin" />
              Submitting...
            </> : "Submit Review"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
