"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const tiles = [
  {
    href: "/about",
    label: "About",
    description: "Who I am and what drives me",
    eyebrow: "// me",
    accent: "var(--color-indigo)",
    bg: "color-mix(in srgb, var(--color-indigo) 6%, var(--color-cream))",
  },
  {
    href: "/projects",
    label: "Projects",
    description: "Software I've built",
    eyebrow: "// work",
    accent: "var(--color-coral)",
    bg: "color-mix(in srgb, var(--color-coral) 6%, var(--color-cream))",
  },
  {
    href: "/resume",
    label: "Resume",
    description: "My experience & education",
    eyebrow: "// cv",
    accent: "var(--color-amber)",
    bg: "color-mix(in srgb, var(--color-amber) 8%, var(--color-cream))",
  },
  {
    href: "/compositions",
    label: "Compositions",
    description: "Orchestral music I've written",
    eyebrow: "// music",
    accent: "var(--color-indigo-light)",
    bg: "color-mix(in srgb, var(--color-indigo-light) 8%, var(--color-cream))",
  },
]

export function QuickNav() {
  return (
    <section className="section-padding pb-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiles.map((tile, i) => (
          <motion.div
            key={tile.href}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <Link
              href={tile.href}
              className="group block rounded-2xl p-8 h-full transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: tile.bg,
                border: `1px solid color-mix(in srgb, ${tile.accent} 20%, transparent)`,
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 12px 32px color-mix(in srgb, ${tile.accent} 18%, transparent)`
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 1px 3px rgba(0,0,0,0.04)"
              }}
            >
              <span
                className="font-mono text-xs tracking-widest uppercase block mb-3"
                style={{ color: tile.accent }}
              >
                {tile.eyebrow}
              </span>
              <h3
                className="font-display font-black text-2xl text-[var(--color-ink)] mb-2 group-hover:translate-x-1 transition-transform duration-300"
              >
                {tile.label}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {tile.description}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
