'use client'

/**
 * BrandMark — symbole BTTSPredict Glacier Data.
 * Deux buts face à face et un ballon central : le principe BTTS en un signe.
 * SVG autonome, palette alignée sur les tokens globaux, sans dépendance externe.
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
      {withBadge && (
        <>
          <rect x="1.5" y="1.5" width="45" height="45" rx="13.5" fill="#111A24" />
          <rect x="1.5" y="1.5" width="45" height="45" rx="13.5" stroke="#65B9E8" strokeOpacity=".38" strokeWidth="1.5" />
        </>
      )}
      <path d="M24 9v30" stroke="#65B9E8" strokeOpacity=".32" strokeWidth="1.5" strokeDasharray="2.5 3.5" strokeLinecap="round" />
      <path d="M12.5 15.5V30Q12.5 32.5 15 32.5H19" stroke="#65B9E8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35.5 15.5V30Q35.5 32.5 33 32.5H29" stroke="#65B9E8" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <g className="brand-mark__ball">
        <circle cx="24" cy="24" r="6.2" fill="#9B9DEB" />
        <path d="M24 20.6 26.5 22.5 25.5 25.6h-3L21.5 22.5 24 20.6Z" fill="#0B1017" />
        <path d="M24 20.6v-2.7m2.5 4.6 2.9-.9m-3.9 4 1.8 2.6m-6.3-2.6-1.8 2.6m1.8-6.6-2.9-.9" stroke="#0B1017" strokeWidth="1.1" strokeLinecap="round" opacity=".6" />
      </g>
    </svg>
  )
}
