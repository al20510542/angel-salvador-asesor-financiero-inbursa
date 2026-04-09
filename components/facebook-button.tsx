"use client"

import { FaFacebookF } from "react-icons/fa"

export function FacebookButton() {
  const facebookLink = "https://www.facebook.com/share/1HbHj8LmJE/"

  return (
    <a
      href={facebookLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#1877F2] text-white rounded-full shadow-lg hover:bg-[#166fe5] transition-all duration-300 hover:scale-110 group"
      aria-label="Ver perfil de Facebook"
    >
      <FaFacebookF className="h-7 w-7" />
      <span className="absolute right-full mr-3 bg-foreground text-background px-3 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        ¡Sígueme en Facebook!
      </span>
    </a>
  )
}