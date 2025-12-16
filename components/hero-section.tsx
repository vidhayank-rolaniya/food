"use client"

import { useState } from "react"
import { MapPin, ChevronDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"]

interface HeroSectionProps {
  onCityChange?: (city: string) => void
}

export function HeroSection({ onCityChange }: HeroSectionProps) {
  const [selectedCity, setSelectedCity] = useState("Mumbai")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
    setIsDropdownOpen(false)
    onCityChange?.(city)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-float">
            <Sparkles className="h-4 w-4" />
            <span>Discover 1000+ restaurants</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight text-balance">
            Find Your Perfect
            <span className="text-primary block mt-1">Food Experience</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Explore the best restaurants, cafes, and cuisines near you. From local favorites to trending spots.
          </p>

          {/* City Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="relative">
              <Button
                variant="outline"
                className="h-14 px-6 rounded-2xl bg-card border-border hover:border-primary/50 hover:bg-card shadow-lg shadow-foreground/5 transition-all"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <MapPin className="h-5 w-5 text-primary mr-2" />
                <span className="text-foreground font-medium">{selectedCity}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 ml-2 text-muted-foreground transition-transform",
                    isDropdownOpen && "rotate-180",
                  )}
                />
              </Button>

              {/* Dropdown */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-card rounded-xl border border-border shadow-xl z-50 overflow-hidden">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => handleCityChange(city)}
                      className={cn(
                        "w-full px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-secondary",
                        city === selectedCity ? "bg-primary/10 text-primary" : "text-foreground",
                      )}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button className="h-14 px-8 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all hover:scale-105">
              Explore Restaurants
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-border/50">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">1,200+</div>
              <div className="text-sm text-muted-foreground">Restaurants</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">50+</div>
              <div className="text-sm text-muted-foreground">Cuisines</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">8</div>
              <div className="text-sm text-muted-foreground">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">4.8★</div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
