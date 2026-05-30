"use client"

import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"
import type { ComponentPropsWithoutRef } from "react"

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "outline" | "coral"
  asChild?: boolean
}

export function Button({
  variant = "primary",
  asChild = false,
  className,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer",
        variant === "primary" && [
          "bg-[var(--color-indigo)] text-white",
          "hover:bg-[var(--color-indigo-dark)] hover:scale-[1.03]",
        ],
        variant === "outline" && [
          "border-2 border-[var(--color-ink)] text-[var(--color-ink)]",
          "hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)]",
        ],
        variant === "coral" && [
          "bg-[var(--color-coral)] text-white",
          "hover:bg-[var(--color-coral-dark)] hover:scale-[1.03]",
        ],
        className
      )}
      {...props}
    />
  )
}
