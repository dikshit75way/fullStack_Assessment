"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { CATEGORIES } from "@/lib/api-mock"

interface FiltersProps {
  onSearch: (search: string) => void
  onCategoryChange: (category: string) => void
  onSortChange: (sort: string) => void
}

export default function Filters({ onSearch, onCategoryChange, onSortChange }: FiltersProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <Input placeholder="Search projects..." onChange={(e) => onSearch(e.target.value)} className="pl-10" />
        </div>

        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="sm:hidden px-4 py-2 border border-border rounded-lg hover:bg-muted transition"
        >
          Filters
        </button>
      </div>

      <div className="hidden sm:flex gap-4">
        <select
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => onSortChange(e.target.value)}
          className="px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="newest">Newest</option>
          <option value="popular">Most Popular</option>
          <option value="rating">Top Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {showMobileFilters && (
        <div className="sm:hidden space-y-3">
          <select
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>

          <select
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-3 py-2 bg-input border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="newest">Newest</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      )}
    </div>
  )
}
