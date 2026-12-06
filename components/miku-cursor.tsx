"use client"

import { useEffect, useRef, useState } from "react"

type CursorState =
  | "default"
  | "pointer"
  | "text"
  | "grab"
  | "grabbing"
  | "zoom-in"
  | "zoom-out"
  | "not-allowed"
  | "wait"
  | "help"
  | "crosshair"
  | "ew-resize"
  | "ns-resize"
  | "nwse-resize"

interface CursorSpec {
  frames: string[]
  /** Duration in milliseconds per frame (derived from .ani jiffies: jiffies * 1000 / 60). */
  durations?: number[]
  /** Hotspot offset in CSS pixels for the rendered cursor size. */
  hotspot: [number, number]
}

const CURSOR_SIZE = 52
const JIFFY_MS = 1000 / 60

const makeFrames = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/cursor/miku-web/${prefix}-${i}.png`)

const jiffies = (values: number[]) => values.map((v) => Math.round(v * JIFFY_MS))

// Scale factor from 32px base hotspot to CURSOR_SIZE
const scaleHotspot = (x: number, y: number): [number, number] => [
  Math.round((x * CURSOR_SIZE) / 32),
  Math.round((y * CURSOR_SIZE) / 32),
]

const CURSORS: Record<CursorState, CursorSpec> = {
  default: {
    frames: makeFrames("default", 8),
    durations: jiffies([7, 7, 7, 7, 7, 7, 7, 7]),
    hotspot: [0, 0],
  },
  pointer: {
    frames: makeFrames("pointer", 8),
    durations: jiffies([7, 10, 10, 10, 10, 10, 7, 10]),
    hotspot: scaleHotspot(5, 1),
  },
  grab: {
    frames: makeFrames("grabbing", 8),
    durations: jiffies([7, 10, 10, 10, 10, 10, 7, 10]),
    hotspot: scaleHotspot(7, 2),
  },
  grabbing: {
    frames: makeFrames("grabbing", 8),
    durations: jiffies([7, 10, 10, 10, 10, 10, 7, 10]),
    hotspot: scaleHotspot(7, 2),
  },
  "zoom-in": {
    frames: makeFrames("zoom-in", 8),
    durations: jiffies([10, 10, 10, 10, 10, 10, 10, 10]),
    hotspot: scaleHotspot(5, 5),
  },
  "zoom-out": {
    frames: makeFrames("zoom-out", 8),
    durations: jiffies([10, 10, 10, 10, 10, 10, 10, 10]),
    hotspot: scaleHotspot(5, 5),
  },
  "not-allowed": {
    frames: makeFrames("not-allowed", 8),
    durations: jiffies([5, 5, 5, 5, 5, 5, 5, 5]),
    hotspot: scaleHotspot(12, 12),
  },
  wait: {
    frames: makeFrames("wait", 8),
    durations: jiffies([7, 7, 7, 7, 7, 7, 7, 7]),
    hotspot: [0, 0],
  },
  help: {
    frames: makeFrames("help", 8),
    durations: jiffies([7, 7, 7, 7, 7, 7, 7, 7]),
    hotspot: [0, 0],
  },
  text: {
    frames: ["/cursor/miku-web/text.png"],
    hotspot: scaleHotspot(15, 16),
  },
  crosshair: {
    frames: ["/cursor/miku-web/crosshair.png"],
    hotspot: scaleHotspot(15, 16),
  },
  "ew-resize": {
    frames: ["/cursor/miku-web/ew-resize.png"],
    hotspot: scaleHotspot(16, 16),
  },
  "ns-resize": {
    frames: ["/cursor/miku-web/ns-resize.png"],
    hotspot: scaleHotspot(16, 16),
  },
  "nwse-resize": {
    frames: ["/cursor/miku-web/nwse-resize.png"],
    hotspot: scaleHotspot(16, 16),
  },
}

function resolveCursorState(target: EventTarget | null, isDragging: boolean): CursorState {
  if (!(target instanceof Element)) return "default"

  if (
    target.closest(
      ":disabled, [aria-disabled='true'], .cursor-not-allowed, .disabled\\:cursor-not-allowed:disabled",
    )
  ) {
    return "not-allowed"
  }

  if (target.closest(".cursor-wait, [aria-busy='true']")) return "wait"
  if (target.closest(".cursor-help")) return "help"

  if (target.closest(".flex-carousel[data-dragging]") || (isDragging && target.closest(".flex-carousel"))) {
    return "grabbing"
  }
  if (target.closest(".flex-carousel[data-hover='open'], .cursor-zoom-in")) return "zoom-in"
  if (target.closest(".flex-carousel[data-hover='close'], .cursor-zoom-out")) return "zoom-out"
  if (target.closest(".flex-carousel, .cursor-grab")) return isDragging ? "grabbing" : "grab"
  if (target.closest(".cursor-grabbing, .cursor-move")) return "grabbing"

  if (target.closest(".cursor-ew-resize, .cursor-e-resize, .cursor-w-resize, .cursor-col-resize")) {
    return "ew-resize"
  }
  if (target.closest(".cursor-ns-resize, .cursor-n-resize, .cursor-s-resize, .cursor-row-resize")) {
    return "ns-resize"
  }
  if (target.closest(".cursor-nwse-resize")) return "nwse-resize"
  if (target.closest(".cursor-crosshair")) return "crosshair"

  if (
    target.closest(
      "a[href], button:not(:disabled), [role='button']:not([aria-disabled='true']), summary, select:not(:disabled), label[for], input[type='checkbox']:not(:disabled), input[type='radio']:not(:disabled), input[type='submit']:not(:disabled), input[type='button']:not(:disabled), .cursor-pointer",
    )
  ) {
    return "pointer"
  }

  if (
    target.closest(
      "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']):not([type='range']):not([type='color']):not([type='file']), textarea, [contenteditable='true'], .cursor-text",
    )
  ) {
    return "text"
  }

  // Fallback for inline style="cursor: ..."
  const styled = target.closest<HTMLElement>("[style*='cursor']")
  if (styled) {
    const inlineCursor = styled.style.cursor
    if (inlineCursor === "pointer") return "pointer"
    if (inlineCursor === "grab") return "grab"
    if (inlineCursor === "grabbing") return "grabbing"
    if (inlineCursor === "zoom-in") return "zoom-in"
    if (inlineCursor === "zoom-out") return "zoom-out"
    if (inlineCursor === "text") return "text"
    if (inlineCursor === "not-allowed") return "not-allowed"
    if (inlineCursor === "wait") return "wait"
    if (inlineCursor === "help") return "help"
    if (inlineCursor === "crosshair") return "crosshair"
  }

  return "default"
}

export function MikuCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)")

    let active = false
    let preloaded = false
    let visible = false
    let isPointerDown = false
    let posX = -100
    let posY = -100
    let currentState: CursorState = "default"
    let frameIndex = 0
    let timerId: number | null = null

    const clearAnimTimer = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId)
        timerId = null
      }
    }

    const applyTransform = () => {
      const wrapper = wrapperRef.current
      if (!wrapper) return
      const [hx, hy] = CURSORS[currentState].hotspot
      wrapper.style.transform = `translate3d(${posX - hx}px, ${posY - hy}px, 0)`
      wrapper.style.opacity = visible ? "1" : "0"
    }

    const renderCurrentFrame = () => {
      const img = imgRef.current
      if (!img) return
      const spec = CURSORS[currentState]
      const src = spec.frames[frameIndex % spec.frames.length]
      if (img.getAttribute("src") !== src) {
        img.setAttribute("src", src)
      }
    }

    const scheduleNextFrame = () => {
      clearAnimTimer()
      if (!active || !visible) return
      const spec = CURSORS[currentState]
      if (spec.frames.length <= 1) return

      const delay = spec.durations?.[frameIndex % spec.frames.length] ?? 117
      timerId = window.setTimeout(() => {
        frameIndex = (frameIndex + 1) % spec.frames.length
        renderCurrentFrame()
        scheduleNextFrame()
      }, delay)
    }

    const setCursorState = (next: CursorState) => {
      if (next === currentState) return
      currentState = next
      frameIndex = 0
      renderCurrentFrame()
      applyTransform()
      scheduleNextFrame()
    }

    const updateTargetState = (target: EventTarget | null) => {
      setCursorState(resolveCursorState(target, isPointerDown))
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        if (visible) {
          visible = false
          applyTransform()
          clearAnimTimer()
        }
        return
      }

      posX = e.clientX
      posY = e.clientY

      const wasHidden = !visible
      visible = true
      updateTargetState(e.target)
      applyTransform()
      if (wasHidden) {
        renderCurrentFrame()
        scheduleNextFrame()
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return
      isPointerDown = true
      updateTargetState(e.target)
    }

    const onPointerUp = (e: PointerEvent) => {
      isPointerDown = false
      updateTargetState(e.target)
    }

    const onMouseLeave = () => {
      visible = false
      isPointerDown = false
      applyTransform()
      clearAnimTimer()
    }

    const onScroll = () => {
      if (!visible) return
      const under = document.elementFromPoint(posX, posY)
      updateTargetState(under)
    }

    const preloadAllFrames = () => {
      if (preloaded) return
      preloaded = true
      const seen = new Set<string>()
      for (const spec of Object.values(CURSORS)) {
        for (const src of spec.frames) {
          if (seen.has(src)) continue
          seen.add(src)
          const pre = new Image()
          pre.src = src
        }
      }
    }

    const syncActivation = () => {
      const shouldActivate = finePointerMq.matches && !reducedMotionMq.matches
      if (shouldActivate === active) return
      active = shouldActivate
      setEnabled(shouldActivate)

      if (active) {
        document.documentElement.classList.add("miku-cursor-active")
        if (typeof window.requestIdleCallback === "function") {
          window.requestIdleCallback(preloadAllFrames, { timeout: 1000 })
        } else {
          window.setTimeout(preloadAllFrames, 300)
        }
        renderCurrentFrame()
        window.addEventListener("pointermove", onPointerMove, { passive: true })
        window.addEventListener("pointerdown", onPointerDown, { passive: true })
        window.addEventListener("pointerup", onPointerUp, { passive: true })
        window.addEventListener("scroll", onScroll, { passive: true })
        document.documentElement.addEventListener("mouseleave", onMouseLeave)
        window.addEventListener("blur", onMouseLeave)
      } else {
        document.documentElement.classList.remove("miku-cursor-active")
        visible = false
        clearAnimTimer()
        applyTransform()
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("pointerdown", onPointerDown)
        window.removeEventListener("pointerup", onPointerUp)
        window.removeEventListener("scroll", onScroll)
        document.documentElement.removeEventListener("mouseleave", onMouseLeave)
        window.removeEventListener("blur", onMouseLeave)
      }
    }

    syncActivation()
    finePointerMq.addEventListener("change", syncActivation)
    reducedMotionMq.addEventListener("change", syncActivation)

    return () => {
      finePointerMq.removeEventListener("change", syncActivation)
      reducedMotionMq.removeEventListener("change", syncActivation)
      if (active) {
        active = false
        document.documentElement.classList.remove("miku-cursor-active")
        clearAnimTimer()
        window.removeEventListener("pointermove", onPointerMove)
        window.removeEventListener("pointerdown", onPointerDown)
        window.removeEventListener("pointerup", onPointerUp)
        window.removeEventListener("scroll", onScroll)
        document.documentElement.removeEventListener("mouseleave", onMouseLeave)
        window.removeEventListener("blur", onMouseLeave)
      }
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[99999] pointer-events-none select-none opacity-0"
      style={{
        width: CURSOR_SIZE,
        height: CURSOR_SIZE,
        willChange: "transform",
      }}
    >
      <img
        ref={imgRef}
        src="/cursor/miku-web/default-0.png"
        alt=""
        width={CURSOR_SIZE}
        height={CURSOR_SIZE}
        draggable={false}
        className="w-full h-full block"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  )
}
