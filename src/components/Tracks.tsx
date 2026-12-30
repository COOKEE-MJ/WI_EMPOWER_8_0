import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Cpu,
  Gamepad2,
  Glasses,
  HeartPulse,
  Layers,
  Leaf,
  Palette,
  Radio,
  Sun,
  Wallet,
} from 'lucide-react'
import { ASSET_MANIFEST } from '../assets/manifest'
import { MASTER_TRACKS } from '../data/hackathon'

const TRACK_ART_MAP: Record<'software' | 'hardware', string> = {
  software: ASSET_MANIFEST.softwareTrackArt.src,
  hardware: ASSET_MANIFEST.hardwareTrackArt.src,
}

const SUBTRACK_BANNERS: Record<
  string,
  { gradient: string; Icon: typeof Gamepad2; tag: string }
> = {
  gaming: {
    gradient: 'linear-gradient(135deg, rgba(236,72,153,0.42) 0%, rgba(88,28,135,0.5) 55%, #090A0F 100%)',
    Icon: Gamepad2,
    tag: 'INTERACTIVE',
  },
  'ar-vr': {
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.44) 0%, rgba(14,116,144,0.42) 55%, #090A0F 100%)',
    Icon: Glasses,
    tag: 'SPATIAL XR',
  },
  fintech: {
    gradient: 'linear-gradient(135deg, rgba(34,211,238,0.38) 0%, rgba(30,58,138,0.48) 55%, #090A0F 100%)',
    Icon: Wallet,
    tag: 'PAYMENTS',
  },
  'aiml-finance': {
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.4) 0%, rgba(88,28,135,0.48) 55%, #090A0F 100%)',
    Icon: BrainCircuit,
    tag: 'AI / ML',
  },
  healthcare: {
    gradient: 'linear-gradient(135deg, rgba(34,211,238,0.38) 0%, rgba(16,185,129,0.36) 55%, #090A0F 100%)',
    Icon: HeartPulse,
    tag: 'MEDTECH',
  },
  'green-tech-sw': {
    gradient: 'linear-gradient(135deg, rgba(52,211,153,0.38) 0%, rgba(14,116,144,0.42) 55%, #090A0F 100%)',
    Icon: Leaf,
    tag: 'CLIMATE',
  },
  'ui-ux': {
    gradient: 'linear-gradient(135deg, rgba(251,146,60,0.4) 0%, rgba(236,72,153,0.38) 55%, #090A0F 100%)',
    Icon: Palette,
    tag: 'DESIGN',
  },
  robotics: {
    gradient: 'linear-gradient(135deg, rgba(34,211,238,0.42) 0%, rgba(30,41,59,0.65) 55%, #090A0F 100%)',
    Icon: Bot,
    tag: 'ROBOTICS',
  },
  iot: {
    gradient: 'linear-gradient(135deg, rgba(167,139,250,0.42) 0%, rgba(14,116,144,0.45) 55%, #090A0F 100%)',
    Icon: Radio,
    tag: 'EDGE IOT',
  },
  'assistive-green-hw': {
    gradient: 'linear-gradient(135deg, rgba(251,146,60,0.42) 0%, rgba(52,211,153,0.34) 55%, #090A0F 100%)',
    Icon: Sun,
    tag: 'ASSISTIVE',
  },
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
          Select a master track to explore its specialized domains and problem tracks.
        </p>
      </div>

      {/* Compact 2 Master Track Cards: Software Track & Hardware Track */}
      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
        {MASTER_TRACKS.map((track) => {
          const isOpen = expandedId === track.id
          const isMissing = missingArt[track.id]
          return (
            <motion.button
              key={track.id}
              type="button"
              onClick={() => toggleTrack(track.id)}
              aria-expanded={isOpen}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              data-cursor="card"
              className="group glass-panel-strong relative flex flex-col items-center justify-between overflow-hidden rounded-2xl p-6 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:p-7"
              style={{
                borderColor: isOpen
                  ? `rgba(${track.accentRgb}, 0.72)`
                  : `rgba(${track.accentRgb}, 0.28)`,
                boxShadow: isOpen
                  ? `0 20px 50px rgba(0,0,0,0.5), 0 0 32px rgba(${track.accentRgb}, 0.2)`
                  : `0 14px 36px rgba(0,0,0,0.42)`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-70"
                style={{
                  background: `radial-gradient(circle at 50% 35%, rgba(${track.accentRgb}, 0.24), transparent 66%)`,
                }}
              />

              <div className="relative z-10 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
                {!isMissing ? (
                  <img
                    src={TRACK_ART_MAP[track.id]}
                    alt={track.title}
                    onError={() => setMissingArt((prev) => ({ ...prev, [track.id]: true }))}
                    className="h-full w-full object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-105"
                  />
                ) : track.id === 'software' ? (
                  <Layers className="h-14 w-14" style={{ color: track.accent }} />
                ) : (
                  <Cpu className="h-14 w-14" style={{ color: track.accent }} />
                )}
              </div>

              <div className="relative z-10 mt-3 w-full">
                <h3 className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  {track.title}
                </h3>

                <div
                  className={`mt-1.5 overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'max-h-36 opacity-100'
                      : 'max-h-0 opacity-0 group-hover:max-h-36 group-hover:opacity-100 group-focus-visible:max-h-36 group-focus-visible:opacity-100'
                  }`}
                >
                  <p className="mx-auto max-w-md pt-1 text-sm leading-relaxed text-[#CBD5E1]/90">
                    {track.description}
                  </p>
                  <span
                    className="mt-2.5 inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.2em]"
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

      {/* Single Dashed Connector Line + Balanced 3-Card Sub-Track Grid */}
      <AnimatePresence mode="wait">
        {activeTrack && (
          <motion.div
            key={activeTrack.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-2 max-w-6xl"
          >
            {/* Single Clean Dashed Connector Line */}
            <div className="flex flex-col items-center">
              <div
                aria-hidden="true"
                className="h-10 w-0 border-l-2 border-dashed"
                style={{ borderColor: activeTrack.accent }}
              />
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: activeTrack.accent,
                  boxShadow: `0 0 12px ${activeTrack.accent}`,
                }}
              />
            </div>

            {/* Header Row */}
            <div className="mb-6 mt-4 flex flex-wrap items-center justify-between gap-3">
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

            {/* Balanced Equal-Height 3-Card Grid with Compact Artwork Banners */}
            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
              {activeTrack.subTracks.map((sub, idx) => {
                const banner = SUBTRACK_BANNERS[sub.id] ?? {
                  gradient: `linear-gradient(135deg, ${sub.accent}55, #090A0F)`,
                  Icon: Layers,
                  tag: 'TRACK',
                }
                const Icon = banner.Icon

                return (
                  <motion.article
                    key={sub.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: prefersReduced ? 0 : idx * 0.04,
                    }}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0F18]/85 p-5 backdrop-blur-md transition-colors hover:border-white/25"
                  >
                    <div>
                      {/* Compact Artwork Banner Slot */}
                      <div
                        className="relative mb-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#090A0F] sm:h-36"
                        style={{ background: banner.gradient }}
                      >
                        <Icon
                          className="relative z-10 h-12 w-12 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            color: sub.accent,
                            filter: `drop-shadow(0 0 18px ${sub.accent}88)`,
                          }}
                        />
                        <span className="absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-[#090A0F]/75 px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.18em] text-[#F8FAFC] backdrop-blur-sm">
                          {banner.tag}
                        </span>
                        {/* Subtle bottom gradient fade into card surface */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0D0F18] via-[#0D0F18]/50 to-transparent"
                        />
                      </div>

                      <h4 className="text-lg font-bold leading-snug text-[#F8FAFC]">
                        {sub.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#CBD5E1]/85">
                        {sub.summary}
                      </p>
                    </div>

                    {/* Problem Statement link intentionally kept empty */}
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="mt-5 inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition hover:opacity-80"
                      style={{ color: sub.accent }}
                    >
                      <span>Problem Statement</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </motion.article>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
