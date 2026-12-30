import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Cpu, Layers } from 'lucide-react'
import { ASSET_MANIFEST } from '../assets/manifest'
import { MASTER_TRACKS, type MasterTrack } from '../data/hackathon'

const TRACK_ART_MAP: Record<'software' | 'hardware', string> = {
  software: ASSET_MANIFEST.softwareTrackArt.src,
  hardware: ASSET_MANIFEST.hardwareTrackArt.src,
}

function getShortestDelta(index: number, active: number, total: number): number {
  let d = index - active
  while (d > total / 2) d -= total
  while (d < -total / 2) d += total
  return d
}

interface SubTrackBarrelProps {
  track: MasterTrack
  prefersReduced: boolean | null
}

function SubTrackBarrel({ track, prefersReduced }: SubTrackBarrelProps) {
  const total = track.subTracks.length
  const stepAngle = 360 / total
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  )

  const rotation = useMotionValue(0)
  const dragStartXRef = useRef(0)
  const dragStartRotRef = useRef(0)
  const draggingRef = useRef(false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const cardWidth = isMobile ? 290 : 340
  const radius =
    total === 3
      ? Math.round(cardWidth / 2 / Math.tan(Math.PI / 3)) + (isMobile ? 96 : 136)
      : Math.round(cardWidth / 2 / Math.tan(Math.PI / total)) + (isMobile ? 28 : 54)

  const snapToStep = (nextContinuousStep: number) => {
    const normalized = ((Math.round(nextContinuousStep) % total) + total) % total
    setActiveIndex(normalized)
    animate(rotation, -nextContinuousStep * stepAngle, {
      type: 'spring',
      stiffness: 220,
      damping: 28,
      mass: 0.9,
    })
  }

  const goBy = (delta: number) => {
    const currentStep = -rotation.get() / stepAngle
    snapToStep(Math.round(currentStep) + delta)
  }

  const goToIndex = (targetIdx: number) => {
    const currentStep = Math.round(-rotation.get() / stepAngle)
    const currentMod = ((currentStep % total) + total) % total
    const delta = getShortestDelta(targetIdx, currentMod, total)
    snapToStep(currentStep + delta)
  }

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return
    draggingRef.current = true
    dragStartXRef.current = e.clientX
    dragStartRotRef.current = rotation.get()
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    const dx = e.clientX - dragStartXRef.current
    rotation.set(dragStartRotRef.current + dx * 0.24)
  }

  const handlePointerUp = () => {
    if (!draggingRef.current) return
    draggingRef.current = false
    const nearestStep = Math.round(-rotation.get() / stepAngle)
    snapToStep(nearestStep)
  }

  // Reduced-motion fallback: crisp horizontal snap carousel with no 3D tilt
  if (prefersReduced) {
    return (
      <div className="py-4">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
          {track.subTracks.map((sub) => (
            <article
              key={sub.id}
              className="flex min-h-[250px] w-[290px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0F18]/85 p-6 backdrop-blur-md sm:w-[340px]"
            >
              <div>
                <h4 className="text-xl font-bold text-[#F8FAFC]">{sub.title}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]/88">{sub.summary}</p>
              </div>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="mt-5 inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: sub.accent }}
              >
                <span>Problem Statement</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-visible">
      <div className="flex items-center justify-center gap-2 overflow-visible sm:gap-5">
        {/* Left Arrow Control */}
        <button
          type="button"
          onClick={() => goBy(-1)}
          aria-label="Previous sub-track"
          className="glass-panel z-20 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#F8FAFC] transition hover:border-[#22D3EE]/60 hover:bg-white/[0.08]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Open Floating 3D Cylindrical Barrel Stage (no clipping vertically) */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="perspective-1200 relative flex min-h-[340px] flex-1 cursor-grab items-center justify-center overflow-visible py-8 active:cursor-grabbing md:min-h-[380px]"
          style={{ touchAction: 'pan-y' }}
        >
          <motion.div
            style={{
              rotateY: rotation,
              transformStyle: 'preserve-3d',
            }}
            className="relative flex min-h-[260px] w-full items-center justify-center overflow-visible"
          >
            {track.subTracks.map((sub, idx) => {
              const angle = idx * stepAngle
              const delta = getShortestDelta(idx, activeIndex, total)
              const abs = Math.abs(delta)
              const isFront = abs === 0
              const isSide = abs === 1
              const opacity = isFront ? 1 : isSide ? 0.6 : 0

              return (
                <article
                  key={sub.id}
                  onClick={isSide ? () => goToIndex(idx) : undefined}
                  className={`backface-hidden absolute flex min-h-[250px] w-[290px] flex-col justify-between rounded-2xl bg-[#0D0F18]/85 p-6 text-left backdrop-blur-md transition-opacity duration-300 sm:w-[340px] ${
                    isFront
                      ? 'border border-[#EC4899]/65'
                      : 'border border-white/10'
                  } ${isSide ? 'cursor-pointer hover:opacity-85' : ''} ${
                    abs >= 2 ? 'pointer-events-none' : ''
                  }`}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${radius}px) scale(${
                      isFront ? 1 : 0.9
                    })`,
                    opacity,
                    boxShadow: isFront
                      ? '0 0 32px rgba(236, 72, 153, 0.22), 0 0 22px rgba(34, 211, 238, 0.18), inset 0 1px 0 rgba(255,255,255,0.08)'
                      : '0 14px 36px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <div>
                    <h4 className="text-xl font-bold leading-snug text-[#F8FAFC]">
                      {sub.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]/88">
                      {sub.summary}
                    </p>
                  </div>

                  {/* Problem Statement link intentionally kept empty */}
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition hover:opacity-80"
                    style={{ color: sub.accent }}
                  >
                    <span>Problem Statement</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              )
            })}
          </motion.div>
        </div>

        {/* Right Arrow Control */}
        <button
          type="button"
          onClick={() => goBy(1)}
          aria-label="Next sub-track"
          className="glass-panel z-20 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#F8FAFC] transition hover:border-[#22D3EE]/60 hover:bg-white/[0.08]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Floating Dot Indicators + 1 / N Counter */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          {track.subTracks.map((sub, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={sub.id}
                type="button"
                aria-label={`Show ${sub.title}`}
                onClick={() => goToIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  active ? 'w-7' : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
                style={
                  active
                    ? {
                        background: 'linear-gradient(90deg, #EC4899 0%, #22D3EE 100%)',
                        boxShadow: '0 0 10px rgba(34,211,238,0.55)',
                      }
                    : undefined
                }
              />
            )
          })}
        </div>
        <span className="font-mono text-xs text-[#CBD5E1]/75">
          {activeIndex + 1} / {total}
        </span>
      </div>
    </div>
  )
}

export function Tracks() {
  const prefersReduced = useReducedMotion()
  const [expandedId, setExpandedId] = useState<'software' | 'hardware' | null>(null)
  const [missingArt, setMissingArt] = useState<Record<string, boolean>>({})

  const toggleTrack = (id: 'software' | 'hardware') => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  const activeTrack = MASTER_TRACKS.find((t) => t.id === expandedId) ?? null

  return (
    <section
      id="tracks"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45 }}
        className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#EC4899]"
      >
        <span>02 // TRACKS</span>
        <span className="hairline-shimmer h-px flex-1 bg-gradient-to-r from-[#EC4899]/55 to-transparent" />
      </motion.div>

      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Hackathon <span className="brand-gradient-text">Tracks</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Hover to preview each domain, or click a track card to spin through its sub-tracks.
        </p>
      </div>

      {/* Strictly 2 Master Track Cards: Software Track & Hardware Track */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {MASTER_TRACKS.map((track) => {
          const isOpen = expandedId === track.id
          const isMissing = missingArt[track.id]
          return (
            <motion.button
              key={track.id}
              type="button"
              onClick={() => toggleTrack(track.id)}
              aria-expanded={isOpen}
              whileHover={prefersReduced ? undefined : { y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              data-cursor="card"
              className="group glass-panel-strong relative flex min-h-[340px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[2rem] p-8 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              style={{
                borderColor: isOpen
                  ? `rgba(${track.accentRgb}, 0.72)`
                  : `rgba(${track.accentRgb}, 0.28)`,
                boxShadow: isOpen
                  ? `0 24px 64px rgba(0,0,0,0.52), 0 0 42px rgba(${track.accentRgb}, 0.22)`
                  : `0 18px 48px rgba(0,0,0,0.45)`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-75"
                style={{
                  background: `radial-gradient(circle at 50% 38%, rgba(${track.accentRgb}, 0.24), transparent 66%)`,
                }}
              />

              <div className="relative z-10 flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
                {!isMissing ? (
                  <img
                    src={TRACK_ART_MAP[track.id]}
                    alt={track.title}
                    onError={() => setMissingArt((prev) => ({ ...prev, [track.id]: true }))}
                    className="h-full w-full object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-105"
                  />
                ) : track.id === 'software' ? (
                  <Layers className="h-20 w-20" style={{ color: track.accent }} />
                ) : (
                  <Cpu className="h-20 w-20" style={{ color: track.accent }} />
                )}
              </div>

              <div className="relative z-10 mt-4 w-full">
                <h3 className="text-3xl font-bold tracking-tight text-[#F8FAFC]">
                  {track.title}
                </h3>

                <div
                  className={`mt-2 overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'max-h-40 opacity-100'
                      : 'max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 group-focus-visible:max-h-40 group-focus-visible:opacity-100'
                  }`}
                >
                  <p className="mx-auto max-w-md pt-1 text-sm leading-relaxed text-[#CBD5E1]/90">
                    {track.description}
                  </p>
                  <span
                    className="mt-3 inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: track.accent }}
                  >
                    {isOpen
                      ? `Hide ${track.countLabel}`
                      : `Click to explore ${track.countLabel} ↓`}
                  </span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Open Floating Dashed Connector + 3D Rotating Barrel (No Outer Dark Box) */}
      <AnimatePresence mode="wait">
        {activeTrack && (
          <motion.div
            key={activeTrack.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="mt-8 overflow-visible"
          >
            {/* Dashed Pink/Magenta Connector Branch SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 56"
              className="mx-auto h-12 w-full max-w-5xl"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d={`M ${activeTrack.id === 'software' ? 200 : 600} 0 V 22 H 120 V 56`}
                stroke={activeTrack.accent}
                strokeWidth="2"
                strokeDasharray="6 5"
                opacity="0.7"
              />
              <path
                d={`M ${activeTrack.id === 'software' ? 200 : 600} 0 V 22 H 400 V 56`}
                stroke={activeTrack.accent}
                strokeWidth="2"
                opacity="0.85"
              />
              <path
                d={`M ${activeTrack.id === 'software' ? 200 : 600} 0 V 22 H 680 V 56`}
                stroke={activeTrack.accent}
                strokeWidth="2"
                strokeDasharray="6 5"
                opacity="0.7"
              />
              <circle cx="120" cy="54" r="3.5" fill={activeTrack.accent} />
              <circle cx="400" cy="54" r="4" fill={activeTrack.accent} />
              <circle cx="680" cy="54" r="3.5" fill={activeTrack.accent} />
            </svg>

            {/* Heading + Pill Badge Floating Directly Over the Open Starfield */}
            <div className="mt-4 overflow-visible px-2 sm:px-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {activeTrack.title} — Sub-Tracks
                </h3>
                <span
                  className="rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{
                    color: activeTrack.accent,
                    borderColor: `rgba(${activeTrack.accentRgb}, 0.4)`,
                    backgroundColor: `rgba(${activeTrack.accentRgb}, 0.1)`,
                  }}
                >
                  {activeTrack.countLabel}
                </span>
              </div>

              <SubTrackBarrel track={activeTrack} prefersReduced={prefersReduced} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
