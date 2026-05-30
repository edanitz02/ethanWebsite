"use client"

export function ResumeViewer() {
  return (
    <>
      {/* Desktop: iframe */}
      <div
        className="hidden sm:block w-full rounded-2xl overflow-hidden"
        style={{
          height: "85vh",
          border: "1px solid color-mix(in srgb, var(--color-ink) 10%, transparent)",
          boxShadow: "0 8px 48px rgba(0,0,0,0.08)",
        }}
      >
        <iframe
          src="/assets/resume/ethan-danitz-resume.pdf"
          className="w-full h-full"
          title="Ethan Danitz Resume"
        />
      </div>

      {/* Mobile: download-only fallback */}
      <div
        className="sm:hidden rounded-2xl p-10 flex flex-col items-center text-center gap-4"
        style={{
          backgroundColor: "color-mix(in srgb, var(--color-ink) 4%, white)",
          border: "1px solid color-mix(in srgb, var(--color-ink) 8%, transparent)",
        }}
      >
        <span className="text-4xl">📄</span>
        <p className="text-[var(--color-muted)] text-sm">
          PDF preview works best on desktop. Download below to view on mobile.
        </p>
      </div>
    </>
  )
}
