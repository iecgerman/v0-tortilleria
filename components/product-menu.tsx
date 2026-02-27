import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const products = [
  {
    name: "Tortilla Blanca",
    description: "Maíz nixtamalizado de la más alta calidad. Suave y perfecta para cualquier platillo.",
    price: "$18 / kg",
    image: "/images/tortilla-blanca.jpg",
  },
  {
    name: "Tortilla de Harina",
    description: "Harina de trigo seleccionada. Ideales para burritos, quesadillas y más.",
    price: "$25 / kg",
    image: "/images/tortilla-harina.jpg",
  },
  {
    name: "Masa Preparada",
    description: "Lista para tus tamales, gorditas y sopes. Fresca todos los días.",
    price: "$15 / kg",
    image: "/images/masa-preparada.jpg",
  },
]

export function ProductMenu() {
  return (
    <section id="menu" className="scroll-mt-20 bg-background px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
            Nuestros Productos
          </span>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl">
            Lo mejor de nuestra tortillería
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground leading-relaxed">
            Productos frescos preparados diariamente con ingredientes de primera calidad.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card
              key={product.name}
              className="group border-border bg-card transition-shadow hover:shadow-lg overflow-hidden"
            >
              <CardContent className="flex flex-col items-center p-6 md:p-8">
                {/* Circular Photo */}
                <div className="relative mb-5 h-32 w-32 overflow-hidden rounded-full border-4 border-secondary md:h-40 md:w-40">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="160px"
                  />
                </div>

                {/* Product Info */}
                <h3 className="text-lg font-bold text-foreground">{product.name}</h3>
                <p className="mt-2 text-center text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <span className="mt-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
                  {product.price}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
