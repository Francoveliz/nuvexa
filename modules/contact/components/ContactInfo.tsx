'use client'
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, Clock, MapPin } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* WhatsApp CTA */}
      <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
        <CardContent className="p-6 text-center space-y-4">
          <MessageCircle className="text-green-600 mx-auto" size={32} />
          <div>
            <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
              ¿Prefieres hablar directamente?
            </h3>
            <p className="text-green-700 dark:text-green-300 text-sm">
              Chatea con nosotros por WhatsApp para una respuesta inmediata
            </p>
          </div>
          <Button asChild className="bg-green-600 hover:bg-green-700 text-white">
            <Link href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} className="mr-2" />
              Abrir WhatsApp
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Contact details */}
      <Card>
        <CardContent className="p-6 space-y-6">
          <h3 className="text-lg font-semibold text-card-foreground">Otras formas de contacto</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="text-primary mt-1" size={20} />
              <div>
                <div className="font-medium text-card-foreground">Email</div>
                <Link
                  href="mailto:hola@nuvexa.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  hola@nuvexa.com
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="text-primary mt-1" size={20} />
              <div>
                <div className="font-medium text-card-foreground">Horario de atención</div>
                <div className="text-muted-foreground text-sm">Lunes a Viernes: 9:00 - 18:00 (CET)</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="text-primary mt-1" size={20} />
              <div>
                <div className="font-medium text-card-foreground">Ubicación</div>
                <div className="text-muted-foreground text-sm">
                  Trabajamos remotamente
                  <br />
                  Clientes en toda Europa
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Process info */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-card-foreground">¿Qué pasa después?</h3>

          <div className="space-y-3 text-sm">
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <div className="font-medium text-card-foreground">Consulta inicial</div>
                <div className="text-muted-foreground">Analizamos tu proyecto y necesidades</div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <div className="font-medium text-card-foreground">Propuesta personalizada</div>
                <div className="text-muted-foreground">Te enviamos un plan detallado y presupuesto</div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <div className="font-medium text-card-foreground">Desarrollo</div>
                <div className="text-muted-foreground">Comenzamos a trabajar en tu proyecto</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
