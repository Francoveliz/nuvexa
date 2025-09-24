"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Smartphone, Zap, TrendingUp } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative screen-minus-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted py-6 lg:py-12 lg:pb-32">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`space-y-8 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
                Tu web o aplicación lista en
                tiempo récord
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl">
                En Nuvexa desarrollamos sitios y aplicaciones web personalizadas, rápidas y fáciles de usar, para que te
                concentres en lo que importa: <strong className="text-foreground">tus clientes</strong>.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="gradient-primary text-lg px-8 py-6 animate-pulse-glow">
                <Link href="#contacto" className="flex items-center gap-2">
                  Hablemos de tu proyecto
                  <ArrowRight size={20} />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                <Link href="#demos">Ver demos</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">48h</div>
                <div className="text-sm text-muted-foreground">Entrega mínima</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Responsive</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Soporte</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">∞</div>
                <div className="text-sm text-muted-foreground">Escalabilidad</div>
              </div>
            </div>
          </div>

          {/* Visual Elements */}
          <div
            className={`relative ${isVisible ? "animate-slide-up" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl glass-effect">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-card-foreground">Proyecto en desarrollo</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm text-muted-foreground">En vivo</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Code className="text-primary" size={20} />
                      <span className="text-card-foreground">Desarrollo frontend</span>
                      <div className="ml-auto text-green-500 font-semibold">✓</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Smartphone className="text-primary" size={20} />
                      <span className="text-card-foreground">Optimización móvil</span>
                      <div className="ml-auto text-green-500 font-semibold">✓</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Zap className="text-primary" size={20} />
                      <span className="text-card-foreground">Optimización velocidad</span>
                      <div className="ml-auto text-yellow-500 font-semibold">⏳</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <TrendingUp className="text-primary" size={20} />
                      <span className="text-card-foreground">SEO y analytics</span>
                      <div className="ml-auto text-muted-foreground">⏸</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Progreso total</span>
                      <span className="text-sm font-semibold text-primary">75%</span>
                    </div>
                    <div className="mt-2 w-full bg-muted rounded-full h-2">
                      <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full w-3/4 transition-all duration-1000" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-3 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center animate-float shadow-lg">
                <Code className="text-primary-foreground" size={16} />
              </div>

              <div
                className="absolute -bottom-4 -left-3 w-12 h-12 bg-accent rounded-xl flex items-center justify-center animate-float shadow-lg"
                style={{ animationDelay: "1s" }}
              >
                <Zap className="text-accent-foreground" size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
