import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'Ing. Ángel Salvador Flores Vargas | Asesor Financiero Inbursa',
  description: 'Tu asesor financiero de confianza en Inbursa. Seguros de vida, auto, moto, membresías VRIM, retiro activo, terminales punto de venta y más. Contáctame para proteger lo que más importa.',
  generator: 'v0.app',
  icons: {
  icon: '/images/inbursa-logo.png',
  apple: '/images/inbursa-logo.png',
},
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
