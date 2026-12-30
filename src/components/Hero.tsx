import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Zap } from 'lucide-react'
import { ASSET_MANIFEST } from '../assets/manifest'
import { HACKATHON_TARGET_ISO, HERO_STATS } from '../data/hackathon'

interface Countdown {
  days: string
  hours: string
  minutes: string
  seconds: string
}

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

const SOFT_MASK = {
  WebkitMaskImage:
    'radial-gradient(ellipse 88% 86% at center, black 58%, transparent 100%)',
  maskImage:
    'radial-gradient(ellipse 88% 86% at center, black 58%, transparent 100%)',
} as const

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const prefersReduced = useReducedMotion()

  const [countdown, setCountdown] = useState<Countdown>(() => computeCountdown())

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
    restDelta: 0.001,
  })

  // Gentle smooth scroll effect ONLY: hands ±40px, orb 1 -> 1.18, rig opacity -> 0.25
  const leftHandX = useTransform(smoothProgress, [0, 1], [0, -40])
  const rightHandX = useTransform(smoothProgress, [0, 1], [0, 40])
  const orbScale = useTransform(smoothProgress, [0, 1], [1, 1.18])
  const rigOpacity = useTransform(smoothProgress, [0, 1], [1, 0.25])

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(computeCountdown()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip px-4 pb-8 pt-28 sm:px-6 lg:px-8"
    >
      {/* Breathing ambient obsidian radial glows */}
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -top-24 left-1/2 z-0 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.18),rgba(167,139,250,0.08)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="ambient-glow-delayed pointer-events-none absolute bottom-10 right-[-8%] z-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_68%)] blur-2xl"
      />

      {/* Calm Background Hands + Orb Rig (z-0, pointer-events-none, select-none) */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { opacity: rigOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-[130px] z-0 flex h-[280px] items-center justify-center select-none sm:bottom-[140px] sm:h-[340px] lg:h-[380px]"
      >
        {/* Subtle Ambient Glow Behind Orb */}
        <div
          className="pointer-events-none absolute h-64 w-80 rounded-full opacity-55 blur-3xl sm:h-80 sm:w-[440px]"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.36) 0%, rgba(167,139,250,0.24) 44%, rgba(34,211,238,0.2) 72%, transparent 100%)',
          }}
        />

        <div className="relative flex w-full max-w-4xl items-center justify-center">
          {/* Left Crystal Hand */}
          <motion.img
            src={ASSET_MANIFEST.heroHandLeft.src}
            alt=""
            style={prefersReduced ? undefined : { x: leftHandX }}
            className="pointer-events-none absolute left-[2%] top-1/2 w-[38%] max-w-[320px] -translate-y-1/2 select-none object-contain mix-blend-screen sm:left-[6%] sm:w-[34%]"
            draggable={false}
          />

          {/* Center Faceted Crystal Orb */}
          <motion.img
            src={ASSET_MANIFEST.heroOrb.src}
            alt=""
            style={prefersReduced ? undefined : { scale: orbScale, ...SOFT_MASK }}
            className="pointer-events-none relative z-[1] h-36 w-36 select-none object-contain mix-blend-screen sm:h-48 sm:w-48 lg:h-56 lg:w-56"
            draggable={false}
          />

          {/* Right Crystal Hand */}
          <motion.img
            src={ASSET_MANIFEST.heroHandRight.src}
            alt=""
            style={prefersReduced ? undefined : { x: rightHandX }}
            className="pointer-events-none absolute right-[2%] top-1/2 w-[38%] max-w-[320px] -translate-y-1/2 select-none object-contain mix-blend-screen sm:right-[6%] sm:w-[34%]"
            draggable={false}
          />
        </div>
      </motion.div>

      {/* Foreground Content Layer (Strictly relative z-10) */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center pb-56 text-center sm:pb-64 lg:pb-72">
        {/* Display Title with Idle Float, Specular Light-Sweep & Staggered 4-Point Star Glints */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 1, y: [0, -5, 0], scale: 1 }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.65, delay: 0.08 },
                  scale: { duration: 0.65, delay: 0.08 },
                  y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          className="relative mt-5 inline-block"
        >
          <div
            aria-hidden="true"
            className="heading-glow-breathe pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full blur-2xl"
            style={{
              background:
                'linear-gradient(90deg, rgba(244,63,94,0.34), rgba(167,139,250,0.28), rgba(34,211,238,0.34))',
            }}
          />

          <div className="relative overflow-hidden px-2 py-1">
            <h1 className="relative text-5xl font-bold leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
              <span className="brand-gradient-text drop-shadow-[0_0_40px_rgba(236,72,153,0.28)]">
                WI EMPOWER 8.0
              </span>
            </h1>

            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-120%' }}
                animate={{ x: ['-120%', '220%'] }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  repeatDelay: 3.5,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 mix-blend-screen"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.42), rgba(34,211,238,0.28), transparent)',
                }}
              />
            )}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg"
        >
          Where passion meets code &amp; leadership. Build software, AI systems, and hardware
          prototypes alongside 1,000+ innovators from campuses nationwide.
        </motion.p>

        {/* Live Countdown with Magenta-to-Cyan Gradient Border */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-[#EC4899]/60 via-[#A78BFA]/45 to-[#22D3EE]/60 p-px shadow-[0_0_28px_rgba(236,72,153,0.18)]"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-[15px] bg-[#090A0F]/92 px-5 py-2.5 font-mono backdrop-blur-md sm:gap-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F43F5E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F43F5E]" />
              LIVE IN:
            </span>
            {[
              { value: countdown.days, unit: 'DAYS' },
              { value: countdown.hours, unit: 'HOURS' },
              { value: countdown.minutes, unit: 'MINUTES' },
              { value: countdown.seconds, unit: 'SECONDS' },
            ].map((slot, idx) => (
              <div key={slot.unit} className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-bold tabular-nums text-[#F8FAFC] sm:text-xl">
                    {slot.value}
                  </span>
                  <span className="text-[9px] tracking-[0.14em] text-[#CBD5E1]/70">
                    {slot.unit}
                  </span>
                </div>
                {idx < 3 && (
                  <span className="text-xs text-[#22D3EE]/70" aria-hidden="true">
                    •
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          id="hero-register"
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.button
            type="button"
            onClick={(e) => e.preventDefault()}
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#090A0F] shadow-[0_0_32px_rgba(236,72,153,0.4)] transition-shadow hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] sm:text-sm"
          >
            <span>Apply</span>
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>

          <motion.a
            href="#tracks"
            whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#F8FAFC] transition hover:border-[#22D3EE]/50 hover:bg-white/[0.06] sm:text-sm"
          >
            <span>DISCOVER TRACKS</span>
            <Zap className="h-4 w-4 text-[#FB923C]" />
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom 5-Item Stats Ribbon + Explore Cue (relative z-10) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.4 }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <div className="glass-panel grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.08] sm:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.value}
              data-cursor="card"
              className="flex flex-col items-center justify-center bg-[#090A0F]/88 px-4 py-3.5 text-center transition-colors hover:bg-[#0D0F17]/95"
            >
              <span
                className="font-display text-lg font-bold tracking-tight sm:text-xl"
                style={{ color: stat.accent ?? '#F8FAFC' }}
              >
                {stat.value}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#CBD5E1]/70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <a
            href="#about"
            className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#CBD5E1]/70 transition hover:text-[#22D3EE]"
          >
            EXPLORE THE EXPERIENCE ↓
          </a>
        </div>
      </motion.div>
    </section>
  )
}
