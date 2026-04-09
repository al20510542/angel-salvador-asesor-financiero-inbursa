import { Award, Users, Target, Phone, Mail, Facebook, MapPin, BadgeCheck } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Asesor Certificado",
    description: "Capacitación constante para brindarte las mejores soluciones financieras"
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description: "Cada cliente es único, entiendo tus necesidades específicas"
  },
  {
    icon: Target,
    title: "Soluciones a tu Medida",
    description: "Productos diseñados para diferentes etapas de tu vida"
  }
]

export function AboutSection() {
  return (
    <section className="py-24 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-2xl text-[#0033A0] font-semibold">Tu Asesor de Confianza</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Ing. Ángel Salvador Flores Vargas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Asesor Financiero Inbursa
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-primary shrink-0" />
              Clave de Asesor: 322672
            </span>

            <span className="hidden sm:block">|</span>

            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              11 Avenida Norte #56 A, Col. Centro, Tapachula, Chiapas, CP 30700
            </span>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center p-8 rounded-2xl bg-background border border-border hover:shadow-lg transition-shadow">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 mx-auto">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-6 font-semibold text-lg text-foreground">{feature.title}</h3>
              <p className="mt-3 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-primary/5 rounded-2xl border border-primary/10">
          <h4 className="font-semibold text-lg text-foreground text-center mb-6">
            Datos de Contacto
          </h4>
          <div className="flex flex-wrap justify-center gap-8">
            <div 
              className="flex items-center gap-3 text-muted-foreground"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <span>962 269 1139</span>
            </div>

            <div 
              className="flex items-center gap-3 text-muted-foreground"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <span>afloresv672@inbursaasesores.com</span>
            </div>
            <a 
              href="https://www.facebook.com/share/1HbHj8LmJE/" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Facebook className="h-5 w-5 text-primary" />
              </div>
              <span>Angel Flores</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
