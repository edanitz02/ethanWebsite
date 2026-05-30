import Image from "next/image"

export function Bio() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-12 md:gap-16 items-start mb-20">
      {/* Headshot with offset border effect */}
      <div className="relative w-48 md:w-full mx-auto md:mx-0 shrink-0">
        {/* Coral offset border — positioned behind */}
        <div
          className="absolute inset-0 rounded-2xl translate-x-3 translate-y-3"
          style={{ backgroundColor: "var(--color-coral)", opacity: 0.25 }}
        />
        <div
          className="relative rounded-2xl overflow-hidden aspect-square"
          style={{ border: "3px solid var(--color-indigo)" }}
        >
          {/* Replace /assets/images/headshot.jpg with your photo */}
          <div
            className="w-full h-full flex items-center justify-center font-display font-black text-6xl"
            style={{
              background: `linear-gradient(135deg, var(--color-indigo-light), var(--color-indigo))`,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            ED
          </div>
          {/* Uncomment when you add a headshot: */}
          {/* <Image src="/assets/images/headshot.jpg" alt="Ethan Danitz" fill className="object-cover" /> */}
        </div>
      </div>

      {/* Bio text */}
      <div className="space-y-4 text-[var(--color-muted)] leading-relaxed">
        <p>
          Hey — I&apos;m Ethan. I just graduated from{" "}
          <strong className="text-[var(--color-ink)] font-semibold">Gonzaga University</strong> with
          a degree in Computer Science, and I have a slightly unusual double life: I write software
          and I write music.
        </p>
        <p>
          On the engineering side, I&apos;m drawn to{" "}
          <strong className="text-[var(--color-ink)] font-semibold">
            [your interest here — e.g., systems programming, distributed systems, web development]
          </strong>
          . I care about building things that are fast, well-structured, and worth using.
        </p>
        <p>
          On the music side, I compose orchestral and chamber works. There&apos;s more overlap
          between the two than people expect — both are fundamentally about structure, abstraction,
          and the careful management of complexity.
        </p>
        <p>
          I&apos;m currently looking for my first full-time role. If something in my{" "}
          <a
            href="/projects"
            className="text-[var(--color-indigo)] hover:underline font-medium"
          >
            projects
          </a>{" "}
          or{" "}
          <a
            href="/compositions"
            className="text-[var(--color-coral)] hover:underline font-medium"
          >
            compositions
          </a>{" "}
          catches your eye, I&apos;d love to talk.
        </p>
      </div>
    </div>
  )
}
