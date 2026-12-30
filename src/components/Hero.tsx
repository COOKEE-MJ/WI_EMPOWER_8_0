import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Clock, Sparkles, Trophy, Users } from 'lucide-react'
import { HACKATHON_TARGET_ISO } from '../data/hackathon'

interface Countdown {
  days: string
  hours: string
  minutes: string
  seconds: string
}

interface GalaxyNode {
  id: string
  label: string
  targetId: string
  color: string
  glowRgba: string
  // Position percentages inside the accretion stage
  left: string
  top: string
  tooltipSide: 'left' | 'right' | 'top' | 'bottom'
  spinDuration: number
}

const GALAXY_NODES: GalaxyNode[] = [
  {
    id: 'about',
    label: 'ABOUT',
    targetId: 'about',
    color: '#A78BFA',
    glowRgba: 'rgba(167, 139, 250, 0.55)',
    left: '21%',
    top: '30%',
    tooltipSide: 'top',
    spinDuration: 16,
  },
  {
    id: 'schedule',
    label: 'SCHEDULE',
    targetId: 'schedule',
    color: '#818CF8',
    glowRgba: 'rgba(129, 140, 248, 0.55)',
    left: '16%',
    top: '74%',
    tooltipSide: 'top',
    spinDuration: 19,
  },
  {
    id: 'events',
    label: 'EVENTS',
    targetId: 'events',
    color: '#00F0FF',
    glowRgba: 'rgba(0, 240, 255, 0.55)',
    left: '74%',
    top: '20%',
    tooltipSide: 'right',
    spinDuration: 15,
  },
  {
    id: 'tracks',
    label: 'TRACKS',
    targetId: 'tracks',
    color: '#FF2A85',
    glowRgba: 'rgba(255, 42, 133, 0.62)',
    left: '84%',
    top: '50%',
    tooltipSide: 'top',
    spinDuration: 14,
  },
  {
    id: 'prizes',
    label: 'PRIZES',
    targetId: 'prizes',
    color: '#FB923C',
    glowRgba: 'rgba(251, 146, 60, 0.55)',
    left: '73%',
    top: '82%',
    tooltipSide: 'bottom',
    spinDuration: 18,
  },
]

const HUD_STATS = [
  { Icon: Trophy, text: '₹3,50,000+ PRIZE POOL', color: '#FB923C' },
  { Icon: Clock, text: '36-HOUR BUILD', color: '#22D3EE' },
  { Icon: Sparkles, text: '50+ MENTORS', color: '#A78BFA' },
  { Icon: Users, text: '1,000+ INNOVATORS', color: '#EC4899' },
]

function computeCountdown(): Countdown {
  const target = new Date(HACKATHON_TARGET_ISO).getTime()
  const now = Date.now()
  const diff = Math.max(0, target - now)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  }
}

interface VortexParticle {
  arm: number
  dist: number // 0.04..1
  angleOffset: number
  speed: number
  size: number
  alpha: number
  hue: 'white' | 'cyan' | 'violet' | 'pink'
}

function GalacticVortexCanvas({ reduced }: { reduced: boolean | null }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width || 960
      height = rect.height || 360
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const count = width < 640 ? 650 : 1350
    const arms = 3
    const particles: VortexParticle[] = Array.from({ length: count }, (_, i) => {
      const dist = Math.pow(Math.random(), 0.78)
      const hueRoll = Math.random()
      return {
        arm: i % arms,
        dist: 0.04 + dist * 0.96,
        angleOffset: (Math.random() - 0.5) * (0.45 + dist * 0.7),
        speed: (0.00018 + (1 - dist) * 0.00055) * (0.85 + Math.random() * 0.3),
        size: 0.55 + Math.random() * (dist < 0.25 ? 1.8 : 1.3),
        alpha: (1 - dist * 0.65) * (0.35 + Math.random() * 0.6),
        hue:
          hueRoll < 0.48
            ? 'white'
            : hueRoll < 0.78
              ? 'cyan'
              : hueRoll < 0.92
                ? 'violet'
                : 'pink',
      }
    })

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const cx = width / 2
      const cy = height / 2
      const rx = width * 0.36
      const ry = height * 0.38

      // White-hot galactic core glow
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx * 0.55, 110))
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)')
      coreGrad.addColorStop(0.14, 'rgba(224, 242, 254, 0.68)')
      coreGrad.addColorStop(0.32, 'rgba(0, 240, 255, 0.26)')
      coreGrad.addColorStop(0.58, 'rgba(138, 43, 226, 0.14)')
      coreGrad.addColorStop(1, 'rgba(9, 10, 15, 0)')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx * 0.7, ry * 0.65, -0.08, 0, Math.PI * 2)
      ctx.fill()

      // Faint elliptical coordinate rings
      ctx.save()
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)'
      ctx.lineWidth = 0.8
      ctx.beginPath()
      ctx.ellipse(cx, cy, width * 0.44, height * 0.44, -0.06, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.14)'
      ctx.setLineDash([4, 8])
      ctx.beginPath()
      ctx.ellipse(cx, cy, width * 0.32, height * 0.32, -0.06, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // Swirling spiral stardust particles
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      for (const p of particles) {
        const spin = reduced ? 0 : time * p.speed
        const armAngle = (p.arm / arms) * Math.PI * 2
        const spiralTwist = p.dist * 4.4
        const theta = armAngle + spiralTwist + p.angleOffset + spin

        // Slight elliptical tilt matching perspective accretion disk
        const px = cx + Math.cos(theta) * rx * p.dist * 1.18
        const py = cy + Math.sin(theta) * ry * p.dist * 0.82

        const color =
          p.hue === 'white'
            ? `rgba(255,255,255,${p.alpha})`
            : p.hue === 'cyan'
              ? `rgba(0,240,255,${p.alpha * 0.9})`
              : p.hue === 'violet'
                ? `rgba(167,139,250,${p.alpha * 0.85})`
                : `rgba(255,42,133,${p.alpha * 0.82})`

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()

      if (!reduced) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    renderFrame(performance.now())

    window.addEventListener('resize', resize)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

export function Hero() {
  const prefersReduced = useReducedMotion()
  const [countdown, setCountdown] = useState<Countdown>(() => computeCountdown())
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [pulseId, setPulseId] = useState<string | null>(null)

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(computeCountdown()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const handleJump = (node: GalaxyNode) => {
    setPulseId(node.id)
    window.setTimeout(() => setPulseId(null), 550)
    const target = document.getElementById(node.targetId)
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip px-4 pb-8 pt-28 sm:px-6 lg:px-8"
    >
      {/* Clean floating typography — NO eyebrow pill, NO dark box behind headline */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center text-center">
        {/* Main Metallic Headline + Gradient 8.0 with Orbital Rings */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -4, 0] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.6 },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          className="relative inline-flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-5"
        >
          {/* Subtle ambient backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-4 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 72% 50%, rgba(0,240,255,0.34), rgba(255,42,133,0.28) 38%, rgba(224,242,254,0.12) 68%, transparent 100%)',
            }}
          />

          <h1 className="relative font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[92px]">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, #FFFFFF 0%, #E0F2FE 56%, #94A3B8 100%)',
                filter: 'drop-shadow(0 0 24px rgba(224,242,254,0.22))',
              }}
            >
              WI EMPOWER
            </span>
          </h1>

          <span className="relative inline-block font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[92px]">
            <span
              className="relative z-10 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(115deg, #FF2A85 0%, #8A2BE2 50%, #00F0FF 100%)',
                filter: 'drop-shadow(0 0 28px rgba(0,240,255,0.35))',
              }}
            >
              8.0
            </span>

            {/* Delicate Orbital Light Rings Threading Through 8.0 */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 96"
              className="pointer-events-none absolute -inset-x-4 top-1/2 h-[72%] w-[calc(100%+2rem)] -translate-y-1/2 overflow-visible"
              fill="none"
            >
              <ellipse
                cx="110"
                cy="48"
                rx="102"
                ry="18"
                stroke="#00F0FF"
                strokeWidth="1.2"
                opacity="0.62"
                transform="rotate(-11 110 48)"
              />
              <ellipse
                cx="110"
                cy="48"
                rx="96"
                ry="14"
                stroke="#FF2A85"
                strokeWidth="0.9"
                opacity="0.52"
                transform="rotate(9 110 48)"
              />
            </svg>
          </span>
        </motion.div>

        {/* Crisp Subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative z-10 mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1]/92 sm:text-base"
        >
          Where passion meets code &amp; leadership. Build software, AI systems, and hardware
          prototypes alongside 1,000+ innovators nationwide.
        </motion.p>

        {/* Technical Countdown HUD */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3 font-mono text-[11px]"
        >
          <span
            aria-hidden="true"
            className="hidden tracking-[0.22em] text-[#CBD5E1]/35 sm:inline"
          >
            [ |||||||| ]
          </span>

          <div className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#0B0E17]/75 px-5 py-2.5 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.18em] text-[#F43F5E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F43F5E]" />
              <span className="text-[#CBD5E1]/85">SYSTEM START //</span>
            </span>
            <span className="font-bold tabular-nums tracking-[0.1em] text-[#F8FAFC] sm:text-xs">
              {countdown.days}D : {countdown.hours}H : {countdown.minutes}M : {countdown.seconds}S
            </span>
          </div>

          <span
            aria-hidden="true"
            className="hidden tracking-[0.16em] text-[#CBD5E1]/45 sm:inline"
          >
            [ 28.647°N ]
          </span>
        </motion.div>

        {/* CTAs (Keep Apply non-navigating!) */}
        <motion.div
          id="hero-register"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.button
            type="button"
            onClick={(e) => e.preventDefault()}
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FF2A85] to-[#00F0FF] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0F] shadow-[0_0_28px_rgba(255,42,133,0.42)] transition-shadow hover:shadow-[0_0_38px_rgba(0,240,255,0.5)] sm:text-sm"
          >
            <span>Apply</span>
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>

          <motion.a
            href="#tracks"
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] transition hover:border-[#00F0FF]/55 hover:bg-white/[0.06] sm:text-sm"
          >
            <span>Discover Tracks</span>
            <ArrowDown className="h-4 w-4 text-[#00F0FF]" />
          </motion.a>
        </motion.div>

        {/* Interactive Galactic Accretion Vortex + 5 Mini-Galaxy Section Nodes */}
        <div className="relative mt-4 h-[290px] w-full max-w-5xl sm:h-[340px] lg:h-[370px]">
          <GalacticVortexCanvas reduced={prefersReduced} />

          {/* Subtle [ LOOM // v8.0 ] Data Bracket */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[34%] top-[24%] hidden font-mono text-[10px] tracking-[0.2em] text-[#CBD5E1]/50 sm:inline"
          >
            [ LOOM // v8.0 ]
          </span>

          {/* 5 Interactive Spinning Mini-Galaxies */}
          {GALAXY_NODES.map((node) => {
            const isHovered = hoveredId === node.id
            const isPulsing = pulseId === node.id

            return (
              <div
                key={node.id}
                style={{ left: node.left, top: node.top }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  aria-label={`Jump to ${node.label} section`}
                  onClick={() => handleJump(node)}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  className="group relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] sm:h-20 sm:w-20"
                >
                  {/* Radial Halo */}
                  <span
                    className={`pointer-events-none absolute inset-0 rounded-full blur-md transition-all duration-300 ${
                      isHovered ? 'scale-125 opacity-100' : 'opacity-65'
                    }`}
                    style={{
                      background: `radial-gradient(circle, ${node.glowRgba} 0%, transparent 72%)`,
                    }}
                  />

                  {/* Click Ripple Pulse */}
                  {isPulsing && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0.9 }}
                      animate={{ scale: 2.3, opacity: 0 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-white/80"
                    />
                  )}

                  {/* Spinning Mini Spiral SVG Cluster */}
                  <motion.svg
                    viewBox="0 0 64 64"
                    className={`relative z-10 h-12 w-12 transition-transform duration-300 sm:h-14 sm:w-14 ${
                      isHovered ? 'scale-125' : ''
                    }`}
                    animate={
                      prefersReduced || isHovered ? undefined : { rotate: 360 }
                    }
                    transition={
                      prefersReduced || isHovered
                        ? undefined
                        : { duration: node.spinDuration, repeat: Infinity, ease: 'linear' }
                    }
                    fill="none"
                  >
                    <ellipse
                      cx="32"
                      cy="32"
                      rx="26"
                      ry="11"
                      stroke={node.color}
                      strokeWidth="1.4"
                      opacity="0.7"
                      transform="rotate(-18 32 32)"
                    />
                    <ellipse
                      cx="32"
                      cy="32"
                      rx="20"
                      ry="8"
                      stroke="#FFFFFF"
                      strokeWidth="1"
                      opacity="0.65"
                      transform="rotate(24 32 32)"
                    />
                    <path
                      d="M32 32 C 42 26, 52 28, 56 36 M32 32 C 22 38, 12 36, 8 28"
                      stroke={node.color}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                    <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
                    <circle cx="32" cy="32" r="9" fill={node.color} opacity="0.45" />
                  </motion.svg>

                  {/* Sleek Floating Glass Tooltip (Always faintly readable on hover/focus) */}
                  <span
                    className={`pointer-events-none absolute whitespace-nowrap rounded-md border bg-[#0B0E17]/90 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F8FAFC] backdrop-blur-md transition-all duration-200 sm:text-[10px] ${
                      node.tooltipSide === 'top'
                        ? 'bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2'
                        : node.tooltipSide === 'bottom'
                          ? 'top-[calc(100%+4px)] left-1/2 -translate-x-1/2'
                          : node.tooltipSide === 'right'
                            ? 'bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 sm:bottom-auto sm:left-[calc(100%+6px)] sm:top-1/2 sm:-translate-x-0 sm:-translate-y-1/2'
                            : 'right-[calc(100%+6px)] top-1/2 -translate-y-1/2'
                    } ${
                      isHovered
                        ? 'scale-100 opacity-100'
                        : 'scale-95 opacity-75 sm:opacity-65'
                    }`}
                    style={{
                      borderColor: isHovered ? node.color : 'rgba(255,255,255,0.18)',
                      boxShadow: isHovered ? `0 0 18px ${node.glowRgba}` : 'none',
                    }}
                  >
                    [ {node.label} // JUMP ↗ ]
                  </span>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Floating Segmented Dark Glass HUD Stats Ribbon */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="relative z-10 mx-auto mt-2 w-full max-w-5xl"
      >
        <div className="glass-panel flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 rounded-2xl border border-white/10 bg-[#0B0E17]/65 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-[#F8FAFC] backdrop-blur-md sm:text-[11px]">
          {HUD_STATS.map(({ Icon, text, color }) => (
            <span key={text} className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="text-[#CBD5E1]/40">[</span>
              <Icon className="h-3.5 w-3.5" style={{ color }} />
              <span>{text}</span>
              <span className="text-[#CBD5E1]/40">]</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
