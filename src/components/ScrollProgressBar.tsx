import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/[0.04]"
    >
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: prefersReduced ? scrollYProgress : scaleX,
          background:
            'linear-gradient(90deg, #F43F5E 0%, #EC4899 35%, #A78BFA 68%, #22D3EE 100%)',
          boxShadow: '0 0 12px rgba(34, 211, 238, 0.55)',
        }}
      />
    </div>
  )
}
