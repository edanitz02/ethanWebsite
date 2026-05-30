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
    title: "Your First Project",
    description:
      "Replace this with a real description of your project. What problem does it solve? What makes it interesting? Keep it to 2-3 sentences.",
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/ethandanitz",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    year: 2025,
  },
  {
    id: "project-2",
    title: "Your Second Project",
    description:
      "Another great project description goes here. Highlight the technical challenges you tackled and the impact it had.",
    techStack: ["Python", "FastAPI", "Docker"],
    githubUrl: "https://github.com/ethandanitz",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    year: 2025,
  },
  {
    id: "project-3",
    title: "Your Third Project",
    description:
      "A third project. Consider including a mix of solo work and team projects to show breadth.",
    techStack: ["Next.js", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/ethandanitz",
    liveUrl: "",
    imageUrl: "",
    featured: false,
    year: 2024,
  },
]
