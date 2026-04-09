import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Phone, CheckCircle } from "lucide-react"

const servicios = [
  {
    id: "tpv",
    title: "Terminal Punto de Venta",
    description: "Si tu negocio solo acepta efectivo, estás perdiendo ventas. Hoy la mayoría de los clientes prefieren pagar con tarjeta. Con nuestra terminal punto de venta aumentas tus ventas, con las comisiones más bajas del mercado y depósito al día siguiente.",
    image: "/images/terminal-pv.jpg",
    features: [
      "Comisiones competitivas",
      "Depósito al día siguiente",
      "Soporte técnico incluido"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Terminal Punto de Venta"
  },
  {
    id: "nomina",
    title: "Portabilidad de Nómina",
    description: "Tu nómina puede darte más de lo que hoy estás recibiendo. Con la portabilidad de nómina Inbursa accedes a una cuenta con mejores beneficios, mayor rendimiento para tu dinero y una atención más personalizada. El trámite es completamente gratuito y no afecta tu trabajo.",
    image: "/images/portabilidad-nomina.jpg",
    features: [
      "Sin costo de portabilidad",
      "Rendimiento en CETES",
      "Adelanto de nómina"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Portabilidad de Nómina"
  },
  {
    id: "cuentas",
    title: "Apertura de Cuentas",
    description: "Tener tu dinero guardado en casa es un riesgo. Una cuenta bancaria te protege contra robos, te permite hacer transferencias y tener control de tus finanzas. Abre tu cuenta en uno de los bancos más sólidos de México, sin saldo mínimo ni comisiones ocultas.",
    image: "/images/apertura-cuentas.jpg",
    features: [
      "Sin saldo mínimo",
      "Tarjeta de débito incluida",
      "Banca en línea y app móvil"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Apertura de Cuentas"
  }
]

export function ServiciosSection() {
  return (
    <section id="servicios" className="py-24 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-2xl text-accent font-semibold">Servicios Bancarios</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Soluciones para tu Dinero
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Productos bancarios diseñados para facilitar tu vida financiera
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {servicios.map((servicio) => (
            <section
              key={servicio.id}
              id={servicio.id}
              className="scroll-mt-24"
            >
              <div className="bg-background rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-lg transition-all duration-300 group">
                
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={servicio.image}
                    alt={servicio.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {servicio.title}
                  </h3>

                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                    {servicio.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {servicio.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="w-full mt-6 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                    <a 
                      href={`https://wa.me/529622691139?text=${encodeURIComponent(servicio.whatsappMessage)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Phone className="h-4 w-4" />
                      Más Información
                    </a>
                  </Button>
                </div>

              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
