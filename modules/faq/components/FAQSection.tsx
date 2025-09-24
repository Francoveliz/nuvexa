'use client'
import { SectionTitle } from "@/shared/components/SectionTitle"
import { FAQAccordion } from "./FAQAccordion"

const faqs = [
  {
    question: "¿Cuánto tiempo toma desarrollar mi proyecto?",
    answer:
      "Los tiempos varían según la complejidad: Landing pages simples en 48-72h, sitios web completos en 1-2 semanas, y aplicaciones web en 2-4 semanas. Siempre acordamos plazos realistas antes de comenzar.",
  },
  {
    question: "¿Qué incluye el precio del proyecto?",
    answer:
      "Nuestros precios incluyen diseño, desarrollo, optimización, hosting del primer año, y las revisiones especificadas en cada plan. No hay costos ocultos ni sorpresas.",
  },
  {
    question: "¿Puedo hacer cambios durante el desarrollo?",
    answer:
      "Sí, cada plan incluye un número específico de revisiones. Cambios adicionales se pueden realizar con un costo extra que acordamos previamente.",
  },
  {
    question: "¿Necesito conocimientos técnicos para gestionar mi sitio?",
    answer:
      "No. Desarrollamos interfaces intuitivas y proporcionamos capacitación básica. Para sitios complejos, incluimos un panel de administración fácil de usar.",
  },
  {
    question: "¿Qué pasa después de la entrega?",
    answer:
      "Entregamos el código fuente completo, documentación, y según el plan elegido, incluimos períodos de soporte y mantenimiento. Siempre estamos disponibles para futuras mejoras.",
  },
  {
    question: "¿Trabajan con empresas de otros países?",
    answer:
      "Sí, trabajamos con clientes internacionales. Nos adaptamos a diferentes zonas horarias y ofrecemos comunicación en español e inglés.",
  },
]

const objections = [
  {
    title: "¿Presupuesto limitado?",
    description:
      "Ofrecemos planes flexibles y opciones de pago. Podemos adaptar el alcance del proyecto a tu presupuesto.",
  },
  {
    title: "¿No sabes qué necesitas?",
    description: "Te ayudamos a definir los requisitos. Comenzamos con una consulta gratuita para entender tu negocio.",
  },
  {
    title: "¿Ya tienes una web?",
    description: "Podemos mejorar tu sitio actual, migrarlo a tecnologías modernas o crear uno completamente nuevo.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Preguntas frecuentes"
          subtitle="Resolvemos las dudas más comunes sobre nuestros servicios"
        />

        <div className="mt-16 max-w-3xl mx-auto">
          <FAQAccordion faqs={faqs} />
        </div>

        {/* Objections section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">¿Aún con dudas?</h3>
            <p className="text-muted-foreground">Entendemos tus preocupaciones. Aquí tienes algunas respuestas:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {objections.map((objection, index) => (
              <div
                key={objection.title}
                className="text-center space-y-3 p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <h4 className="text-lg font-semibold text-card-foreground">{objection.title}</h4>
                <p className="text-muted-foreground text-pretty">{objection.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
