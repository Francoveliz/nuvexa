'use client'
import { SectionTitle } from "@/shared/components/SectionTitle"
import { BenefitCard } from "./BenefitCard"
import { Zap, Target, Smartphone, TrendingUp } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Velocidad",
    description: "Desarrollo ágil con entrega en tiempo récord. Tu proyecto estará listo cuando lo necesites.",
    color: "text-yellow-500",
  },
  {
    icon: Target,
    title: "A medida",
    description: "Cada proyecto es único. Desarrollamos soluciones personalizadas para tus necesidades específicas.",
    color: "text-blue-500",
  },
  {
    icon: Smartphone,
    title: "Responsive",
    description: "Diseño adaptativo que funciona perfectamente en móviles, tablets y escritorio.",
    color: "text-green-500",
  },
  {
    icon: TrendingUp,
    title: "Escalable",
    description: "Arquitectura preparada para crecer. Tu aplicación evolucionará junto con tu negocio.",
    color: "text-purple-500",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="¿Por qué elegir Nuvexa?"
          subtitle="Combinamos velocidad, calidad y experiencia para entregar exactamente lo que tu negocio necesita"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard key={benefit.title} {...benefit} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
