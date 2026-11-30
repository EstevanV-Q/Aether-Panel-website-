"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { PawPrint, Trees, Satellite, Menu, X, Youtube, Instagram, ChevronDown, Github, Copy } from "lucide-react"
import { AnimatedText } from "@/components/animated-text"
import { CustomDroneIcon } from "@/components/drone-icon"
import { WorldMap } from "@/components/world-map"
import { experiences } from "@/lib/experience-data"
import type { Experience } from "@/lib/experience-data"
//import { Github } from "lucide-react";
import { FaDiscord, FaPaypal } from "react-icons/fa";

const securityShowcase: { ascii: string; group: string; title: string; description: string; highlight: string }[] = [
  // Seguridad
  {
    ascii: "matrix-rain",
    group: "Seguridad",
    title: "Contraseñas y sesiones resistentes a filtraciones",
    description: "Autenticación con bcrypt y sesiones cuyo token nunca se guarda en claro.",
    highlight:
      "El token de sesión es un UUID v4 aleatorio y en la base de datos solo se guarda su hash SHA-256. La sesión dura 1 hora de inactividad con renovación deslizante.",
  },
  {
    ascii: "split-flap",
    group: "Seguridad",
    title: "2FA/TOTP con recuperación de un solo uso",
    description: "Segundo factor real, con códigos de recuperación que tampoco se almacenan en claro.",
    highlight:
      "Se generan 10 códigos de recuperación de un solo uso guardados como hash blake2b-256; regenerarlos invalida los anteriores y cada código se borra al usarse.",
  },
  {
    ascii: "bar-chart",
    group: "Seguridad",
    title: "Limitador de intentos por cuenta, no por IP",
    description: "Protección contra fuerza bruta que funciona igual detrás de un proxy inverso.",
    highlight:
      "Se cuentan 10 intentos por cuenta cada 15 minutos, compartidos entre login web, OAuth2, contraseña SFTP y códigos 2FA.",
  },
  {
    ascii: "glider-gun",
    group: "Seguridad",
    title: "Anti-bot propio por prueba de trabajo",
    description: "Captcha interno activado por defecto, sin depender de un tercero.",
    highlight:
      "El reto SHA-256 va firmado con HMAC-SHA256, caduca a los 10 minutos y solo se acepta una vez; la solución no se puede reutilizar.",
  },
  {
    ascii: "glitch",
    group: "Seguridad",
    title: "Protección de mismo origen para cookies y WebSocket",
    description:
      "Cubre el CSRF que SameSite=Lax no cubre cuando el panel y un servidor de juego comparten IP.",
    highlight:
      "SameOriginGuard rechaza con 403 toda petición que lleve cookie del panel, cambie estado y venga de otro sitio.",
  },
  {
    ascii: "box-frames",
    group: "Seguridad",
    title: "Cabeceras HTTP, CORS y logs endurecidos",
    description: "Superficie web con defensas en profundidad.",
    highlight:
      "CORS permite llamadas desde cualquier origen, pero con AllowCredentials = false: otros sitios pueden usar un token bearer, nunca la cookie del usuario.",
  },
  {
    ascii: "maze",
    group: "Seguridad",
    title: "Modelo de permisos con límites duros",
    description: "Permisos granulares que no se pueden escalar guardando un scope en el sitio equivocado.",
    highlight:
      "Hay más de 70 scopes; una fila de permisos de servidor solo conserva scopes de servidor, así que un admin metido ahí se descarta.",
  },
  {
    ascii: "morse",
    group: "Seguridad",
    title: "Confianza panel ↔ nodo con JWT Ed25519",
    description: "Los nodos no aceptan órdenes sin una firma válida y ligada a ese nodo concreto.",
    highlight:
      "La audiencia del token es sha256('skypanel-daemon-aud:' + secretoDelNodo): un token capturado camino de un nodo no sirve contra otro.",
  },
  {
    ascii: "terminal",
    group: "Seguridad",
    title: "API keys de facturación con mínimo privilegio",
    description: "Integraciones tipo WHMCS/Paymenter sin sesiones humanas.",
    highlight:
      "Cada clave lleva su propia lista de acciones permitidas y se comprueba en cada ruta; no hereda los permisos de un administrador.",
  },
  {
    ascii: "tv-static",
    group: "Seguridad",
    title: "Secretos que la API nunca devuelve",
    description: "La configuración sensible se puede escribir, pero no leer desde el panel.",
    highlight:
      "GET /api/settings devuelve ******** para correo, Gemini, CurseForge, webhooks de Discord, licencia, S3, Cloudflare y Turnstile.",
  },
  {
    ascii: "filetree",
    group: "Seguridad",
    title: "Confinamiento de archivos con openat2",
    description:
      "Toda la E/S de archivos queda dentro de la carpeta del servidor, incluso ante enlaces simbólicos.",
    highlight:
      "Las rutas se abren con openat2 y RESOLVE_BENEATH: el kernel rechaza .., rutas absolutas y enlaces que salgan de la raíz.",
  },
  {
    ascii: "cube",
    group: "Seguridad",
    title: "Aislamiento de los contenedores de juego",
    description: "Cada servidor corre en Docker con un usuario sin privilegios y límites de kernel.",
    highlight:
      "El juego corre como 988:988, con capacidades peligrosas eliminadas, no-new-privileges y un límite de 4.096 procesos/hilos por contenedor.",
  },
  {
    ascii: "radar",
    group: "Seguridad",
    title: "Defensa SSRF en descargas de plantillas",
    description: "Las URLs que edita un cliente no pueden alcanzar servicios internos del nodo.",
    highlight:
      "Loopback, link-local (incluidos los metadatos de nube) y multicast se rechazan siempre; las redes privadas, por defecto.",
  },
  {
    ascii: "boot-log",
    group: "Seguridad",
    title: "Auditoría y trazabilidad",
    description: "Hay evidencia de accesos y cambios, con retención y sin filtrar tokens en los logs.",
    highlight:
      "El registro de actividad guarda inicios de sesión, fallos y cambios con IP y navegador, con retención de 90 días.",
  },
  {
    ascii: "spinners",
    group: "Seguridad",
    title: "Cadena de suministro y CI con controles de seguridad",
    description: "El proyecto se analiza automáticamente en cada push y pull request.",
    highlight:
      "El workflow ejecuta tests con -race, gofmt, go vet, golangci-lint, Staticcheck, gosec y tres escaneos de Trivy.",
  },
  // Instalación
  {
    ascii: "progress-bar",
    group: "Instalación",
    title: "Instalador reproducible y con exclusión mutua",
    description: "Un único script idempotente que se niega a correr dos veces a la vez.",
    highlight:
      "Usa set -Eeuo pipefail, umask 022 y un flock sobre /run/aetherpanel-install.lock: dos ejecuciones simultáneas no pueden pisarse.",
  },
  {
    ascii: "dna-helix",
    group: "Instalación",
    title: "Dependencias con verificación de origen",
    description: "No se confía en cualquier binario o repositorio.",
    highlight:
      "La clave GPG de Docker se compara contra la huella oficial 9DC858229FC7DD38854AE2D88D81803C0EBFCD88.",
  },
  {
    ascii: "rain",
    group: "Instalación",
    title: "Secretos generados y permisos restrictivos",
    description:
      "Las contraseñas no se escriben en la línea de comandos ni quedan legibles para otros usuarios.",
    highlight:
      "Las contraseñas salen de /dev/urandom y la del administrador se pasa por variable de entorno, nunca por argv.",
  },
  {
    ascii: "tunnel",
    group: "Instalación",
    title: "Base de datos y puertos expuestos solo donde deben",
    description: "La instalación con dominio reduce la superficie de red.",
    highlight:
      "Con dominio y Nginx, el puerto del panel se publica solo en 127.0.0.1: no se puede entrar por http://IP:8080 saltándose el HTTPS.",
  },
  {
    ascii: "lighthouse",
    group: "Instalación",
    title: "HTTPS y URL principal correctos desde el primer arranque",
    description: "La instalación deja el panel listo para cookies Secure y enlaces no manipulables.",
    highlight:
      "Con --domain --ssl se pide un certificado de Let's Encrypt por HTTP-01, se renueva solo y Nginx se recarga tras la renovación.",
  },
  {
    ascii: "solar-system",
    group: "Instalación",
    title: "Unión de nodos con código de un solo uso",
    description: "Añadir un nodo no obliga a copiar secretos a mano ni a abrir una sesión.",
    highlight:
      "El código se genera con 20 bytes aleatorios en base32, se guarda solo como hash SHA-256, dura una hora y se invalida al usarse.",
  },
  {
    ascii: "hourglass",
    group: "Instalación",
    title: "Operaciones destructivas con fricción",
    description: "Desinstalar o reinstalar no es un clic accidental.",
    highlight:
      "Las opciones que borran datos piden escribir una palabra de confirmación; antes de borrar se ofrece una copia de la base de datos y de storage/.",
  },
  // Actualización
  {
    ascii: "newtons-cradle",
    group: "Actualización",
    title: "Actualización con copia verificada y vuelta atrás",
    description: "La ruta install.sh --update está pensada para no dejar el panel roto.",
    highlight:
      "Guarda la imagen actual como :anterior y el commit previo; si la versión nueva no arranca, vuelve al código y a la imagen anteriores.",
  },
  {
    ascii: "fractal-tree",
    group: "Actualización",
    title: "La actualización no cambia de rama ni pisa la configuración local",
    description: "Se evita el clásico 'me actualicé y perdí mi configuración'.",
    highlight:
      "El .env se copia antes del checkout/pull y se restaura después; docker-compose.override.yml está fuera de git y sobrevive.",
  },
  {
    ascii: "cpu-meters",
    group: "Actualización",
    title: "Se construye antes de reiniciar",
    description: "La compilación no tumba el panel en marcha.",
    highlight:
      "panelUpdate.sh ejecuta docker compose build mientras el panel anterior sigue funcionando; solo después hace docker compose up -d.",
  },
  {
    ascii: "gauge",
    group: "Actualización",
    title: "Comprobación de actualización con puerta de CI",
    description:
      "No se ofrece una actualización porque sí: se compara el commit desplegado con la punta de la rama.",
    highlight:
      "Antes de ofrecerla se consultan los workflow_runs de CI sobre el commit nuevo: si están pendientes o han fallado, la actualización no se ofrece.",
  },
  {
    ascii: "sierpinski",
    group: "Actualización",
    title: "Endpoints de actualización con permisos y trazabilidad",
    description: "Actualizar no está al alcance de cualquier usuario.",
    highlight: "Los endpoints exigen settings.edit; los del nodo exigen el JWT Ed25519 del panel.",
  },
  {
    ascii: "contour-map",
    group: "Actualización",
    title: "Canal de actualización acotado",
    description: "Las entradas que vienen de GitHub o del repositorio se validan antes de usarse.",
    highlight:
      "Las consultas a GitHub son anónimas, con timeout de 15 segundos y límite de 8 MB; el SHA del commit y la rama se validan con expresiones regulares.",
  },
]
import { Ascii } from "ascii.rest/react"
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

export default function TerraPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [selectedFeature, setSelectedFeature] = useState(0)
  const [imageFade, setImageFade] = useState(true)
  const [autoRotationKey, setAutoRotationKey] = useState(0)
  const [dynamicWordIndex, setDynamicWordIndex] = useState(0)
  const [wordFade, setWordFade] = useState(true)
  const [dashboardScrollOffset, setDashboardScrollOffset] = useState(0)
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  const [versionPanelOpen, setVersionPanelOpen] = useState(false)
  const versionPanelRef = useRef<HTMLDivElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver>(null)

  const dynamicWords = ["Minecraft", "Rust", "Discord bots", "websites", "game servers", "Docker", "your panel"]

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

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)

      if (dashboardRef.current) {
        const dashboardRect = dashboardRef.current.getBoundingClientRect()
        const viewportHeight = window.innerHeight

        const rotationStart = viewportHeight * 0.8
        const rotationEnd = viewportHeight * 0.2

        if (dashboardRect.top >= rotationStart) {
          setDashboardScrollOffset(0)
        } else if (dashboardRect.top <= rotationEnd) {
          setDashboardScrollOffset(15)
        } else {
          const scrollRange = rotationStart - rotationEnd
          const currentProgress = rotationStart - dashboardRect.top
          const rotationProgress = currentProgress / scrollRange
          const tiltAngle = rotationProgress * 15
          setDashboardScrollOffset(tiltAngle)
        }
      }
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsLoaded(true)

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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="relative min-h-screen bg-[#0B0C0F] text-[#F2F3F5] overflow-x-hidden">
      <header className="nav-typography fixed top-6 left-6 md:w-auto md:right-auto right-6 z-50 border border-white/10 backdrop-blur-md bg-[#0B0C0F]/80 rounded-[16px]">
        <div className="w-full mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 md:gap-6 h-14">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-lg md:text-xl font-semibold font-mono hover:text-pink-400 transition-colors duration-300 shrink-0"
            >
              Aether Panel
            </button>

            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => window.open("https://docs.aetherpanel.es", "_blank", "noopener,noreferrer")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Docs
              </button>
              <button
                onClick={() => scrollToSection("metrics")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Stats
              </button>
              <button
                onClick={() => scrollToSection("map")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Deployed Worldwide
              </button>
              <button
                onClick={() => scrollToSection("narrative")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                FAQ
              </button>
              {/* <button
                onClick={() => scrollToSection("cta")}
                className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors duration-300"
              >
                Install
              </button> */}
            </nav>

            {/* Selector de versión + Panel (visible en móvil y escritorio) */}
            <div className="relative group ml-auto md:ml-0" ref={versionPanelRef}>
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

              <AnimatePresence>
                {versionPanelOpen && (
                  <motion.div
                    key="version-panel"
                    initial={{ opacity: 0, y: -10, scale: 0.96, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, scale: 0.97, filter: "blur(6px)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.7 }}
                    className="fixed left-6 right-6 top-[88px] md:absolute md:top-[38px] md:left-auto md:right-0 xl:left-0 xl:right-auto origin-top md:origin-top-right xl:origin-top-left md:w-[440px] rounded-xl border border-white/15 bg-[#0B0C0F]/95 backdrop-blur-3xl shadow-2xl z-50 overflow-hidden"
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
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08, duration: 0.28, ease: "easeOut" }}
                      className="relative z-30 p-4 md:p-5 h-full flex flex-col"
                    >
                      {/* Sección superior: dos columnas */}
                      <div className="flex">
                        {/* Izquierda: Version y Tecnologías */}
                        <div className="w-1/2 border-r border-white/20 pr-3 md:pr-5 pb-4 flex flex-col gap-4">
                          <div className="flex items-start gap-2">
                            <span className="text-pink-400 text-xs mt-0.5">✦</span>
                            <div className="flex flex-col items-start gap-0.5">
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">Version</p>
                              <p className="text-sm text-[#F2F3F5] font-medium">v2.2.0</p>
                              <p className="text-xs text-[#A7ABB3] leading-relaxed">Linux • Docker • amd64/arm64</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-pink-400 text-xs mt-0.5">✦</span>
                            <div className="flex flex-col items-start gap-1.5">
                              <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">Tecnologías</p>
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
                            <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">Novedades v2.2.0</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-start gap-2">
                              <span className="text-pink-400 text-[10px] mt-1">•</span>
                              <p className="text-xs text-[#A7ABB3] leading-relaxed">Templates comunitarios y visual editor</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-pink-400 text-[10px] mt-1">•</span>
                              <p className="text-xs text-[#A7ABB3] leading-relaxed">Permisos granulados por rol y servidor</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-pink-400 text-[10px] mt-1">•</span>
                              <p className="text-xs text-[#A7ABB3] leading-relaxed">Consola en vivo sobre WebSocket</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-pink-400 text-[10px] mt-1">•</span>
                              <p className="text-xs text-[#A7ABB3] leading-relaxed">Seguridad por defecto sin add-ons</p>
                            </div>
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
                            <p className="text-[10px] uppercase tracking-[0.15em] text-[#A7ABB3]">Proyecto</p>
                            <p className="text-base text-[#F2F3F5] font-medium">Aether Panel</p>
                          </div>
                        </div>
                        <p className="text-xs md:text-sm text-[#A7ABB3] leading-relaxed">
                          Panel de código abierto para servidores de juegos y servicios. Cada servidor en su propio contenedor Docker, sin costes de licencia, nunca.
                        </p>

                        {/* Contenedor del botón Donar adaptable a móvil y escritorio */}
                        <div className="mt-4 flex w-full justify-center">
                          <button className="group relative w-full max-w-[270px] overflow-hidden rounded-xl border border-pink-400/35 bg-pink-400/10 py-2.5 px-6 text-base font-medium text-pink-300 backdrop-blur-md transition-all duration-300 hover:border-pink-400/75 hover:bg-pink-400/20 hover:text-white hover:shadow-[0_0_24px_rgba(244,114,182,0.3)] active:scale-[0.98]">
                            {/* Texto desplazado ligeramente a la derecha para equilibrar visualmente el corazón */}
                            <span className="relative z-10 flex items-center justify-center pl-5 tracking-wide">
                              Donar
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
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                if (versionPanelOpen) setVersionPanelOpen(false);
              }}
              className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors duration-300"
              aria-label="Toggle menu"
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
              Stats
            </button>
            <button
              onClick={() => scrollToSection("map")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              Deployed Worldwide
            </button>
            <button
              onClick={() => scrollToSection("narrative")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("cta")}
              className="w-full text-left font-serif text-4xl sm:text-5xl md:text-7xl font-light leading-[1.05] text-[#F2F3F5] hover:text-pink-400 transition-colors duration-300"
            >
              Install
            </button>
          </div>
        </div>
      )}

      <section
        ref={heroRef}
        className={`relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16 md:pt-32 md:pb-24 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${isLoaded ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
      >
        {/* Fondo ASCII temporal (reemplaza Fondo1.jpg) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Ascii
            piece={snowtrain}
            style={{
              position: "absolute",
              top: "35%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100%",
              height: "100%",
            }}
          />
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

        <div
          className="max-w-[1120px] w-full mx-auto relative z-10"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        >
          <div className="text-center mb-8 md:mb-12">
            <h1 className="font-serif text-[44px] leading-[1.1] md:text-[72px] md:leading-[1.05] font-medium mb-6">
              <span
                className={`block stagger-reveal text-[min(6.7vw,80px)] leading-[1.05] font-light whitespace-nowrap transition-all duration-500 ${wordFade ? "opacity-100 blur-0" : "opacity-0 blur-lg"
                  }`}
              >
                <span className="relative inline-block whitespace-nowrap">
                  {/* Reserva el ancho de la palabra más larga para que la línea no se mueva */}
                  <span aria-hidden className="invisible">
                    All your Discord bots
                  </span>
                  <span className="absolute inset-0 text-center">
                    All your <AnimatedText key={dynamicWordIndex} text={dynamicWords[dynamicWordIndex]} delay={0} />
                  </span>
                </span>
              </span>
              <span
                className="block stagger-reveal text-[min(6.7vw,80px)] leading-[1.05] font-light whitespace-nowrap"
                style={{ animationDelay: "90ms" }}
              >
                servers. One panel.
              </span>
            </h1>
            <div className="relative max-w-[640px] mx-auto mb-8 stagger-reveal" style={{ animationDelay: "180ms" }}>
              {/* Halo oscuro que tapa los puntos detrás del texto */}
              <div
                aria-hidden
                className="absolute -inset-x-6 -inset-y-4 -z-10 rounded-3xl bg-[#05070d]/70 blur-xl"
              />

              <p className="text-[#D5D9E0] text-base md:text-lg leading-relaxed font-medium [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_0_18px_rgba(0,0,0,0.8)]">
                The open-source game server panel for{" "}
                <span className="font-bold text-yellow-200">Minecraft</span>,{" "}
                <span className="font-bold text-amber-300">Rust</span>,{" "}
                <span className="font-bold bg-gradient-to-r from-sky-200 to-blue-400 bg-clip-text text-transparent [text-shadow:none]">
                  Discord bots
                </span> and websites, side by side. Every server in its own{" "}
                <span className="font-bold text-white">Docker container</span>, on your machine, with{" "}
                <span className="font-bold text-red-300">no licence fees</span>.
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
                      aria-label="Copy install command"
                    >
                      <Copy className="w-4 h-4 md:w-5 h-5" />
                    </button>
                  </div>
                </div>
                {copied && (
                  <span className="text-xs text-green-400 animate-pulse">
                    ¡Copiado!
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-20 stagger-reveal" style={{ animationDelay: "360ms" }} ref={dashboardRef}>
            <div style={{ perspective: "1200px" }}>
              <div
                className="relative aspect-[16/10] md:aspect-[16/9] rounded-[24px] overflow-hidden"
                style={{
                  transform: `rotateX(${dashboardScrollOffset}deg)`,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.05s linear",
                }}
              >
                <img
                  src="/dashboard-screenshot.png"
                  alt="Aether Panel dashboard"
                  className="object-cover dashboard-image w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 border-y border-white/5 bg-[#0B0C0F] overflow-hidden md:py-8 md:pt-8 md:pb-4">
        <div className="w-full">
          <p className="text-center text-xs md:text-sm uppercase tracking-[0.2em] text-[#A7ABB3] mb-8">
            Projects and communities that back Aether Panel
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
                    alt={`Partner logo ${i + 1}`}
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
            Server{" "}
            <span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #d9a7c7 0%, #fffcdc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stats
            </span>{" "}
            at Scale
          </h2>

          <p className="text-[#A7ABB3] text-sm md:text-base mb-12 md:mb-16 text-center max-w-[600px] mx-auto leading-relaxed">
            One command on a Linux box with Docker. The installer does the rest.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-[800px] mx-auto">
            {[
              { label: "COMMUNITY TEMPLATES", value: "61", desc: "ready to go", color: "pink" },
              { label: "ROLE PERMISSIONS", value: "73", desc: "granular permissions", color: "purple" },
              { label: "ACTIVE SERVERS", value: "11", desc: "running in the last 30 days", color: "pink" },
              { label: "LICENCE FEES", value: "0", desc: "forever, Apache 2.0", color: "purple" },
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
            panel security
          </div>
          <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
            Your security, always up to date
          </h2>
          <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
            Contraseñas, sesiones, permisos y aislamiento: seguridad en profundidad en cada capa del panel.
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
                    {item.ascii && <ShowcaseAscii name={item.ascii} />}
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
            DEPLOYED WORLDWIDE
          </div>
          <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
            Your servers, anywhere
          </h2>
          <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
            Add servers as secondary nodes and manage them from the main panel.
          </p>
        </div>

        <WorldMap
          experiences={experiences}
          selectedExperience={selectedExperience}
          onSelectExperience={setSelectedExperience}
        />
      </section>

      <section id="narrative" className="relative py-20 md:py-32 px-4 animate-on-scroll">
        <div className="max-w-[1120px] w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-stretch">
            <div className="max-w-[720px]">
              <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                PANEL FEATURES
              </div>
              <h2 className="font-serif text-[36px] leading-[1.15] md:text-[56px] md:leading-[1.1] font-medium mb-8 text-balance">
                Everything you expect from a hosting panel
              </h2>
              <p className="text-[#A7ABB3] text-base md:text-lg leading-relaxed mb-12">
                From live console and performance stats to file management and role permissions — everything ships
                as defaults, with no paid add-ons.
              </p>

              <div className="md:hidden mb-8">
                <div className="rounded-[24px] p-1 w-full min-h-[160px] overflow-hidden">
                  <img
                    src={
                      [
                        "/drone.png",
                        "/real-time-satellite.png",
                        "/biodiversity-tracking.png",
                        "/deforestation-detect.png",
                      ][selectedFeature] || "/placeholder.svg"
                    }
                    alt="Feature preview"
                    className={`w-full h-full object-contain rounded-[20px] transition-opacity duration-300 ${imageFade ? "opacity-100" : "opacity-0"
                      }`}
                  />
                </div>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: "Live Console",
                    desc: "Send commands and follow the log in real time over WebSocket",
                    icon: Satellite,
                    image: "/drone.png",
                  },
                  {
                    title: "Performance Stats",
                    desc: "CPU, memory, disk and network per server, with 24h and 7-day history",
                    icon: PawPrint,
                    image: "/real-time-satellite.png",
                  },
                  {
                    title: "File Manager",
                    desc: "Drag and drop files, folder and archive uploads, native SFTP on every node",
                    icon: Trees,
                    image: "/biodiversity-tracking.png",
                  },
                  {
                    title: "Community Templates",
                    desc: "61 templates ready to go, plus a visual editor to build your own",
                    icon: CustomDroneIcon,
                    image: "/deforestation-detect.png",
                  },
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
                    title: "Live Console",
                    image: "/drone.png",
                  },
                  {
                    title: "Performance Stats",
                    image: "/real-time-satellite.png",
                  },
                  {
                    title: "File Manager",
                    image: "/biodiversity-tracking.png",
                  },
                  {
                    title: "Community Templates",
                    image: "/deforestation-detect.png",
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
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="font-serif text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] font-medium mb-6 text-balance">
              Frequently asked{" "}
              <span
                className="inline-block"
                style={{
                  background: "linear-gradient(135deg, #d9a7c7 0%, #fffcdc 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                questions
              </span>
              ?
            </h2>
            <p className="text-[#A7ABB3] text-sm md:text-base max-w-[600px] mx-auto leading-relaxed">
              Everything you need to know about Aether Panel and our open-source game server platform.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Is it free?",
                answer:
                  "Yes. Aether Panel is released under the Apache 2.0 license: you can use, modify and distribute it, including in a hosting business.",
              },
              {
                question: "What do I need to install it?",
                answer:
                  "A Linux box with Docker. One command installs Docker if missing, builds the image, sets up Nginx, Let's Encrypt and the firewall, and creates your admin user. Tested on Ubuntu, Debian, Rocky Linux, Arch and openSUSE.",
              },
              {
                question: "Is it only for games?",
                answer:
                  "No. While it's built for game servers (Minecraft, Rust, ARK, FiveM, Palworld, Valheim, Counter-Strike and more), it also runs Discord bots, websites, Node.js, Python, Go, PHP, Laravel, databases and anything you can containerize.",
              },
              {
                question: "Is it related to PufferPanel?",
                answer:
                  "No. Aether Panel is an independent open-source project written in Go, with its own frontend in Astro and React.",
              },
              {
                question: "Can I use several machines?",
                answer:
                  "Yes. Add servers as secondary nodes and manage them from the main panel. Each node runs only the daemon and pulls its own base images.",
              },
              {
                question: "Can I sell servers with it?",
                answer:
                  "Yes. The Apache 2.0 license allows you to use Aether Panel in a hosting business. There are no licence fees, ever.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/20"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-base md:text-lg font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-[#A7ABB3] transition-transform duration-300 ${openFaqIndex === i ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  <p className="px-6 pb-6 text-sm md:text-base text-[#A7ABB3] leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="cta"
        className="relative py-24 md:py-40 px-4 animate-on-scroll overflow-hidden pt-0"

        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >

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
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C0F] via-[#0B0C0F]/60 to-transparent pointer-events-none" />
        <div className="max-w-[800px] w-full mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 glass-pill px-4 py-2 rounded-full mb-8 text-xs md:text-sm text-[#A7ABB3]">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            Open source. Always free.
          </div>

          <h2 className="font-serif text-[40px] leading-[1.15] md:text-[64px] md:leading-[1.1] font-medium mb-6 text-balance">
            Your panel, up and running before your coffee cools.
          </h2>
          <p className="text-[#A7ABB3] text-base md:text-lg mb-10 leading-relaxed max-w-[560px] mx-auto">
            One command on a Linux server with Docker. No licence fees, no paid add-ons.
          </p>

          <Button className="glass-button text-base rounded-full bg-white/5 border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-300 text-white px-8 py-6 md:text-base">
            Install for free
          </Button>
        </div>
      </section>

      <section className="relative w-full bg-[#0b0c10] overflow-hidden">
        <footer className="relative z-10 px-4 border-t border-white/5 py-8">
          <div className="max-w-[1120px] w-full mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
              {/* Brand */}
              <div className="flex flex-col gap-4">
                <div className="text-lg font-semibold font-mono">Aether Panel</div>
                <p className="text-xs text-[#A7ABB3] leading-relaxed">
                  Open-source panel for game servers and services. Version 2.2.0, Apache 2.0 license.
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <a href="https://github.com/Aether-Panel/Panel" target="_blank" rel="noopener noreferrer"
                    className="text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors" aria-label="GitHub">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://discord.gg/YrTVPRKr37" target="_blank" rel="noopener noreferrer"
                    className="text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors" aria-label="Discord">
                    <FaDiscord className="w-4 h-4" />
                  </a>
                  <a href="https://paypal.me/aetherpanel" target="_blank" rel="noopener noreferrer"
                    className="text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors" aria-label="Donate">
                    <FaPaypal className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Project */}
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">Project</div>
                <div className="flex flex-col gap-3">
                  <a href="https://github.com/Aether-Panel/Panel" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">GitHub</a>
                  <a href="https://github.com/Aether-Panel/Panel/issues" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">Issues</a>
                  <a href="https://github.com/Aether-Panel/Panel/blob/main/docs/en/setup/01-installation.md" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">Installation</a>
                  <a href="https://github.com/Aether-Panel/Panel/blob/main/docs/en/reference/11-api-reference.md" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">API</a>
                </div>
              </div>

              {/* Ecosystem */}
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">Ecosystem</div>
                <div className="flex flex-col gap-3">
                  <a href="https://discord.gg/YrTVPRKr37" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">Discord</a>
                  <a href="https://paypal.me/aetherpanel" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">Donate</a>
                  <a href="https://services.aetherpanel.es/es" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">Aether Services</a>
                  <a href="https://templates.aetherpanel.es" className="text-sm text-[#A7ABB3] hover:text-[#F2F3F5] transition-colors">Templates</a>
                </div>
              </div>

              {/* Docs */}
              <div className="flex flex-col gap-4">
                <div className="text-xs uppercase tracking-[0.15em] text-[#F2F3F5] font-semibold mb-2">Docs</div>
                <p className="text-xs text-[#A7ABB3] mb-3">Installation, API reference and troubleshooting.</p>
                <div className="flex flex-col gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs text-[#F2F3F5] placeholder-[#A7ABB3] focus:outline-none focus:border-pink-400/50 focus:ring-1 focus:ring-pink-400/20 transition-all"
                  />
                  <button className="px-4 py-2 border rounded-lg text-xs font-medium hover:bg-pink-500/30 hover:border-pink-500/50 transition-all bg-amber-700 border-orange-400 text-white">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#A7ABB3]">
              <div>© 2025 Aether Panel. All rights reserved.</div>
              <div className="flex gap-6">
                <a href="#" className="hover:text-[#F2F3F5] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#F2F3F5] transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-[#F2F3F5] transition-colors">Cookie Settings</a>
              </div>
            </div>
          </div>
        </footer>

        {/* ASCII grande y centrado, debajo del footer */}
        <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[380px] flex items-center justify-center pointer-events-none">
          {/* Fundido desde el footer */}
          <div className="absolute inset-x-0 top-0 h-16 z-10 bg-gradient-to-b from-[#0b0c10] to-transparent" />
          <div className="origin-center scale-[0.7] sm:scale-[1.4] lg:scale-[2.4]">
            <Ascii piece={dissolve} />
          </div>
        </div>
      </section>
    </div>
  )
}
