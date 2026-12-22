"use client"

import type React from "react"
import { useRef } from "react"

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  innerClassName?: string
}

/**
 * Linear/Vercel-style card with 1px cursor-tracking amber border glow and inner spotlight.
 * Updates CSS custom properties directly on the DOM node (zero React re-renders).
 */
export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-xl bg-white/[0.08] p-px transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      {/* Dynamic amber/orange border glow following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mouse-x, -200px) var(--mouse-y, -200px), rgba(245, 158, 11, 0.55), rgba(234, 88, 12, 0.22) 38%, transparent 70%)",
        }}
      />

      {/* Inner surface */}
      <div
        className={`relative h-full w-full rounded-[11px] bg-[#0d0c0b]/92 backdrop-blur-md ${innerClassName}`}
      >
        {/* Subtle inner radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[11px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--mouse-x, -200px) var(--mouse-y, -200px), rgba(245, 158, 11, 0.08), transparent 68%)",
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  )
}
