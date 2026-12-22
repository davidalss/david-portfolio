"use client"

import { useEffect, useRef } from "react"

const GLYPHS = ["0", "1", "0", "1", "{", "}", "<", ">", "/", "S", "Q", "L", "A", "P", "I"]

/**
 * Lightweight amber-themed Matrix digital rain scoped exclusively to the Contact section.
 * Only runs while visible in viewport (IntersectionObserver) and tab is active.
 */
export function AmberMatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    const fontSize = 15
    let columns = 0
    let drops: number[] = []
    let speeds: number[] = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      columns = Math.floor(width / (fontSize + 4))
      drops = Array.from({ length: columns }, () => Math.random() * -30)
      speeds = Array.from({ length: columns }, () => 0.35 + Math.random() * 0.55)
    }

    resize()

    if (prefersReduced) {
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, monospace`
      ctx.fillStyle = "rgba(245, 158, 11, 0.18)"
      for (let i = 0; i < columns; i++) {
        for (let row = 0; row < Math.floor(height / (fontSize * 2)); row++) {
          if ((i + row) % 3 === 0) {
            const char = GLYPHS[(i * 7 + row) % GLYPHS.length]
            ctx.fillText(char, i * (fontSize + 4), row * fontSize * 2)
          }
        }
      }
      return
    }

    let rafId = 0
    let inView = false
    let tabHidden = document.hidden
    let lastTick = 0
    const frameInterval = 1000 / 24 // calm, cinematic 24fps digital rain

    const draw = (now: number) => {
      if (!inView || tabHidden) return
      rafId = window.requestAnimationFrame(draw)
      if (now - lastTick < frameInterval) return
      lastTick = now

      // Translucent dark trail fade
      ctx.fillStyle = "rgba(6, 6, 6, 0.14)"
      ctx.fillRect(0, 0, width, height)

      ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, monospace`

      for (let i = 0; i < columns; i++) {
        const x = i * (fontSize + 4)
        const y = drops[i] * fontSize

        if (y > 0 && y < height + fontSize) {
          const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          // Bright golden head + warm amber/orange body
          const isHead = Math.random() > 0.72
          ctx.fillStyle = isHead
            ? "rgba(254, 240, 138, 0.72)"
            : i % 3 === 0
              ? "rgba(234, 88, 12, 0.42)"
              : "rgba(245, 158, 11, 0.36)"
          ctx.fillText(char, x, y)
        }

        drops[i] += speeds[i]
        if (y > height && Math.random() > 0.96) {
          drops[i] = Math.random() * -12
        }
      }
    }

    const startIfReady = () => {
      if (inView && !tabHidden && !rafId) {
        lastTick = performance.now()
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) startIfReady()
        else stopLoop()
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    const onVisibility = () => {
      tabHidden = document.hidden
      if (tabHidden) stopLoop()
      else startIfReady()
    }

    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      stopLoop()
      observer.disconnect()
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000_45%,transparent_100%)]"
    />
  )
}
