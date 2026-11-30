import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const departureMono = localFont({
  src: "./font/DepartureMono-1.500/DepartureMono-Regular.woff2",
  variable: "--font-departure",
  display: "swap",
})

// Las piezas ASCII conservan la monoespaciada original: incluye los bloques
// box-drawing (U+2500-259F) que DepartureMono no tiene y que descuadran la rejilla.
const asciiMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-ascii",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Aether Panel — Open Source Game Server Panel",
  description:
    "The open-source game server panel for Minecraft, Rust, Discord bots and websites. Every server in its own Docker container, no licence fees.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/brand-emblem.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/brand-emblem.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/brand-emblem.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0B0C0F",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${departureMono.variable} ${asciiMono.variable} bg-[#0B0C0F]`}>
      <body className={`font-sans antialiased bg-[#0B0C0F]`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
