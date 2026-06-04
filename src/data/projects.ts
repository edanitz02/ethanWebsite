export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  imageUrl?: string
  featured: boolean
  year: number
}

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Parsimony: True Reasoning for LLMs",
    description:
      "Worked with a team of college seniors to build a symbolic-reasoning preprocessing stage to support logical reasoning in an LLM.",
    techStack: ["Linguistics", "NLP", "Graph Database", "LLMs"],
    githubUrl: "https://www.pangeon.com/",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    year: 2026,
  },
  {
    id: "project-2",
    title: "Campus Interactive Map",
    description:
      "Worked in a team of 3 to build an interactive map of Gonzaga University. Designed to connect 7,000 students giving upperclassmen the ability to share their expertise of campus with new students.",
    techStack: ["Android Studio", "Firebase", "Kotlin"],
    githubUrl: "https://github.com/GU-APP-DEV-2024/mobile-app-dev-project-deliverable-2-aee",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    year: 2025,
  },
  {
    id: "project-3",
    title: "Online Retailer Database",
    description:
      "Designed a database in PostgreSQL to model an online retailer using ER and Schema diagrams. The database has a simple website to show off capabilities.",
    techStack: ["PostgreSQL", "React", "ER Diagram"],
    githubUrl: "https://github.com/Gonzaga-CPSC-321-Fall-2024/final-project-edanitz02",
    liveUrl: "",
    imageUrl: "",
    featured: false,
    year: 2024,
  },
]
