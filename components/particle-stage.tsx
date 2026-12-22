"use client"

import { useEffect, useRef } from "react"

export type ParticleSymbol = 0 | 1 | 2 | 3 | 4 | 5

interface ParticleStageProps {
  /**
   * 0: Realistic 3D Eye with radial iris & true eyelid-occlusion blink (Início)
   * 1: Volumetric 3D Database Cylinder (Atuação)
   * 2: Extruded Volumetric 3D </> Code Prism (Frentes)
   * 3: Volumetric 3D 6-Face Bar Chart (Cases)
   * 4: Volumetric 3D Orbital Globe (Trajetória)
   * 5: Volumetric 3D Tesseract / Neural Cube (Stack / Tecnologias)
   */
  activeSymbol: ParticleSymbol
  dimmed?: boolean
}

type PartTag =
  | "lid-top"
  | "lid-bot"
  | "iris"
  | "pupil"
  | "specular"
  | "db"
  | "code"
  | "bar-0"
  | "bar-1"
  | "bar-2"
  | "bar-3"
  | "trend"
  | "globe"
  | "ring"
  | "cube"
  | "other"

interface Point3D {
  x: number
  y: number
  z: number
  part: PartTag
  u?: number // normalized horizontal curve coordinate for eyelids (-1..1)
}

interface Particle {
  x: number
  y: number
  z: number
  tx: number
  ty: number
  tz: number
  sx: number
  sy: number
  rz: number
  scale: number
  size: number
  alpha: number
  tone: number
  phase: number
  anchor: boolean
  part: PartTag
  u: number
  occluded: boolean
}

const SECTION_PALETTES: Array<{
  glow: [number, number, number]
  primary: [number, number, number]
  secondary: [number, number, number]
}> = [
  { glow: [245, 158, 11], primary: [253, 230, 138], secondary: [245, 158, 11] }, // 0: Olho — Âmbar Dourado
  { glow: [234, 88, 12], primary: [251, 146, 60], secondary: [234, 88, 12] }, // 1: Banco — Laranja Queimado
  { glow: [251, 191, 36], primary: [254, 240, 138], secondary: [245, 158, 11] }, // 2: </> — Ouro Quente
  { glow: [217, 119, 6], primary: [253, 186, 116], secondary: [194, 65, 12] }, // 3: Gráfico — Cobre / Terracota
  { glow: [245, 158, 11], primary: [252, 211, 77], secondary: [180, 83, 9] }, // 4: Globo — Âmbar Bronze
  { glow: [249, 115, 22], primary: [254, 215, 170], secondary: [234, 88, 12] }, // 5: Cubo 3D — Fogo / Ouro
]

function sampleSegment3D(
  pts: Point3D[],
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number,
  count: number,
  part: PartTag,
  jitter = 0.008
) {
  for (let i = 0; i < count; i++) {
    const t = count <= 1 ? 0.5 : i / (count - 1)
    pts.push({
      x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter,
      y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * jitter,
      z: z1 + (z2 - z1) * t + (Math.random() - 0.5) * jitter,
      part,
    })
  }
}

/** Extruded 3D thick bar between (x1,y1) and (x2,y2) with real Z depth and width */
function sampleExtrudedStroke3D(
  pts: Point3D[],
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  halfDepth: number,
  halfThickness: number,
  count: number,
  part: PartTag
) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const nx = (-dy / len) * halfThickness
  const ny = (dx / len) * halfThickness

  const edgeCount = Math.floor(count / 6)
  const rem = count - edgeCount * 6

  // 4 longitudinal edges of the 3D prism
  sampleSegment3D(pts, x1 + nx, y1 + ny, halfDepth, x2 + nx, y2 + ny, halfDepth, edgeCount, part, 0.008)
  sampleSegment3D(pts, x1 - nx, y1 - ny, halfDepth, x2 - nx, y2 - ny, halfDepth, edgeCount, part, 0.008)
  sampleSegment3D(pts, x1 + nx, y1 + ny, -halfDepth, x2 + nx, y2 + ny, -halfDepth, edgeCount, part, 0.008)
  sampleSegment3D(pts, x1 - nx, y1 - ny, -halfDepth, x2 - nx, y2 - ny, -halfDepth, edgeCount, part, 0.008)

  // Side depth walls (connecting front +Z to back -Z along the stroke)
  for (let i = 0; i < edgeCount * 2 + rem; i++) {
    const t = Math.random()
    const side = i % 2 === 0 ? 1 : -1
    const z = (Math.random() * 2 - 1) * halfDepth
    pts.push({
      x: x1 + dx * t + nx * side,
      y: y1 + dy * t + ny * side,
      z,
      part,
    })
  }
}

/** True 6-face volumetric 3D box (never collapses to a 2D line when rotated 360°) */
function sampleBox3D(
  pts: Point3D[],
  cx: number,
  yBottom: number,
  yTop: number,
  cz: number,
  w: number,
  d: number,
  count: number,
  part: PartTag
) {
  const hw = w / 2
  const hd = d / 2
  const edges = Math.floor(count * 0.65)
  const perEdge = Math.max(2, Math.floor(edges / 12))

  // 4 vertical edges
  sampleSegment3D(pts, cx - hw, yBottom, cz - hd, cx - hw, yTop, cz - hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx + hw, yBottom, cz - hd, cx + hw, yTop, cz - hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx - hw, yBottom, cz + hd, cx - hw, yTop, cz + hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx + hw, yBottom, cz + hd, cx + hw, yTop, cz + hd, perEdge, part, 0.006)

  // 4 top edges
  sampleSegment3D(pts, cx - hw, yTop, cz - hd, cx + hw, yTop, cz - hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx - hw, yTop, cz + hd, cx + hw, yTop, cz + hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx - hw, yTop, cz - hd, cx - hw, yTop, cz + hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx + hw, yTop, cz - hd, cx + hw, yTop, cz + hd, perEdge, part, 0.006)

  // 4 bottom edges
  sampleSegment3D(pts, cx - hw, yBottom, cz - hd, cx + hw, yBottom, cz - hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx - hw, yBottom, cz + hd, cx + hw, yBottom, cz + hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx - hw, yBottom, cz - hd, cx - hw, yBottom, cz + hd, perEdge, part, 0.006)
  sampleSegment3D(pts, cx + hw, yBottom, cz - hd, cx + hw, yBottom, cz + hd, perEdge, part, 0.006)

  // Surface points across all 4 vertical faces + top cap for solid volume
  const used = perEdge * 12
  const rem = Math.max(0, count - used)
  for (let i = 0; i < rem; i++) {
    const face = i % 5
    const y = yBottom + Math.random() * (yTop - yBottom)
    if (face === 0) pts.push({ x: cx + (Math.random() - 0.5) * w, y, z: cz + hd, part })
    else if (face === 1) pts.push({ x: cx + (Math.random() - 0.5) * w, y, z: cz - hd, part })
    else if (face === 2) pts.push({ x: cx + hw, y, z: cz + (Math.random() - 0.5) * d, part })
    else if (face === 3) pts.push({ x: cx - hw, y, z: cz + (Math.random() - 0.5) * d, part })
    else pts.push({ x: cx + (Math.random() - 0.5) * w, y: yTop, z: cz + (Math.random() - 0.5) * d, part })
  }
}

/** Symbol 0: Realistic 3D Eye with radial iris fibers, pupil, corneal specular glint, and separate eyelids */
function buildEye3D(total: number): Point3D[] {
  const pts: Point3D[] = []
  const topLid = Math.floor(total * 0.23)
  const botLid = Math.floor(total * 0.2)
  const irisFibers = Math.floor(total * 0.34)
  const limbal = Math.floor(total * 0.1)
  const pupil = Math.floor(total * 0.09)
  const spec = total - topLid - botLid - irisFibers - limbal - pupil

  // Upper eyelid (double-layered rim for realistic thickness)
  for (let i = 0; i < topLid; i++) {
    const u = (i / Math.max(1, topLid - 1)) * 2 - 1 // -1..1
    const layer = i % 3 === 0 ? 1.07 : 1.0
    const x = u * 0.96
    const y = -0.46 * (1 - u * u) * layer
    const z = 0.24 * (1 - u * u) + 0.04
    pts.push({ x, y, z, part: "lid-top", u })
  }

  // Lower eyelid
  for (let i = 0; i < botLid; i++) {
    const u = (i / Math.max(1, botLid - 1)) * 2 - 1
    const x = u * 0.96
    const y = 0.42 * (1 - u * u)
    const z = 0.2 * (1 - u * u) + 0.02
    pts.push({ x, y, z, part: "lid-bot", u })
  }

  // Limbal outer ring of iris
  for (let i = 0; i < limbal; i++) {
    const a = (i / limbal) * Math.PI * 2
    pts.push({
      x: Math.cos(a) * 0.36,
      y: Math.sin(a) * 0.36,
      z: 0.14,
      part: "iris",
    })
  }

  // Radial iris fibers (striations radiating from pupil to limbal ring on a curved 3D cornea)
  const spokes = 36
  for (let i = 0; i < irisFibers; i++) {
    const spoke = i % spokes
    const baseAngle = (spoke / spokes) * Math.PI * 2 + (Math.random() - 0.5) * 0.045
    const r = 0.14 + Math.random() * 0.22
    const x = Math.cos(baseAngle) * r
    const y = Math.sin(baseAngle) * r
    // Curved spherical projection on eyeball front
    const z = Math.sqrt(Math.max(0.02, 0.22 - r * r)) * 0.85
    pts.push({ x, y, z, part: "iris" })
  }

  // Pupil ring & core
  for (let i = 0; i < pupil; i++) {
    const a = (i / pupil) * Math.PI * 2
    const r = 0.06 + (i % 3) * 0.032
    pts.push({
      x: Math.cos(a) * r,
      y: Math.sin(a) * r,
      z: 0.26,
      part: "pupil",
    })
  }

  // Primary & secondary wet corneal specular glints
  for (let i = 0; i < spec; i++) {
    const primary = i < Math.ceil(spec * 0.7)
    const cx = primary ? -0.11 : 0.12
    const cy = primary ? -0.11 : 0.1
    const r = (primary ? 0.045 : 0.022) * Math.sqrt(Math.random())
    const a = Math.random() * Math.PI * 2
    pts.push({
      x: cx + Math.cos(a) * r,
      y: cy + Math.sin(a) * r,
      z: 0.34,
      part: "specular",
    })
  }

  return pts
}

/** Symbol 1: Volumetric 3D Database Cylinder with solid caps, rings, and vertical walls */
function buildDatabase3D(total: number): Point3D[] {
  const pts: Point3D[] = []
  const radius = 0.54
  const rings = [-0.54, -0.18, 0.18, 0.54]
  const ringCount = Math.floor((total * 0.56) / rings.length)
  const capFill = Math.floor(total * 0.14)
  const ribs = 10
  const ribCount = Math.floor((total - ringCount * rings.length - capFill) / ribs)

  rings.forEach((y) => {
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2
      pts.push({
        x: Math.cos(a) * radius + (Math.random() - 0.5) * 0.01,
        y: y + (Math.random() - 0.5) * 0.01,
        z: Math.sin(a) * radius + (Math.random() - 0.5) * 0.01,
        part: "db",
      })
    }
  })

  // Top & bottom filled cap disks so 360° rotation shows true solid top/bottom
  for (let i = 0; i < capFill; i++) {
    const r = Math.sqrt(Math.random()) * radius
    const a = Math.random() * Math.PI * 2
    const y = i % 2 === 0 ? -0.54 : 0.54
    pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, part: "db" })
  }

  for (let r = 0; r < ribs; r++) {
    const a = (r / ribs) * Math.PI * 2
    const x = Math.cos(a) * radius
    const z = Math.sin(a) * radius
    sampleSegment3D(pts, x, -0.54, z, x, 0.54, z, ribCount, "db", 0.012)
  }

  while (pts.length < total) {
    const a = Math.random() * Math.PI * 2
    pts.push({ x: Math.cos(a) * radius, y: -0.54, z: Math.sin(a) * radius, part: "db" })
  }
  return pts
}

/** Symbol 2: True Extruded 3D </> Code Prism (real Z thickness = 0.36, never collapses to a line) */
function buildCode3D(total: number): Point3D[] {
  const pts: Point3D[] = []
  const part = Math.floor(total / 5)
  const rem = total - part * 5
  const halfDepth = 0.18
  const halfThick = 0.045

  // Left chevron <
  sampleExtrudedStroke3D(pts, -0.34, -0.44, -0.82, 0, halfDepth, halfThick, part, "code")
  sampleExtrudedStroke3D(pts, -0.82, 0, -0.34, 0.44, halfDepth, halfThick, part, "code")
  // Center slash /
  sampleExtrudedStroke3D(pts, 0.16, -0.56, -0.16, 0.56, halfDepth, halfThick, part + rem, "code")
  // Right chevron >
  sampleExtrudedStroke3D(pts, 0.34, -0.44, 0.82, 0, halfDepth, halfThick, part, "code")
  sampleExtrudedStroke3D(pts, 0.82, 0, 0.34, 0.44, halfDepth, halfThick, part, "code")

  return pts
}

/** Symbol 3: True 6-Face Volumetric 3D Bar Chart + 3D base grid + extruded trend line */
function buildBarChart3D(total: number): Point3D[] {
  const pts: Point3D[] = []
  const baseY = 0.52
  const bars: Array<{ cx: number; h: number; part: PartTag }> = [
    { cx: -0.54, h: 0.3, part: "bar-0" },
    { cx: -0.18, h: 0.5, part: "bar-1" },
    { cx: 0.18, h: 0.74, part: "bar-2" },
    { cx: 0.54, h: 0.98, part: "bar-3" },
  ]

  const baseCount = Math.floor(total * 0.12)
  const trendCount = Math.floor(total * 0.12)
  const barsTotal = total - baseCount - trendCount
  const perBar = Math.floor(barsTotal / bars.length)

  // 3D base platform edges
  const baseEdge = Math.floor(baseCount / 4)
  sampleSegment3D(pts, -0.82, baseY, -0.26, 0.82, baseY, -0.26, baseEdge, "other", 0.008)
  sampleSegment3D(pts, -0.82, baseY, 0.26, 0.82, baseY, 0.26, baseEdge, "other", 0.008)
  sampleSegment3D(pts, -0.82, baseY, -0.26, -0.82, baseY, 0.26, baseEdge, "other", 0.008)
  sampleSegment3D(pts, 0.82, baseY, -0.26, 0.82, baseY, 0.26, baseCount - baseEdge * 3, "other", 0.008)

  // 4 true 3D volumetric columns (width 0.22, depth 0.22)
  bars.forEach((b, idx) => {
    const count = idx === bars.length - 1 ? barsTotal - perBar * (bars.length - 1) : perBar
    sampleBox3D(pts, b.cx, baseY, baseY - b.h, 0, 0.22, 0.22, count, b.part)
  })

  // 3D trend arrow floating in front of bars
  const linePts = Math.floor(trendCount * 0.72)
  const headPts = Math.floor((trendCount - linePts) / 2)
  sampleSegment3D(pts, -0.62, 0.08, 0.24, 0.62, -0.6, 0.24, linePts, "trend", 0.01)
  sampleSegment3D(pts, 0.62, -0.6, 0.24, 0.45, -0.6, 0.24, headPts, "trend", 0.008)
  sampleSegment3D(pts, 0.62, -0.6, 0.24, 0.58, -0.43, 0.24, trendCount - linePts - headPts, "trend", 0.008)

  return pts
}

/** Symbol 4: Volumetric 3D Orbital Globe (parallels, meridians, and 2 tilted orbital rings) */
function buildGlobe3D(total: number): Point3D[] {
  const pts: Point3D[] = []
  const radius = 0.56
  const spherePts = Math.floor(total * 0.68)
  const ringPts = total - spherePts

  // Fibonacci sphere + clean meridian/parallel accent structure
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < spherePts; i++) {
    const y = 1 - (i / Math.max(1, spherePts - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    pts.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
      part: "globe",
    })
  }

  // 2 tilted 3D orbital rings around the globe
  const halfRing = Math.floor(ringPts / 2)
  const rOrbit = 0.84
  for (let i = 0; i < halfRing; i++) {
    const a = (i / halfRing) * Math.PI * 2
    const x = Math.cos(a) * rOrbit
    const z = Math.sin(a) * rOrbit
    const tilt = 0.48
    pts.push({
      x,
      y: -z * Math.sin(tilt),
      z: z * Math.cos(tilt),
      part: "ring",
    })
  }
  for (let i = 0; i < ringPts - halfRing; i++) {
    const a = (i / Math.max(1, ringPts - halfRing)) * Math.PI * 2
    const x = Math.cos(a) * (rOrbit * 0.92)
    const z = Math.sin(a) * (rOrbit * 0.92)
    const tilt = -0.58
    pts.push({
      x,
      y: -z * Math.sin(tilt),
      z: z * Math.cos(tilt),
      part: "ring",
    })
  }

  return pts
}

/** Symbol 5: Volumetric 3D Tesseract (outer cube + inner cube + 8 diagonal struts) */
function buildTesseract3D(total: number): Point3D[] {
  const pts: Point3D[] = []
  const outer = 0.54
  const inner = 0.27

  const cubeEdges: Array<[[number, number, number], [number, number, number]]> = []
  const addCube = (s: number) => {
    const c: [number, number, number][] = [
      [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
      [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
    ]
    const pairs = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ]
    pairs.forEach(([a, b]) => cubeEdges.push([c[a], c[b]]))
    return c
  }

  const outerC = addCube(outer)
  const innerC = addCube(inner)
  for (let i = 0; i < 8; i++) {
    cubeEdges.push([outerC[i], innerC[i]])
  }

  const perEdge = Math.floor(total / cubeEdges.length)
  cubeEdges.forEach(([a, b], idx) => {
    const count = idx === cubeEdges.length - 1 ? total - perEdge * (cubeEdges.length - 1) : perEdge
    sampleSegment3D(pts, a[0], a[1], a[2], b[0], b[1], b[2], count, "cube", 0.008)
  })

  return pts
}

function getSymbolPoints(symbol: ParticleSymbol, count: number): Point3D[] {
  if (symbol === 0) return buildEye3D(count)
  if (symbol === 1) return buildDatabase3D(count)
  if (symbol === 2) return buildCode3D(count)
  if (symbol === 3) return buildBarChart3D(count)
  if (symbol === 4) return buildGlobe3D(count)
  return buildTesseract3D(count)
}

export function ParticleStage({ activeSymbol, dimmed = false }: ParticleStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const symbolRef = useRef<ParticleSymbol>(activeSymbol)
  const morphPhaseRef = useRef<"settled" | "imploding" | "expanding">("settled")
  const morphStartRef = useRef<number>(0)
  const targetsRef = useRef<Point3D[]>([])

  useEffect(() => {
    if (symbolRef.current !== activeSymbol) {
      symbolRef.current = activeSymbol
      morphPhaseRef.current = "imploding"
      morphStartRef.current = performance.now()
    }
  }, [activeSymbol])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = window.innerWidth
    let height = window.innerHeight
    let isMobile = width < 768
    const count = isMobile ? 340 : 780
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const mouse = { x: width * 0.5, y: height * 0.5, active: false }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      isMobile = width < 768
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    targetsRef.current = getSymbolPoints(symbolRef.current, count)

    const particles: Particle[] = targetsRef.current.map((pt, i) => ({
      x: pt.x,
      y: pt.y,
      z: pt.z,
      tx: pt.x,
      ty: pt.y,
      tz: pt.z,
      sx: 0,
      sy: 0,
      rz: 0,
      scale: 1,
      size: isMobile ? 1.4 + (i % 3) * 0.35 : 1.5 + (i % 4) * 0.4,
      alpha: 0.3 + (i % 5) * 0.11,
      tone: i % 2,
      phase: (i * 0.41) % (Math.PI * 2),
      anchor: !isMobile && i % 13 === 0,
      part: pt.part,
      u: pt.u ?? 0,
      occluded: false,
    }))

    // Reusable index order array for Painter's Algorithm depth sorting
    const order = particles.map((_, i) => i)

    const currentGlow: [number, number, number] = [...SECTION_PALETTES[0].glow]
    const currentPrimary: [number, number, number] = [...SECTION_PALETTES[0].primary]
    const currentSecondary: [number, number, number] = [...SECTION_PALETTES[0].secondary]

    // Realistic blink state machine
    let blinkProgress = 0 // 0 = fully open, 1 = fully closed
    let blinkState: "open" | "closing" | "opening" = "open"
    let nextBlinkAt = performance.now() + 2600

    let gazeX = 0
    let gazeY = 0
    let lastFrameTime = performance.now()

    const drawFrame = (now: number) => {
      const dt = Math.min(50, Math.max(8, now - lastFrameTime))
      lastFrameTime = now

      ctx.clearRect(0, 0, width, height)
      const cx = width * 0.5
      const cy = height * 0.5
      const baseScale = Math.min(width, height) * (isMobile ? 0.34 : 0.37)

      const pal = SECTION_PALETTES[symbolRef.current]
      for (let c = 0; c < 3; c++) {
        currentGlow[c] += (pal.glow[c] - currentGlow[c]) * 0.035
        currentPrimary[c] += (pal.primary[c] - currentPrimary[c]) * 0.035
        currentSecondary[c] += (pal.secondary[c] - currentSecondary[c]) * 0.035
      }

      const gr = Math.round(currentGlow[0])
      const gg = Math.round(currentGlow[1])
      const gb = Math.round(currentGlow[2])
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseScale * 1.35)
      grad.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, 0.11)`)
      grad.addColorStop(0.5, `rgba(${gr}, ${gg}, ${gb}, 0.035)`)
      grad.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      if (morphPhaseRef.current === "imploding") {
        if (now - morphStartRef.current >= 390) {
          targetsRef.current = getSymbolPoints(symbolRef.current, count)
          morphPhaseRef.current = "expanding"
          morphStartRef.current = now
        }
      } else if (morphPhaseRef.current === "expanding") {
        if (now - morphStartRef.current >= 950) {
          morphPhaseRef.current = "settled"
        }
      }

      const isImploding = morphPhaseRef.current === "imploding"
      const isExpanding = morphPhaseRef.current === "expanding"
      const ease = isImploding ? 0.09 : isExpanding ? 0.06 : 0.055
      const tSec = now * 0.00055

      // --- Realistic Human Blink State Machine (upper lid drops 82%, lower lid rises 18%) ---
      if (!prefersReduced && symbolRef.current === 0 && !isImploding) {
        if (blinkState === "open" && now >= nextBlinkAt) {
          blinkState = "closing"
        } else if (blinkState === "closing") {
          blinkProgress += dt / 115 // crisp 115ms close
          if (blinkProgress >= 1) {
            blinkProgress = 1
            blinkState = "opening"
          }
        } else if (blinkState === "opening") {
          blinkProgress -= dt / 185 // slightly slower natural 185ms reopen
          if (blinkProgress <= 0) {
            blinkProgress = 0
            blinkState = "open"
            nextBlinkAt = now + 2800 + Math.random() * 2600
          }
        }
      } else {
        blinkProgress = 0
        blinkState = "open"
      }

      // Smooth gaze (natural left/right saccade or mouse tracking on desktop)
      let targetGazeX = Math.sin(tSec * 1.05) * 0.22
      let targetGazeY = Math.sin(tSec * 0.6) * 0.055
      if (!isMobile && mouse.active && symbolRef.current === 0) {
        targetGazeX = Math.max(-0.26, Math.min(0.26, ((mouse.x - cx) / Math.max(1, cx)) * 0.26))
        targetGazeY = Math.max(-0.1, Math.min(0.1, ((mouse.y - cy) / Math.max(1, cy)) * 0.1))
      }
      gazeX += (targetGazeX - gazeX) * 0.075
      gazeY += (targetGazeY - gazeY) * 0.075

      // Eyelid curve boundaries for true eyelid occlusion during blink
      // Meet line sits slightly below center (y = +0.06) like a real human eyelid crease
      const creaseY = 0.06
      const getUpperLidY = (u: number) => {
        const openY = -0.46 * (1 - u * u)
        const closedY = creaseY * (1 - u * u)
        return openY + (closedY - openY) * blinkProgress
      }
      const getLowerLidY = (u: number) => {
        const openY = 0.42 * (1 - u * u)
        const closedY = creaseY * (1 - u * u)
        return openY + (closedY - openY) * blinkProgress
      }

      const dbScanY = Math.sin(tSec * 2.2) * 0.56

      // Full continuous 360° 3D rotation for symbols 1..5; subtle 3D head-turn for Eye
      const rotY = prefersReduced
        ? 0
        : symbolRef.current === 0
          ? Math.sin(tSec * 0.45) * 0.16 + gazeX * 0.42
          : tSec * 0.68
      const rotX = prefersReduced
        ? 0
        : symbolRef.current === 0
          ? Math.cos(tSec * 0.4) * 0.08 + gazeY * 0.35
          : symbolRef.current === 1
            ? 0.3 + Math.sin(tSec * 0.65) * 0.07
            : symbolRef.current === 5
              ? tSec * 0.42
              : 0.22 + Math.sin(tSec * 0.6) * 0.12

      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const fov = 2.75

      const p1 = `rgb(${Math.round(currentPrimary[0])}, ${Math.round(currentPrimary[1])}, ${Math.round(currentPrimary[2])})`
      const p2 = `rgb(${Math.round(currentSecondary[0])}, ${Math.round(currentSecondary[1])}, ${Math.round(currentSecondary[2])})`

      const anchors: Particle[] = []

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const target = targetsRef.current[i] || { x: 0, y: 0, z: 0, part: "other" as PartTag }
        p.part = target.part
        p.u = target.u ?? 0
        p.occluded = false

        if (isImploding) {
          p.tx = Math.cos(p.phase + tSec * 3) * 0.04
          p.ty = Math.sin(p.phase + tSec * 3) * 0.04
          p.tz = 0
        } else {
          let tx = target.x
          let ty = target.y
          let tz = target.z

          if (!prefersReduced) {
            if (symbolRef.current === 0) {
              if (target.part === "lid-top") {
                const layer = i % 3 === 0 ? 1.07 : 1.0
                ty = getUpperLidY(p.u) * layer
              } else if (target.part === "lid-bot") {
                ty = getLowerLidY(p.u)
              } else if (
                target.part === "iris" ||
                target.part === "pupil" ||
                target.part === "specular"
              ) {
                const mult = target.part === "specular" ? 1.2 : target.part === "pupil" ? 1.08 : 1.0
                tx += gazeX * mult
                ty += gazeY * mult
                // TRUE EYELID OCCLUSION: hide iris/pupil/specular behind closing eyelids (no squashing!)
                const uApprox = Math.max(-0.98, Math.min(0.98, tx / 0.96))
                const topBound = getUpperLidY(uApprox) + 0.02
                const botBound = getLowerLidY(uApprox) - 0.02
                if (ty < topBound || ty > botBound || blinkProgress > 0.88) {
                  p.occluded = true
                }
              }
            } else if (symbolRef.current === 3) {
              const baseY = 0.52
              if (target.part.startsWith("bar-")) {
                const idx = Number(target.part.split("-")[1] || 0)
                const boost = 1 + Math.sin(tSec * 2.2 - idx * 0.75) * 0.08
                ty = baseY - (baseY - ty) * boost
              }
            }
          }

          p.tx = tx
          p.ty = ty
          p.tz = tz
        }

        // Eyelid particles respond faster during a real blink so the snap feels organic
        const localEase =
          symbolRef.current === 0 &&
          (p.part === "lid-top" || p.part === "lid-bot") &&
          blinkState !== "open"
            ? 0.45
            : ease

        if (prefersReduced) {
          p.x = p.tx
          p.y = p.ty
          p.z = p.tz
        } else {
          p.x += (p.tx - p.x) * localEase
          p.y += (p.ty - p.y) * localEase
          p.z += (p.tz - p.z) * localEase
        }

        // 3D rotation
        const rx = p.x * cosY - p.z * sinY
        const rz1 = p.x * sinY + p.z * cosY
        const ry = p.y * cosX - rz1 * sinX
        const rz = p.y * sinX + rz1 * cosX

        const persp = fov / (fov - rz)
        let sx = cx + rx * baseScale * persp
        let sy = cy + ry * baseScale * persp

        if (
          !isMobile &&
          !prefersReduced &&
          mouse.active &&
          !isImploding &&
          symbolRef.current !== 0
        ) {
          const dx = sx - mouse.x
          const dy = sy - mouse.y
          const distSq = dx * dx + dy * dy
          const radius = 120
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq)
            const push = ((radius - dist) / radius) * 18
            sx += (dx / dist) * push
            sy += (dy / dist) * push
          }
        }

        p.sx = sx
        p.sy = sy
        p.rz = rz
        p.scale = persp

        if (p.anchor && !p.occluded) anchors.push(p)
      }

      // Painter's Algorithm: sort back-to-front by transformed depth rz
      order.sort((a, b) => particles[a].rz - particles[b].rz)

      if (!isMobile && !isImploding && anchors.length > 0) {
        ctx.strokeStyle = `rgba(${gr}, ${gg}, ${gb}, 0.08)`
        ctx.lineWidth = 0.75
        ctx.beginPath()
        for (let i = 0; i < anchors.length; i++) {
          const a = anchors[i]
          for (let j = i + 1; j < anchors.length; j++) {
            const b = anchors[j]
            const dx = a.sx - b.sx
            const dy = a.sy - b.sy
            const d2 = dx * dx + dy * dy
            if (d2 < 82 * 82) {
              ctx.moveTo(a.sx, a.sy)
              ctx.lineTo(b.sx, b.sy)
            }
          }
        }
        ctx.stroke()
      }

      // Render back-to-front with Z-depth shading (back faces dimmer, front faces brighter)
      for (let k = 0; k < order.length; k++) {
        const p = particles[order[k]]
        if (p.occluded) continue

        let extraGlow = 0
        if (!prefersReduced && symbolRef.current === 1 && Math.abs(p.y - dbScanY) < 0.14) {
          extraGlow = 0.34
        } else if (symbolRef.current === 0 && p.part === "specular") {
          extraGlow = 0.5
        } else if (symbolRef.current === 3 && p.part === "trend") {
          extraGlow = 0.24
        } else if (symbolRef.current === 4 && p.part === "ring") {
          extraGlow = 0.18
        }

        // Depth fog factor: rz in [-0.85, +0.85] -> front is bright, rear is darker
        const depthFactor = Math.max(0.22, Math.min(1.15, (p.rz + 0.95) / 1.45))
        const finalAlpha = Math.max(
          0.1,
          Math.min(0.96, p.alpha * depthFactor + extraGlow)
        )

        ctx.globalAlpha = isImploding ? Math.min(0.88, finalAlpha + 0.14) : finalAlpha
        if (symbolRef.current === 0 && p.part === "pupil") {
          ctx.fillStyle = "#451A03"
        } else if (extraGlow >= 0.3) {
          ctx.fillStyle = "#FEF9C3"
        } else {
          ctx.fillStyle = p.tone === 0 ? p1 : p2
        }

        ctx.beginPath()
        ctx.arc(
          p.sx,
          p.sy,
          Math.max(0.75, p.size * p.scale + (extraGlow >= 0.3 ? 0.35 : 0)),
          0,
          Math.PI * 2
        )
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    if (prefersReduced) {
      drawFrame(performance.now())
      const onResizeReduced = () => {
        resize()
        drawFrame(performance.now())
      }
      window.addEventListener("resize", onResizeReduced)
      return () => window.removeEventListener("resize", onResizeReduced)
    }

    let rafId = 0
    let paused = document.hidden
    let lastTick = 0
    const frameInterval = isMobile ? 1000 / 34 : 1000 / 60

    const loop = (now: number) => {
      if (paused) return
      rafId = window.requestAnimationFrame(loop)
      if (now - lastTick < frameInterval) return
      lastTick = now
      drawFrame(now)
    }

    const handleVisibility = () => {
      paused = document.hidden
      if (!paused) {
        lastTick = performance.now()
        lastFrameTime = lastTick
        rafId = window.requestAnimationFrame(loop)
      } else if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    const handleResize = () => {
      resize()
      targetsRef.current = getSymbolPoints(symbolRef.current, count)
    }

    document.addEventListener("visibilitychange", handleVisibility)
    window.addEventListener("resize", handleResize)
    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true })
      window.addEventListener("mouseleave", handleMouseLeave)
    }

    if (!paused) {
      rafId = window.requestAnimationFrame(loop)
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      document.removeEventListener("visibilitychange", handleVisibility)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
        dimmed ? "opacity-15" : "opacity-80"
      }`}
    />
  )
}
