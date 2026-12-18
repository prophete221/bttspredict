'use client'

/**
 * BrandMark — symbole BTTSPredict « Signal Noir » (18/12/2026).
 * Deux arcs de but face à face, signal central en losange : les deux
 * équipes marquent, le signal le dit. SVG autonome, palette Signal Noir,
 * sans dépendance externe. Purement visuel (aria-hidden).
 */
export default function BrandMark({ size = 40, withBadge = true }: { size?: number; withBadge?: boolean }) {
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="sn-badge" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#141d21" />
          <stop offset="1" stopColor="#06090a" />
        </linearGradient>
        <linearGradient id="sn-signal" x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d2f45c" />
          <stop offset="0.55" stopColor="#b7e332" />
          <stop offset="1" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
      {withBadge && (
        <>
          <rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="url(#sn-badge)" />
          <rect x="1.5" y="1.5" width="45" height="45" rx="14" stroke="#b7e332" strokeOpacity=".45" strokeWidth="1.5" />
        </>
      )}
      <path d="M24 8v32" stroke="#b7e332" strokeOpacity=".28" strokeWidth="1.5" strokeDasharray="2.5 3.5" strokeLinecap="round" />
      <path d="M11 14v16q0 5 5 5h3.5" stroke="url(#sn-signal)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37 14v16q0 5-5 5h-3.5" stroke="#2dd4bf" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 16.5 31 24l-7 7.5L17 24l7-7.5Z" fill="url(#sn-signal)" />
      <circle cx="24" cy="24" r="2.4" fill="#06090a" />
    </svg>
  )
}
