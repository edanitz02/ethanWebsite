import { SectionHeader } from "@/components/ui/SectionHeader"
import { Bio } from "@/components/about/Bio"
import { SkillGrid } from "@/components/about/SkillGrid"
import { InterestsBento } from "@/components/about/InterestsBento"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description: "About Ethan Danitz — CS graduate and composer.",
}

export default function AboutPage() {
  return (
    <div className="section-padding py-20">
      <SectionHeader eyebrow="// me">About</SectionHeader>
      <Bio />
      <SkillGrid />
      <InterestsBento />
    </div>
  )
}
