import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { asciiMono, departureMono, sharedIcons, sharedViewport } from "@/lib/fonts"
import { MikuCursor } from "@/components/miku-cursor"
import "../globals.css"

export const metadata: Metadata = {
  title: "Aether Panel — Panel open source para servidores de juegos",
  description:
    "El panel open source para servidores de juegos con Minecraft, Rust, bots de Discord y webs. Cada servidor en su propio contenedor Docker, sin costes de licencia.",
  generator: "v0.app",
  icons: sharedIcons,
  alternates: {
    canonical: "/es",
    languages: {
      en: "/",
      es: "/es",
    },
  },
}

export const viewport: Viewport = sharedViewport

export default function SpanishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${departureMono.variable} ${asciiMono.variable} bg-[#0B0C0F]`}>
      <body className="font-sans antialiased bg-[#0B0C0F]">
        <MikuCursor />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
