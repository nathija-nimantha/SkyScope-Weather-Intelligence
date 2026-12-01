import type { LucideIcon } from "lucide-react"
import type React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article"
}

export function GlassCard({ as: Tag = "section", className, children, ...props }: GlassCardProps) {
  return (
    <Tag className={cn("glass rounded-3xl p-5", className)} {...props}>
      {children}
    </Tag>
  )
}

export function CardLabel({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="tile-label flex items-center gap-1.5">
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {children}
    </h2>
  )
}
