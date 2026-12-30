import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Subtle scroll-handoff energy bridge between Hero's real 3-layer crystal hands/orb
 * dispersion and the About section. Contains zero inline SVG polygon hands or dodecahedrons.
 */
export function CrystalScrollTransition() {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const beamScaleX = useTransform(scrollYProgress, [0.1, 0.55], [0.2, 1])
  const beamOpacity = useTransform(scrollYProgress, [0.05, 0.45, 0.9], [0, 0.85, 0])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 mx-auto flex h-16 max-w-5xl items-center justify-center px-6 sm:h-20"
    >
      <motion.div
        style={
          prefersReduced
            ? { opacity: 0.45, scaleX: 1 }
            : { opacity: beamOpacity, scaleX: beamScaleX }
        }
        className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#EC4899]/60 via-50% to-transparent"
      />
      <div
        className="pointer-events-none absolute h-2 w-2 rotate-45 rounded-[1px] bg-[#22D3EE]"
        style={{ boxShadow: '0 0 14px rgba(34,211,238,0.85)' }}
      />
    </div>
  )
}
