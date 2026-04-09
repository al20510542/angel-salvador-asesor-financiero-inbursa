import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Facebook } from "lucide-react"

export function ContactSection() {
  const whatsappLink = "https://wa.me/529622691139?text=Hola%20Ángel,%20me%20gustaría%20obtener%20más%20información%20sobre%20los%20productos%20de%20Inbursa"

  return (
    <section id="contacto" className="py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Content */}
          <div>
            <span className="text-2xl text-[#39FF14] font-semibold">Contacto</span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              ¿Listo para proteger lo que más importa?
            </h2>
            <p className="mt-6 text-lg leading-relaxed opacity-90">
              Estoy aquí para ayudarte a encontrar las mejores soluciones financieras para ti y tu familia. 
              Contáctame sin compromiso y con gusto te asesoro.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Teléfono / WhatsApp</h3>
                  <p className="mt-1 opacity-90">962 269 1139</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Correo Electrónico</h3>
                  <p className="mt-1 opacity-90">afloresv672@inbursaasesores.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Ubicación</h3>
                  <p className="mt-1 opacity-90">México</p>
                </div>
              </div>

              <a 
                href="https://www.facebook.com/share/1HbHj8LmJE/" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 hover:opacity-80 transition-opacity"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-foreground/10">
                  <Facebook className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Facebook</h3>
                  <p className="mt-1 opacity-90">Angel Flores</p>
                </div>
              </a>
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 flex flex-col justify-center">
            <h3 className="font-serif text-2xl font-bold">
              Solicita una Asesoría Gratuita
            </h3>
            <p className="mt-4 opacity-90">
              Sin compromiso, te ayudo a encontrar el producto ideal para tus necesidades. 
              Escríbeme por WhatsApp y con gusto te atiendo.
            </p>

            <div className="mt-8 space-y-4">
              <Button asChild size="lg" className="w-full gap-2 bg-background hover:bg-background/90 text-primary">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <Phone className="h-5 w-5" />
                  Escribir por WhatsApp
                </a>
              </Button>
              
              <Button asChild size="lg" className="w-full gap-2 bg-background hover:bg-background/90 text-primary">
                <a href="mailto:afloresv672@inbursaasesores.com">
                  <Mail className="h-5 w-5" />
                  Enviar Correo
                </a>
              </Button>
            </div>

            <p className="mt-8 text-sm opacity-75 text-center">
              Tu información está segura y nunca será compartida con terceros.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
