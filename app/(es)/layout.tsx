import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { asciiMono, departureMono, sharedIcons, sharedViewport } from "@/lib/fonts"
import { MikuCursor } from "@/components/miku-cursor"
import "../globals.css"

const siteUrl = "https://aetherpanel.es"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Aether Panel — Panel open source para servidores de juegos",
  description:
    "El panel open source para servidores de juegos con Minecraft, Rust, bots de Discord y webs. Cada servidor en su propio contenedor Docker, sin costes de licencia.",
  applicationName: "Aether Panel",
  generator: "v0.app",
  keywords: [
    "panel de servidores",
    "open source",
    "Minecraft",
    "Rust",
    "Docker",
    "bots de Discord",
    "gestión de servidores",
  ],
  icons: sharedIcons,
  alternates: {
    canonical: `${siteUrl}/es`,
    languages: {
      en: siteUrl,
      es: `${siteUrl}/es`,
      "x-default": siteUrl,
    },
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/es`,
    siteName: "Aether Panel",
    locale: "es_ES",
    alternateLocale: ["en_US"],
    title: "Aether Panel — Panel open source para servidores de juegos",
    description:
      "El panel open source para servidores de juegos con Minecraft, Rust, bots de Discord y webs. Cada servidor en su propio contenedor Docker, sin costes de licencia.",
    images: [
      {
        url: "/ocean-poster.png",
        width: 1440,
        height: 810,
        alt: "Océano ASCII con tiburones y bancos de peces",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Panel — Panel open source para servidores de juegos",
    description:
      "El panel open source para Minecraft, Rust, bots de Discord y webs. Cada servidor en su propio contenedor Docker.",
    images: ["/ocean-poster.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = sharedViewport

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Aether Panel",
      url: siteUrl,
      logo: `${siteUrl}/brand-emblem.png`,
      sameAs: ["https://github.com/Aether-Panel/Panel", "https://discord.gg/YrTVPRKr37"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/es#website`,
      url: `${siteUrl}/es`,
      name: "Aether Panel",
      inLanguage: "es",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Aether Panel",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux",
      url: `${siteUrl}/es`,
      description:
        "Panel open source para servidores de juegos: Minecraft, Rust, bots de Discord y webs, cada servidor en su propio contenedor Docker.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
      },
    },
  ],
}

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
