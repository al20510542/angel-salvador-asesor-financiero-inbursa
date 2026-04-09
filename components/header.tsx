"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
        import Image from "next/image";


const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Seguros", href: "#seguros" },
  { name: "Servicios Bancarios", href: "#servicios" },
  { name: "Contacto", href: "#contacto" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const whatsappLink = "https://wa.me/529622691139?text=Hola%20Ángel,%20me%20gustaría%20obtener%20más%20información%20sobre%20los%20productos%20de%20Inbursa"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="flex items-center justify-between px-4 py-4">        

      <div className="flex lg:flex-1 items-center">
        <Link href="#inicio" className="flex items-center gap-2 -m-1.5 p-1.5">
          
          {/* Logo */}
          <Image
            src="/images/inbursa-logo.png"
            alt="Logo Inbursa"
            width={50}
            height={50}
            className="object-contain opacity-90"
          />

          {/* Texto */}
          <div>
            <span className="font-serif text-xl font-bold text-primary block leading-none">
              Inbursa
            </span>
            <span className="text-xs text-muted-foreground">
              Asesor Financiero
            </span>
          </div>

        </Link>
      </div>
        
        {/* MENÚ DESKTOP */}
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end"></div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[999]">
          
          {/* OVERLAY */}
          <div
            className="fixed inset-0 bg-foreground/20"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* PANEL */}
          <div className="fixed inset-y-0 right-0 z-[999] w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-border">
            
            <div className="flex items-center justify-between">
              <Link href="#inicio" className="-m-1.5 p-1.5">
                <span className="font-serif text-xl font-bold text-primary">Inbursa</span>
              </Link>

              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Cerrar menú</span>
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-border">
                
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-medium text-foreground hover:bg-muted"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="py-6">
                  <Button asChild className="w-full gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <Phone className="h-4 w-4" />
                      Contáctame por WhatsApp
                    </a>
                  </Button>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  )
}