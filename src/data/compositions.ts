export interface Composition {
  id: string
  title: string
  instrumentation: string
  description: string
  year: number
  duration?: string
  audioUrl?: string
  scoreUrl?: string
  premiereInfo?: string
}

export const compositions: Composition[] = [
  {
    id: "composition-1",
    title: "Your First Composition",
    instrumentation: "String Quartet",
    description:
      "Replace with your program notes. What inspired this piece? What emotions or ideas does it explore? What's the structure? Write as if you're introducing the work to an audience.",
    year: 2025,
    duration: "0:00",
    audioUrl: "/assets/audio/piece-one.mp3",
    scoreUrl: "/assets/scores/piece-one.pdf",
    premiereInfo: "Add premiere information here, e.g., premiered by the Gonzaga Chamber Orchestra, 2024.",
  },
  {
    id: "composition-2",
    title: "Your Second Composition",
    instrumentation: "Full Orchestra",
    description:
      "Another composition description. Include details about the instrumentation, form, and any programmatic elements.",
    year: 2024,
    duration: "0:00",
    audioUrl: "",
    scoreUrl: "",
    premiereInfo: "",
  },
]
