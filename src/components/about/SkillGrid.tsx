const skills = {
  Languages: ["TypeScript", "Python", "Java", "C", "SQL"],
  Frameworks: ["React", "Next.js", "Node.js", "FastAPI"],
  Tools: ["Git", "Docker", "PostgreSQL", "Linux", "VS Code"],
}

export function SkillGrid() {
  return (
    <div className="mb-20">
      <h3
        className="font-display font-black text-2xl mb-6"
        style={{ color: "var(--color-ink)" }}
      >
        Skills
      </h3>
      <div className="space-y-5">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <span
              className="font-mono text-xs tracking-widest uppercase block mb-3"
              style={{ color: "var(--color-muted)" }}
            >
              {category}
            </span>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-sm px-3 py-1.5 rounded-full transition-colors"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--color-indigo) 8%, white)",
                    border: "1px solid color-mix(in srgb, var(--color-indigo) 18%, transparent)",
                    color: "var(--color-ink)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
