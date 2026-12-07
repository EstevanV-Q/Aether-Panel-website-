"use client"

import { useEffect, useRef, useState } from "react"

interface HeroWordProps {
  prefix: string
  words: string[]
  /** The longest prefix + word, used to reserve the line width. */
  ghost: string
}

/**
 * Isolated from LandingPage: rotating the word only re-renders this span
 * instead of the whole page every three seconds.
 */
export function HeroWord({ prefix, words, ghost }: HeroWordProps) {
  const [index, setIndex] = useState(0)
  const [fade, setFade] = useState(true)
  const swapTimeout = useRef<number | undefined>(undefined)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFade(false)
      swapTimeout.current = window.setTimeout(() => {
        setIndex((current) => (current + 1) % words.length)
        setFade(true)
      }, 300)
    }, 3000)

    return () => {
      window.clearInterval(interval)
      if (swapTimeout.current !== undefined) window.clearTimeout(swapTimeout.current)
    }
  }, [words.length])

  return (
    <span
      className={`block text-[min(6.7vw,80px)] leading-[1.05] font-light whitespace-nowrap transition-all duration-500 ${
        fade ? "opacity-100 blur-0" : "opacity-0 blur-lg"
      }`}
      style={{ willChange: "opacity, filter" }}
    >
      <span className="relative inline-block whitespace-nowrap">
        {/*
          Reserva el ancho de la palabra más larga sin escribirla en el DOM:
          `content` generado por CSS mantiene la maquetación estable pero no
          contamina el texto del <h1> que leen los buscadores.
        */}
        <span aria-hidden className="hero-word-ghost invisible" data-ghost={ghost} />
        <span className="absolute inset-0 text-center">
          {prefix} {words[index]}
        </span>
      </span>
    </span>
  )
}
