import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bell, Calendar, Check, ChevronLeft, ChevronRight, User } from 'lucide-react'
import { DRUM_MOMENTS, EVENT_WORKSHOPS } from '../data/hackathon'

const EVENT_BANNERS: Record<
  string,
  { heading: string; gradient: string; ctaLabel: string }
> = {
  'osw-launch': {
    heading: 'GITHUB & OPEN SOURCE',
    gradient: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 55%, #FB923C 100%)',
    ctaLabel: 'Register for Session ↗',
  },
  'genai-llms': {
    heading: 'AI & GENERATIVE MODELS',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #6366F1 55%, #EC4899 100%)',
    ctaLabel: 'Set Reminder',
  },
  'embedded-iot': {
    heading: 'HARDWARE & IoT',
    gradient: 'linear-gradient(135deg, #0891B2 0%, #3B82F6 50%, #A78BFA 100%)',
    ctaLabel: 'Reserve Seat (Limited) ↗',
  },
  'uiux-pitching': {
    heading: 'PITCH & DESIGN',
    gradient: 'linear-gradient(135deg, #1E293B 0%, #6366F1 52%, #EC4899 100%)',
    ctaLabel: 'Register for Session ↗',
  },
}

export function Events() {
  const prefersReduced = useReducedMotion()
  const [registeredIds, setRegisteredIds] = useState<string[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [drumIndex, setDrumIndex] = useState(0)

  const handleRegister = (id: string, title: string) => {
    const already = registeredIds.includes(id)
    setRegisteredIds((prev) =>
      already ? prev.filter((item) => item !== id) : [...prev, id]
    )
    setToast(already ? `Reminder cleared for "${title}"` : `Seat & reminder locked for "${title}"`)
    window.setTimeout(() => setToast(null), 2800)
  }

  const totalMoments = DRUM_MOMENTS.length
  const stepDrum = (dir: number) =>
    setDrumIndex((prev) => (prev + dir + totalMoments) % totalMoments)

  return (
    <section
      id="events"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45 }}
        className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#A78BFA]"
      >
        <span>04 // EVENTS &amp; WORKSHOPS</span>
        <span className="hairline-shimmer h-px flex-1 bg-gradient-to-r from-[#A78BFA]/55 to-transparent" />
      </motion.div>

      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Pre-Hack <span className="brand-gradient-text">Skill Labs (Sample)</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Level up before the 36-hour sprint kicks off with live mentorship, open-source bounties,
            and hands-on hardware prototyping sessions.
          </p>
        </div>
      </div>

      {/* 4-Column Workshop Grid */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {EVENT_WORKSHOPS.map((event) => {
          const isSaved = registeredIds.includes(event.id)
          const banner = EVENT_BANNERS[event.id] ?? {
            heading: event.title.toUpperCase(),
            gradient: `linear-gradient(135deg, ${event.accent}, #0D0F17)`,
            ctaLabel: 'Register / Remind Me',
          }
          return (
            <motion.article
              key={event.id}
              data-cursor="card"
              whileHover={prefersReduced ? undefined : { y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="glass-panel card-sheen relative flex flex-col justify-between overflow-hidden rounded-3xl"
            >
              <div>
                {/* Rich Colored Gradient Header Banner */}
                <div
                  className="relative flex h-36 flex-col justify-between overflow-hidden p-4"
                  style={{ background: banner.gradient }}
                >
                  <div className="flex justify-end">
                    <span className="rounded-full border border-white/25 bg-[#090A0F]/65 px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#F8FAFC] backdrop-blur-md">
                      ● {event.status}
                    </span>
                  </div>
                  <h4 className="relative z-10 text-center font-display text-lg font-extrabold leading-tight tracking-wide text-[#F8FAFC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    {banner.heading}
                  </h4>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0F]/70 via-transparent to-transparent" />
                </div>

                <div className="p-5 pb-0">
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: event.accent }}
                  >
                    {event.date}
                  </span>

                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#F8FAFC]">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]/85">
                    {event.description}
                  </p>

                  <div className="mt-4 space-y-1.5 font-mono text-[10px] text-[#CBD5E1]/80">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3 shrink-0" style={{ color: event.accent }} />
                      <span>
                        {event.time} · {event.mode}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-3 w-3 shrink-0" style={{ color: event.accent }} />
                      <span>
                        {event.mentor} — {event.mentorRole}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#090A0F]/65 px-2.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-5">
                <button
                  type="button"
                  onClick={() => handleRegister(event.id, event.title)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                    isSaved
                      ? 'border border-[#22D3EE]/50 bg-[#22D3EE]/15 text-[#F8FAFC]'
                      : 'brand-gradient-bg text-[#090A0F] shadow-[0_0_20px_rgba(236,72,153,0.28)] hover:opacity-95'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22D3EE]" />
                      <span>Reminder Set</span>
                    </>
                  ) : (
                    <>
                      <Bell className="h-3.5 w-3.5" />
                      <span>{banner.ctaLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Open Floating Past WI Empower Moments — Large Bright 3-Card Stage */}
      <div className="mt-20 scroll-mt-28 overflow-visible">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#EC4899]">
              IEEE IGDTUW ARCHIVE // PAST MOMENTS
            </span>
            <h3 className="mt-1.5 text-2xl font-bold text-[#F8FAFC] sm:text-4xl">
              Past WI Empower Moments
            </h3>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepDrum(-1)}
              aria-label="Previous moment"
              className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F8FAFC] transition hover:border-[#EC4899]/60 hover:bg-white/[0.08]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[68px] text-center font-mono text-xs text-[#CBD5E1]">
              {String(drumIndex + 1).padStart(2, '0')} /{' '}
              {String(totalMoments).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => stepDrum(1)}
              aria-label="Next moment"
              className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F8FAFC] transition hover:border-[#22D3EE]/60 hover:bg-white/[0.08]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <motion.div
          drag={prefersReduced ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) stepDrum(1)
            else if (info.offset.x > 50) stepDrum(-1)
          }}
          className="perspective-1200 relative flex min-h-[360px] cursor-grab items-center justify-center overflow-x-clip py-6 active:cursor-grabbing sm:min-h-[410px] lg:min-h-[450px]"
        >
          {DRUM_MOMENTS.map((moment, idx) => {
            let delta = idx - drumIndex
            if (delta > totalMoments / 2) delta -= totalMoments
            if (delta < -totalMoments / 2) delta += totalMoments
            const abs = Math.abs(delta)
            if (abs > 1) return null

            const isCenter = delta === 0
            const translateX = delta * 390
            const rotateY = -delta * 18
            const scale = isCenter ? 1 : 0.9
            const opacity = isCenter ? 1 : 0.75

            return (
              <motion.div
                key={moment.id}
                role="button"
                tabIndex={0}
                onClick={isCenter ? undefined : () => setDrumIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setDrumIndex(idx)
                  }
                }}
                animate={
                  prefersReduced
                    ? { opacity: isCenter ? 1 : 0, x: 0, scale: 1 }
                    : { x: translateX, rotateY, scale, opacity }
                }
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                className={`absolute w-[340px] overflow-hidden rounded-2xl text-left sm:w-[460px] lg:w-[540px] ${
                  isCenter
                    ? 'z-20 p-[1.5px]'
                    : 'z-10 hidden cursor-pointer border border-white/15 md:block'
                }`}
                style={
                  isCenter
                    ? {
                        background:
                          'linear-gradient(125deg, #22D3EE 0%, #A78BFA 50%, #EC4899 100%)',
                        boxShadow:
                          '0 24px 64px rgba(0,0,0,0.6), 0 0 38px rgba(34,211,238,0.2), 0 0 38px rgba(236,72,153,0.18)',
                      }
                    : {
                        boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
                      }
                }
              >
                <div className="flex flex-col overflow-hidden rounded-[14.5px] bg-[#0B0D14]">
                  {/* Bright Uncrushed Photo Frame */}
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden"
                    style={{ background: moment.fallbackGradient }}
                  >
                    <img
                      src={moment.image}
                      alt={moment.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      loading="lazy"
                      draggable={false}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-[#090A0F]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#22D3EE] backdrop-blur-md">
                      {moment.year}
                    </span>
                  </div>

                  {/* Clean Compact Bottom Caption Bar */}
                  <div className="border-t border-white/10 bg-[#0B0D14]/90 px-5 py-3.5 backdrop-blur-sm">
                    <h4 className="text-base font-bold text-[#F8FAFC] sm:text-lg">
                      {moment.title}
                    </h4>
                    <p className="mt-0.5 truncate text-xs text-[#CBD5E1]/85 sm:text-sm">
                      {moment.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Live Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            className="fixed bottom-6 right-6 z-50 rounded-full border border-[#22D3EE]/40 bg-[#0D0F17]/95 px-5 py-2.5 font-mono text-xs text-[#F8FAFC] shadow-[0_0_24px_rgba(34,211,238,0.28)] backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
