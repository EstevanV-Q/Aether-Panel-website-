"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { PawPrint, Trees, Satellite, Menu, X, Youtube, Instagram, ChevronDown, Github, Copy } from "lucide-react"
import Link from "next/link"
import { dictionaries, getSecurityShowcase, type Locale } from "@/lib/i18n"
import { CustomDroneIcon } from "@/components/drone-icon"
import { LazyMount } from "@/components/lazy-mount"
//import { Github } from "lucide-react";
import { FaDiscord, FaPaypal } from "react-icons/fa";

import { Ascii } from "ascii.rest/react"

// Los motores WebGL se cargan solo cuando su sección se acerca al viewport.
const AsciiOcean = dynamic(() => import("@/components/ascii-ocean").then((mod) => mod.AsciiOcean), {
  ssr: false,
})
const FlexCarousel = dynamic(() => import("@/components/FlexCarousel"), { ssr: false })
import * as snowtrain from "@/components/ui/ASCII/snow-train"
import * as filetree from "@/components/ui/ASCII/file-tree"
import * as radar from "@/components/ui/ASCII/radar"
import * as cloudsea from "@/components/ui/ASCII/cloud-sea"
import * as amerfort from "@/components/ui/ASCII/amer-fort"
import * as dissolve from "@/components/ui/ASCII/dissolve"
import { heart } from "ascii.rest/pieces";

// Piezas ASCII locales disponibles por nombre en `securityShowcase`.
// Cualquier otro nombre se carga desde el catálogo de ascii.rest (p. ej. "matrix-rain").
const localAscii: Record<string, unknown> = { filetree, radar, cloudsea, amerfort, snowtrain, dissolve }

// Logos de todas las plantillas del panel (descargados de templates.aetherpanel.es/icons).
// El texto alternativo se traduce en el diccionario.
const templateSources = [
  // Juegos
  "/templates/minecraft-java.webp",
  "/templates/minecraft-bedrock.webp",
  "/templates/rust.webp",
  "/templates/ark.webp",
  "/templates/fivem.svg",
  "/templates/palworld.webp",
  "/templates/valheim.webp",
  "/templates/csgo.webp",
  "/templates/css.webp",
  "/templates/cstrike.svg",
  "/templates/tf2.webp",
  "/templates/gmod.webp",
  "/templates/terraria.webp",
  "/templates/satisfactory.webp",
  "/templates/factorio.webp",
  "/templates/7days2die.webp",
  "/templates/zomboid.webp",
  "/templates/dontstarvetogether.webp",
  "/templates/corekeeper.webp",
  "/templates/eco.webp",
  "/templates/arma3.webp",
  "/templates/armareforger.webp",
  "/templates/squad.webp",
  "/templates/insurgencysandstorm.webp",
  "/templates/killingfloor2.webp",
  "/templates/left4dead2.webp",
  "/templates/mordhau.webp",
  "/templates/barotrauma.webp",
  "/templates/starbound.webp",
  "/templates/unturned.webp",
  "/templates/hytale.webp",
  "/templates/necesse.webp",
  "/templates/stn.webp",
  "/templates/vintagestory.webp",
  // Aplicaciones, bots y servicios
  "/templates/discord.svg",
  "/templates/nodejs.svg",
  "/templates/python.svg",
  "/templates/go.svg",
  "/templates/java.svg",
  "/templates/dotnet.svg",
  "/templates/php.svg",
  "/templates/laravel.svg",
  "/templates/bun.svg",
  "/templates/n8n.svg",
  "/templates/lavalink.svg",
  "/templates/teamspeak3.svg",
  // Bases de datos
  "/templates/postgresql.svg",
  "/templates/mariadb.svg",
  "/templates/mongodb.svg",
  "/templates/redis.svg",
]

type AsciiPiece = Parameters<typeof Ascii>[0]["piece"]

function ShowcaseAscii({ name }: { name: string }) {
  return (
    <Ascii
      piece={(localAscii[name] ?? name) as AsciiPiece}
      className="text-[#F2F3F5]/70"
      style={{ fontSize: "2cqw", lineHeight: 1 }}
    />
  )
}

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState("0")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const numericStr = value.replace(/[^0-9.]/g, "")
          const targetNum = Number.parseFloat(numericStr)
          const unit = value.replace(/[0-9.]/g, "")

          // Mientras no hay dato real (o si el endpoint falla) se muestra el texto tal cual.
          if (!Number.isFinite(targetNum)) {
            setDisplayValue(value)
            observer.disconnect()
            return
          }

          setDisplayValue("0")
          let current = 0
          const increment = targetNum / 60
          const interval = setInterval(() => {
            current += increment
            if (current >= targetNum) {
              setDisplayValue(`${targetNum}${unit}`)
              clearInterval(interval)
            } else {
              setDisplayValue(`${current.toFixed(1)}${unit}`.replace(".0", ""))
            }
          }, 16)

          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div className="text-8xl" ref={ref}>
      {displayValue}
    </div>
  )
}

export function LandingPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale]
  const securityShowcase = getSecurityShowcase(locale)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState(0)
  const [imageFade, setImageFade] = useState(true)
  const [autoRotationKey, setAutoRotationKey] = useState(0)
  const [dynamicWordIndex, setDynamicWordIndex] = useState(0)
  const [wordFade, setWordFade] = useState(true)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [versionPanelOpen, setVersionPanelOpen] = useState(false)
  const [liveStats, setLiveStats] = useState<{ panels: number; servers: number; windowDays: number } | null>(null)
  const [heroAsciiReady, setHeroAsciiReady] = useState(false)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const versionPanelRef = useRef<HTMLDivElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const dashboardTiltRef = useRef<HTMLDivElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver>(null)

  const dynamicWords = t.hero.words
  // Reserva el ancho de la palabra m?s larga del idioma activo
  const heroGhost = `${t.hero.prefix} ${dynamicWords.reduce((a, b) => (b.length > a.length ? b : a))}`

  const carouselItems = useMemo(
    () =>
      templateSources.map((src, index) => {
        const name = t.carousel.alts[index % t.carousel.alts.length]
        const subtitle =
          index < 34
            ? t.carousel.categories.games
            : index < 46
              ? t.carousel.categories.apps
              : t.carousel.categories.databases
        return { src, alt: name, title: name, subtitle }
      }),
    [t],
  )

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordFade(false)
      setTimeout(() => {
        setDynamicWordIndex((prev) => (prev + 1) % dynamicWords.length)
        setWordFade(true)
      }, 300)
    }, 3000)

    return () => clearInterval(wordInterval)
  }, [])

  // Estadísticas reales de la red: https://stats.aetherpanel.es/v1/stats
  // (/v1/ping es el POST con el que cada panel reporta; la lectura pública es /v1/stats)
  useEffect(() => {
    let cancelled = false

    const loadStats = async () => {
      try {
        const response = await fetch("https://stats.aetherpanel.es/v1/stats", { cache: "no-store" })
        if (!response.ok) return
        const data = await response.json()
        if (cancelled) return
        if (typeof data?.panels === "number" && typeof data?.servers === "number") {
          setLiveStats({
            panels: data.panels,
            servers: data.servers,
            windowDays: typeof data.windowDays === "number" ? data.windowDays : 30,
          })
        }
      } catch {
        // Si la API no responde se conserva el último dato (o el placeholder).
      }
    }

    loadStats()
    const refresh = setInterval(loadStats, 5 * 60 * 1000)

    return () => {
      cancelled = true
      clearInterval(refresh)
    }
  }, [])

  useEffect(() => {
    if (!versionPanelOpen) return
    const handlePointerDown = (event: MouseEvent) => {
      if (versionPanelRef.current && !versionPanelRef.current.contains(event.target as Node)) {
        setVersionPanelOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVersionPanelOpen(false)
    }

    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [versionPanelOpen])

  // Parallax y giro del dashboard sin re-renderizar la página en cada scroll:
  // se lee una vez por frame y se escribe directamente en los elementos.
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollTop = window.scrollY

      if (heroContentRef.current) {
        heroContentRef.current.style.transform = `translateY(${scrollTop * 0.2}px)`
      }

      const dashboard = dashboardRef.current
      const tilt = dashboardTiltRef.current
      if (dashboard && tilt) {
        const dashboardTop = dashboard.getBoundingClientRect().top
        const viewportHeight = window.innerHeight
        const rotationStart = viewportHeight * 0.8
        const rotationEnd = viewportHeight * 0.2
        let angle = 0

        if (dashboardTop <= rotationEnd) {
          angle = 15
        } else if (dashboardTop < rotationStart) {
          angle = ((rotationStart - dashboardTop) / (rotationStart - rotationEnd)) * 15
        }

        tilt.style.transform = `rotateX(${angle}deg)`
      }
    }

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    requestUpdate()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    window.addEventListener("resize", requestUpdate, { passive: true })
    return () => {
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  useEffect(() => {
    const featuresCount = 4

    const interval = setInterval(() => {
      setImageFade(false)
      setTimeout(() => {
        setSelectedFeature((prev) => (prev + 1) % featuresCount)
        setImageFade(true)
      }, 300)
    }, 6000)

    return () => clearInterval(interval)
  }, [autoRotationKey])

  useEffect(() => {
    if (!isMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isMenuOpen])

  // Diferimos el ASCII del hero hasta después del primer pintado / idle para no bloquear FCP/LCP/TBT en móvil.
  useEffect(() => {
    setIsMobileViewport(window.matchMedia("(max-width: 767px)").matches)
    let cancelled = false
    let timeoutId: number | undefined
    let idleId: number | undefined

    const enable = () => {
      if (!cancelled) setHeroAsciiReady(true)
    }

    const rafId = requestAnimationFrame(() => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(enable, { timeout: 300 })
      } else {
        timeoutId = window.setTimeout(enable, 120)
      }
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId)
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="relative min-h-screen bg-[#0B0C0F] text-[#F2F3F5] overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#F2F3F5] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0B0C0F]"
      >
        {t.nav.skipToContent}
      </a>
      <header className="nav-typography fixed top-6 left-6 md:w-auto md:right-auto right-6 z-50 border border-white/10 backdrop-blur-md bg-[#0B0C0F]/80 rounded-[16px]">
        <div className="w-full mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 md:gap-4 lg:gap-6 h-14">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-lg md:text-xl font-semibold font-mono hover:text-pink-400 transition-colors duration-300 shrink-0"
            >
              Aether Panel
            </button>

            <nav className="hidden md:flex items-center gap-5 lg:gap-7">
              <button
                onClick={() => window.open("https://docs.aetherpanel.es", "_blank", "noopener,noreferrer")}
                className="text-sm whitespace-nowrap text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                {t.nav.docs}
              </button>
              <button
                onClick={() => scrollToSection("metrics")}
                className="text-sm whitespace-nowrap text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                {t.nav.stats}
              </button>
              <button
                onClick={() => scrollToSection("map")}
                className="text-sm whitespace-nowrap text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                {t.nav.deployed}
              </button>
              <button
                onClick={() => scrollToSection("narrative")}
                className="text-sm whitespace-nowrap text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                {t.nav.features}
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-sm whitespace-nowrap text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                {t.nav.faq}
              </button>
              {/* <button
                onClick={() => scrollToSection("cta")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Install
              </button> */}
            </nav>

            {/* Versión + idioma, agrupados y separados de la navegación */}
            <div className="flex items-center gap-2 md:gap-3 ml-auto md:ml-0 shrink-0">
              {/* Selector de versión + Panel */}
              <div className="relative group" ref={versionPanelRef}>
                <button
                  onClick={() => {
                    setVersionPanelOpen(!versionPanelOpen);
                    if (isMenuOpen) setIsMenuOpen(false);
                  }}
                  className="text-xs md:text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300 flex items-center gap-1 px-2.5 md:px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10"
                >
                  <span>v2.2.0</span>
                  <svg
                    className={`w-3 h-3 transition-transform duration-300 ${versionPanelOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {versionPanelOpen && (
                  <div
                    key="version-panel"
                    className="version-panel fixed left-6 right-6 top-[88px] md:absolute md:top-[38px] md:left-auto md:right-0 xl:left-0 xl:right-auto origin-top md:origin-top-right xl:origin-top-left md:w-[440px] rounded-xl border border-white/15 bg-[#0B0C0F]/95 backdrop-blur-3xl shadow-2xl z-50 overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* GIF de fondo */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url('/ASCII.gif')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        opacity: 0.35,
                      }}
                    />
                    {/* Degradado sutil */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F]/10 via-transparent to-[#0B0C0F]/45" />

                    {/* Contenido */}
                    <div className="version-panel-content relative z-30 p-4 md:p-5 h-full flex flex-col">
                      {/* Sección superior: dos columnas */}
                      <div className="flex">
                        {/* Izquierda: Version y Tecnologías */}
                        <div className="w-1/2 border-r border-white/20 pr-3 md:pr-5 pb-4 flex flex-col gap-4">
                          <div className="flex items-start gap-2">
                            <span className="text-pink-400 text-xs mt-0.5">✦</span>
                            <div className="flex flex-col items-start gap-0.5">
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">{t.panel.version}</p>
                              <p className="text-sm text-[#F2F3F5] font-medium">v2.2.0</p>
                              <p className="text-xs text-[#A7ABB3] leading-relaxed">Linux • Docker • amd64/arm64</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-pink-400 text-xs mt-0.5">✦</span>
                            <div className="flex flex-col items-start gap-1.5">
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">{t.panel.tech}</p>
                              <div className="flex flex-col gap-1">
                                {["Go", "Astro", "React", "Tailwind"].map((tech) => (
                                  <div key={tech} className="flex items-center gap-1.5">
                                    <span className="text-pink-400 text-[10px]">✦</span>
                                    <p className="text-sm text-[#F2F3F5] font-medium">{tech}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Derecha: Novedades */}
                        <div className="w-1/2 pl-3 md:pl-5 pb-4">
                          <div className="flex items-start gap-2 mb-3">
                            <span className="text-pink-400 text-xs mt-0.5">✦</span>
                            <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">{t.panel.news}</p>
                          </div>
                          <div className="space-y-2">
                            {t.panel.newsItems.map((item) => (
                              <div key={item} className="flex items-start gap-2">
                                <span className="text-pink-400 text-[10px] mt-1">•</span>
                                <p className="text-xs text-[#A7ABB3] leading-relaxed">{item}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Línea horizontal divisoria */}
                      <div className="w-full h-[1px] bg-white/20" />

                      {/* Proyecto abajo */}
                      <div className="flex flex-col items-start gap-2 pt-4">
                        <div className="flex items-start gap-2">
                          <span className="text-pink-400 text-xs mt-0.5">✦</span>
                          <div className="flex flex-col items-start gap-0.5">
                            <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">{t.panel.project}</p>
                            <p className="text-base text-[#F2F3F5] font-medium">{t.panel.projectName}</p>
                          </div>
                        </div>
                        <p className="text-xs md:text-sm text-[#A7ABB3] leading-relaxed">
                          {t.panel.projectText}
                        </p>

                        {/* Contenedor del botón Donar adaptable a móvil y escritorio */}
                        <div className="mt-4 flex w-full justify-center">
                          <button className="group relative w-full max-w-[270px] overflow-hidden rounded-xl border border-pink-400/35 bg-pink-400/10 py-2.5 px-6 text-base font-medium text-pink-300 backdrop-blur-md transition-all duration-300 hover:border-pink-400/75 hover:bg-pink-400/20 hover:text-white hover:shadow-[0_0_24px_rgba(244,114,182,0.3)] active:scale-[0.98]">
                            {/* Texto desplazado ligeramente a la derecha para equilibrar visualmente el corazón */}
                            <span className="relative z-10 flex items-center justify-center pl-5 tracking-wide">
                              {t.panel.donate}
                            </span>

                            {/* Contenedor centrado verticalmente que evita que el corazón se corte */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center select-none opacity-75 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
                            >
                              <Ascii
                                piece={heart}
                                style={{
                                  fontSize: "2px",
                                  lineHeight: "2px",
                                  width: "120px",
                                  height: "46px",
                                }}
                              />
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <span className="hidden md:block w-px h-5 bg-white/10" aria-hidden="true" />

              {/* Selector de idioma (escritorio) */}
              <div
                className="hidden md:flex items-center gap-1 text-[11px] md:text-xs font-medium"
                aria-label={t.nav.language}
              >
                <Link
                  href="/"
                  aria-current={locale === "en" ? "page" : undefined}
                  className={`px-1.5 py-0.5 rounded transition-colors duration-300 ${locale === "en"
                    ? "text-[#F2F3F5] bg-white/10"
                    : "text-[#A7ABB3] hover:text-[#F2F3F5]"
                    }`}
                >
                  EN
                </Link>
                <span className="text-white/20">/</span>
                <Link
                  href="/es"
                  aria-current={locale === "es" ? "page" : undefined}
                  className={`px-1.5 py-0.5 rounded transition-colors duration-300 ${locale === "es"
                    ? "text-[#F2F3F5] bg-white/10"
                    : "text-[#A7ABB3] hover:text-[#F2F3F5]"
                    }`}
                >
                  ES
                </Link>
              </div>
            </div>

            <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                if (versionPanelOpen) setVersionPanelOpen(false);
              }}
              className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors duration-300"
              aria-label={t.nav.menu}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="nav-typography fixed inset-0 bg-[#0B0C0F]/95 backdrop-blur-md z-40 flex flex-col items-start justify-end pb-16 pt-24 px-6 overflow-y-auto">
          <div className="flex flex-col gap-6 md:gap-8 items-start text-left w-full">
            <button
              onClick={() => scrollToSection("metrics")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              {t.nav.stats}
            </button>
            <button
              onClick={() => scrollToSection("map")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              {t.nav.deployed}
            </button>
            <button
              onClick={() => scrollToSection("narrative")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              {t.nav.features}
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              {t.nav.faq}
            </button>
            <button
              onClick={() => scrollToSection("cta")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              {t.nav.install}
            </button>
            <div className="flex items-center gap-2 pt-2 text-sm" aria-label={t.nav.language}>
              <Link
                href="/"
                aria-current={locale === "en" ? "page" : undefined}
                className={locale === "en" ? "text-[#F2F3F5]" : "text-[#A7ABB3] hover:text-[#F2F3F5]"}
              >
                EN
              </Link>
              <span className="text-white/20">/</span>
              <Link
                href="/es"
                aria-current={locale === "es" ? "page" : undefined}
                className={locale === "es" ? "text-[#F2F3F5]" : "text-[#A7ABB3] hover:text-[#F2F3F5]"}
              >
                ES
              </Link>
            </div>
          </div>
        </div>
      )}

      <main id="main">
        <section
          ref={heroRef}
          className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden"
        >
          {/* Fondo ASCII temporal (reemplaza Fondo1.jpg) */}
          <div
            className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${heroAsciiReady ? "opacity-100" : "opacity-0"
              }`}
          >
            {heroAsciiReady && (
              <Ascii
                piece={snowtrain}
                options={{ fps: isMobileViewport ? 4 : 9 }}
                style={{
                  position: "absolute",
                  top: "35%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "100%",
                  height: "100%",
                }}
              />
            )}
          </div>
          {/* <div
          className="absolute inset-0 pointer-events-none"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            backgroundImage: `url('/Fondo1.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        /> */}

          {/* Gradientes: solo arriba y abajo, sin tocar los laterales */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-[#0B0C0F]/60 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F]/60 via-transparent to-transparent pointer-events-none" />
          {/* Lateral izquierdo: oscuro abajo-izq, transparente arriba-der */}
          <div className="absolute bottom-0 left-0 w-[28%] h-[65%] pointer-events-none"
            style={{ background: "linear-gradient(to top right, #0B0C0F 0%, rgba(11,12,15,0.5) 50%, transparent 80%)" }} />
          {/* Lateral derecho: oscuro abajo-der, transparente arriba-izq */}
          <div className="absolute bottom-0 right-0 w-[28%] h-[65%] pointer-events-none"
            style={{ background: "linear-gradient(to top left, #0B0C0F 0%, rgba(11,12,15,0.5) 50%, transparent 80%)" }} />

          <div ref={heroContentRef} className="max-w-[1120px] w-full mx-auto relative z-10">
            <div className="text-center mb-8 md:mb-12">
              <h1 className="font-serif text-[44px] leading-[1.1] md:text-[72px] md:leading-[1.05] font-medium mb-6">
                <span
                  className={`block text-[min(6.7vw,80px)] leading-[1.05] font-light whitespace-nowrap transition-all duration-500 ${wordFade ? "opacity-100 blur-0" : "opacity-0 blur-lg"
                    }`}
                >
                  <span className="relative inline-block whitespace-nowrap">
                    {/* Reserva el ancho de la palabra más larga para que la línea no se mueva */}
                    <span aria-hidden className="invisible">
                      {heroGhost}
                    </span>
                    <span className="absolute inset-0 text-center">
                      {t.hero.prefix} {dynamicWords[dynamicWordIndex]}
                    </span>
                  </span>
                </span>
                <span className="block text-[min(6.7vw,80px)] leading-[1.05] font-light whitespace-nowrap">
                  {t.hero.line2}
                </span>
              </h1>
              <div className="relative max-w-[640px] mx-auto mb-8 stagger-reveal" style={{ animationDelay: "180ms" }}>
                {/* Halo oscuro que tapa los puntos detrás del texto */}
                <div
                  aria-hidden
                  className="absolute -inset-x-6 -inset-y-4 -z-10 rounded-3xl bg-[#05070d]/70 blur-xl"
                />

                <p className="text-[#D5D9E0] text-base md:text-lg leading-relaxed font-medium [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_0_18px_rgba(0,0,0,0.8)]">
                  {t.heroParagraph.before}
                  <span className="font-bold text-yellow-200">Minecraft</span>,{" "}
                  <span className="font-bold text-amber-300">Rust</span>,{" "}
                  <span className="font-bold bg-gradient-to-r from-sky-200 to-blue-400 bg-clip-text text-transparent [text-shadow:none]">
                    {t.heroParagraph.discord}
                  </span>
                  {t.heroParagraph.afterWebsites}
                  <span className="font-bold text-white">{t.heroParagraph.docker}</span>
                  {t.heroParagraph.afterDocker}
                  <span className="font-bold text-red-300">{t.heroParagraph.noFees}</span>
                  {t.heroParagraph.end}
                </p>
              </div>
              <div className="stagger-reveal" style={{ animationDelay: "270ms" }}>
                <div className="flex flex-col items-center gap-3 md:gap-4">
                  <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 w-full max-w-md">
                    <a
                      href="https://github.com/Aether-Panel/Panel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-3 py-2 text-xs md:text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
                    >
                      <Github className="w-4 h-4 md:w-5 h-5" />
                      <span>GitHub</span>
                    </a>
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 md:px-6 md:py-3 text-xs md:text-sm text-[#A7ABB3] flex-1">
                      <span className="text-[#F2F3F5] break-all">
                        bash -c "$(curl -fsSL https://install.aetherpanel.es/install.sh)"
                      </span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(
                            'bash -c "$(curl -fsSL https://install.aetherpanel.es/install.sh)"'
                          )
                          setCopied(true)
                          setTimeout(() => setCopied(false), 2000)
                        }}
                        className="p-1.5 md:p-2 text-[#A7ABB3] hover:text-[#F2F3F5] hover:bg-white/10 rounded-full transition-colors duration-300"
                        aria-label={t.hero.copy}
                      >
                        <Copy className="w-4 h-4 md:w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  {copied && (
                    <span className="text-xs text-green-400 animate-pulse">
                      {t.hero.copied}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-12 md:mt-20" ref={dashboardRef}>
              <div style={{ perspective: "1200px" }}>
                <div
                  ref={dashboardTiltRef}
                  className="relative aspect-[16/10] md:aspect-[16/9] rounded-[24px] overflow-hidden"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 0.05s linear",
                  }}
                >
                  <img
                    src="/dashboard-screenshot.webp"
                    alt={t.hero.dashboardAlt}
                    width={1200}
                    height={564}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-12 border-y border-white/5 bg-[#0B0C0F] overflow-hidden md:py-8 md:pt-8 md:pb-4">
          <div className="w-full">
            <p className="text-center text-xs md:text-sm uppercase tracking-[0.2em] text-[#A7ABB3] mb-8">
              {t.partners}
            </p>
            <div className="logo-marquee">
              <div className="logo-marquee-content">
                {[
                  "/logos/frame-1.svg",
                  "/logos/frame-2.webp",
                  "/logos/frame-3.png",
                  "/logos/frame-1.svg",
                  "/logos/frame-2.webp",
                  "/logos/frame-3.png",
                  "/logos/frame-1.svg",
                  "/logos/frame-2.webp",
                  "/logos/frame-1.svg",
                  "/logos/frame-2.webp",
                  "/logos/frame-3.png",
                  "/logos/frame-1.svg",
                  "/logos/frame-2.webp",
                  "/logos/frame-3.png",
                  "/logos/frame-1.svg",
                  "/logos/frame-2.webp",
                ].map((logo, i) => (
                  <div key={i} className="px-8 md:px-12 flex items-center justify-center flex-shrink-0">
                    <img
                      src={logo || "/placeholder.svg"}
                      alt={`${t.map.logoAlt} ${i + 1}`}
                      width={192}
                      height={192}
                      loading="lazy"
                      decoding="async"
                      className="h-32 md:h-24 w-auto object-contain opacity-60 hover:opacity-60 transition-all duration-300 brightness-0 invert"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="metrics" className="relative py-20 md:py-32 px-4 animate-on-scroll md:pt-24 md:pb-20">
          <div className="max-w-[1120px] w-full mx-auto">
            <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 md:mb-8 text-center text-balance">
              {t.metrics.lead}
              <span
                className="inline-block"
                style={{
                  background: "linear-gradient(135deg, #d9a7c7 0%, #fffcdc 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t.metrics.accent}
              </span>
              {t.metrics.tail}
            </h2>

            <p className="text-[#A7ABB3] text-sm md:text-base mb-12 md:mb-16 text-center max-w-[600px] mx-auto leading-relaxed">
              {t.metrics.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-[800px] mx-auto">
              {[
                {
                  label: t.metrics.panelsLabel,
                  value: liveStats ? String(liveStats.panels) : "—",
                  desc: t.metrics.panelsDesc(liveStats?.windowDays ?? 30),
                  color: "pink",
                },
                {
                  label: t.metrics.serversLabel,
                  value: liveStats ? String(liveStats.servers) : "—",
                  desc: t.metrics.serversDesc,
                  color: "purple",
                },
              ].map((metric, i) => (
                <div
                  key={i}
                  className="p-6 md:p-10 text-center border border-white/10 border-t-0 border-b border-l-0 border-r-0 md:py-10 md:pb-20"
                >
                  <div
                    className={`text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-4 flex items-center justify-center gap-2`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${metric.color === "pink" ? "bg-pink-400/60" : "bg-purple-400/60"}`}
                    />
                    {metric.label}
                  </div>
                  <div className="font-serif text-[48px] md:text-[72px] leading-none font-medium">
                    <AnimatedCounter value={metric.value} />
                  </div>
                  <div className="text-[11px] md:text-xs text-[#A7ABB3] mt-3">{metric.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="relative py-20 md:py-32 bg-[#0B0C0F]">
          <div className="text-center mb-16 md:mb-24 px-4">
            <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-10 flex flex-row-reverse items-center justify-start gap-2 pr-[15%]">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
              {t.security.eyebrow}
            </div>
            <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
              {t.security.title}
            </h2>
            <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
              {t.security.subtitle}
            </p>
          </div>

          <div className="max-w-[1120px] mx-auto px-4 flex flex-col gap-16 md:gap-24">
            {securityShowcase.map((item, index) => {
              const mediaFirst = index % 2 === 1
              const showGroup = index > 0 && item.group !== securityShowcase[index - 1].group

              return (
                <div key={item.title}>
                  {showGroup && (
                    <div className="flex items-center gap-4 mb-8 md:mb-10">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-pink-400">{item.group}</span>
                      <span className="h-px flex-1 bg-white/10" />
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                    <div className={mediaFirst ? "md:order-2" : ""}>
                      <h3 className="font-serif text-[24px] md:text-[30px] leading-[1.15] font-medium mb-4 text-balance">
                        {item.title}
                      </h3>
                      <p className="text-[#A7ABB3] text-sm md:text-base leading-relaxed mb-4">{item.description}</p>
                      <div className="border-l border-pink-400/30 pl-4">
                        <p className="text-[#F2F3F5] text-sm leading-relaxed">{item.highlight}</p>
                      </div>
                    </div>
                    <div
                      className={`relative flex items-center justify-center overflow-hidden ${item.ascii ? "py-4 md:py-6" : "aspect-[4/3] md:aspect-[16/9]"
                        } ${mediaFirst ? "md:order-1" : ""}`}
                      style={{ containerType: "inline-size" }}
                    >
                      {item.ascii && (
                        <LazyMount
                          className="w-full"
                          rootMargin="700px 0px"
                          placeholder={<div aria-hidden className="h-[220px] w-full md:h-[280px]" />}
                        >
                          <ShowcaseAscii name={item.ascii} />
                        </LazyMount>
                      )}
                      {/* Aquí va tu ASCII o imagen */}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section id="map" className="relative py-20 md:py-32 animate-on-scroll bg-[#0B0C0F]">
          <div className="text-center mb-12 md:mb-16 px-4">
            <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
              {t.map.eyebrow}
            </div>
            <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
              {t.map.title}
            </h2>
            <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
              {t.map.subtitle}
            </p>
          </div>

          <LazyMount
            className="relative aspect-[1138/640] w-full"
            style={{
              maskImage: "linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
            }}
            placeholder={
              <img
                src="/ocean-poster.webp"
                alt=""
                aria-hidden="true"
                width={1440}
                height={810}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-80"
              />
            }
          >
            <AsciiOcean label={t.map.oceanLabel} />
          </LazyMount>
        </section>

        {/* Carrusel de plantillas entre el mapa y las funciones */}
        <section className="relative w-full overflow-hidden bg-[#0B0C0F] py-14 md:py-20">
          <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[1.15fr_0.85fr]">
            <div
              className="relative order-2 h-[280px] w-full sm:h-[300px] lg:order-1 lg:h-[340px]"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, #000 24px, #000 calc(100% - 24px), transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, #000 24px, #000 calc(100% - 24px), transparent)",
              }}
            >
              <LazyMount
                className="h-full w-full"
                placeholder={
                  <div className="flex h-full w-full items-center justify-center rounded-[28px] border border-white/10 bg-white/[0.02]">
                    <div className="h-24 w-24 animate-pulse rounded-2xl bg-white/5" />
                  </div>
                }
              >
                <FlexCarousel
                  items={carouselItems}
                  preset="liquid"
                  intro="rise"
                  cardHeight={0.42}
                  gap={12}
                  squeeze={0.2}
                  focusOnClick
                  captions
                  fit="natural"
                  radius={0}
                  lensWidth={0.74}
                  lensHeight={1.18}
                  tilt={62}
                  roundness={1}
                  bend={0.34}
                  reach={0.38}
                  curl="twist"
                  dispersion={0.45}
                  liquid={0}
                  followCursor={false}
                  autoplay
                  interval={0.5}
                  captureWheel={false}
                  ariaLabel={t.carousel.label}
                  roledescription={t.carousel.roledescription}
                  ofLabel={t.carousel.of}
                  background="#0B0C0F"
                />
              </LazyMount>
            </div>
            <div className="order-1 max-w-[620px] lg:order-2 lg:max-w-none">
              <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                {t.carousel.eyebrow}
              </div>
              <h2 className="font-serif text-[30px] leading-[1.15] md:text-[36px] lg:text-[40px] lg:leading-[1.1] font-medium mb-4">
                {t.carousel.title}
              </h2>
              <p className="text-[#A7ABB3] text-sm md:text-base leading-relaxed">
                {t.carousel.subtitle}
              </p>
            </div>
          </div>
        </section>

        <section id="narrative" className="relative py-20 md:py-32 px-4 animate-on-scroll">
          <div className="max-w-[1120px] w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-stretch">
              <div className="max-w-[720px]">
                <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                  {t.features.eyebrow}
                </div>
                <h2 className="font-serif text-[36px] leading-[1.15] md:text-[56px] md:leading-[1.1] font-medium mb-8 text-balance">
                  {t.features.title}
                </h2>
                <p className="text-[#A7ABB3] text-base md:text-lg leading-relaxed mb-12">
                  {t.features.subtitle}
                </p>

                <div className="md:hidden mb-8">
                  <div className="rounded-[24px] p-1 w-full min-h-[160px] overflow-hidden">
                    <img
                      src={
                        [
                          "/drone.webp",
                          "/real-time-satellite.webp",
                          "/biodiversity-tracking.webp",
                          "/deforestation-detect.webp",
                        ][selectedFeature] || "/placeholder.svg"
                      }
                      alt={t.features.previewAlt}
                      width={900}
                      height={503}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-contain rounded-[20px] transition-opacity duration-300 ${imageFade ? "opacity-100" : "opacity-0"
                        }`}
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { ...t.features.items[0], icon: Satellite, image: "/drone.webp" },
                    { ...t.features.items[1], icon: PawPrint, image: "/real-time-satellite.webp" },
                    { ...t.features.items[2], icon: Trees, image: "/biodiversity-tracking.webp" },
                    { ...t.features.items[3], icon: CustomDroneIcon, image: "/deforestation-detect.webp" },
                  ].map((feature, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setImageFade(false)
                        setTimeout(() => {
                          setSelectedFeature(i)
                          setImageFade(true)
                          setAutoRotationKey((prev) => prev + 1)
                        }, 300)
                      }}
                      className={`relative w-full text-left flex gap-4 items-start p-5 transition-all duration-300 rounded-xs py-4 overflow-hidden ${selectedFeature === i ? "border border-white/20" : "border border-white/10"
                        }`}
                    >
                      <feature.icon
                        className={`w-6 h-6 flex-shrink-0 mt-1 transition-colors ${selectedFeature === i ? "text-green-400" : "text-green-800/60"
                          }`}
                      />
                      <div className="flex-1">
                        <h3 className="text-base md:text-lg font-medium mb-1">{feature.title}</h3>
                        <p className="text-sm md:text-base text-[#A7ABB3]">{feature.desc}</p>
                      </div>
                      {selectedFeature === i && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                          <div className="h-full bg-white progress-bar" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hidden md:flex items-stretch justify-center">
                <div className="relative w-full h-full h-[200px]">
                  {[
                    {
                      title: t.features.items[0].title,
                      image: "/drone.webp",
                    },
                    {
                      title: t.features.items[1].title,
                      image: "/real-time-satellite.webp",
                    },
                    {
                      title: t.features.items[2].title,
                      image: "/biodiversity-tracking.webp",
                    },
                    {
                      title: t.features.items[3].title,
                      image: "/deforestation-detect.webp",
                    },
                  ].map((feature, i) => {
                    const positionInStack = (i - selectedFeature + 4) % 4
                    const isActive = positionInStack === 0

                    return (
                      <div
                        key={i}
                        className="absolute inset-0 p-1 transition-all duration-600 ease-out"
                        style={{
                          zIndex: 4 - positionInStack,
                          transform: `translateX(${positionInStack * 16}px) scale(${1 - positionInStack * 0.02})`,
                          opacity: isActive ? (imageFade ? 1 : 1) : 0.6 - positionInStack * 0.15,
                        }}
                      >
                        <img
                          src={feature.image || "/placeholder.svg"}
                          alt={feature.title}
                          width={900}
                          height={503}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain rounded-[20px]"
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="relative py-20 md:py-32 px-4 animate-on-scroll">
          <div className="max-w-[800px] w-full mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                {t.faq.eyebrow}
              </div>
              <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
                {t.faq.lead}
                <span
                  className="inline-block"
                  style={{
                    background: "linear-gradient(135deg, #d9a7c7 0%, #fffcdc 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {t.faq.accent}
                </span>
                {t.faq.tail}
              </h2>
              <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
                {t.faq.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {t.faq.items.map((faq, i) => (
                <div
                  key={i}
                  className="border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/20"
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="text-base md:text-lg font-medium pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 text-[#A7ABB3] transition-transform duration-300 ${openFaqIndex === i ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                  >
                    <p className="px-6 pb-6 text-sm md:text-base text-[#A7ABB3] leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cta"
          className="relative py-24 md:py-40 px-4 animate-on-scroll overflow-hidden pt-0"
        >

          <LazyMount className="absolute inset-0" rootMargin="700px 0px">
            <Ascii
              piece={cloudsea}
              style={{
                position: "absolute",
                top: "45%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "100%",
                height: "150%",
              }}
            />
          </LazyMount>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F] via-[#0B0C0F]/60 to-transparent pointer-events-none" />
          <div className="max-w-[800px] w-full mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 glass-pill px-4 py-2 rounded-full mb-8 text-xs md:text-sm text-[#A7ABB3]">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
              {t.cta.badge}
            </div>

            <h2 className="font-serif text-[40px] leading-[1.15] md:text-[64px] md:leading-[1.1] font-medium mb-6 text-balance">
              {t.cta.title}
            </h2>
            <p className="text-[#A7ABB3] text-base md:text-lg mb-10 leading-relaxed max-w-[560px] mx-auto">
              {t.cta.subtitle}
            </p>

            <Button className="glass-button text-base rounded-full bg-white/5 border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300 text-white px-8 py-6 md:text-base">
              {t.cta.button}
            </Button>
          </div>
        </section>
      </main>

      <section className="relative w-full bg-[#0b0c10] overflow-hidden">
        <footer className="relative z-10 px-4 border-t border-white/5 py-8">
          <div className="max-w-[1120px] w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
              {/* Brand */}
              <div className="flex flex-col gap-4">
                <div className="text-lg font-semibold font-mono">Aether Panel</div>
                <p className="text-xs text-[#A7ABB3] leading-relaxed">
                  {t.footer.brandText}
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <a href="https://github.com/Aether-Panel/Panel" target="_blank" rel="noopener noreferrer"
                    className="text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors" aria-label={t.footer.githubLabel}>
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://discord.gg/YrTVPRKr37" target="_blank" rel="noopener noreferrer"
                    className="text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors" aria-label={t.footer.discordLabel}>
                    <FaDiscord className="w-4 h-4" />
                  </a>
                  <a href="https://paypal.me/aetherpanel" target="_blank" rel="noopener noreferrer"
                    className="text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors" aria-label={t.footer.donateLabel}>
                    <FaPaypal className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Project */}
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">{t.footer.project}</div>
                <div className="flex flex-col gap-3">
                  <a href="https://github.com/Aether-Panel/Panel" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.github}</a>
                  <a href="https://github.com/Aether-Panel/Panel/issues" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.issues}</a>
                  <a href="https://github.com/Aether-Panel/Panel/blob/main/docs/en/setup/01-installation.md" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.installation}</a>
                  <a href="https://github.com/Aether-Panel/Panel/blob/main/docs/en/reference/11-api-reference.md" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.api}</a>
                </div>
              </div>

              {/* Ecosystem */}
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">{t.footer.ecosystem}</div>
                <div className="flex flex-col gap-3">
                  <a href="https://discord.gg/YrTVPRKr37" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.discord}</a>
                  <a href="https://paypal.me/aetherpanel" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.donate}</a>
                  <a href="https://services.aetherpanel.es/es" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.services}</a>
                  <a href="https://templates.aetherpanel.es" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">{t.footer.templates}</a>
                </div>
              </div>

              {/* Docs */}
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">{t.footer.docs}</div>
                <p className="text-xs text-[#A7ABB3] mb-3">{t.footer.docsText}</p>
                <div className="flex flex-col gap-2">
                  <input
                    type="email"
                    placeholder={t.footer.emailPlaceholder}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs text-[#F2F3F5] placeholder-[#A7ABB3] focus:outline-none focus:border-pink-400/50 focus:ring-1 focus:ring-pink-400/20 transition-all"
                  />
                  <button className="px-4 py-2 border rounded-lg text-xs font-medium hover:bg-amber-500/30 hover:border-amber-500/50 transition-all bg-amber-700 border-orange-400 text-white">
                    {t.footer.subscribe}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#A7ABB3]">
              <div>{t.footer.rights}</div>
              <div className="flex gap-6">
                <button type="button" onClick={() => scrollToSection("security")} className="hover:text-[#F2F3F5] transition-colors">{t.footer.privacy}</button>
                <button type="button" onClick={() => scrollToSection("faq")} className="hover:text-[#F2F3F5] transition-colors">{t.footer.terms}</button>
                <button type="button" onClick={() => scrollToSection("cta")} className="hover:text-[#F2F3F5] transition-colors">{t.footer.cookies}</button>
              </div>
            </div>
          </div>
        </footer>

        {/* ASCII grande y centrado, debajo del footer */}
        <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[380px] flex items-center justify-center pointer-events-none">
          {/* Fundido desde el footer */}
          <div className="absolute inset-x-0 top-0 h-16 z-10 bg-gradient-to-b from-[#0b0c10] to-transparent" />
          <LazyMount className="origin-center scale-[0.7] sm:scale-[1.4] lg:scale-[2.4]" rootMargin="600px 0px">
            <Ascii piece={dissolve} />
          </LazyMount>
        </div>
      </section>
    </div>
  )
}
