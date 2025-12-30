"use client"

import { Star, ThumbsUp, Trash2 } from "lucide-react"

interface ReviewCardProps {
  id: string
  userName: string
  rating: number
  comment: string
  helpful: number
  verified: boolean
  createdAt: Date
  onMarkHelpful: (id: string) => void
  onDelete?: (id: string) => void
  canDelete?: boolean
}

export default function ReviewCard({
  id,
  userName,
  rating,
  comment,
  helpful,
  verified,
  createdAt,
  onMarkHelpful,
  onDelete,
  canDelete,
}: ReviewCardProps) {
  return (
    <div className="border-b border-border py-6 last:border-b-0">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < rating ? "fill-accent text-accent" : "text-muted"} />
              ))}
            </div>
            <span className="font-semibold">{rating}.0</span>
            {verified && (
              <span className="text-xs bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                Verified
              </span>
            )}
          </div>
          <p className="font-semibold text-foreground">{userName}</p>
          <p className="text-xs text-muted-foreground">{createdAt.toLocaleDateString()}</p>
        </div>

        {canDelete && onDelete && (
          <button
            onClick={() => onDelete(id)}
            className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <p className="text-foreground mb-4 leading-relaxed">{comment}</p>

      <button
        onClick={() => onMarkHelpful(id)}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
      >
        <ThumbsUp size={16} />
        Helpful ({helpful})
      </button>
    </div>
  )
}
