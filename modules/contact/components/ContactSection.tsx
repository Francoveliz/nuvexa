'use client'
import { SectionTitle } from "@/shared/components/SectionTitle"
import { ContactForm } from "./ContactForm"
import { ContactInfo } from "./ContactInfo"

export function ContactSection() {
  return (
    <section id="contacto" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="¿Listo para empezar tu proyecto?"
          subtitle="Cuéntanos sobre tu idea y te ayudaremos a hacerla realidad"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </section>
  )
}
