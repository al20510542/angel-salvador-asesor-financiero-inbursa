import { Button } from "@/components/ui/button"
import { Phone, Mail, Shield } from "lucide-react"

export function HeroSection() {
  const whatsappLink = "https://wa.me/529622691139?text=Hola%20Ángel,%20me%20gustaría%20obtener%20más%20información%20sobre%20los%20productos%20de%20Inbursa"

  return (
    <section id="inicio" className="relative min-h-[70vh] flex items-center pt-20 bg-primary">
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Shield className="text-[#39FF14]" size={28} strokeWidth={3} />
            <span className="text-2xl text-[#39FF14] font-semibold">
              Asesor Certificado Inbursa
            </span>
          </div>
          
          <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
            Protege lo que más importa con un asesor de confianza
          </h1>
          
          <p className="mt-6 text-lg leading-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Soy <strong>Ángel Salvador Flores Vargas</strong>, tu asesor financiero personal en Inbursa. 
            Te ayudo a encontrar las mejores soluciones para proteger a tu familia, tu patrimonio y tu futuro.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Phone className="h-5 w-5" />
                Contáctame por WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground">
              <a href="mailto:afloresv672@inbursaasesores.com">
                <Mail className="h-5 w-5" />
                afloresv672@inbursaasesores.com
              </a>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 max-w-md mx-auto">
            <div className="text-center">
              <p className="text-2xl text-[#39FF14] font-semibold">100%</p>
              <p className="text-sm text-primary-foreground/80">Atención Personalizada</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-[#39FF14] font-semibold">24/7</p>
              <p className="text-sm text-primary-foreground/80">Soporte Disponible</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
