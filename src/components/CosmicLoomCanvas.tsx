import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ASSET_MANIFEST } from '../assets/manifest'

interface MicroStar {
  x: number
  y: number
  prevX: number
  prevY: number
  vx: number
  vy: number
  baseVx: number
  baseVy: number
  radius: number // 0.5px .. 1.5px core
  depth: number
  alpha: number
  twinklePhase: number
  twinkleSpeed: number
  isGlint: boolean // rare subtle 3–5px 4-point cross glint
  // organic click swarm state
  swarmCenterX?: number
  swarmCenterY?: number
  swarmStart?: number
  swarmHoldUntil?: number
  swarmOrbitRadius?: number
  swarmOrbitAngle?: number
  swarmOrbitSpeed?: number
  swirlDir?: number
}

function drawMicroGlint(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  span: number,
  alpha: number
) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
  const arm = span * 0.5
  const thin = Math.max(0.45, span * 0.1)

  // Horizontal tapered needle
  ctx.beginPath()
  ctx.moveTo(x - arm, y)
  ctx.lineTo(x, y - thin)
  ctx.lineTo(x + arm, y)
  ctx.lineTo(x, y + thin)
  ctx.closePath()
  ctx.fill()

  // Vertical tapered needle
  ctx.beginPath()
  ctx.moveTo(x, y - arm)
  ctx.lineTo(x - thin, y)
  ctx.lineTo(x, y + arm)
  ctx.lineTo(x + thin, y)
  ctx.closePath()
  ctx.fill()

  ctx.restore()
}

export function CosmicLoomCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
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
    const starCount = isMobile ? 120 : 168

    const stars: MicroStar[] = Array.from({ length: starCount }, () => {
      const depth = 0.4 + Math.random() * 0.6
      const x = Math.random() * width
      const y = Math.random() * height
      const baseVx = (Math.random() - 0.5) * 0.18 * depth
      const baseVy = (0.06 + Math.random() * 0.18) * depth
      return {
        x,
        y,
        prevX: x,
        prevY: y,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius: 0.5 + Math.random() * 1.0, // crisp 0.5px–1.5px core
        depth,
        alpha: 0.28 + Math.random() * 0.52,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.0018 + Math.random() * 0.0032,
        isGlint: Math.random() < 0.12, // rare subtle 4-point cross glints
      }
    })

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.72})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2)
        ctx.fill()
        if (s.isGlint) {
          drawMicroGlint(ctx, s.x, s.y, 3.6, s.alpha * 0.65)
        }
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

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const now = performance.now()
      const cx = e.clientX
      const cy = e.clientY
      const swarmCount = isMobile ? 12 : 16

      // Select nearest 12–18 existing stars and guide them into an organic dancing swarm
      const nearest = stars
        .map((s) => ({ s, dist: Math.hypot(s.x - cx, s.y - cy) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, swarmCount)

      nearest.forEach(({ s }, idx) => {
        const ang = (idx / swarmCount) * Math.PI * 2 + Math.random() * 0.5
        s.swarmCenterX = cx
        s.swarmCenterY = cy
        s.swarmStart = now
        s.swarmHoldUntil = now + 700 + Math.random() * 140
        s.swarmOrbitRadius = 8 + Math.random() * 28
        s.swarmOrbitAngle = ang
        s.swarmOrbitSpeed = 0.0045 + Math.random() * 0.0065
        s.swirlDir = idx % 2 === 0 ? 1 : -1
      })
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height)

      const scrollDelta = (window.scrollY - lastScrollY) * 0.1
      lastScrollY = window.scrollY

      for (const s of stars) {
        s.prevX = s.x
        s.prevY = s.y

        const inSwarm =
          s.swarmHoldUntil !== undefined &&
          s.swarmCenterX !== undefined &&
          s.swarmCenterY !== undefined &&
          s.swarmStart !== undefined &&
          s.swarmHoldUntil > now

        let sparkleBoost = 1

        if (inSwarm) {
          const elapsed = now - s.swarmStart!
          const orbitAng =
            (s.swarmOrbitAngle ?? 0) + elapsed * (s.swarmOrbitSpeed ?? 0.005) * (s.swirlDir ?? 1)
          const orbitR = (s.swarmOrbitRadius ?? 18) * (0.8 + 0.25 * Math.sin(elapsed * 0.009))
          const tx = s.swarmCenterX! + Math.cos(orbitAng) * orbitR
          const ty = s.swarmCenterY! + Math.sin(orbitAng) * orbitR

          // Curved organic pull toward the swirling cluster
          const dx = tx - s.x
          const dy = ty - s.y
          const dist = Math.hypot(dx, dy) || 1
          const pull = elapsed < 360 ? 0.14 : 0.1
          const curve = elapsed < 360 ? 0.055 * (s.swirlDir ?? 1) : 0

          s.vx = dx * pull - (dy / dist) * curve * Math.min(dist, 24) * 0.18
          s.vy = dy * pull + (dx / dist) * curve * Math.min(dist, 24) * 0.18
          s.x += s.vx
          s.y += s.vy

          sparkleBoost = 1.65

          // Fleeting faint white motion trail while gathering
          const speed = Math.hypot(s.x - s.prevX, s.y - s.prevY)
          if (speed > 0.9) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'
            ctx.lineWidth = Math.max(0.5, s.radius * 0.65)
            ctx.beginPath()
            ctx.moveTo(s.prevX, s.prevY)
            ctx.lineTo(s.x, s.y)
            ctx.stroke()
          }

          // Just before release, impart a gentle outward drift impulse so they disperse naturally
          if (s.swarmHoldUntil! - now < 24) {
            const outAng = Math.atan2(s.y - s.swarmCenterY!, s.x - s.swarmCenterX!)
            s.vx = Math.cos(outAng) * (0.85 + Math.random() * 0.9)
            s.vy = Math.sin(outAng) * (0.85 + Math.random() * 0.9)
          }
        } else {
          // Smoothly relax velocity back to calm ambient drift
          s.vx += (s.baseVx - s.vx) * 0.025
          s.vy += (s.baseVy - s.vy) * 0.025
          s.x += s.vx
          s.y += s.vy - scrollDelta * s.depth

          if (s.y > height + 8) {
            s.y = -6
            s.x = Math.random() * width
          } else if (s.y < -10) {
            s.y = height + 6
          }
          if (s.x > width + 8) s.x = -6
          if (s.x < -8) s.x = width + 6
        }

        // Pure white soft twinkle (faster micro-twinkle when swarming)
        const twSpeed = inSwarm ? s.twinkleSpeed * 4.5 : s.twinkleSpeed
        const tw = 0.62 + 0.38 * Math.sin(now * twSpeed + s.twinklePhase)
        const finalAlpha = Math.min(0.95, s.alpha * tw * sparkleBoost)

        // Needle-sharp white core dot (0.5px–1.5px)
        ctx.fillStyle = `rgba(255, 255, 255, ${finalAlpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, inSwarm ? Math.min(1.8, s.radius * 1.15) : s.radius, 0, Math.PI * 2)
        ctx.fill()

        // Delicate microscopic 4-point cross glint (3–5px total width)
        if (s.isGlint || (inSwarm && tw > 0.72)) {
          const span = inSwarm ? 3.5 + tw * 1.8 : 3.0 + tw * 1.4
          drawMicroGlint(ctx, s.x, s.y, span, finalAlpha * 0.85)
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [prefersReduced])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#090A0F]"
    >
      <img
        src={ASSET_MANIFEST.cosmicBackdrop.src}
        alt=""
        className="h-full w-full object-cover opacity-[0.28]"
        draggable={false}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 50% 48%, transparent 25%, rgba(9,10,15,0.68) 72%, #090A0F 100%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
