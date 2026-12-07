import type { Metadata } from "next"
import { sharedIcons } from "@/lib/fonts"
import { dictionaries, type Locale } from "@/lib/i18n"
import {
  absoluteUrl,
  discordUrl,
  docsUrl,
  githubUrl,
  installUrl,
  licenseUrl,
  servicesUrl,
  siteName,
  siteUpdatedAt,
  siteUrl,
  softwareVersion,
  templatesUrl,
} from "@/lib/site"

interface SeoCopy {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  imageAlt: string
  organizationDescription: string
  softwareDescription: string
  featureList: string[]
  knowsAbout: string[]
}

const seoCopy: Record<Locale, SeoCopy> = {
  en: {
    title: "Open Source Game Server Panel — Aether Panel",
    description:
      "Open-source game server panel for Minecraft, Rust, Discord bots and websites. Every server in its own Docker container, no licence fees. Apache 2.0.",
    ogTitle: "Aether Panel — Open Source Game Server Panel",
    ogDescription:
      "Minecraft, Rust, Discord bots and websites in one panel. Every server in its own Docker container. No licence fees, ever.",
    imageAlt: "ASCII ocean with sharks and schools of fish — Aether Panel",
    organizationDescription:
      "Aether Panel is an independent open-source project that builds a self-hosted game server management panel.",
    softwareDescription:
      "Open-source panel for game servers and containerised services: Minecraft, Rust, ARK, FiveM, Palworld, Discord bots, websites and databases. Each server runs in its own Docker container and is managed from one dashboard.",
    featureList: [
      "Docker container per server",
      "Multi-node management",
      "Live console over WebSocket",
      "File manager with native SFTP",
      "50+ one-click templates",
      "Granular role-based permissions",
      "Secure by default: 2FA, rate limiting and proofs of work",
      "Open source under Apache 2.0",
    ],
    knowsAbout: [
      "Game server hosting",
      "Self-hosting",
      "Docker containers",
      "Minecraft servers",
      "Rust servers",
      "Discord bots",
      "Server management panels",
    ],
  },
  es: {
    title: "Panel open source para servidores de juegos — Aether Panel",
    description:
      "Panel open source para servidores de juegos: Minecraft, Rust, bots de Discord y webs. Cada servidor en su contenedor Docker, sin costes de licencia. Apache 2.0.",
    ogTitle: "Aether Panel — Panel open source para servidores de juegos",
    ogDescription:
      "Minecraft, Rust, bots de Discord y webs en un solo panel. Cada servidor en su propio contenedor Docker. Sin costes de licencia.",
    imageAlt: "Océano ASCII con tiburones y bancos de peces — Aether Panel",
    organizationDescription:
      "Aether Panel es un proyecto open source independiente que desarrolla un panel autogestionado para servidores de juegos.",
    softwareDescription:
      "Panel open source para servidores de juegos y servicios en contenedores: Minecraft, Rust, ARK, FiveM, Palworld, bots de Discord, webs y bases de datos. Cada servidor corre en su propio contenedor Docker y se gestiona desde un único panel.",
    featureList: [
      "Un contenedor Docker por servidor",
      "Gestión de varios nodos",
      "Consola en vivo por WebSocket",
      "Gestor de archivos con SFTP nativo",
      "Más de 50 plantillas en un clic",
      "Permisos granulares por rol",
      "Seguro por defecto: 2FA, límite de intentos y prueba de trabajo",
      "Open source bajo Apache 2.0",
    ],
    knowsAbout: [
      "Alojamiento de servidores de juegos",
      "Autohospedaje",
      "Contenedores Docker",
      "Servidores de Minecraft",
      "Servidores de Rust",
      "Bots de Discord",
      "Paneles de gestión de servidores",
    ],
  },
}

/** Absolute canonical/hreflang set shared by both locales. */
const languages = {
  en: absoluteUrl("/"),
  es: absoluteUrl("/es"),
  "x-default": absoluteUrl("/"),
}

export function buildMetadata(locale: Locale): Metadata {
  const copy = seoCopy[locale]
  const path = locale === "es" ? "/es" : "/"
  const canonical = absoluteUrl(path)
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: copy.title,
      template: `%s — ${siteName}`,
    },
    description: copy.description,
    applicationName: siteName,
    authors: [{ name: siteName, url: githubUrl }],
    creator: siteName,
    publisher: siteName,
    category: "technology",
    keywords:
      locale === "es"
        ? [
            "panel de servidores de juegos",
            "panel open source",
            "alternativa a Pterodactyl",
            "Minecraft",
            "Rust",
            "Docker",
            "bots de Discord",
            "autohospedaje",
          ]
        : [
            "game server panel",
            "open source game server panel",
            "Pterodactyl alternative",
            "Minecraft",
            "Rust",
            "Docker",
            "Discord bots",
            "self-hosting",
          ],
    icons: sharedIcons,
    manifest: "/manifest.webmanifest",
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName,
      locale: locale === "es" ? "es_ES" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_ES"],
      title: copy.ogTitle,
      description: copy.ogDescription,
      images: [
        {
          url: "/ocean-poster.png",
          width: 1440,
          height: 810,
          type: "image/png",
          alt: copy.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.ogTitle,
      description: copy.ogDescription,
      images: ["/ocean-poster.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
    appleWebApp: {
      capable: true,
      title: siteName,
      statusBarStyle: "black-translucent",
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  }
}

export function buildJsonLd(locale: Locale) {
  const copy = seoCopy[locale]
  const path = locale === "es" ? "/es" : "/"
  const pageUrl = absoluteUrl(path)
  const faq = dictionaries[locale].faq.items

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        alternateName: "AetherPanel",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/brand-emblem.png"),
          width: 192,
          height: 192,
        },
        description: copy.organizationDescription,
        sameAs: [githubUrl, discordUrl],
        knowsAbout: copy.knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        alternateName: "AetherPanel",
        description: copy.description,
        inLanguage: ["en", "es"],
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: copy.title,
        description: copy.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#software` },
        inLanguage: locale,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/ocean-poster.png"),
          width: 1440,
          height: 810,
        },
        dateModified: siteUpdatedAt.toISOString(),
        relatedLink: [docsUrl, templatesUrl, servicesUrl],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: siteName,
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: "Game server management panel",
        operatingSystem: "Linux",
        softwareVersion,
        url: siteUrl,
        downloadUrl: githubUrl,
        installUrl,
        license: licenseUrl,
        isAccessibleForFree: true,
        description: copy.softwareDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
        },
        featureList: copy.featureList,
        screenshot: absoluteUrl("/dashboard-screenshot.webp"),
        publisher: { "@id": `${siteUrl}/#organization` },
        sameAs: [githubUrl],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  }
}
