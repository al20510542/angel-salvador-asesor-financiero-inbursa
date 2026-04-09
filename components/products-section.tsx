import { Heart, Stethoscope, PiggyBank, Car, Bike, CreditCard, Wallet, Building } from "lucide-react"

const products = [
  {
    icon: Heart,
    title: "Seguros de Vida",
    description: "Protege el futuro de tu familia con coberturas completas y flexibles",
    color: "bg-red-500/10 text-red-600"
  },
  {
    icon: Stethoscope,
    title: "Membresías VRIM",
    description: "Acceso a servicios médicos de calidad para ti y tu familia",
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    icon: PiggyBank,
    title: "Retiro Activo",
    description: "Planifica tu retiro y asegura tu tranquilidad financiera futura",
    color: "bg-amber-500/10 text-amber-600"
  },
  {
    icon: Car,
    title: "Seguros de Auto",
    description: "Protección completa para tu vehículo con las mejores coberturas",
    color: "bg-emerald-500/10 text-emerald-600"
  },
  {
    icon: Bike,
    title: "Seguros de Moto",
    description: "Circula con tranquilidad sabiendo que estás protegido",
    color: "bg-orange-500/10 text-orange-600"
  },
  {
    icon: CreditCard,
    title: "Terminal Punto de Venta",
    description: "Soluciones para tu negocio con las mejores comisiones del mercado",
    color: "bg-indigo-500/10 text-indigo-600"
  },
  {
    icon: Wallet,
    title: "Portabilidad de Nómina",
    description: "Recibe tu salario con beneficios exclusivos de Inbursa",
    color: "bg-teal-500/10 text-teal-600"
  },
  {
    icon: Building,
    title: "Apertura de Cuentas",
    description: "Cuentas bancarias con beneficios y sin comisiones ocultas",
    color: "bg-cyan-500/10 text-cyan-600"
  }
]

export function ProductsSection() {
  return (
    <section id="productos" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-accent font-medium">Nuestros Productos</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Soluciones Financieras a tu Medida
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Descubre la amplia gama de productos que Inbursa tiene para ti y tu familia
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.title}
              className="group relative bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${product.color}`}>
                <product.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary transition-colors">
                {product.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
