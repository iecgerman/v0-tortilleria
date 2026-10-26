"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Menu, X } from "lucide-react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3 md:px-8 md:py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <img
            src="/images/logo-la-triguenita.jpg"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
          />
          <span className="text-base font-bold leading-tight tracking-tight text-foreground md:text-lg">
            Tortillas de Harina La Trigueñita
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#menu"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Menú
          </a>
          <a
            href="#ubicacion"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Ubicación
          </a>
          <Button asChild className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
            <a
              href="https://wa.me/528125763896?text=Hola%2C%20quiero%20hacer%20un%20pedido"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="flex items-center justify-center md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-3">
            <a
              href="#menu"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Menú
            </a>
            <a
              href="#ubicacion"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Ubicación
            </a>
            <Button asChild className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
              <a
                href="https://wa.me/528125763896?text=Hola%2C%20quiero%20hacer%20un%20pedido"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
