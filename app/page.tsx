import { HeroSection } from "@/modules/hero/components/HeroSection"
import { BenefitsSection } from "@/modules/benefits/components/BenefitsSection"
import { DemosSection } from "@/modules/demos/components/DemosSection"
import { PricingSection } from "@/modules/pricing/components/PricingSection"
import { FAQSection } from "@/modules/faq/components/FAQSection"
import { TestimonialsSection } from "@/modules/testimonials/components/TestimonialsSection"
import { ContactSection } from "@/modules/contact/components/ContactSection"
import { Header } from "@/shared/components/Header"
import { Footer } from "@/shared/components/Footer"
import { ScrollToTop } from "@/shared/components/ScrollToTop"

export default function HomePage() {
  return (
    <main className="min-h-screen pt-16">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <DemosSection />
      <PricingSection />
      <FAQSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
