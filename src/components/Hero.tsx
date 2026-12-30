import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Clock, Sparkles, Trophy, Users } from 'lucide-react'
import { assetUrl } from '../assets/manifest'
import { HACKATHON_TARGET_ISO } from '../data/hackathon'

interface Countdown {
  days: string
  hours: string
  minutes: string
  seconds: string
}

interface OrbitGalaxyNode {
  id: string
  label: string
  targetId: string
  tintFilter: string
  glowColor: string
  baseAngle: number
  orbitSpeed: number
  orbitScaleX: number
  orbitScaleY: number
}

const ORBIT_NODES: OrbitGalaxyNode[] = [
  {
    id: 'about',
    label: 'About',
    targetId: 'about',
    tintFilter: 'hue-rotate(25deg) saturate(1.25)',
    glowColor: 'rgba(167, 139, 250, 0.72)',
    baseAngle: Math.PI * 1.15,
    orbitSpeed: 0.00018,
    orbitScaleX: 0.88,
    orbitScaleY: 0.74,
  },
  {
    id: 'events',
    label: 'Events',
    targetId: 'events',
    tintFilter: 'hue-rotate(-25deg) saturate(1.35)',
    glowColor: 'rgba(0, 240, 255, 0.75)',
    baseAngle: Math.PI * 1.72,
    orbitSpeed: 0.00015,
    orbitScaleX: 0.92,
    orbitScaleY: 0.8,
  },
  {
    id: 'tracks',
    label: 'Tracks',
    targetId: 'tracks',
    tintFilter: 'hue-rotate(75deg) saturate(1.4)',
    glowColor: 'rgba(255, 42, 133, 0.78)',
    baseAngle: Math.PI * 0.08,
    orbitSpeed: 0.00019,
    orbitScaleX: 0.84,
    orbitScaleY: 0.7,
  },
  {
    id: 'prizes',
    label: 'Prizes',
    targetId: 'prizes',
    tintFilter: 'hue-rotate(140deg) saturate(1.35)',
    glowColor: 'rgba(251, 146, 60, 0.74)',
    baseAngle: Math.PI * 0.48,
    orbitSpeed: 0.00016,
    orbitScaleX: 0.9,
    orbitScaleY: 0.76,
  },
  {
    id: 'schedule',
    label: 'Schedule',
    targetId: 'schedule',
    tintFilter: 'hue-rotate(48deg) saturate(1.25)',
    glowColor: 'rgba(129, 140, 248, 0.74)',
    baseAngle: Math.PI * 0.84,
    orbitSpeed: 0.00017,
    orbitScaleX: 0.86,
    orbitScaleY: 0.72,
  },
]

const BENTO_STATS = [
  {
    tag: 'PRIZE POOL',
    value: '₹3,50,000+',
    subtext: 'NATIONAL CASH PRIZES & SWAG',
    color: '#FACC15',
    borderGlow: 'rgba(250, 204, 21, 0.28)',
    Icon: Trophy,
    avatars: false,
  },
  {
    tag: 'HACKATHON',
    value: '36-HOUR BUILD',
    subtext: 'NON-STOP PROTOTYPING & SPRINT',
    color: '#00F0FF',
    borderGlow: 'rgba(0, 240, 255, 0.28)',
    Icon: Clock,
    avatars: false,
  },
  {
    tag: 'MENTORS',
    value: '50+ EXPERTS',
    subtext: 'INDUSTRY LEADERS & TECH JUDGES',
    color: '#A78BFA',
    borderGlow: 'rgba(167, 139, 250, 0.28)',
    Icon: Sparkles,
    avatars: true,
  },
  {
    tag: 'INNOVATORS',
    value: '1,000+ MAKERS',
    subtext: 'NATIONWIDE COLLEGE TEAMS',
    color: '#22D3EE',
    borderGlow: 'rgba(34, 211, 238, 0.28)',
    Icon: Users,
    avatars: false,
  },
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

function FlipDigit({ digit, reduced }: { digit: string; reduced: boolean | null }) {
  return (
    <div
      className="relative flex h-12 w-9 items-center justify-center overflow-hidden rounded-lg border border-white/12 bg-[#0D0F18]/92 shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-14 sm:w-11"
      style={{ perspective: 400 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.06] to-transparent"
      />

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={reduced ? { opacity: 1 } : { rotateX: -88, opacity: 0.35 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { rotateX: 88, opacity: 0.15 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ transformOrigin: 'center center', backfaceVisibility: 'hidden' }}
          className="font-mono text-2xl font-bold tabular-nums text-[#F8FAFC] sm:text-3xl"
        >
          {digit}
        </motion.span>
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2 bg-black/75 shadow-[0_1px_0_rgba(255,255,255,0.07)]"
      />
    </div>
  )
}

function FlipUnit({
  value,
  label,
  reduced,
}: {
  value: string
  label: string
  reduced: boolean | null
}) {
  const digits = value.split('')
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center gap-1">
        {digits.map((d, i) => (
          <FlipDigit key={i} digit={d} reduced={reduced} />
        ))}
      </div>
      <span className="font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-[#CBD5E1]/65 sm:text-[10px]">
        {label}
      </span>
    </div>
  )
}

const GALAXY_TEX_URL = assetUrl('assets/hero-spiral-galaxy.jpg')

export function Hero() {
  const prefersReduced = useReducedMotion()
  const [countdown, setCountdown] = useState<Countdown>(() => computeCountdown())
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [pulseId, setPulseId] = useState<string | null>(null)
  const [nodePositions, setNodePositions] = useState<Array<{ x: number; y: number }>>(() =>
    ORBIT_NODES.map((n) => ({
      x: 50 + Math.cos(n.baseAngle) * n.orbitScaleX * 42,
      y: 50 + Math.sin(n.baseAngle) * n.orbitScaleY * 42,
    }))
  )

  // Deterministic 15 faint companion dwarf galaxies / cluster nodes scattered along outer orbit paths
  const satellites = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => {
        const angle = (i / 15) * Math.PI * 2 + 0.25
        const rx = 38 + (i % 3) * 5.5
        const ry = 32 + ((i + 1) % 3) * 4.5
        const size = 10 + (i % 4) * 5
        const isDwarf = i % 3 === 0
        const hue = i % 4 === 0 ? '#00F0FF' : i % 4 === 1 ? '#FF2A85' : i % 4 === 2 ? '#A78BFA' : '#FFFFFF'
        return {
          id: `sat-${i}`,
          left: `${(50 + Math.cos(angle) * rx).toFixed(1)}%`,
          top: `${(50 + Math.sin(angle) * ry).toFixed(1)}%`,
          size,
          isDwarf,
          hue,
          opacity: isDwarf ? 0.34 : 0.45,
          tint: `hue-rotate(${(i * 42) % 360}deg) saturate(1.15)`,
        }
      }),
    []
  )

  const hoveredRef = useRef<string | null>(null)
  const anglesRef = useRef<number[]>(ORBIT_NODES.map((n) => n.baseAngle))

  useEffect(() => {
    hoveredRef.current = hoveredId
  }, [hoveredId])

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(computeCountdown()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (prefersReduced) return
    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(50, now - lastTime)
      lastTime = now

      const next = ORBIT_NODES.map((node, i) => {
        if (hoveredRef.current !== node.id) {
          anglesRef.current[i] += node.orbitSpeed * dt
        }
        const a = anglesRef.current[i]
        return {
          x: 50 + Math.cos(a) * node.orbitScaleX * 42,
          y: 50 + Math.sin(a) * node.orbitScaleY * 42,
        }
      })

      setNodePositions(next)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [prefersReduced])

  const handleJump = (node: OrbitGalaxyNode) => {
    setPulseId(node.id)
    window.setTimeout(() => setPulseId(null), 500)
    const target = document.getElementById(node.targetId)
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-x-clip px-4 pb-12 pt-28 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center text-center">
        {/* Animated Metallic Display Headline + Gradient 8.0 with Orbital Rings */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-5"
        >
          <div
            aria-hidden="true"
            className="heading-glow-breathe pointer-events-none absolute right-[-6%] top-1/2 h-32 w-56 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(0,240,255,0.42) 0%, rgba(255,42,133,0.34) 48%, transparent 78%)',
            }}
          />

          <div className="relative overflow-hidden py-1">
            <h1 className="relative font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[96px]">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #FFFFFF 0%, #E0F2FE 54%, #94A3B8 100%)',
                  filter: 'drop-shadow(0 0 24px rgba(224,242,254,0.2))',
                }}
              >
                WI EMPOWER
              </span>
            </h1>

            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-130%' }}
                animate={{ x: ['-130%', '220%'] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 3.2,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 mix-blend-screen"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.52), rgba(0,240,255,0.3), transparent)',
                }}
              />
            )}
          </div>

          <motion.span
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative inline-block font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[96px]"
          >
            <span
              className="relative z-10 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(115deg, #FF2A85 0%, #8A2BE2 48%, #00F0FF 100%)',
                filter: 'drop-shadow(0 0 28px rgba(0,240,255,0.36))',
              }}
            >
              8.0
            </span>

            {/* Orbital Light Rings Threading Through 8.0 */}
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
          </motion.span>
        </motion.div>

        {/* Crisp Subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-[#CBD5E1]/90 sm:text-base"
        >
          Where passion meets code &amp; leadership. Build software, AI systems, and hardware
          prototypes alongside 1,000+ innovators nationwide.
        </motion.p>

        {/* Split-Flap Mechanical Scoreboard Countdown Timer */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-7 flex flex-col items-center gap-2.5"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[#CBD5E1]/70">
            STARTS IN
          </span>

          <div className="flex flex-wrap items-start justify-center gap-2.5 sm:gap-4">
            <FlipUnit value={countdown.days} label="Days" reduced={prefersReduced} />
            <span className="pt-2.5 font-mono text-xl font-bold text-white/30 sm:pt-3.5">:</span>
            <FlipUnit value={countdown.hours} label="Hours" reduced={prefersReduced} />
            <span className="pt-2.5 font-mono text-xl font-bold text-white/30 sm:pt-3.5">:</span>
            <FlipUnit value={countdown.minutes} label="Minutes" reduced={prefersReduced} />
            <span className="pt-2.5 font-mono text-xl font-bold text-white/30 sm:pt-3.5">:</span>
            <FlipUnit value={countdown.seconds} label="Seconds" reduced={prefersReduced} />
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          id="hero-register"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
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

        {/* Dense Cosmic Spiral Galaxy + 15 Satellite Dwarf Galaxies + 5 Orbiting Nav Nodes */}
        <div className="relative mt-6 h-[290px] w-full max-w-4xl scale-90 sm:h-[360px] sm:scale-95 lg:h-[410px] lg:scale-100">
          {/* Elliptical Orbit Track Guides */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 380"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            fill="none"
          >
            <ellipse
              cx="400"
              cy="190"
              rx="320"
              ry="132"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.9"
            />
            <ellipse
              cx="400"
              cy="190"
              rx="250"
              ry="102"
              stroke="rgba(0,240,255,0.15)"
              strokeWidth="0.8"
              strokeDasharray="4 8"
            />
          </svg>

          {/* 15 Faint Companion Dwarf Galaxies & Cluster Particles */}
          {satellites.map((sat) => (
            <div
              key={sat.id}
              aria-hidden="true"
              style={{
                left: sat.left,
                top: sat.top,
                width: sat.size,
                height: sat.size,
                opacity: sat.opacity,
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            >
              {sat.isDwarf ? (
                <img
                  src={GALAXY_TEX_URL}
                  alt=""
                  draggable={false}
                  style={{ filter: sat.tint }}
                  className="h-full w-full rounded-full object-contain mix-blend-screen"
                />
              ) : (
                <span
                  className="block h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: sat.hue,
                    boxShadow: `0 0 10px ${sat.hue}`,
                  }}
                />
              )}
            </div>
          ))}

          {/* Volumetric Central Spiral Galaxy (180s slow linear rotation inside static mask) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-[280px] w-[340px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-[350px] sm:w-[440px] lg:h-[390px] lg:w-[500px]"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 66% at center, black 34%, transparent 94%)',
              maskImage:
                'radial-gradient(ellipse 68% 66% at center, black 34%, transparent 94%)',
            }}
          >
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ transform: 'scaleY(0.76) rotate(-8deg)' }}
            >
              <motion.img
                src={GALAXY_TEX_URL}
                alt=""
                draggable={false}
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 180, repeat: Infinity, ease: 'linear' }
                }
                style={{ willChange: 'transform' }}
                className="h-[118%] w-[118%] max-w-none select-none object-contain mix-blend-screen"
              />
            </div>
          </div>

          {/* 5 Revolving Miniature Spiral Galaxy Nav Nodes */}
          {ORBIT_NODES.map((node, idx) => {
            const pos = nodePositions[idx]
            const isHovered = hoveredId === node.id
            const isPulsing = pulseId === node.id

            return (
              <div
                key={node.id}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  aria-label={`Scroll to ${node.label} section`}
                  onClick={() => handleJump(node)}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  className="group relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF] sm:h-20 sm:w-20"
                >
                  <span
                    className={`pointer-events-none absolute inset-1 rounded-full blur-md transition-all duration-300 ${
                      isHovered ? 'scale-125 opacity-100' : 'opacity-65'
                    }`}
                    style={{
                      background: `radial-gradient(circle, ${node.glowColor} 0%, transparent 72%)`,
                    }}
                  />

                  {isPulsing && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0.9 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-white/80"
                    />
                  )}

                  <div
                    className={`pointer-events-none relative z-10 flex h-12 w-12 items-center justify-center transition-transform duration-300 sm:h-14 sm:w-14 ${
                      isHovered ? 'scale-125' : ''
                    }`}
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(circle at center, black 35%, transparent 96%)',
                      maskImage:
                        'radial-gradient(circle at center, black 35%, transparent 96%)',
                    }}
                  >
                    <motion.img
                      src={GALAXY_TEX_URL}
                      alt=""
                      draggable={false}
                      animate={prefersReduced || isHovered ? undefined : { rotate: -360 }}
                      transition={
                        prefersReduced || isHovered
                          ? undefined
                          : { duration: 22 + idx * 4, repeat: Infinity, ease: 'linear' }
                      }
                      style={{ filter: node.tintFilter, willChange: 'transform' }}
                      className="h-[135%] w-[135%] max-w-none select-none object-contain mix-blend-screen"
                    />
                  </div>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        initial={{ opacity: 0, y: 6, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.94 }}
                        transition={{ duration: 0.16 }}
                        className="pointer-events-none absolute bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#0B0E17]/92 px-3 py-1 text-xs font-semibold tracking-wide text-[#F8FAFC] shadow-lg backdrop-blur-md"
                      >
                        {node.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom 4-Box Bento Telemetry Dashboard */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.35 }}
        className="relative z-10 mx-auto mt-8 w-full max-w-6xl"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENTO_STATS.map(({ tag, value, subtext, color, borderGlow, Icon, avatars }) => (
            <div
              key={tag}
              data-cursor="card"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#0D101C]/85 p-6 text-left shadow-2xl backdrop-blur-md transition-colors hover:border-white/25"
              style={{
                boxShadow: `0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 ${borderGlow}`,
              }}
            >
              {/* Subtle corner tech brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t"
                style={{ borderColor: `${color}77` }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r"
                style={{ borderColor: `${color}77` }}
              />

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#CBD5E1]/80">
                  <Icon className="h-3.5 w-3.5" style={{ color }} />
                  {tag}
                </span>

                {avatars && (
                  <div className="flex -space-x-1.5" aria-hidden="true">
                    {['#FF2A85', '#A78BFA', '#00F0FF'].map((c) => (
                      <span
                        key={c}
                        className="h-4 w-4 rounded-full border border-[#0D101C]"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div
                className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-[1.7rem]"
                style={{ color }}
              >
                {value}
              </div>

              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#CBD5E1]/70">
                {subtext}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
