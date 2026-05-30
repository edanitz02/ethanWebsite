import { SectionHeader } from "@/components/ui/SectionHeader"
import { CompositionCard } from "@/components/compositions/CompositionCard"
import { compositions } from "@/data/compositions"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Compositions",
  description: "Orchestral compositions by Ethan Danitz.",
}

export default function CompositionsPage() {
  return (
    <div className="section-padding py-20">
      <SectionHeader eyebrow="// music">Compositions</SectionHeader>

      <p className="text-[var(--color-muted)] max-w-xl mb-6 -mt-6">
        Orchestral and chamber music I&apos;ve written. Listen to recordings and download scores below.
      </p>

      <div>
        {compositions.map((composition) => (
          <CompositionCard key={composition.id} composition={composition} />
        ))}
      </div>
    </div>
  )
}
