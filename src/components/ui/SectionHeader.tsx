import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow: string
  children: React.ReactNode
  className?: string
  light?: boolean
}

export function SectionHeader({ eyebrow, children, className, light = false }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", className)}>
      <span
        className="font-mono text-sm tracking-widest uppercase"
        style={{ color: "var(--color-coral)" }}
      >
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-1 text-5xl font-black font-display leading-tight",
          light ? "text-[var(--color-cream)]" : "text-[var(--color-ink)]"
        )}
      >
        {children}
      </h2>
    </div>
  )
}
