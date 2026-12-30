import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Flame,
  Play,
  Share2,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react'
import { ABOUT_PHOTOS, IMPACT_STATS, PILLARS } from '../data/hackathon'

const PILLAR_ICONS = [BrainCircuit, Flame, Share2, TrendingUp]

export function About() {
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [modalOpen, setModalOpen] = useState(false)
  const [spotlight, setSpotlight] = useState<{ id: string | null; x: number; y: number }>({
    id: null,
    x: 0,
    y: 0,
  })

  const total = ABOUT_PHOTOS.length
  const nextCard = () => setActiveIndex((prev) => (prev + 1) % total)
  const prevCard = () => setActiveIndex((prev) => (prev - 1 + total) % total)

  useEffect(() => {
    if (!modalOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalOpen])

  const handleStackMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 8, ry: px * 10 })
  }

  const handlePillarMove = (id: string, e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setSpotlight({ id, x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Section Header Micro-Label with Periodic Hairline Shimmer */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#22D3EE]"
      >
        <span>01 // ABOUT</span>
        <span className="hairline-shimmer h-px flex-1 bg-gradient-to-r from-[#22D3EE]/55 to-transparent" />
      </motion.div>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: Headline + Intro + Layered 4-Card Photo Stack */}
        <div className="lg:col-span-6">
          <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            WHERE PASSION MEETS{' '}
            <span className="brand-gradient-text">CODE &amp; LEADERSHIP</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
            Hosted by IEEE IGDTUW, WI Empower 8.0 is India’s premier 36-hour women-focused national
            hackathon—bringing together bold engineers, researchers, and designers to ship
            real-world technology that moves culture forward.
          </p>

          {/* Visibly Fanned / Tilted 4-Card Photo Stack */}
          <div
            className="perspective-1200 relative mt-10 h-[310px] w-full max-w-[420px] sm:h-[330px] lg:max-w-[440px]"
            onMouseMove={handleStackMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            {ABOUT_PHOTOS.map((photo, idx) => {
              const offset = (idx - activeIndex + total) % total
              const isFront = offset === 0
              const translateX = offset * 38
              const translateY = offset * -10
              const rotate = offset === 0 ? -2 : offset === 1 ? 5 : offset === 2 ? 10 : 15
              const scale = 1 - offset * 0.055
              const zIndex = total - offset

              return (
                <motion.div
                  key={photo.id}
                  data-cursor="card"
                  onClick={isFront ? nextCard : () => setActiveIndex(idx)}
                  animate={
                    prefersReduced
                      ? { opacity: isFront ? 1 : 0, zIndex }
                      : {
                          x: translateX,
                          y: translateY,
                          rotate,
                          rotateX: isFront ? tilt.rx : 0,
                          rotateY: isFront ? tilt.ry : 0,
                          scale,
                          opacity: offset > 2 ? 0.25 : 1 - offset * 0.16,
                          zIndex,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  className="glass-panel-strong absolute inset-0 cursor-pointer overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                  style={{ transformOrigin: 'center bottom' }}
                >
                  <div
                    className="absolute inset-0"
                    style={{ background: photo.fallbackGradient }}
                  />
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/45 to-transparent" />

                  <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#090A0F]/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#22D3EE] backdrop-blur-md">
                        {photo.tag}
                      </span>
                      <span className="font-mono text-xs text-[#F8FAFC]/80">
                        {photo.indexLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                        {photo.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#CBD5E1]/90 sm:text-sm">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Stack Controls */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="glass-panel inline-flex items-center gap-2 rounded-full p-1">
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous highlight card"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F8FAFC] transition hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[56px] text-center font-mono text-xs text-[#CBD5E1]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={nextCard}
                aria-label="Next highlight card"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F8FAFC] transition hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#EC4899]/50 hover:bg-white/[0.06]"
            >
              <Play className="h-3.5 w-3.5 fill-[#EC4899] text-[#EC4899]" />
              <span>Watch Highlights</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Our Mission + Staggered 2x2 Pillars */}
        <div className="space-y-6 lg:col-span-6">
          <div
            data-cursor="card"
            className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#EC4899]/18 blur-2xl"
            />
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#EC4899]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Our Mission</span>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-[#F8FAFC]">
              Closing the gender gap in deep engineering &amp; technical leadership.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              Every edition of WI Empower equips women technologists with hardware maker bays,
              production cloud sandboxes, and direct mentorship from principal engineers—turning
              first-time hackers into lifelong builders and founders.
            </p>
          </div>

          <div className="grid items-stretch gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar, idx) => {
              const isLit = spotlight.id === pillar.code
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
              return (
                <motion.div
                  key={pillar.code}
                  data-cursor="card"
                  onMouseMove={(e) => handlePillarMove(pillar.code, e)}
                  onMouseLeave={() => setSpotlight({ id: null, x: 0, y: 0 })}
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="glass-panel relative flex h-full flex-col overflow-hidden rounded-2xl p-5 transition-all"
                  style={{
                    borderColor: `${pillar.accent}55`,
                    boxShadow: `0 0 28px ${pillar.accent}18`,
                  }}
                >
                  {isLit && !prefersReduced && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-90 transition-opacity"
                      style={{
                        background: `radial-gradient(240px circle at ${spotlight.x}px ${spotlight.y}px, ${pillar.glow}, transparent 72%)`,
                      }}
                    />
                  )}
                  <div className="relative z-10 flex h-full flex-col">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: `${pillar.accent}55`,
                        backgroundColor: `${pillar.accent}16`,
                        boxShadow: `0 0 18px ${pillar.accent}35`,
                      }}
                    >
                      <Icon className="h-6 w-6" style={{ color: pillar.accent }} />
                    </div>
                    <h4 className="mt-4 text-xl font-bold uppercase tracking-wide text-[#F8FAFC] sm:text-2xl">
                      {pillar.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]/90 sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Centered Glass Impact Strip with Overlapping Manifesto Pill */}
      <div className="relative mx-auto mt-20 max-w-4xl pb-5">
        <div className="glass-panel rounded-3xl px-6 pb-10 pt-7 text-center sm:px-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {IMPACT_STATS.map((item) => (
              <div key={item.value} className="flex flex-col items-center">
                <div
                  className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
                  style={{ color: item.accent }}
                >
                  {item.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#CBD5E1]/75">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex justify-center">
          <a
            href="#tracks"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A78BFA]/55 bg-[#0D0F17] px-6 py-2.5 text-xs font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(167,139,250,0.3)] transition hover:border-[#22D3EE]/70 hover:bg-[#131624]"
          >
            <span>Explore 8.0 Manifesto</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#22D3EE]" />
          </a>
        </div>
      </div>

      {/* Watch Highlights Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090A0F]/85 p-4 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="WI Empower highlights reel"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative w-full max-w-2xl overflow-hidden rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#EC4899]">
                    IEEE IGDTUW · AFTERMOVIE PREVIEW
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#F8FAFC]">
                    WI Empower 7.0 → 8.0 Highlights
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close highlights modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#CBD5E1] transition hover:bg-white/10 hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5 aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#090A0F]">
                <img
                  src={ABOUT_PHOTOS[activeIndex].image}
                  alt={ABOUT_PHOTOS[activeIndex].title}
                  className="h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090A0F]/55 p-6 text-center">
                  <div className="brand-gradient-bg flex h-14 w-14 items-center justify-center rounded-full text-[#090A0F] shadow-[0_0_28px_rgba(236,72,153,0.5)]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-[#F8FAFC]">
                    36 Hours · 820+ Builders · 150+ Campuses
                  </p>
                  <p className="mt-1 max-w-md text-xs text-[#CBD5E1]/80">
                    Official 8.0 teaser premieres alongside Open Source Week Launch on Jan 24,
                    2027.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
