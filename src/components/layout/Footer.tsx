import Link from "next/link"

export function Footer() {
  return (
    <footer
      className="section-padding py-10 mt-auto border-t"
      style={{ borderColor: "color-mix(in srgb, var(--color-ink) 10%, transparent)" }}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span
          className="font-display font-black text-lg"
          style={{ color: "var(--color-indigo)" }}
        >
          ED
        </span>

        <div className="flex items-center gap-6">
          <Link
            href="https://github.com/edanitz02"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/ethan-danitz-18117a2a2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            LinkedIn
          </Link>
          <Link
            href="mailto:edanitz@zagmail.gonzaga.edu"
            className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            Email
          </Link>
        </div>

        <span className="text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} Ethan Danitz
        </span>
      </div>
    </footer>
  )
}
