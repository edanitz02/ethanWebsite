const interests = [
  {
    icon: "⚙️",
    label: "Systems & Algorithms",
    description: "The beauty of efficient, principled design.",
    span: "col-span-1",
    accent: "var(--color-indigo)",
  },
  {
    icon: "🎼",
    label: "Orchestral Composition",
    description: "Writing for large ensembles — structure and chaos in tension.",
    span: "col-span-1 md:col-span-2",
    accent: "var(--color-coral)",
  },
  {
    icon: "🌐",
    label: "Web & Open Source",
    description: "Building in public, sharing the work.",
    span: "col-span-1 md:col-span-2",
    accent: "var(--color-indigo-light)",
  },
  {
    icon: "🎻",
    label: "Music Notation",
    description: "Engraving and the craft of score preparation.",
    span: "col-span-1",
    accent: "var(--color-amber)",
  },
  {
    icon: "🔬",
    label: "CS Research",
    description: "Curious about what's just beyond the frontier.",
    span: "col-span-1",
    accent: "var(--color-indigo)",
  },
]

export function InterestsBento() {
  return (
    <div className="mb-20">
      <h3
        className="font-display font-black text-2xl mb-6"
        style={{ color: "var(--color-ink)" }}
      >
        Interests
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {interests.map(({ icon, label, description, span, accent }) => (
          <div
            key={label}
            className={`${span} rounded-2xl p-6`}
            style={{
              backgroundColor: `color-mix(in srgb, ${accent} 7%, white)`,
              border: `1px solid color-mix(in srgb, ${accent} 16%, transparent)`,
            }}
          >
            <span className="text-3xl block mb-3">{icon}</span>
            <h4
              className="font-display font-bold text-base mb-1"
              style={{ color: "var(--color-ink)" }}
            >
              {label}
            </h4>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
