import Link from "next/link"
import { Star } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import Button from "@/components/ui/button"

interface ProjectCardProps {
  _id: string // use _id from API response
  title: string
  description: string
  price: number
  avgRating: number
  ratingCount: number
  totalSales: number
  ownerId?: { _id: string; name: string }
}

export default function ProjectCard({
  _id,
  title,
  description,
  price,
  avgRating,
  ratingCount,
  totalSales,
  ownerId,
}: ProjectCardProps) {
  const projectDetailUrl = `/marketplace/${_id}`

  return (
    <Card className="flex flex-col h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      <CardContent className="flex-grow pt-0">
        {/* Title Link */}
        <Link href={projectDetailUrl} className="group">
          <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition">{title}</h3>
        </Link>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>

        <div className="text-sm text-muted-foreground mb-4">
          By {ownerId?.name || "Unknown"}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.floor(avgRating) ? "fill-accent text-accent" : "text-muted"}
              />
            ))}
          </div>
          <span className="text-sm font-medium">{avgRating.toFixed(1)}</span>
          <span className="text-sm text-muted-foreground">({ratingCount})</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground pb-4 border-b border-border">
          <div className="flex items-center gap-1">
            <span>{totalSales} sales</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex items-center justify-between gap-4">
        <div className="text-2xl font-bold text-primary">${price.toFixed(2)}</div>
        <Link href={projectDetailUrl} className="flex-1">
          <Button size="sm" className="w-full">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
