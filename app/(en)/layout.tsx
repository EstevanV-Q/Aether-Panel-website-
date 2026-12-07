import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { asciiMono, departureMono, sharedViewport } from "@/lib/fonts"
import { MikuCursor } from "@/components/miku-cursor"
import { buildJsonLd, buildMetadata } from "@/lib/seo"
import "../globals.css"

export const metadata: Metadata = buildMetadata("en")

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd("en")) }}
        />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
