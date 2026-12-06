"use client"

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react"

interface LazyMountProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  placeholder?: ReactNode
  /** How far before the viewport the content mounts. */
  rootMargin?: string
}

/**
 * Renders its children only when the wrapper gets close to the viewport.
 * Used for the WebGL pieces (ocean, carousel), so their engine, shaders and
 * textures never run during the initial load.
 */
export function LazyMount({
  children,
  className,
  style,
  placeholder = null,
  rootMargin = "800px 0px",
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (visible) return
    const element = ref.current
    if (!element) return

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [rootMargin, visible])

  return (
    <div ref={ref} className={className} style={style}>
      {visible ? children : placeholder}
    </div>
  )
}
