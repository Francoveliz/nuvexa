"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
  delay?: number
}

export function TestimonialCard({ name, role, company, content, avatar, rating, delay = 0 }: TestimonialCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [delay])

  const avatarMap: Record<string, string> = {
    "María González": "/professional-woman-ceo.png",
    "Carlos Ruiz": "/professional-man-founder.png",
    "Ana Martín": "/professional-woman-marketing-director.jpg",
  }

  const actualAvatar = avatarMap[name] || avatar

  return (
    <Card
      className={`relative overflow-hidden hover:shadow-lg transition-all duration-500 hover:-translate-y-1 ${
        isVisible ? "animate-slide-up" : "opacity-0"
      }`}
    >
      <CardContent className="p-6 space-y-4">
        {/* Quote icon */}
        <div className="flex justify-between items-start">
          <Quote className="text-primary/20" size={32} />
          <div className="flex gap-1">
            {[...Array(rating)].map((_, i) => (
              <Star key={i} className="text-yellow-500 fill-current" size={16} />
            ))}
          </div>
        </div>

        {/* Content */}
        <blockquote className="text-card-foreground text-pretty italic">"{content}"</blockquote>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          <Image
            src={actualAvatar || "/placeholder.svg"}
            alt={name}
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
          <div>
            <div className="font-semibold text-card-foreground">{name}</div>
            <div className="text-sm text-muted-foreground">
              {role} • {company}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
