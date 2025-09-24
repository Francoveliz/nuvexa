'use client'
import { SectionTitle } from "@/shared/components/SectionTitle"
import { TestimonialCard } from "./TestimonialCard"

const testimonials = [
  {
    name: "María González",
    role: "CEO, TechStart",
    company: "TechStart",
    content:
      "Nuvexa transformó completamente nuestra presencia online. En solo una semana teníamos una plataforma que superó todas nuestras expectativas. El equipo es increíblemente profesional.",
    avatar: "/professional-woman-ceo.png",
    rating: 5,
  },
  {
    name: "Carlos Ruiz",
    role: "Fundador",
    company: "EcoShop",
    content:
      "Necesitábamos un e-commerce rápido y escalable. Nuvexa no solo cumplió los plazos, sino que nos entregó una solución que ha aumentado nuestras ventas un 300%.",
    avatar: "/professional-man-founder.png",
    rating: 5,
  },
  {
    name: "Ana Martín",
    role: "Directora de Marketing",
    company: "Wellness Center",
    content:
      "El sistema de reservas que desarrollaron es exactamente lo que necesitábamos. Nuestros clientes pueden reservar citas fácilmente y nosotros gestionamos todo desde un panel intuitivo.",
    avatar: "/professional-woman-marketing-director.jpg",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Lo que dicen nuestros clientes"
          subtitle="La satisfacción de nuestros clientes es nuestra mejor carta de presentación"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} {...testimonial} delay={index * 0.2} />
          ))}
        </div>
      </div>
    </section>
  )
}
