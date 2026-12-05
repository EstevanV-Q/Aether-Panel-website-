import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { asciiMono, departureMono, sharedIcons, sharedViewport } from "@/lib/fonts"
import { MikuCursor } from "@/components/miku-cursor"
import "../globals.css"

export const metadata: Metadata = {
  title: "Aether Panel — Open Source Game Server Panel",
  description:
    "The open-source game server panel for Minecraft, Rust, Discord bots and websites. Every server in its own Docker container, no licence fees.",
  generator: "v0.app",
  icons: sharedIcons,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      es: "/es",
    },
  },
}

export const viewport: Viewport = sharedViewport

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${departureMono.variable} ${asciiMono.variable} bg-[#0B0C0F]`}>
      <body className="font-sans antialiased bg-[#0B0C0F]">
        <MikuCursor />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
