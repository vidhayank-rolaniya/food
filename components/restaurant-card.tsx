"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, Clock, MapPin, ChevronDown, ChevronUp, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="group relative bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        >
          <Heart
            className={cn("h-5 w-5 transition-colors", isLiked ? "fill-primary text-primary" : "text-muted-foreground")}
          />
        </button>

        {/* Discount Badge */}
        {restaurant.discount && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-semibold shadow-lg">
            {restaurant.discount}
          </Badge>
        )}

        {/* Rating - Bottom of image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-card/90 backdrop-blur-sm">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="text-sm font-semibold text-foreground">{restaurant.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
          {restaurant.cuisine} • {restaurant.priceRange}
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            <span>{restaurant.city}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>

        {/* Menu Preview Toggle */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-between text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="text-sm font-medium">View Menu</span>
          {isMenuOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>

        {/* Menu Items */}
        <div className={cn("overflow-hidden transition-all duration-300", isMenuOpen ? "max-h-64 mt-3" : "max-h-0")}>
          <div className="space-y-2 pt-2 border-t border-border">
            {restaurant.menuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 px-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{item.emoji}</span>
                  <span className="text-sm font-medium text-foreground">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-primary">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
