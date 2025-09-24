'use client'

import { SectionTitle } from "@/shared/components/SectionTitle"
import { DemoCard } from "./DemoCard"
import { BarChart3, ShoppingCart, Globe, Calendar } from "lucide-react"

const demos = [
  {
    icon: BarChart3,
    title: "Dashboard de Analytics",
    description: "Panel de control completo con métricas en tiempo real, gráficos interactivos y reportes detallados.",
    image: "/modern-analytics-dashboard.png",
    demoUrl: "#",
    technologies: ["React", "Chart.js", "API REST"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Completo",
    description: "Tienda online con carrito, checkout, gestión de productos y panel de administración.",
    image: "/modern-ecommerce-product-grid.png",
    demoUrl: "#",
    technologies: ["Next.js", "Stripe", "Database"],
  },
  {
    icon: Globe,
    title: "Landing Page Corporativa",
    description: "Sitio web profesional optimizado para conversiones con formularios y integración CRM.",
    image: "/professional-corporate-landing-page.jpg",
    demoUrl: "#",
    technologies: ["Next.js", "Tailwind", "SEO"],
  },
  {
    icon: Calendar,
    title: "Sistema de Reservas",
    description: "Plataforma de gestión de citas con calendario interactivo y notificaciones automáticas.",
    image: "/booking-system-with-calendar-interface.jpg",
    demoUrl: "#",
    technologies: ["React", "Calendar API", "Notifications"],
  },
]

export function DemosSection() {
  return (
    <section id="demos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Nuestros proyectos"
          subtitle="Explora ejemplos reales de lo que podemos crear para tu negocio"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {demos.map((demo, index) => (
            <DemoCard key={demo.title} {...demo} delay={index * 0.2} />
          ))}
        </div>
      </div>
    </section>
  )
}
