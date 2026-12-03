import localFont from "next/font/local"
import { Geist_Mono } from "next/font/google"

export const departureMono = localFont({
  src: "../app/font/DepartureMono-1.500/DepartureMono-Regular.woff2",
  variable: "--font-departure",
  display: "swap",
})

// Las piezas ASCII conservan la monoespaciada original: incluye los bloques
// box-drawing (U+2500-259F) que DepartureMono no tiene y que descuadran la rejilla.
export const asciiMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-ascii",
  display: "swap",
})

export const sharedIcons = {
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
}

export const sharedViewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0B0C0F",
}
