"use client"

import { useEffect, useRef } from "react"
import { ocean } from "asciify-engine/kit"

interface AsciiOceanProps {
  label: string
}

export function AsciiOcean({ label }: AsciiOceanProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const handle = ocean(element, {
      creatures: [
        { kind: "shark" },
        { kind: "shark", size: 0.72 },
        { kind: "shark", size: 0.52 },
        { kind: "hammerhead", size: 0.85 },
        { kind: "school", count: 24 },
        { kind: "school", count: 18 },
      ],
      label,
      ink: "var(--text-primary)",
      tint: false,
      interactive: false,
      poster: "/ocean-poster.png",
      look: {
        hover: "none",
        cellSize: 6,
        charset: " 01",
      },
    })

    return () => handle.destroy()
  }, [label])

  return (
    <div
      ref={containerRef}
      className="relative aspect-[1138/640] w-full"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent, #000 7%, #000 93%, transparent)",
      }}
    />
  )
}
