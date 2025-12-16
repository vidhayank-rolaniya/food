"use client"

import { useState } from "react"
import { RestaurantCard } from "@/components/restaurant-card"
import { CuisineFilter } from "@/components/cuisine-filter"
import { CityFilter } from "@/components/city-filter"
import { restaurants } from "@/lib/data"

export function RestaurantGrid() {
  const [selectedCity, setSelectedCity] = useState<string>("All")
  const [selectedCuisine, setSelectedCuisine] = useState<string>("All")

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const cityMatch = selectedCity === "All" || restaurant.city === selectedCity
    const cuisineMatch = selectedCuisine === "All" || restaurant.cuisine === selectedCuisine
    return cityMatch && cuisineMatch
  })

  return (
    <section id="restaurants" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Popular Restaurants</h2>
            <p className="text-muted-foreground">Handpicked restaurants just for you</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{filteredRestaurants.length}</span>
            restaurants found
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <CityFilter selectedCity={selectedCity} onCityChange={setSelectedCity} />
          <CuisineFilter selectedCuisine={selectedCuisine} onCuisineChange={setSelectedCuisine} />
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>

        {/* Empty State */}
        {filteredRestaurants.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No restaurants found</h3>
            <p className="text-muted-foreground">Try changing your filters to see more results</p>
          </div>
        )}
      </div>
    </section>
  )
}
