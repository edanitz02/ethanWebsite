import { SectionHeader } from "@/components/ui/SectionHeader"
import { ResumeViewer } from "@/components/resume/ResumeViewer"
import { Button } from "@/components/ui/Button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Ethan Danitz, CS graduate.",
}

export default function ResumePage() {
  return (
    <div className="section-padding py-20">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <SectionHeader eyebrow="// cv" className="mb-0">
          Resume
        </SectionHeader>
        <Button asChild variant="coral">
          <a href="/assets/resume/ethan-danitz-resume.pdf" download>
            Download PDF
          </a>
        </Button>
      </div>

      <ResumeViewer />
    </div>
  )
}
