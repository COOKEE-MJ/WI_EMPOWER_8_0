import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function CursorRing() {
  const prefersReduced = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  )
  const [visible, setVisible] = useState(false)
  const [variant, setVariant] = useState<'default' | 'action' | 'card'>('default')

  const enabled = isFinePointer && !prefersReduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const sync = (event: MediaQueryListEvent) => setIsFinePointer(event.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) {
        setVariant('default')
        return
      }
      if (target.closest('a, button, [role="button"], input, textarea, [data-cursor="action"]')) {
        setVariant('action')
      } else if (target.closest('[data-cursor="card"]')) {
        setVariant('card')
      } else {
        setVariant('default')
      }
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled, visible, x, y])

  if (!enabled || prefersReduced) return null

  const size = variant === 'action' ? 46 : variant === 'card' ? 38 : 26
  const borderColor =
    variant === 'action'
      ? 'rgba(34, 211, 238, 0.85)'
      : variant === 'card'
        ? 'rgba(236, 72, 153, 0.7)'
        : 'rgba(248, 250, 252, 0.35)'

  const bgColor =
    variant === 'action'
      ? 'rgba(34, 211, 238, 0.08)'
      : variant === 'card'
        ? 'rgba(236, 72, 153, 0.06)'
        : 'transparent'

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full border transition-[width,height,border-color,background-color] duration-200"
      style={{
        x: ringX,
        y: ringY,
        translateX: '-50%',
        translateY: '-50%',
        width: size,
        height: size,
        borderColor,
        backgroundColor: bgColor,
        opacity: visible ? 1 : 0,
        boxShadow:
          variant === 'action'
            ? '0 0 18px rgba(34, 211, 238, 0.35)'
            : variant === 'card'
              ? '0 0 16px rgba(236, 72, 153, 0.25)'
              : 'none',
      }}
    />
  )
}
