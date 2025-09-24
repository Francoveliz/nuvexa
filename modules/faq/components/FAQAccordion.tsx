"use client"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface FAQ {
  question: string
  answer: string
}

interface FAQAccordionProps {
  faqs: FAQ[]
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  return (
    <Accordion type="single" collapsible className="space-y-4">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6 bg-card">
          <AccordionTrigger className="text-left hover:no-underline py-6">
            <span className="text-card-foreground font-semibold text-pretty">{faq.question}</span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-muted-foreground text-pretty">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
