import { MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <div className="flex items-center gap-2">
          <img
            src="/images/logo-la-triguenita.jpg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="text-base font-bold text-foreground">Tortillas de Harina La Trigueñita</span>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
          Tortillería artesanal en Monterrey. Tradición y calidad en cada tortilla desde 1985.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/528125763896?text=Hola%2C%20quiero%20hacer%20un%20pedido"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent/80"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <span className="text-border">|</span>
          <a
            href="#menu"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Menú
          </a>
          <span className="text-border">|</span>
          <a
            href="#ubicacion"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Ubicación
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          {'© 2026 Tortillas de Harina La Trigueñita. Todos los derechos reservados.'}
        </p>
      </div>
    </footer>
  )
}
