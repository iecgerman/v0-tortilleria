import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Phone } from "lucide-react"

const schedule = [
  { day: "Lunes a Viernes", hours: "6:00 AM - 8:00 PM" },
  { day: "Sábado", hours: "6:00 AM - 6:00 PM" },
  { day: "Domingo", hours: "7:00 AM - 2:00 PM" },
]

export function Location() {
  return (
    <section id="ubicacion" className="scroll-mt-20 bg-secondary/50 px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold tracking-wide text-accent uppercase">
            Encuéntranos
          </span>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl">
            Visítanos en Monterrey
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground leading-relaxed">
            Estamos en el corazón de la colonia, listos para atenderte con el mejor servicio.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Schedule Card */}
          <Card className="border-border bg-card">
            <CardContent className="p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Horario de Apertura</h3>
              </div>

              <div className="flex flex-col gap-3">
                {schedule.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3"
                  >
                    <span className="text-sm font-medium text-foreground">{item.day}</span>
                    <span className="text-sm font-semibold text-primary">{item.hours}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Address & Map Card */}
          <Card className="border-border bg-card">
            <CardContent className="flex flex-col justify-between p-6 md:p-8">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">Nuestra Dirección</h3>
                </div>

                <p className="mb-2 text-sm text-muted-foreground leading-relaxed">
                  Av. Constitución 1500, Col. Centro,
                  <br />
                  Monterrey, Nuevo León, C.P. 64000
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>(81) 1234-5678</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 flex-1">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Av+Constitucion+1500+Monterrey+NL"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="h-4 w-4" />
                    Abrir en Google Maps
                  </a>
                </Button>
                <Button asChild variant="outline" className="gap-2 border-border text-foreground hover:bg-secondary flex-1">
                  <a href="tel:+528112345678">
                    <Phone className="h-4 w-4" />
                    Llamar
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
