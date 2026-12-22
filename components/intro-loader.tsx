"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

interface IntroLoaderProps {
  onPhaseChange?: (phase: "intro" | "revealing" | "done") => void
}

const BOOT_STEPS = [
  { id: "01", label: "Base MySQL e pipelines ETL", threshold: 22 },
  { id: "02", label: "APIs REST e contexto RAG", threshold: 58 },
  { id: "03", label: "Interface pronta", threshold: 92 },
]

export function IntroLoader({ onPhaseChange }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      setVisible(false)
      onPhaseChange?.("done")
      return
    }

    onPhaseChange?.("intro")

    const duration = 1300 // ms to count 0 -> 100 smoothly (snappy ~2.05s total with curtain)
    const start = performance.now()
    let rafId = 0
    let doneTimer = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const val = Math.round(eased * 100)
      setProgress(val)

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setOpening(true)
          onPhaseChange?.("revealing")
          doneTimer = window.setTimeout(() => {
            setVisible(false)
            onPhaseChange?.("done")
          }, 700)
        }, 140)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      if (doneTimer) window.clearTimeout(doneTimer)
    }
  }, [onPhaseChange])

  const handleSkip = () => {
    setOpening(true)
    onPhaseChange?.("done")
    window.setTimeout(() => setVisible(false), 350)
  }

  return (
    <AnimatePresence>
      {visible && (
        <div
          className={`fixed inset-0 z-[90] overflow-hidden ${
            opening ? "pointer-events-none" : ""
          }`}
          aria-hidden={opening}
        >
          {/* Top curtain panel */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: opening ? "-100%" : "0%" }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            className="absolute top-0 right-0 left-0 h-1/2 bg-[#060606]"
          />

          {/* Bottom curtain panel */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: opening ? "100%" : "0%" }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            className="absolute right-0 bottom-0 left-0 h-1/2 bg-[#060606]"
          />

          {/* Center luminous amber seam that flashes as curtains split */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              opening
                ? { scaleX: 1.1, opacity: [0.95, 0] }
                : { scaleX: progress / 100, opacity: 0.7 }
            }
            transition={{ duration: opening ? 0.65 : 0.12, ease: "easeOut" }}
            className="pointer-events-none absolute top-1/2 right-0 left-0 h-[1.5px] origin-center -translate-y-1/2 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_24px_rgba(245,158,11,0.85)]"
          />

          {/* Center telemetry & kinetic counter */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{
              opacity: opening ? 0 : 1,
              scale: opening ? 0.96 : 1,
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
          >
            <div className="w-full max-w-md">
              <div className="flex items-end justify-between">
                <span className="font-mono-data text-[11px] tracking-[0.22em] text-amber-400/90 uppercase">
                  David Alisson · Portfolio
                </span>
                <span className="font-mono-data text-5xl font-bold tracking-tight text-stone-50 tabular-nums sm:text-6xl">
                  {String(progress).padStart(2, "0")}
                  <span className="text-2xl text-amber-400">%</span>
                </span>
              </div>

              {/* Amber progress bar */}
              <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 via-amber-500 to-orange-500 transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Real data-pipeline steps */}
              <div className="mt-5 space-y-2">
                {BOOT_STEPS.map((step) => {
                  const active = progress >= step.threshold
                  return (
                    <div
                      key={step.id}
                      className={`font-mono-data flex items-center justify-between text-xs transition-opacity duration-300 ${
                        active ? "opacity-100" : "opacity-25"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-stone-300">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active
                              ? "bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.9)]"
                              : "bg-stone-600"
                          }`}
                        />
                        {step.id} · {step.label}
                      </span>
                      <span className="text-[10px] text-amber-400/90">
                        {active ? "OK" : "..."}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {!opening && (
              <button
                type="button"
                onClick={handleSkip}
                className="font-mono-data fixed right-6 bottom-6 rounded-full border border-white/15 bg-[#0e0d0c]/80 px-3.5 py-1.5 text-[11px] tracking-wider text-stone-400 uppercase transition-colors hover:border-amber-400/50 hover:text-amber-300"
              >
                Pular
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
