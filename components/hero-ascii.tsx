"use client"

import { useEffect, useState } from "react"
import { Ascii } from "ascii.rest/react"
import * as snowtrain from "@/components/ui/ASCII/snow-train"

/**
 * Hero background. Mounted after the first paint/idle and at a lower frame
 * rate on phones, so its canvas never delays FCP/LCP.
 */
export function HeroAscii() {
  const [ready, setReady] = useState(false)
  const [fps, setFps] = useState(9)

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)")
    const sync = () => setFps(mobile.matches ? 4 : 9)
    sync()
    mobile.addEventListener("change", sync)

    let cancelled = false
    let timeoutId: number | undefined
    let idleId: number | undefined

    const enable = () => {
      if (!cancelled) setReady(true)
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
      mobile.removeEventListener("change", sync)
    }
  }, [])

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    >
      {ready && (
        <Ascii
          piece={snowtrain}
          options={{ fps }}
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
  )
}
