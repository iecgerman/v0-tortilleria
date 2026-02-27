import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProductMenu } from "@/components/product-menu"
import { Location } from "@/components/location"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductMenu />
        <Location />
      </main>
      <Footer />
    </div>
  )
}
