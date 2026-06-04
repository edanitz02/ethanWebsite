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
    title: "Voyage to the Sun Monarch",
    instrumentation: "Ensemble Quartet",
    description:
      "Inspired by the unique instrumentation of Hub New Music, this piece brought together musical complexity with the nostalgia of college as I utilized works from my college life.",
    year: 2025,
    duration: "0:00",
    audioUrl: "/assets/audio/VttSM.mp3",
    scoreUrl: "/assets/scores/VoyageToTheSunMonarch.pdf",
    premiereInfo: "premiered by Hub New Music, November 2025, in the Myrtle Woldson Performing Arts Center",
  },
  {
    id: "composition-2",
    title: "3rd Doubling",
    instrumentation: "Full Orchestra",
    description:
      "My final composition in orchestration class where I practiced using the techniques I learned, and inspired by a sound walk, found the beauty of the sounds less heard.",
    year: 2024,
    duration: "0:00",
    audioUrl: "/assets/audio/3D.mp3",
    scoreUrl: "/assets/scores/3D.pdf",
    premiereInfo: "",
  },
]
