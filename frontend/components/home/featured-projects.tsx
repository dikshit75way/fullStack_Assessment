"use client"

import { Star, Code2 } from "lucide-react"
import Card from "@/components/ui/card"
import Button from "@/components/ui/button"

const projects = [
  {
    id: 1,
    title: "React E-commerce Template",
    author: "DevMaster",
    price: 49,
    rating: 4.9,
    reviews: 342,
    downloads: 1200,
    tags: ["React", "Next.js", "TypeScript"],
    description: "Production-ready e-commerce template with Stripe integration",
  },
  {
    id: 2,
    title: "Node.js REST API Boilerplate",
    author: "BackendPro",
    price: 39,
    rating: 4.8,
    reviews: 287,
    downloads: 980,
    tags: ["Node.js", "Express", "MongoDB"],
    description: "Complete REST API with authentication and documentation",
  },
  {
    id: 3,
    title: "Vue Dashboard UI Kit",
    author: "DesignLab",
    price: 59,
    rating: 4.7,
    reviews: 156,
    downloads: 620,
    tags: ["Vue", "Tailwind CSS", "Chart.js"],
    description: "Beautiful admin dashboard with charts and components",
  },
]

export default function FeaturedProjects() {
  return (
    <section className="py-16 sm:py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover top-rated projects from verified developers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-bold mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">{project.description}</p>

              {/* Author */}
              <div className="text-sm text-muted-foreground mb-4">By {project.author}</div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(project.rating) ? "fill-accent text-accent" : "text-muted"}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">{project.rating}</span>
                <span className="text-sm text-muted-foreground">({project.reviews})</span>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                <div className="flex items-center gap-1">
                  <Code2 size={14} />
                  <span>{project.downloads} downloads</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-primary">${project.price}</div>
                <Button size="sm">Add to Cart</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
