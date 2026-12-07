"use client"

import { useEffect, useRef, useState } from "react"

interface Stats {
  panels: number
  servers: number
  windowDays: number
}

interface LiveStatsProps {
  panelsLabel: string
  panelsDesc: (days: number) => string
  serversLabel: string
  serversDesc: string
}

function AnimatedCounter({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState("0")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const targetNum = Number.parseFloat(value.replace(/[^0-9.]/g, ""))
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

/**
 * Isolated from the page so the stats response only re-renders these two cards
 * instead of the whole landing page.
 */
export function LiveStats({ panelsLabel, panelsDesc, serversLabel, serversDesc }: LiveStatsProps) {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    let cancelled = false

    const loadStats = async () => {
      try {
        const response = await fetch("https://stats.aetherpanel.es/v1/stats", { cache: "no-store" })
        if (!response.ok) return
        const data = await response.json()
        if (cancelled) return
        if (typeof data?.panels === "number" && typeof data?.servers === "number") {
          setStats({
            panels: data.panels,
            servers: data.servers,
            windowDays: typeof data.windowDays === "number" ? data.windowDays : 30,
          })
        }
      } catch {
        // Si la API no responde se conserva el placeholder.
      }
    }

    // Wait for the page to finish loading before asking the API, so the
    // request never competes with hydration.
    if (document.readyState === "complete") {
      loadStats()
    } else {
      window.addEventListener("load", loadStats, { once: true })
    }
    const refresh = setInterval(loadStats, 5 * 60 * 1000)

    return () => {
      cancelled = true
      clearInterval(refresh)
      window.removeEventListener("load", loadStats)
    }
  }, [])

  const metrics = [
    {
      label: panelsLabel,
      value: stats ? String(stats.panels) : "—",
      desc: panelsDesc(stats?.windowDays ?? 30),
      color: "pink",
    },
    {
      label: serversLabel,
      value: stats ? String(stats.servers) : "—",
      desc: serversDesc,
      color: "purple",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-[800px] mx-auto">
      {metrics.map((metric, i) => (
        <div
          key={i}
          className="p-6 md:p-10 text-center border border-white/10 border-t-0 border-b border-l-0 border-r-0 md:py-10 md:pb-20"
        >
          <div className="text-[10px] md:text-xs uppercase tracking-[0.15em] text-[#A7ABB3] mb-4 flex items-center justify-center gap-2">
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
  )
}
