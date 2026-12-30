import { useState, type FormEvent } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Code2,
  Globe,
  Mail,
  MessageSquare,
  Play,
  Share2,
} from 'lucide-react'
import { ASSET_MANIFEST } from '../assets/manifest'

const EXPLORE_LINKS = [
  { label: 'About WeEmpower', href: '#about' },
  { label: 'Schedule / Timeline', href: '#schedule' },
  { label: 'Tracks & Domains', href: '#tracks' },
  { label: 'Prizes & Perks', href: '#prizes' },
  { label: 'Code of Conduct', href: '#faqs' },
]

const RESOURCE_LINKS = [
  { label: 'Apply on Devfolio', href: 'https://devfolio.co', external: true },
  { label: 'Join Discord Server', href: 'https://discord.com', external: true },
  { label: 'GitHub Repository', href: 'https://github.com', external: true },
  { label: 'Participant Handbook', href: '#schedule', external: false },
  { label: 'FAQs', href: '#faqs', external: false },
]

const SOCIAL_ICONS = [
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Share2 },
  { label: 'Instagram', href: 'https://instagram.com', Icon: Camera },
  { label: 'X / Web', href: 'https://x.com', Icon: Globe },
  { label: 'GitHub', href: 'https://github.com', Icon: Code2 },
  { label: 'YouTube', href: 'https://youtube.com', Icon: Play },
  { label: 'Discord', href: 'https://discord.com', Icon: MessageSquare },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative z-10 bg-[#0B0D14]/90 backdrop-blur-md">
      {/* Top Magenta-to-Cyan Hairline Rule */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #EC4899 30%, #A78BFA 55%, #22D3EE 78%, transparent 100%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: IEEE IGDTUW True Alpha Mark + Address */}
          <div>
            <div className="shrink-0 min-w-fit flex items-center">
              <a href="#top" aria-label="IEEE IGDTUW" className="inline-block">
                <img
                  src={ASSET_MANIFEST.ieeeLogo.src}
                  alt={ASSET_MANIFEST.ieeeLogo.alt}
                  className="!h-14 md:!h-16 lg:!h-[72px] !w-auto !max-w-none object-contain block scale-125 origin-left"
                />
              </a>
            </div>

            <p className="mt-3 font-mono text-xs font-bold tracking-[0.18em] text-[#F8FAFC]">
              WEEMPOWER 8.0
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]/75">
              Indira Gandhi Delhi Technical University for Women
              <br />
              New Church Rd, Opp. St James Church,
              <br />
              Kashmere Gate, Delhi 110006
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs text-[#CBD5E1]/80">
              <Mail className="h-3.5 w-3.5 text-[#22D3EE]" />
              <a href="mailto:ieeeigdtuw@gmail.com" className="hover:text-[#F8FAFC]">
                ieeeigdtuw@gmail.com
              </a>
            </p>
          </div>

          {/* Column 2: EXPLORE */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8FAFC]">
              EXPLORE
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#CBD5E1]/75 transition hover:text-[#22D3EE]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: RESOURCES */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8FAFC]">
              RESOURCES
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="text-[#CBD5E1]/75 transition hover:text-[#EC4899]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: STAY CONNECTED */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8FAFC]">
              STAY CONNECTED
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIAL_ICONS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A78BFA]/35 bg-white/[0.03] text-[#CBD5E1] transition hover:border-[#EC4899]/70 hover:bg-[#EC4899]/15 hover:text-[#F8FAFC]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-4 py-2.5 text-xs text-[#F8FAFC]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>Subscribed to WI Empower 8.0 updates!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-5 flex items-center gap-2 rounded-xl border border-white/15 bg-[#090A0F]/95 p-1.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for updates"
                  className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-xs text-[#F8FAFC] placeholder-[#CBD5E1]/50 outline-none"
                />
                <button
                  type="submit"
                  className="brand-gradient-bg inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold text-[#090A0F] transition hover:opacity-95"
                >
                  <span>Subscribe</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-end gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-4">
            <p className="text-xs text-[#CBD5E1]/65">
              © IEEE IGDTUW 2026 | All rights reserved.
            </p>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F8FAFC] transition hover:border-[#22D3EE]/60"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#22D3EE]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
