import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PopularDishes } from "@/components/popular-dishes"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Gallery } from "@/components/gallery"
import { Reviews } from "@/components/reviews"
import { LocationContact } from "@/components/location-contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PopularDishes />
      <WhyChooseUs />
      <Gallery />
      <Reviews />
      <LocationContact />
      <Footer />
    </main>
  )
}
