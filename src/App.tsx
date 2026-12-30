import { MotionConfig } from 'framer-motion'
import { Trophy } from 'lucide-react'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { CursorRing } from './components/CursorRing'
import { CosmicLoomCanvas } from './components/CosmicLoomCanvas'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { CrystalScrollTransition } from './components/CrystalScrollTransition'
import { About } from './components/About'
import { Tracks } from './components/Tracks'
import { Schedule } from './components/Schedule'
import { Events } from './components/Events'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { PRIZE_TIERS } from './data/hackathon'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#090A0F] text-[#CBD5E1]">
        {/* Unified cosmic backdrop + living starfield & click constellations */}
        <CosmicLoomCanvas />

        {/* Slim top scroll progress hairline */}
        <ScrollProgressBar />

        {/* Desktop fine-pointer reactive ring */}
        <CursorRing />

        {/* Navigation */}
        <Navbar />

        {/* Main Content above particle canvas */}
        <main className="relative z-10">
          <Hero />

          <CrystalScrollTransition />

          <About />

          <Tracks />

          <Schedule />

          {/* Dedicated Prizes anchor matching Navbar */}
          <section
            id="prizes"
            className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#EC4899]">
              <span>PRIZES // ₹3,50,000+ POOL</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#EC4899]/50 to-transparent" />
            </div>

            <h2 className="mb-8 text-3xl font-bold uppercase tracking-tight text-[#F8FAFC] sm:text-5xl">
              PRIZES <span className="brand-gradient-text">(Sample)</span>
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PRIZE_TIERS.map((tier) => (
                <div
                  key={tier.rank}
                  data-cursor="card"
                  className="glass-panel card-sheen relative overflow-hidden rounded-3xl p-6 transition hover:border-white/25"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-[10px] font-bold tracking-[0.2em]"
                      style={{ color: tier.accent }}
                    >
                      {tier.rank}
                    </span>
                    <Trophy className="h-4 w-4" style={{ color: tier.accent }} />
                  </div>
                  <div className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC]">
                    {tier.amount}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]/85">{tier.perks}</p>
                </div>
              ))}
            </div>
          </section>

          <Events />

          <FAQ />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
