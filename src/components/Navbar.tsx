import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ASSET_MANIFEST } from '../assets/manifest'
import { NAV_ITEMS } from '../data/hackathon'

export function Navbar() {
  const prefersReduced = useReducedMotion()
  const [activeId, setActiveId] = useState<string>('top')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-[#090A0F]/80 py-2.5 backdrop-blur-xl'
          : 'py-4'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-4 pr-5 sm:pr-8 md:pr-10">
        {/* Left: Hard-scaled IEEE IGDTUW logo in non-clipping wrapper */}
        <div className="shrink-0 min-w-fit flex items-center pl-4 md:pl-8">
          <a
            href="#top"
            aria-label="IEEE IGDTUW Home"
            className="flex items-center transition-transform duration-300 hover:scale-[1.03]"
          >
            <img
              src={ASSET_MANIFEST.ieeeLogo.src}
              alt={ASSET_MANIFEST.ieeeLogo.alt}
              className="!h-14 md:!h-16 lg:!h-[72px] !w-auto !max-w-none object-contain block scale-125 md:scale-150 origin-left"
            />
          </a>
        </div>

        {/* Center: Individual spaced borderless links with animated bottom gradient underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]/70 hover:text-[#F8FAFC]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #FF2A85 0%, #00F0FF 100%)',
                      boxShadow: '0 0 10px rgba(0, 240, 255, 0.55)',
                    }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right: Distinct Primary CTA (no LIVE 840+ Teams badge in demo mode) */}
        <div className="flex items-center gap-3">
          <motion.a
            href="#hero-register"
            whileHover={prefersReduced ? undefined : { y: -1, scale: 1.03 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="inline-flex rounded-full bg-gradient-to-r from-[#FF2A85] to-[#00F0FF] p-px shadow-[0_0_24px_rgba(255,42,133,0.28)] transition-shadow hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090A0F]/92 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] transition-colors hover:bg-transparent hover:text-[#090A0F] sm:px-5">
              <span>REGISTER NOW</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0D0F17]/80 text-[#F8FAFC] backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-4 mt-2.5 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F17]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id)
                      setMobileOpen(false)
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border-l-2 border-[#00F0FF] bg-white/[0.06] text-[#F8FAFC]'
                        : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
