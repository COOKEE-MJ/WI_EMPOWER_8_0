import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Calendar, Clock, Lightbulb, Rocket, Trophy } from 'lucide-react'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=WI+Empower+8.0+Hackathon&dates=20270220T033000Z/20270222T123000Z&details=IEEE+IGDTUW+36-Hour+Women-Focused+National+Hackathon&location=IGDTUW+Kashmere+Gate+Delhi+110006'

interface TimelineMilestone {
  id: string
  tag: string
  date: string
  title: string
  description: string
  color: string
  Icon: typeof Calendar
  isLive?: boolean
  progress?: number
  badge?: string
}

const MILESTONES: TimelineMilestone[] = [
  {
    id: 'sprint-01',
    tag: 'SPRINT-01 // REGISTRATION',
    date: 'JAN 10 – FEB 04, 2027',
    title: 'Registrations & Team Lock',
    description:
      'Open call for all-women & mixed collegiate teams with mandatory women team representation.',
    color: '#EC4899',
    Icon: Calendar,
  },
  {
    id: 'sprint-02',
    tag: 'SPRINT-02 // IDEATION',
    date: 'FEB 05 – FEB 12, 2027',
    title: 'Ideation & Deck Review',
    description:
      'Shortlisting phase evaluating originality, architectural feasibility, and measurable real-world impact.',
    color: '#A78BFA',
    Icon: Lightbulb,
  },
  {
    id: 'sprint-03',
    tag: 'SPRINT-03 // MAIN BUILD',
    date: 'FEB 20 – FEB 21, 2027',
    title: '36-Hour Build Marathon',
    description:
      'Live coding, midnight mentor checkpoints, hardware maker-bay access, and rapid iterative prototyping.',
    color: '#00F0FF',
    Icon: Rocket,
    isLive: true,
    progress: 64,
    badge: 'LIVE SPRINT',
  },
  {
    id: 'sprint-04',
    tag: 'SPRINT-04 // SUBMISSION',
    date: 'FEB 21, 2027 • 09:00 PM',
    title: 'Code Freeze & Submission',
    description:
      'Hard repository freeze with recorded demo walkthrough, live deployment URL, and project dossier.',
    color: '#FB923C',
    Icon: Clock,
  },
  {
    id: 'sprint-05',
    tag: 'SPRINT-05 // GRAND FINALE',
    date: 'FEB 22, 2027 • 10:00 AM',
    title: 'Grand Finale & Awards',
    description:
      'On-campus live stage demos before jury panels, special sponsor tracks, and ₹3,50,000+ prize distribution.',
    color: '#F43F5E',
    Icon: Trophy,
    badge: 'CAMPUS',
  },
]

export function Schedule() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 30%'],
  })

  const spineScaleY = useTransform(scrollYProgress, [0, 0.9], [0, 1])

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-3xl scroll-mt-28 overflow-x-clip px-4 py-20 sm:px-6 lg:py-28"
    >
      {/* Header: left-aligned on mobile, split row on md+ */}
      <div className="flex flex-col items-start gap-6 text-left md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45 }}
            className="mb-3 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE] sm:text-sm"
          >
            <span className="text-[#FF2A85]">03 //</span>
            <span>SCHEDULE</span>
            <span className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]" />
          </motion.div>

          <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            HACKATHON{' '}
            <span className="brand-gradient-text">SCHEDULE</span>
          </h2>

          <p className="mt-3 text-base leading-relaxed text-slate-300/90 sm:text-lg">
            5-stage sprint journey from team registration to the live campus finale at IGDTUW.
          </p>
        </div>

        <a
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noreferrer"
          className="glass-panel inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full border border-white/15 bg-[#0D0F18]/80 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition hover:border-[#00F0FF]/60 hover:bg-white/[0.08] sm:text-base"
        >
          <Calendar className="h-4 w-4 text-[#00F0FF]" />
          <span>Sync to Google Calendar</span>
        </a>
      </div>

      {/* Vertical Glowing Spine Timeline */}
      <div className="relative mt-12">
        {/* Static faint guide track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-4 top-6 w-[2px] -translate-x-1/2 rounded-full bg-white/10 sm:left-5"
        />

        {/* Animated scroll-driven glowing gradient spine */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: prefersReduced ? 1 : spineScaleY,
            transformOrigin: 'top center',
            background:
              'linear-gradient(180deg, #FF2A85 0%, #8A2BE2 28%, #00F0FF 54%, #FB923C 78%, #F43F5E 100%)',
            boxShadow: '0 0 14px rgba(0, 240, 255, 0.4)',
          }}
          className="pointer-events-none absolute bottom-6 left-4 top-6 w-[2.5px] -translate-x-1/2 rounded-full sm:left-5"
        />

        <div className="space-y-4 sm:space-y-5">
          {MILESTONES.map((item, idx) => {
            const Icon = item.Icon
            const isLive = Boolean(item.isLive)

            return (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: prefersReduced ? 0 : idx * 0.06 }}
                className="relative pl-11 sm:pl-14"
              >
                {/* Glowing Milestone Node directly on the vertical spine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-5"
                >
                  {isLive ? (
                    <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#00F0FF]/80 bg-[#090A0F] shadow-[0_0_24px_rgba(0,240,255,0.65)]">
                      <span
                        className="h-4 w-4 rounded-full"
                        style={{
                          background:
                            'linear-gradient(135deg, #00F0FF 0%, #8A2BE2 55%, #FF2A85 100%)',
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      className="flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[#090A0F]"
                      style={{
                        borderColor: item.color,
                        boxShadow: `0 0 16px ${item.color}AA`,
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  )}
                </div>

                {/* Card Container (Cyan-to-Magenta Gradient Border on LIVE SPRINT-03) */}
                {isLive ? (
                  <div
                    className="rounded-2xl p-[1.5px]"
                    style={{
                      background:
                        'linear-gradient(125deg, #00F0FF 0%, #8A2BE2 52%, #FF2A85 100%)',
                      boxShadow:
                        '0 18px 48px rgba(0,0,0,0.55), 0 0 32px rgba(0,240,255,0.2), 0 0 28px rgba(255,42,133,0.16)',
                    }}
                  >
                    <article className="rounded-[14.5px] bg-[#0D0F18]/92 p-5 backdrop-blur-md sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#00F0FF] sm:text-sm">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.tag}</span>
                        </div>
                        {item.badge && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/55 bg-[#00F0FF]/12 px-3 py-1 font-mono text-xs font-semibold text-[#00F0FF] sm:text-sm">
                            <span
                              className={`h-1.5 w-1.5 rounded-full bg-[#00F0FF] ${
                                !prefersReduced ? 'animate-pulse' : ''
                              }`}
                            />
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <div
                        className="mt-3 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums backdrop-blur-sm sm:text-base"
                        style={{
                          color: '#22D3EE',
                          borderColor: 'rgba(0, 240, 255, 0.4)',
                          backgroundColor: 'rgba(0, 240, 255, 0.1)',
                        }}
                      >
                        <Clock className="h-4 w-4 shrink-0 text-[#00F0FF]" />
                        <span>{item.date}</span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[15px] leading-relaxed text-slate-300/90 sm:text-base">
                        {item.description}
                      </p>

                      {item.progress !== undefined && (
                        <div className="mt-5">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#CBD5E1] sm:text-sm">
                            <span className="inline-flex items-center gap-1.5 text-[#00F0FF]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                              36H SPRINT // {item.progress}% COMPLETE
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: prefersReduced ? 0 : 0.9 }}
                              className="h-full rounded-full"
                              style={{
                                background:
                                  'linear-gradient(90deg, #00F0FF 0%, #8A2BE2 55%, #FF2A85 100%)',
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </article>
                  </div>
                ) : (
                  <article className="rounded-2xl border border-white/10 bg-[#0D0F18]/80 p-5 backdrop-blur-md transition-colors hover:border-white/20 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div
                        className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider sm:text-sm"
                        style={{ color: item.color }}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.tag}</span>
                      </div>
                      {item.badge && (
                        <span
                          className="rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider sm:text-sm"
                          style={{
                            color: item.color,
                            borderColor: `${item.color}66`,
                            backgroundColor: `${item.color}1A`,
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div
                      className="mt-3 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums backdrop-blur-sm sm:text-base"
                      style={{
                        color: item.color,
                        borderColor: `${item.color}66`,
                        backgroundColor: `${item.color}14`,
                      }}
                    >
                      <Calendar className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[15px] leading-relaxed text-slate-300/90 sm:text-base">
                      {item.description}
                    </p>
                  </article>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
