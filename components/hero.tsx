import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Mobile & Tablet Hero */}
      <div className="flex flex-col md:hidden">
        {/* Hero image for mobile */}
        <div className="relative h-56 sm:h-72 w-full">
          <Image
            src="/images/hero-tortilla-inflada.jpg"
            alt="Tortilla de harina inflada recién hecha en el comal"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        </div>
        {/* Text content for mobile */}
        <div className="flex flex-col items-center px-6 py-8 text-center -mt-12 relative z-10">
          <span className="mb-3 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
            Desde 1985
          </span>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">
            Tortillas frescas, hechas con tradición
          </h1>
          <p className="mt-3 max-w-sm text-pretty text-sm text-muted-foreground leading-relaxed">
            Sabor artesanal en cada tortilla. Hechas a mano con los mejores ingredientes, directo a tu mesa.
          </p>
          <div className="mt-6 flex flex-col gap-3 w-full max-w-xs">
            <Button asChild size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 w-full">
              <a
                href="https://wa.me/528125763896?text=Hola%2C%20quiero%20hacer%20un%20pedido"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Hacer Pedido
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 w-full border-border text-foreground hover:bg-secondary">
              <a href="#menu">
                <ArrowDown className="h-4 w-4" />
                Ver Menú
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Hero - full-width two columns */}
      <div className="hidden md:grid md:grid-cols-2 md:min-h-[520px] lg:min-h-[580px]">
        {/* Left column - Text */}
        <div className="flex flex-col justify-center px-8 py-16 lg:px-16 lg:py-20">
          <span className="mb-4 inline-block w-fit rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent uppercase">
            Desde 1985 en Monterrey
          </span>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl xl:text-6xl">
            Tortillas frescas, hechas con tradición
          </h1>
          <p className="mt-4 max-w-lg text-pretty text-base text-muted-foreground leading-relaxed lg:text-lg">
            Sabor artesanal en cada tortilla. Hechas a mano con los mejores ingredientes de maíz y harina, directo a tu mesa todos los días.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8">
              <a
                href="https://wa.me/528125763896?text=Hola%2C%20quiero%20hacer%20un%20pedido"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Hacer Pedido
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 border-border text-foreground hover:bg-secondary px-8">
              <a href="#menu">
                Ver Menú
              </a>
            </Button>
          </div>
        </div>

        {/* Right column - Image */}
        <div className="relative">
          <Image
            src="/images/hero-tortilla-inflada.jpg"
            alt="Tortilla de harina inflada recién hecha en el comal"
            fill
            className="object-cover"
            priority
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
        </div>
      </div>
    </section>
  )
}
