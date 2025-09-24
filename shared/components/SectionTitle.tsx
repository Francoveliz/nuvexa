import { cn } from "@/lib/utils"

interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
  centered?: boolean
}

export function SectionTitle({ title, subtitle, className, centered = true }: SectionTitleProps) {
  return (
    <div className={cn("space-y-4", centered && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">{title}</h2>
      {subtitle && <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">{subtitle}</p>}
    </div>
  )
}
