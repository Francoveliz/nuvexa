import type React from "react"
export interface HeroStats {
  value: string
  label: string
}

export interface ProjectStatus {
  task: string
  icon: React.ComponentType
  status: "completed" | "in-progress" | "pending"
}
