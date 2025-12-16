"use client"

import { MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

const cities = ["All", "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"]

interface CityFilterProps {
  selectedCity: string
  onCityChange: (city: string) => void
}

export function CityFilter({ selectedCity, onCityChange }: CityFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center gap-1 px-3 py-2 bg-secondary rounded-xl text-muted-foreground">
        <MapPin className="h-4 w-4" />
        <span className="text-sm font-medium">City:</span>
      </div>
      <div className="flex gap-2">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => onCityChange(city)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
              city === selectedCity
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            )}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}
