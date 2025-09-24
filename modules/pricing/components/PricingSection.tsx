'use client'
import { SectionTitle } from "@/shared/components/SectionTitle"
import { PricingCard } from "./PricingCard"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "€1,200",
    description: "Perfecto para emprendedores y pequeños negocios que necesitan presencia online",
    features: [
      "Landing page profesional",
      "Diseño responsive",
      "Formulario de contacto",
      "Optimización SEO básica",
      "Hosting incluido (1 año)",
      "2 revisiones incluidas",
    ],
    popular: false,
    cta: "Empezar proyecto",
  },
  {
    name: "Business",
    price: "€2,800",
    description: "Ideal para empresas que buscan una solución completa y escalable",
    features: [
      "Sitio web multi-página",
      "Panel de administración",
      "Integración con CRM",
      "Analytics avanzados",
      "Optimización de velocidad",
      "Soporte prioritario",
      "5 revisiones incluidas",
      "Mantenimiento (3 meses)",
    ],
    popular: true,
    cta: "Más popular",
  },
  {
    name: "Pro",
    price: "€4,500",
    description: "Solución enterprise con funcionalidades avanzadas y soporte completo",
    features: [
      "Aplicación web completa",
      "Base de datos personalizada",
      "API REST integrada",
      "Sistema de usuarios",
      "Pagos online (Stripe)",
      "Dashboard analytics",
      "Revisiones ilimitadas",
      "Soporte 24/7 (6 meses)",
      "Escalabilidad garantizada",
    ],
    popular: false,
    cta: "Contactar",
  },
]

export function PricingSection() {
  return (
    <section id="precios" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Planes que se adaptan a tu negocio"
          subtitle="Elige la opción que mejor se ajuste a tus necesidades y presupuesto"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} delay={index * 0.2} />
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-muted-foreground">¿Necesitas algo específico? Todos nuestros planes son personalizables</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check size={16} className="text-green-500" />
              <span>Sin costos ocultos</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-green-500" />
              <span>Código fuente incluido</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-green-500" />
              <span>Garantía de satisfacción</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
