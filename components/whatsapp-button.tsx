"use client"

import { FaWhatsapp } from "react-icons/fa"

export function WhatsAppButton() {
  const whatsappLink = "https://wa.me/529622691139?text=Hola%20Ángel,%20me%20gustaría%20obtener%20más%20información%20sobre%20los%20productos%20de%20Inbursa"

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#1ebe5d] transition-all duration-300 hover:scale-110 group"
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp className="h-7 w-7" />
      <span className="absolute right-full mr-3 bg-foreground text-background px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        ¡Escríbeme por WhatsApp!
      </span>
    </a>
  )
}