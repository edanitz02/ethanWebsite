"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import Link from "next/link"

const words = ["Coder.", "Composer."]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center section-padding overflow-hidden">
      {/* Decorative background layer */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-8 md:px-24 select-none">
        <span
          className="font-display font-black leading-none"
          style={{
            fontSize: "clamp(12rem, 30vw, 28rem)",
            color: "var(--color-indigo)",
            opacity: 0.04,
          }}
        >
          {"{}"}
        </span>
        <span
          className="font-display font-black leading-none"
          style={{
            fontSize: "clamp(10rem, 25vw, 24rem)",
            color: "var(--color-coral)",
            opacity: 0.05,
          }}
        >
          ♩
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        {/* Eyebrow */}
        <motion.span
          className="font-mono text-sm tracking-widest uppercase block mb-4"
          style={{ color: "var(--color-coral)" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Ethan Danitz
        </motion.span>

        {/* Headline */}
        <h1
          className="font-display font-black text-[var(--color-ink)] leading-none"
          style={{ fontSize: "clamp(3rem, 9vw, 7.5rem)" }}
        >
          {words.map((word, i) => (
            <motion.span
              key={word}
              className="block"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1 + i * 0.15,
                duration: 0.6,
                ease: "easeOut",
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtext */}
        <motion.p
          className="mt-6 text-xl max-w-lg leading-relaxed"
          style={{ color: "var(--color-muted)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease: "easeOut" }}
        >
          CS graduate from Gonzaga. I build software and write music —
          sometimes at the same time.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
        >
          <Button asChild variant="primary">
            <Link href="/projects">See My Work</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/compositions">Hear My Music</Link>
          </Button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: "var(--color-muted)" }}>
          scroll
        </span>
        <motion.div
          className="w-px h-8 rounded-full"
          style={{ backgroundColor: "var(--color-muted)" }}
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  )
}
