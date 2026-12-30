import { useState, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FAQ_ITEMS } from '../data/hackathon'

export function FAQ() {
  const prefersReduced = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(null)
  const [spot, setSpot] = useState<{ id: string | null; x: number; y: number }>({
    id: null,
    x: 0,
    y: 0,
  })

  // Single-open accordion: opening one automatically flips any previously open card back
  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id))

  const handleMove = (id: string, e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setSpot({ id, x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <section
      id="faqs"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Section Header with 06 FAQ pill integrated cleanly */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45 }}
        className="relative flex flex-col items-center text-center"
      >
        <div
          aria-hidden="true"
          className="heading-glow-breathe pointer-events-none absolute top-4 h-16 w-72 rounded-full blur-2xl"
          style={{
            background:
              'linear-gradient(90deg, rgba(236,72,153,0.28), rgba(167,139,250,0.24), rgba(34,211,238,0.28))',
          }}
        />
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-[#A78BFA]/45 bg-[#A78BFA]/10 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EC4899]">
            06 FAQ
          </span>
          <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-5xl">
            FREQUENTLY ASKED <span className="brand-gradient-text">QUESTIONS</span>
          </h2>
        </div>
        <div className="hairline-shimmer relative z-10 mt-3 h-px w-48 bg-gradient-to-r from-transparent via-[#22D3EE]/55 to-transparent" />
        <p className="relative z-10 mt-3 max-w-xl text-sm text-[#CBD5E1]/85 sm:text-base">
          Click any card to flip open its answer.
        </p>
      </motion.div>

      {/* Single-Open 3D Flip Cards (Front: Question ONLY, Back: Answer) */}
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id
          const isLit = spot.id === item.id

          return (
            <div
              key={item.id}
              onMouseMove={(e) => handleMove(item.id, e)}
              onMouseLeave={() => setSpot({ id: null, x: 0, y: 0 })}
              className="perspective-1200 h-[196px]"
            >
              <motion.div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                data-cursor="card"
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(item.id)
                  }
                }}
                animate={prefersReduced ? { opacity: 1 } : { rotateY: isOpen ? 180 : 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="preserve-3d relative h-full w-full cursor-pointer"
              >
                {/* FRONT FACE: Question ONLY */}
                <div
                  className={`backface-hidden glass-panel absolute inset-0 flex items-center justify-center overflow-hidden rounded-3xl p-6 text-center transition hover:border-white/25 ${
                    prefersReduced && isOpen ? 'pointer-events-none opacity-0' : ''
                  }`}
                >
                  {isLit && !prefersReduced && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `radial-gradient(240px circle at ${spot.x}px ${spot.y}px, ${item.accent}24, transparent 72%)`,
                      }}
                    />
                  )}
                  <h3 className="relative z-10 text-lg font-bold leading-snug text-[#F8FAFC]">
                    {item.question}
                  </h3>
                </div>

                {/* BACK FACE: Answer */}
                <div
                  className={`backface-hidden glass-panel-strong absolute inset-0 flex items-center justify-center rounded-3xl p-6 text-center ${
                    prefersReduced
                      ? isOpen
                        ? 'opacity-100'
                        : 'pointer-events-none opacity-0'
                      : ''
                  }`}
                  style={{
                    transform: prefersReduced ? undefined : 'rotateY(180deg)',
                    borderColor: '#22D3EE',
                    boxShadow: '0 0 28px rgba(34, 211, 238, 0.22)',
                  }}
                >
                  <p className="text-sm leading-relaxed text-[#F8FAFC]/92">{item.answer}</p>
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
