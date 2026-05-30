"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/compositions", label: "Compositions" },
]

export function Nav() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-cream) 80%, transparent)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid color-mix(in srgb, var(--color-ink) 8%, transparent)",
        }}
      >
        {/* Monogram */}
        <Link
          href="/"
          className="font-display font-black text-xl tracking-tight"
          style={{ color: "var(--color-indigo)" }}
        >
          ED
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "text-sm font-medium transition-colors relative pb-0.5",
                pathname === href
                  ? "text-[var(--color-ink)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              )}
            >
              {label}
              {pathname === href && (
                <span
                  className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full"
                  style={{ backgroundColor: "var(--color-coral)" }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-0.5 bg-[var(--color-ink)] rounded" />
          <span className="block w-6 h-0.5 bg-[var(--color-ink)] rounded" />
          <span className="block w-4 h-0.5 bg-[var(--color-ink)] rounded" />
        </button>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-center items-start px-10"
          style={{ backgroundColor: "var(--color-ink)" }}
        >
          <button
            className="absolute top-5 right-6 text-[var(--color-cream)] text-3xl"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
          <Link
            href="/"
            className="font-display font-black text-2xl mb-12"
            style={{ color: "var(--color-indigo)" }}
            onClick={() => setMobileOpen(false)}
          >
            ED
          </Link>
          <nav className="flex flex-col gap-6">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-display font-black text-5xl leading-none transition-colors"
                style={{
                  color:
                    pathname === href
                      ? "var(--color-coral)"
                      : "var(--color-cream)",
                }}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
