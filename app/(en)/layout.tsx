import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { asciiMono, departureMono, sharedIcons, sharedViewport } from "@/lib/fonts"
import { MikuCursor } from "@/components/miku-cursor"
import "../globals.css"

const siteUrl = "https://aetherpanel.es"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Aether Panel — Open Source Game Server Panel",
  description:
    "The open-source game server panel for Minecraft, Rust, Discord bots and websites. Every server in its own Docker container, no licence fees.",
  applicationName: "Aether Panel",
  generator: "v0.app",
  keywords: [
    "game server panel",
    "open source",
    "Minecraft",
    "Rust",
    "Docker",
    "Discord bots",
    "server management",
  ],
  icons: sharedIcons,
  alternates: {
    canonical: siteUrl,
    languages: {
      en: siteUrl,
      es: `${siteUrl}/es`,
      "x-default": siteUrl,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Aether Panel",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    title: "Aether Panel — Open Source Game Server Panel",
    description:
      "The open-source game server panel for Minecraft, Rust, Discord bots and websites. Every server in its own Docker container, no licence fees.",
    images: [
      {
        url: "/ocean-poster.png",
        width: 1440,
        height: 810,
        alt: "ASCII ocean with sharks and schools of fish",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Panel — Open Source Game Server Panel",
    description:
      "The open-source game server panel for Minecraft, Rust, Discord bots and websites. Every server in its own Docker container.",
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
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Aether Panel",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Aether Panel",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux",
      url: siteUrl,
      description:
        "Open-source game server panel: Minecraft, Rust, Discord bots and websites, each server in its own Docker container.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
      },
    },
  ],
}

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
