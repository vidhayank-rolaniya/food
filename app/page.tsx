import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <RestaurantGrid />
      <Footer />
      <Chatbot />
    </main>
  )
}
