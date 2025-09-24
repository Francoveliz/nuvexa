"use client"

import type React from "react"

import { useIntersectionObserver } from "@/shared/hooks/useIntersectionObserver"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  animation?: "slide-up" | "slide-in-left" | "slide-in-right" | "fade-in" | "scale-in"
  delay?: number
}

export function AnimatedSection({ children, className, animation = "slide-up", delay = 0 }: AnimatedSectionProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    triggerOnce: true,
  })

  const animationClasses = {
    "slide-up": "animate-slide-up",
    "slide-in-left": "animate-slide-in-left",
    "slide-in-right": "animate-slide-in-right",
    "fade-in": "animate-fade-in",
    "scale-in": "animate-scale-in",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isIntersecting ? animationClasses[animation] : "opacity-0 translate-y-8",
        className,
      )}
      style={{
        animationDelay: isIntersecting ? `${delay}ms` : "0ms",
      }}
    >
      {children}
    </div>
  )
}
