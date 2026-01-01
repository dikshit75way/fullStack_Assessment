"use client"

import { useState } from "react"
import { useGetProjectReviewsQuery, useAddReviewMutation } from "@/app/redux/api/reviewApi"
import { useGetMeQuery } from "@/app/redux/api/authApi"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Button from "@/components/ui/button"
import { Star, User } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { toast } from "sonner"

interface ReviewSectionProps {
    projectId: string
}

export function ReviewSection({ projectId }: ReviewSectionProps) {
  const { data: reviews = [], isLoading } = useGetProjectReviewsQuery(projectId)
    const [addReview, { isLoading: isSubmitting }] = useAddReviewMutation()
    const { data: userData } = useGetMeQuery()

    const user = userData

    /* ✅ BUG FIX: correctly derive reviews from API response */
   

    console.log("debug reviews:", reviews)

    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!comment.trim()) return

        try {
            await addReview({ projectId, rating, comment }).unwrap()
            setComment("")
            setRating(5)
            toast.success("Review submitted successfully!")
        } catch (error: any) {
            console.error("Failed to submit review:", error)
            const errorMessage =
                error?.data?.message || "Failed to submit review. Please try again."
            toast.error(errorMessage)
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                    Reviews ({reviews.length})
                </h2>
            </div>

            {/* Add Review Form */}
            {user ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Write a Review</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="font-medium">Rating:</span>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            className="focus:outline-none transition-colors"
                                        >
                                            <Star
                                                size={24}
                                                className={
                                                    star <= rating
                                                        ? "fill-yellow-400 text-yellow-400"
                                                        : "text-muted-foreground"
                                                }
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Share your experience with this project..."
                                className="w-full min-h-[100px] p-3 rounded-md border bg-background resize-y focus:outline-none focus:ring-2 focus:ring-primary"
                                required
                            />

                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Post Review"}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            ) : (
                <Card className="bg-muted/50">
                    <CardContent className="py-8 text-center">
                        <p className="text-muted-foreground mb-4">
                            You must be logged in to leave a review.
                        </p>
                        <Button asChild>
                            <a href="/login">Log In</a>
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
                {isLoading ? (
                    <p>Loading reviews...</p>
                ) : reviews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                        No reviews yet. Be the first to review!
                    </p>
                ) : (
                    reviews.map((review: any) => (
                        <Card key={review._id}>
                            <CardContent className="pt-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                                        <User size={20} />
                                    </div>

                                    <div className="flex-grow">
                                        <div className="flex items-center justify-between mb-2">
                                            <div>
                                                <h4 className="font-bold">
                                                    {review.userId?.name || "Anonymous"}
                                                </h4>

                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <div className="flex">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                size={14}
                                                                className={
                                                                    i < review.rating
                                                                        ? "fill-yellow-400 text-yellow-400"
                                                                        : "text-muted"
                                                                }
                                                            />
                                                        ))}
                                                    </div>

                                                    <span>•</span>

                                                    <span>
                                                        {formatDistanceToNow(
                                                            new Date(review.createdAt),
                                                            { addSuffix: true }
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-muted-foreground leading-relaxed">
                                            {review.comment}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
