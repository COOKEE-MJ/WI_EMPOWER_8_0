export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = path.replace(/^\//, '')
  return `${cleanBase}${cleanPath}`
}

export interface AssetEntry {
  src: string
  alt: string
  fallbackLabel: string
  fallbackGradient: string
}

export const ASSET_MANIFEST = {
  ieeeLogo: {
    src: assetUrl('assets/ieee-igdtuw-logo.png'),
    alt: 'IEEE IGDTUW',
    fallbackLabel: 'IEEE IGDTUW',
    fallbackGradient: 'linear-gradient(135deg, #F8FAFC, #22D3EE)',
  },
  heroOrb: {
    src: assetUrl('assets/hero-orb.png'),
    alt: 'Glowing faceted crystal orb',
    fallbackLabel: 'WI Empower 8.0 Core',
    fallbackGradient:
      'radial-gradient(circle at center, rgba(236,72,153,0.45) 0%, rgba(167,139,250,0.3) 45%, rgba(34,211,238,0.2) 72%, transparent 100%)',
  },
  heroHandLeft: {
    src: assetUrl('assets/hero-hand-left.png'),
    alt: 'Left translucent robotic crystal hand',
    fallbackLabel: 'Left Hand',
    fallbackGradient: 'linear-gradient(90deg, rgba(34,211,238,0.18), transparent)',
  },
  heroHandRight: {
    src: assetUrl('assets/hero-hand-right.png'),
    alt: 'Right translucent robotic crystal hand',
    fallbackLabel: 'Right Hand',
    fallbackGradient: 'linear-gradient(270deg, rgba(236,72,153,0.18), transparent)',
  },
  cosmicBackdrop: {
    src: assetUrl('assets/cosmic-backdrop.jpg'),
    alt: 'Cosmic nebula backdrop',
    fallbackLabel: 'Cosmic Backdrop',
    fallbackGradient: 'radial-gradient(circle at center, #111827, #090A0F)',
  },
  softwareTrackArt: {
    src: assetUrl('assets/track-software-3d.png'),
    alt: 'Software Track holographic laptop artwork',
    fallbackLabel: '01 // Software Track',
    fallbackGradient:
      'radial-gradient(circle at center, rgba(236,72,153,0.32), rgba(34,211,238,0.16) 60%, transparent 100%)',
  },
  hardwareTrackArt: {
    src: assetUrl('assets/track-hardware-3d.png'),
    alt: 'Hardware Track robotic arm artwork',
    fallbackLabel: '02 // Hardware Track',
    fallbackGradient:
      'radial-gradient(circle at center, rgba(251,146,60,0.32), rgba(34,211,238,0.18) 60%, transparent 100%)',
  },
} satisfies Record<string, AssetEntry>

export type AssetKey = keyof typeof ASSET_MANIFEST
