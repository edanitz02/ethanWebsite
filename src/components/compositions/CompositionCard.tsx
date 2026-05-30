import { AudioPlayer } from "./AudioPlayer"
import { Button } from "@/components/ui/Button"
import type { Composition } from "@/data/compositions"

export function CompositionCard({ composition }: { composition: Composition }) {
  return (
    <article
      className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 py-10"
      style={{
        borderBottom: "1px solid color-mix(in srgb, var(--color-ink) 10%, transparent)",
      }}
    >
      {/* Left: text */}
      <div className="min-w-0">
        <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
          <h3 className="font-display font-bold text-2xl text-[var(--color-ink)]">
            {composition.title}
          </h3>
          <span className="font-mono text-sm text-[var(--color-muted)]">
            {composition.year}
            {composition.duration && ` · ${composition.duration}`}
          </span>
        </div>

        <p
          className="font-medium text-sm mt-1"
          style={{ color: "var(--color-coral)" }}
        >
          {composition.instrumentation}
        </p>

        <p className="text-[var(--color-muted)] mt-3 leading-relaxed max-w-prose text-sm">
          {composition.description}
        </p>

        {composition.premiereInfo && (
          <p className="text-xs text-[var(--color-muted)] mt-2 italic opacity-70">
            {composition.premiereInfo}
          </p>
        )}
      </div>

      {/* Right: controls */}
      <div className="flex flex-row md:flex-col gap-3 items-start md:items-end shrink-0">
        {composition.audioUrl && (
          <AudioPlayer src={composition.audioUrl} title={composition.title} />
        )}
        {composition.scoreUrl && (
          <Button asChild variant="coral" className="whitespace-nowrap text-xs px-4 py-2">
            <a href={composition.scoreUrl} download>
              Download Score (PDF)
            </a>
          </Button>
        )}
      </div>
    </article>
  )
}
