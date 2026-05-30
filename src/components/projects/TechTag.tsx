import { cn } from "@/lib/utils"

export function TechTag({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-xs px-2.5 py-1 rounded-full",
        className
      )}
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-ink) 6%, transparent)",
        color: "var(--color-ink)",
      }}
    >
      {children}
    </span>
  )
}
