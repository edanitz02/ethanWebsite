import { SectionHeader } from "@/components/ui/SectionHeader"
import { ProjectCard } from "@/components/projects/ProjectCard"
import { projects } from "@/data/projects"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects",
  description: "Software projects built by Ethan Danitz.",
}

export default function ProjectsPage() {
  return (
    <div className="section-padding py-20">
      <SectionHeader eyebrow="// work">Projects</SectionHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  )
}
