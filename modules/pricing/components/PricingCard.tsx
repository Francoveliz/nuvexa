"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface PricingCardProps {
  name: string
  price: string
  description: string
  features: string[]
  popular: boolean
  cta: string
  delay?: number
}

export function PricingCard({ name, price, description, features, popular, cta, delay = 0 }: PricingCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  return (
    <Card
      className={`relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${
        popular ? "border-primary shadow-lg scale-105" : "hover:border-primary/50"
      } ${isVisible ? "animate-slide-up" : "opacity-0"}`}
    >
      {popular && (
        <div className="absolute top-0 left-0 right-0">
          <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground text-center py-2 text-sm font-semibold">
            Más popular
          </div>
        </div>
      )}

      <CardHeader className={`text-center space-y-4 ${popular ? "pt-12" : "pt-6"}`}>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-card-foreground">{name}</h3>
          <div className="space-y-1">
            <div className="text-4xl font-bold text-primary">{price}</div>
            <p className="text-sm text-muted-foreground">Precio fijo del proyecto</p>
          </div>
        </div>
        <p className="text-muted-foreground text-pretty">{description}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-card-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          asChild
          className={`w-full ${popular ? "gradient-primary" : ""}`}
          variant={popular ? "default" : "outline"}
        >
          <Link href="#contacto">{cta}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
