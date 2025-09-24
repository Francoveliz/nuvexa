"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { type LucideIcon, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface DemoCardProps {
  icon: LucideIcon
  title: string
  description: string
  image: string
  demoUrl: string
  technologies: string[]
  delay?: number
}

export function DemoCard({ icon: Icon, title, description, image, demoUrl, technologies, delay = 0 }: DemoCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  const imageMap: Record<string, string> = {
    "Dashboard de Analytics": "/modern-analytics-dashboard.png",
    "E-commerce Completo": "/modern-ecommerce-product-grid.png",
    "Landing Page Corporativa": "/professional-corporate-landing-page.jpg",
    "Sistema de Reservas": "/booking-system-with-calendar-interface.jpg",
  }

  const actualImage = imageMap[title] || image

  return (
    <Card
      className={`group overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
        isVisible ? "animate-slide-up" : "opacity-0"
      }`}
    >
      <div className="relative overflow-hidden">
        <Image
          src={actualImage || "/placeholder.svg"}
          alt={title}
          width={400}
          height={300}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 left-4">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon className="text-primary-foreground" size={20} />
          </div>
        </div>
      </div>

      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-pretty">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <Button asChild className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <Link href={demoUrl} className="flex items-center gap-2">
            Ver demo
            <ExternalLink size={16} />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
