import type { Metadata } from "next"
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google"
import { Nav } from "@/components/layout/Nav"
import { Footer } from "@/components/layout/Footer"
import "./globals.css"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "600", "700", "800"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://ethandanitz.com"),
  title: {
    default: "Ethan Danitz",
    template: "%s | Ethan Danitz",
  },
  description:
    "CS graduate & composer. Building elegant software and orchestral music.",
  openGraph: {
    title: "Ethan Danitz",
    description: "CS graduate & composer. Building elegant software and orchestral music.",
    url: "https://ethandanitz.com",
    siteName: "Ethan Danitz",
    images: [
      {
        url: "/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ethan Danitz — Coder. Composer.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Nav />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
