"use client"

import { useState, useEffect } from "react"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface BenefitCardProps {
  icon: LucideIcon
  title: string
  description: string
  color: string
  delay?: number
}

export function BenefitCard({ icon: Icon, title, description, color, delay = 0 }: BenefitCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  return (
    <Card
      className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 ${
        isVisible ? "animate-slide-up" : "opacity-0"
      }`}
    >
      <CardContent className="p-6 text-center space-y-4">
        <div
          className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className={`${color} group-hover:animate-pulse`} size={32} />
        </div>

        <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>

        <p className="text-muted-foreground text-pretty">{description}</p>
      </CardContent>
    </Card>
  )
}
