import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Phone, CheckCircle } from "lucide-react"

const seguros = [
  {
    id: "vida",
    title: "Seguros de Vida",
    description: "Nadie sabe qué pasará mañana. Un seguro de vida garantiza que tu familia mantenga su calidad de vida si llegas a faltar. No dejes su futuro al azar, protégelos hoy con coberturas flexibles que se adaptan a tu presupuesto.",
    image: "/images/seguro-vida.png",
    features: [
      "Cobertura por fallecimiento",
      "Invalidez total y permanente",
      "Enfermedades graves",
      "Gastos funerarios",
      "Protección económica para tu familia"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Seguros de Vida"
  },
  {
    id: "vrim",
    title: "Membresías VRIM",
    description: "Una emergencia médica puede llegar sin avisar y los gastos pueden ser devastadores. Con VRIM, tienes acceso a consultas ilimitadas y atención especializada. No esperes a enfermarte para cuidar tu salud.",
    image: "/images/vrim-medico.jpg",
    features: [
      "Seguro por muerte accidental",
      "Red de especialistas",
      "Servicio de ambulancia",
      "Estudios de laboratorio",
      "Servicio funerario completo"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Membresías VRIM"
  },
  {
    id: "retiro",
    title: "Retiro Activo",
    description: "El tiempo pasa más rápido de lo que crees. Si no planificas tu retiro hoy, podrías depender de otros mañana. Empieza a construir tu tranquilidad financiera ahora con aportaciones que se ajustan a ti y obtén beneficios fiscales mientras aseguras tu futuro.",
    image: "/images/retiro-activo.jpg",
    features: [
      "Aportaciones flexibles",
      "Rendimientos competitivos",
      "Beneficios fiscales",
      "Seguro de vida incluido",
      "Ahorro protegido contra inflación"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Retiro Activo"
  },
  {
    id: "auto",
    title: "Seguros de Auto",
    description: "Cada día en las calles hay miles de accidentes. Un choque, un robo o un percance pueden costarte desde tu tranquilidad hasta tu patrimonio. No manejes sin protección, asegura tu auto y circula con la confianza de estar respaldado.",
    image: "/images/seguro-auto.jpg",
    features: [
      "Cobertura amplia",
      "Responsabilidad civil",
      "Robo total",
      "Daños materiales",
      "Asistencia vial 24/7"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Seguros de Auto"
  },
  {
    id: "moto",
    title: "Seguros de Moto",
    description: "Las motos son más vulnerables en la calle. Un accidente puede dejarte con gastos enormes o sin tu vehículo. Protege tu inversión y a ti mismo con un seguro que te cubre ante accidentes, robos y te brinda asistencia cuando más lo necesitas.",
    image: "/images/seguro-moto.jpg",
    features: [
      "Responsabilidad civil",
      "Robo total",
      "Gastos médicos",
      "Daños materiales",
      "Asistencia en carretera"
    ],
    whatsappMessage: "Hola Ángel, me interesa información sobre Seguros de Moto"
  }
]

export function SegurosSection() {
  return (
    <section id="seguros" className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-2xl text-accent font-semibold">Seguros</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Seguros y Membresías
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Protege lo que más importa con nuestras soluciones de seguros diseñadas para ti
          </p>
        </div>

        <div className="space-y-24">
          {seguros.map((seguro, index) => (
            <section
              key={seguro.id}
              id={seguro.id}
              className="scroll-mt-24"
            >
              <div
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Imagen */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="aspect-[4/3] relative overflow-hidden rounded-2xl shadow-lg">
                    <Image
                      src={seguro.image}
                      alt={seguro.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Contenido */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                    {seguro.title}
                  </h3>

                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    {seguro.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {seguro.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    size="lg"
                    className="mt-8 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <a
                      href={`https://wa.me/529622691139?text=${encodeURIComponent(seguro.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Phone className="h-5 w-5" />
                      Solicitar Información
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
