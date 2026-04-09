import Link from "next/link"
import { Phone, Mail, Facebook } from "lucide-react"

const products = [
  { name: "Seguros de Vida", href: "#vida" },
  { name: "Membresías VRIM", href: "#vrim" },
  { name: "Retiro Activo", href: "#retiro" },
  { name: "Seguros de Auto", href: "#auto" },
  { name: "Seguros de Moto", href: "#moto" },
]

const services = [
  { name: "Terminal Punto de Venta", href: "#tpv" },
  { name: "Portabilidad de Nómina", href: "#nomina" },
  { name: "Apertura de Cuentas", href: "#cuentas" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="#inicio">
              <span className="font-serif text-2xl font-bold">Inbursa</span>
            </Link>
            <p className="mt-2 text-sm opacity-75">Asesor Financiero</p>
            <p className="mt-4 font-semibold">Ing. Ángel Salvador Flores Vargas</p>
            <div className="mt-4 space-y-2 text-sm opacity-75">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                962 269 1139
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                afloresv672@inbursaasesores.com
              </p>
              <a 
                href="https://www.facebook.com/share/1HbHj8LmJE/" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:opacity-100 transition-opacity"
              >
                <Facebook className="h-4 w-4" />
                Angel Flores
              </a>
            </div>
          </div>

          {/* Seguros */}
          <div>
            <h3 className="font-semibold mb-4">Seguros</h3>
            <ul className="space-y-2">
              {products.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm opacity-75 hover:opacity-100 transition-opacity"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="font-semibold mb-4">Servicios Bancarios</h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm opacity-75 hover:opacity-100 transition-opacity"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#inicio" className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="#seguros" className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                  Seguros
                </Link>
              </li>
              <li>
                <Link href="#servicios" className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                  Servicios Bancarios
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10">
          <p className="text-center text-sm opacity-75">
            © {currentYear} Ing. Ángel Salvador Flores Vargas - Asesor Financiero Inbursa. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
