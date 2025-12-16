"use client"

import { UtensilsCrossed } from "lucide-react"
import { cn } from "@/lib/utils"

const cuisines = ["All", "Indian", "Chinese", "Italian", "Mexican", "Japanese", "Thai", "Continental", "Fast Food"]

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center gap-1 px-3 py-2 bg-secondary rounded-xl text-muted-foreground">
        <UtensilsCrossed className="h-4 w-4" />
        <span className="text-sm font-medium">Cuisine:</span>
      </div>
      <div className="flex gap-2">
        {cuisines.map((cuisine) => (
          <button
            key={cuisine}
            onClick={() => onCuisineChange(cuisine)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
              cuisine === selectedCuisine
                ? "bg-accent text-accent-foreground shadow-md shadow-accent/25"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            )}
          >
            {cuisine}
          </button>
        ))}
      </div>
    </div>
  )
}
