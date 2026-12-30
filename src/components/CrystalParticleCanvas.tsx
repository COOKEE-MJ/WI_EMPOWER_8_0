import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type ConstellationName =
  | 'orion'
  | 'cassiopeia'
  | 'big-dipper'
  | 'lyra'
  | 'cygnus'
  | 'diamond'
  | 'star'
  | 'hexagon'
  | 'ring'

interface Particle {
  x: number
  y: number
  prevX: number
  prevY: number
  vx: number
  vy: number
  size: number
  depth: number
  rotation: number
  vRot: number
  opacity: number
  color: string
  kind: 'star4' | 'diamond' | 'speck'
  isBurst?: boolean
  burstBorn?: number
  targetX?: number
  targetY?: number
  rushBorn?: number
  lockedUntil?: number
}

interface ConstellationNodeMeta {
  x: number
  y: number
  color: string
  twinklePhase: number
  twinkleSpeed: number
  sparkleBoost: number
  isSixPoint: boolean
  orbitPhase: number
}

interface Ripple {
  x: number
  y: number
  born: number
  duration: number
  name: ConstellationName
  color: string
  radius: number
  nodes: ConstellationNodeMeta[]
  edges: Array<[number, number]>
}

const SPARKLE_PALETTE = ['#00F0FF', '#FF2A85', '#8A2BE2', '#FFFFFF']
const COLORS = ['#00F0FF', '#FF2A85', '#8A2BE2', '#FB923C', '#E2E8F0']

const CONSTELLATION_CYCLE: ConstellationName[] = [
  'orion',
  'cassiopeia',
  'big-dipper',
  'lyra',
  'cygnus',
  'diamond',
  'star',
  'hexagon',
  'ring',
]

const NAMED_CONSTELLATIONS: Record<
  Exclude<ConstellationName, 'diamond' | 'star' | 'hexagon' | 'ring'>,
  { pts: Array<[number, number]>; edges: Array<[number, number]> }
> = {
  orion: {
    pts: [
      [-0.55, -0.78],
      [0.48, -0.68],
      [-0.24, -0.02],
      [0.02, 0.04],
      [0.26, 0.1],
      [-0.48, 0.78],
      [0.52, 0.68],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [5, 6],
    ],
  },
  cassiopeia: {
    pts: [
      [-0.9, -0.18],
      [-0.42, 0.42],
      [0.04, -0.12],
      [0.48, 0.36],
      [0.92, -0.34],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  'big-dipper': {
    pts: [
      [-0.92, -0.36],
      [-0.52, -0.12],
      [-0.14, 0.04],
      [0.18, 0.18],
      [0.32, 0.62],
      [0.86, 0.48],
      [0.78, -0.02],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  lyra: {
    pts: [
      [0.0, -0.82],
      [-0.28, -0.18],
      [0.26, -0.12],
      [-0.36, 0.56],
      [0.28, 0.64],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
  },
  cygnus: {
    pts: [
      [0.0, -0.85],
      [0.0, -0.12],
      [0.0, 0.85],
      [-0.86, -0.05],
      [0.86, -0.05],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [3, 1],
      [1, 4],
    ],
  },
}

function buildConstellation(
  name: ConstellationName,
  cx: number,
  cy: number,
  radius: number
): { nodes: ConstellationNodeMeta[]; edges: Array<[number, number]> } {
  let raw: Array<{ x: number; y: number }> = []
  let edges: Array<[number, number]> = []

  if (name in NAMED_CONSTELLATIONS) {
    const def = NAMED_CONSTELLATIONS[name as keyof typeof NAMED_CONSTELLATIONS]
    raw = def.pts.map(([px, py]) => ({ x: cx + px * radius, y: cy + py * radius }))
    edges = def.edges
  } else if (name === 'diamond') {
    raw = [
      { x: cx, y: cy - radius },
      { x: cx + radius * 0.82, y: cy },
      { x: cx, y: cy + radius },
      { x: cx - radius * 0.82, y: cy },
      { x: cx, y: cy },
    ]
    edges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 4],
      [2, 4],
      [1, 4],
      [3, 4],
    ]
  } else if (name === 'star') {
    raw = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2
      const r = i % 2 === 0 ? radius : radius * 0.36
      return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
    })
    edges = raw.map((_, i) => [i, (i + 1) % raw.length])
  } else if (name === 'hexagon') {
    raw = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2
      return { x: cx + Math.cos(a) * radius, y: cy + Math.sin(a) * radius }
    })
    raw.push({ x: cx, y: cy })
    for (let i = 0; i < 6; i++) {
      edges.push([i, (i + 1) % 6])
      edges.push([i, 6])
    }
  } else {
    raw = Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2
      return {
        x: cx + Math.cos(a) * radius * 1.12,
        y: cy + Math.sin(a) * radius * 0.56,
      }
    })
    edges = raw.map((_, i) => [i, (i + 1) % raw.length])
  }

  const nodes: ConstellationNodeMeta[] = raw.map((pt, i) => ({
    x: pt.x,
    y: pt.y,
    color: SPARKLE_PALETTE[i % SPARKLE_PALETTE.length],
    twinklePhase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.008 + Math.random() * 0.011,
    sparkleBoost: 0.9 + Math.random() * 0.45,
    isSixPoint: i % 4 === 0,
    orbitPhase: Math.random() * Math.PI * 2,
  }))

  return { nodes, edges }
}

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '')
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  return `${r},${g},${b}`
}

/**
 * Pre-renders an offscreen sprite containing:
 * 1) Outer additive radial halo
 * 2) Tapered 4-point (or 6-point) diffraction cross-spikes
 * 3) Bright white-hot core disc
 */
function createStarSprite(color: string, sixPoint: boolean): HTMLCanvasElement {
  const size = 96
  const half = size / 2
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const g = c.getContext('2d')
  if (!g) return c

  const rgb = hexToRgb(color)

  // 1. Outer additive radial halo
  const halo = g.createRadialGradient(half, half, 0, half, half, half)
  halo.addColorStop(0, 'rgba(255,255,255,0.95)')
  halo.addColorStop(0.14, `rgba(${rgb},0.78)`)
  halo.addColorStop(0.38, `rgba(${rgb},0.28)`)
  halo.addColorStop(0.7, `rgba(${rgb},0.06)`)
  halo.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = halo
  g.fillRect(0, 0, size, size)

  // 2. Crisp tapered diffraction spikes
  const drawSpike = (angle: number, len: number, width: number, alpha: number) => {
    g.save()
    g.translate(half, half)
    g.rotate(angle)
    const sg = g.createLinearGradient(-len, 0, len, 0)
    sg.addColorStop(0, `rgba(${rgb},0)`)
    sg.addColorStop(0.38, `rgba(${rgb},${alpha * 0.65})`)
    sg.addColorStop(0.5, `rgba(255,255,255,${alpha})`)
    sg.addColorStop(0.62, `rgba(${rgb},${alpha * 0.65})`)
    sg.addColorStop(1, `rgba(${rgb},0)`)
    g.fillStyle = sg
    g.beginPath()
    g.moveTo(-len, 0)
    g.lineTo(0, -width)
    g.lineTo(len, 0)
    g.lineTo(0, width)
    g.closePath()
    g.fill()
    g.restore()
  }

  // Primary cross spikes
  drawSpike(0, half * 0.96, 2.2, 0.95)
  drawSpike(Math.PI / 2, half * 0.96, 2.2, 0.95)
  if (sixPoint) {
    drawSpike(Math.PI / 3, half * 0.72, 1.5, 0.78)
    drawSpike(-Math.PI / 3, half * 0.72, 1.5, 0.78)
  } else {
    // Delicate diagonal micro-glint
    drawSpike(Math.PI / 4, half * 0.42, 1.0, 0.55)
    drawSpike(-Math.PI / 4, half * 0.42, 1.0, 0.55)
  }

  // 3. White-hot core disc
  g.fillStyle = '#FFFFFF'
  g.beginPath()
  g.arc(half, half, 3.2, 0, Math.PI * 2)
  g.fill()

  return c
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, r: number) {
  const inner = r * 0.28
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2
    const rad = i % 2 === 0 ? r * 1.4 : inner
    const x = Math.cos(a) * rad
    const y = Math.sin(a) * rad
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
}

export function triggerCrystalBurst(origin?: { x?: number; y?: number }) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent('crystal-disperse', {
      detail: {
        x: origin?.x ?? window.innerWidth / 2,
        y: origin?.y ?? window.innerHeight * 0.52,
      },
    })
  )
}

export function CrystalParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Pre-render offscreen sprite cache for smooth 60fps additive sparkle rendering
    const sprites4: Record<string, HTMLCanvasElement> = {}
    const sprites6: Record<string, HTMLCanvasElement> = {}
    for (const color of SPARKLE_PALETTE) {
      sprites4[color] = createStarSprite(color, false)
      sprites6[color] = createStarSprite(color, true)
    }

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let cycleIdx = 0
    let lastScrollY = window.scrollY

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const isMobile = width < 768
    const baseCount = isMobile ? 48 : 96
    const maxTotalCount = isMobile ? 120 : 350

    const makeAmbient = (randomY = true): Particle => {
      const depth = 0.45 + Math.random() * 0.55
      const roll = Math.random()
      const sx = Math.random() * width
      const sy = randomY ? Math.random() * height : -12
      return {
        x: sx,
        y: sy,
        prevX: sx,
        prevY: sy,
        vx: (Math.random() - 0.5) * 0.25 * depth,
        vy: (0.18 + Math.random() * 0.42) * depth,
        size: 1 + Math.random() * 2.6 * depth,
        depth,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        opacity: 0.2 + Math.random() * 0.36,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        kind: roll < 0.28 ? 'star4' : roll < 0.68 ? 'diamond' : 'speck',
      }
    }

    const particles: Particle[] = Array.from({ length: baseCount }, () => makeAmbient(true))
    const ripples: Ripple[] = []

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = p.opacity * 0.65
        ctx.fillStyle = p.color
        if (p.kind === 'star4') {
          drawFourPointStar(ctx, p.size)
        } else {
          ctx.beginPath()
          ctx.moveTo(0, -p.size)
          ctx.lineTo(p.size * 0.65, 0)
          ctx.lineTo(0, p.size)
          ctx.lineTo(-p.size * 0.65, 0)
          ctx.closePath()
          ctx.fill()
        }
        ctx.restore()
      }
    }

    if (prefersReduced) {
      drawStatic()
      const onResizeReduced = () => {
        resize()
        drawStatic()
      }
      window.addEventListener('resize', onResizeReduced)
      return () => window.removeEventListener('resize', onResizeReduced)
    }

    const triggerNamedConstellation = (cx: number, cy: number) => {
      const now = performance.now()
      const name = CONSTELLATION_CYCLE[cycleIdx % CONSTELLATION_CYCLE.length]
      const color = SPARKLE_PALETTE[cycleIdx % SPARKLE_PALETTE.length]
      cycleIdx += 1
      const radius = isMobile ? 60 : 88
      const { nodes, edges } = buildConstellation(name, cx, cy, radius)

      ripples.push({
        x: cx,
        y: cy,
        born: now,
        duration: 2600,
        name,
        color,
        radius,
        nodes,
        edges,
      })

      // Phase 1: Converge nearby particles toward constellation vertices with streaks
      const sorted = [...particles]
        .map((p, idx) => ({ idx, dist: Math.hypot(p.x - cx, p.y - cy) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, nodes.length)

      sorted.forEach(({ idx }, i) => {
        const p = particles[idx]
        p.targetX = nodes[i].x
        p.targetY = nodes[i].y
        p.rushBorn = now
        p.lockedUntil = now + 2400
      })
    }

    const emitDetonation = (cx: number, cy: number) => {
      const now = performance.now()
      const spawnTotal = isMobile ? 64 : 180
      while (particles.length + spawnTotal > maxTotalCount && particles.length > baseCount) {
        particles.pop()
      }
      for (let i = 0; i < spawnTotal && particles.length < maxTotalCount; i++) {
        const ang = Math.random() * Math.PI * 2
        const spd = 3.5 + Math.pow(Math.random(), 0.72) * (isMobile ? 10 : 15)
        const depth = 0.5 + Math.random() * 0.5
        const sx = cx + (Math.random() - 0.5) * 16
        const sy = cy + (Math.random() - 0.5) * 16
        particles.push({
          x: sx,
          y: sy,
          prevX: sx,
          prevY: sy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 1.2 + Math.random() * 2.6 * depth,
          depth,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          opacity: 0.45 + Math.random() * 0.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          kind: 'star4',
          isBurst: true,
          burstBorn: now,
        })
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      triggerNamedConstellation(e.clientX, e.clientY)
    }

    const onDisperse = (e: Event) => {
      const custom = e as CustomEvent<{ x?: number; y?: number }>
      emitDetonation(
        custom.detail?.x ?? width / 2,
        custom.detail?.y ?? height * 0.52
      )
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('crystal-disperse', onDisperse)

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height)

      const scrollDelta = (window.scrollY - lastScrollY) * 0.16
      lastScrollY = window.scrollY

      // 1. Update particles & draw Phase 1 converge streaks
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]
        const isLocked =
          pt.lockedUntil &&
          pt.lockedUntil > now &&
          pt.targetX !== undefined &&
          pt.targetY !== undefined

        if (isLocked) {
          pt.prevX = pt.x
          pt.prevY = pt.y
          const rushAge = pt.rushBorn ? now - pt.rushBorn : 999
          const ease = rushAge < 420 ? 0.24 : 0.14
          pt.x += (pt.targetX! - pt.x) * ease
          pt.y += (pt.targetY! - pt.y) * ease
          pt.rotation += pt.vRot * 2.2

          const speed = Math.hypot(pt.x - pt.prevX, pt.y - pt.prevY)
          if (rushAge < 520 && speed > 1.0) {
            ctx.save()
            ctx.globalCompositeOperation = 'lighter'
            ctx.strokeStyle = pt.color
            ctx.globalAlpha = 0.5
            ctx.lineWidth = 1.15
            ctx.beginPath()
            ctx.moveTo(pt.prevX, pt.prevY)
            ctx.lineTo(pt.x, pt.y)
            ctx.stroke()
            ctx.restore()
          }
        } else {
          const burstAge = pt.burstBorn ? now - pt.burstBorn : 9999
          const drag = burstAge < 1250 ? 0.945 : 0.985
          pt.vx *= drag
          const targetVy = (0.18 + 0.34 * pt.depth) * pt.depth
          pt.vy += (targetVy - pt.vy) * (burstAge < 1250 ? 0.025 : 0.015)

          pt.x += pt.vx + Math.sin(now * 0.0005 + pt.depth * 10) * 0.06
          pt.y += pt.vy - scrollDelta * pt.depth
          pt.rotation += pt.vRot

          if (pt.isBurst && burstAge > 9000 && particles.length > baseCount) {
            pt.opacity -= 0.012
            if (pt.opacity <= 0.02) {
              particles.splice(i, 1)
              continue
            }
          }

          if (pt.y > height + 18) {
            if (pt.isBurst && particles.length > baseCount) {
              particles.splice(i, 1)
              continue
            }
            pt.y = -12
            pt.x = Math.random() * width
          } else if (pt.y < -22) {
            pt.y = height + 14
          }
          if (pt.x > width + 16) pt.x = -12
          if (pt.x < -16) pt.x = width + 12
        }
      }

      // 2. Ambient background particles
      for (const pt of particles) {
        ctx.save()
        ctx.translate(pt.x, pt.y)
        ctx.rotate(pt.rotation)
        ctx.globalAlpha = pt.opacity
        ctx.fillStyle = pt.color
        if (pt.kind === 'star4') {
          drawFourPointStar(ctx, pt.size)
        } else if (pt.kind === 'diamond') {
          ctx.beginPath()
          ctx.moveTo(0, -pt.size * 1.15)
          ctx.lineTo(pt.size * 0.68, 0)
          ctx.lineTo(0, pt.size * 1.15)
          ctx.lineTo(-pt.size * 0.68, 0)
          ctx.closePath()
          ctx.fill()
        } else {
          ctx.fillRect(-pt.size * 0.45, -pt.size * 0.45, pt.size * 0.9, pt.size * 0.9)
        }
        ctx.restore()
      }

      // 3. Draw high-sparkle click constellations with whisper-thin threads & additive sprites
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        const age = now - r.born
        if (age > r.duration) {
          ripples.splice(i, 1)
          continue
        }
        const p = age / r.duration

        // Phase 1 additive click flare
        if (p < 0.24) {
          const flareFade = 1 - p / 0.24
          ctx.save()
          ctx.globalCompositeOperation = 'lighter'
          const grad = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.radius * 0.8)
          grad.addColorStop(0, `rgba(255,255,255,${flareFade * 0.55})`)
          grad.addColorStop(0.32, `rgba(0,240,255,${flareFade * 0.25})`)
          grad.addColorStop(0.65, `rgba(255,42,133,${flareFade * 0.14})`)
          grad.addColorStop(1, 'rgba(138,43,226,0)')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.radius * 0.8, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }

        // Whisper-thin translucent filament connectors (alpha <= 0.14, lineWidth <= 0.85)
        const threadIn = Math.max(0, Math.min(1, (p - 0.12) / 0.2))
        const threadOut = Math.max(0, Math.min(1, (1 - p) / 0.28))
        const threadAlpha = threadIn * threadOut * 0.13
        if (threadAlpha > 0.005) {
          ctx.save()
          ctx.lineWidth = 0.8
          for (const [aIdx, bIdx] of r.edges) {
            const a = r.nodes[aIdx]
            const b = r.nodes[bIdx]
            if (!a || !b) continue
            const lg = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
            lg.addColorStop(0, `rgba(${hexToRgb(a.color)},${threadAlpha})`)
            lg.addColorStop(0.5, `rgba(255,255,255,${threadAlpha * 1.05})`)
            lg.addColorStop(1, `rgba(${hexToRgb(b.color)},${threadAlpha})`)
            ctx.strokeStyle = lg
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
          ctx.restore()
        }

        // High-Sparkle Additive Star Sprites (continuous shimmer + micro-glint bursts + orbiting sparkles)
        const envIn = Math.max(0, Math.min(1, p / 0.14))
        const envOut = Math.max(0, Math.min(1, (1 - p) / 0.26))
        const env = envIn * envOut

        // Pick 1–2 random micro-glint spike nodes per frame
        const glintIdxA = Math.floor((now / 90 + i * 7) % r.nodes.length)
        const glintIdxB = Math.floor((now / 130 + i * 3 + 2) % r.nodes.length)

        ctx.save()
        ctx.globalCompositeOperation = 'lighter'
        r.nodes.forEach((node, nIdx) => {
          const osc = 0.68 + 0.42 * Math.sin(now * node.twinkleSpeed + node.twinklePhase)
          const isGlint = nIdx === glintIdxA || (p > 0.18 && p < 0.82 && nIdx === glintIdxB)
          const spikeMult = isGlint ? 1.65 : 1.0
          const drawSize = (28 + 10 * osc) * node.sparkleBoost * spikeMult * (isMobile ? 0.82 : 1)
          const sprite = node.isSixPoint ? sprites6[node.color] : sprites4[node.color]

          ctx.globalAlpha = Math.min(1, env * (0.72 + 0.28 * osc) * (isGlint ? 1.15 : 1))
          ctx.drawImage(sprite, node.x - drawSize / 2, node.y - drawSize / 2, drawSize, drawSize)

          // Tiny orbiting micro-sparkles around key vertices
          if (node.isSixPoint || nIdx % 3 === 1) {
            const orbitAng = now * 0.0042 + node.orbitPhase
            const ox = node.x + Math.cos(orbitAng) * 10
            const oy = node.y + Math.sin(orbitAng) * 7
            const miniSize = 11 * (0.65 + 0.35 * Math.sin(now * 0.015 + nIdx))
            ctx.globalAlpha = Math.min(1, env * 0.72)
            ctx.drawImage(
              sprites4['#FFFFFF'],
              ox - miniSize / 2,
              oy - miniSize / 2,
              miniSize,
              miniSize
            )
          }
        })
        ctx.restore()
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('crystal-disperse', onDisperse)
    }
  }, [prefersReduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full select-none"
    />
  )
}
