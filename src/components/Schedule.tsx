import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { SCHEDULE_SPRINTS, type ScheduleSprint } from '../data/hackathon'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=WI+Empower+8.0+Hackathon&dates=20270220T033000Z/20270222T123000Z&details=IEEE+IGDTUW+36-Hour+Women-Focused+National+Hackathon&location=IGDTUW+Kashmere+Gate+Delhi+110006'

interface SprintTicketProps {
  sprint: ScheduleSprint
  isActive: boolean
  prefersReduced: boolean | null
  onSelect: () => void
  stemPosition?: 'bottom' | 'top' | 'none'
}

function SprintTicket({
  sprint,
  isActive,
  prefersReduced,
  onSelect,
  stemPosition = 'none',
}: SprintTicketProps) {
  return (
    <div className="relative flex flex-col items-center">
      {stemPosition === 'top' && (
        <div
          aria-hidden="true"
          className="hidden h-9 w-[2px] lg:block"
          style={{
            background: `linear-gradient(to bottom, ${sprint.accent}, ${sprint.accent}88)`,
            boxShadow: `0 0 10px ${sprint.accent}`,
          }}
        />
      )}

      <motion.button
        type="button"
        onClick={onSelect}
        onMouseEnter={onSelect}
        whileHover={prefersReduced ? undefined : { y: -3 }}
        className={`ticket-notch glass-panel relative w-full rounded-2xl p-5 text-left transition ${
          isActive
            ? 'border-white/30 bg-white/[0.065]'
            : 'hover:border-white/20 hover:bg-white/[0.04]'
        }`}
        style={{
          borderColor: isActive ? `${sprint.accent}BB` : `${sprint.accent}33`,
          boxShadow: isActive ? `0 0 32px ${sprint.accent}2E` : undefined,
        }}
        data-cursor="card"
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono text-[10px] font-bold tracking-[0.2em]"
            style={{ color: sprint.accent }}
          >
            {sprint.code} // {sprint.shortLabel}
          </span>
          {sprint.locationBadge ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#F43F5E]/35 bg-[#F43F5E]/15 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-[#F8FAFC]">
              <MapPin className="h-2.5 w-2.5 text-[#F43F5E]" />
              CAMPUS
            </span>
          ) : (
            <span
              className={`h-2 w-2 rounded-full ${
                sprint.status === 'active' && !prefersReduced ? 'animate-pulse' : ''
              }`}
              style={{ backgroundColor: sprint.accent }}
            />
          )}
        </div>

        <span
          className="mt-2.5 inline-block rounded-md px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#090A0F]"
          style={{ backgroundColor: sprint.accent }}
        >
          {sprint.dateRange}
        </span>

        <h3 className="mt-2.5 text-base font-bold leading-snug text-[#F8FAFC]">
          {sprint.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]/80">{sprint.summary}</p>

        {/* Active Progress Bar on SPRINT-03 HACK */}
        {sprint.progress !== undefined && (
          <div className="mt-3.5">
            <div className="mb-1 flex justify-between font-mono text-[9px] text-[#22D3EE]">
              <span>● 36H SPRINT</span>
              <span>{sprint.progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${sprint.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="h-full rounded-full bg-gradient-to-r from-[#EC4899] to-[#22D3EE]"
              />
            </div>
          </div>
        )}
      </motion.button>

      {stemPosition === 'bottom' && (
        <div
          aria-hidden="true"
          className="hidden h-9 w-[2px] lg:block"
          style={{
            background: `linear-gradient(to bottom, ${sprint.accent}88, ${sprint.accent})`,
            boxShadow: `0 0 10px ${sprint.accent}`,
          }}
        />
      )}
    </div>
  )
}

export function Schedule() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const prefersReduced = useReducedMotion()
  const [activeSprintId, setActiveSprintId] = useState<string>('sprint-03')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 35%'],
  })

  const pathLength = useTransform(scrollYProgress, [0, 0.85], [0, 1])

  const topSprints = [SCHEDULE_SPRINTS[0], SCHEDULE_SPRINTS[2], SCHEDULE_SPRINTS[4]]
  const bottomSprints = [SCHEDULE_SPRINTS[1], SCHEDULE_SPRINTS[3]]
  const activeSprint =
    SCHEDULE_SPRINTS.find((s) => s.id === activeSprintId) ?? SCHEDULE_SPRINTS[2]

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45 }}
        className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#22D3EE]"
      >
        <span>03 // SPRINT &amp; MILESTONES</span>
        <span className="hairline-shimmer h-px flex-1 bg-gradient-to-r from-[#22D3EE]/55 to-transparent" />
      </motion.div>

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
            HACKATHON <span className="brand-gradient-text">SCHEDULE</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            A handcrafted 5-stage sprint journey from team registration to the final offline pitch
            at IGDTUW.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noreferrer"
            className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#22D3EE]/50 hover:bg-white/[0.06]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>Sync to Google Calendar</span>
          </a>
        </div>
      </div>

      {/* Desktop Alternating Top / Center PCB Spine / Bottom Layout */}
      <div className="mt-14 hidden lg:block">
        {/* TOP ROW: SPRINT-01, SPRINT-03, SPRINT-05 */}
        <div className="grid grid-cols-3 gap-10">
          {topSprints.map((sprint) => (
            <SprintTicket
              key={sprint.id}
              sprint={sprint}
              isActive={activeSprintId === sprint.id}
              prefersReduced={prefersReduced}
              onSelect={() => setActiveSprintId(sprint.id)}
              stemPosition="bottom"
            />
          ))}
        </div>

        {/* CENTER FLOWING PCB CIRCUIT BUS */}
        <div className="relative my-0.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 72"
            className="h-16 w-full overflow-visible"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 0 36 H 260 C 310 36 310 18 360 18 H 430 C 480 18 480 54 530 54 H 670 C 720 54 720 18 770 18 H 840 C 890 18 890 36 940 36 H 1200"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="5"
            />
            <motion.path
              d="M 0 36 H 260 C 310 36 310 18 360 18 H 430 C 480 18 480 54 530 54 H 670 C 720 54 720 18 770 18 H 840 C 890 18 890 36 940 36 H 1200"
              stroke="url(#pcbBusGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ pathLength: prefersReduced ? 1 : pathLength }}
            />
            {[
              { cx: 192, cy: 36, color: '#EC4899' },
              { cx: 395, cy: 18, color: '#A78BFA' },
              { cx: 600, cy: 54, color: '#22D3EE' },
              { cx: 805, cy: 18, color: '#FB923C' },
              { cx: 1008, cy: 36, color: '#F43F5E' },
            ].map((node, idx) => {
              const active = activeSprintId === SCHEDULE_SPRINTS[idx].id
              return (
                <g key={node.cx}>
                  {active && (
                    <circle cx={node.cx} cy={node.cy} r="10" fill={node.color} opacity="0.22" />
                  )}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={active ? 6 : 4.5}
                    fill="#090A0F"
                    stroke={node.color}
                    strokeWidth="2.5"
                  />
                </g>
              )
            })}
            <text x="155" y="62" fill="rgba(203,213,225,0.45)" fontSize="10" fontFamily="JetBrains Mono, monospace">
              NODE_01
            </text>
            <text x="975" y="62" fill="rgba(203,213,225,0.45)" fontSize="10" fontFamily="JetBrains Mono, monospace">
              NODE_02
            </text>
            <defs>
              <linearGradient id="pcbBusGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EC4899" />
                <stop offset="0.25" stopColor="#A78BFA" />
                <stop offset="0.5" stopColor="#22D3EE" />
                <stop offset="0.75" stopColor="#FB923C" />
                <stop offset="1" stopColor="#F43F5E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* BOTTOM ROW: SPRINT-02, SPRINT-04 (centered offset between top cards) */}
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-16">
          {bottomSprints.map((sprint) => (
            <SprintTicket
              key={sprint.id}
              sprint={sprint}
              isActive={activeSprintId === sprint.id}
              prefersReduced={prefersReduced}
              onSelect={() => setActiveSprintId(sprint.id)}
              stemPosition="top"
            />
          ))}
        </div>
      </div>

      {/* Mobile / Tablet Stacked Timeline */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
        {SCHEDULE_SPRINTS.map((sprint) => (
          <SprintTicket
            key={sprint.id}
            sprint={sprint}
            isActive={activeSprintId === sprint.id}
            prefersReduced={prefersReduced}
            onSelect={() => setActiveSprintId(sprint.id)}
            stemPosition="none"
          />
        ))}
      </div>

      {/* Active Sprint Deliverables Strip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSprint.id}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="glass-panel-strong mt-10 rounded-3xl p-6 sm:p-7"
          style={{ borderColor: `${activeSprint.accent}44` }}
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em]">
                <span style={{ color: activeSprint.accent }}>
                  {activeSprint.code} // {activeSprint.shortLabel}
                </span>
                <span className="text-[#CBD5E1]/40">•</span>
                <span className="text-[#CBD5E1]/80">{activeSprint.dateRange}</span>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-[#F8FAFC]">{activeSprint.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {activeSprint.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-[#090A0F]/65 px-4 py-2 text-xs text-[#F8FAFC]"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: activeSprint.accent }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
