'use client'

/* BrandMark — VISIONA, robot mignon ultra réaliste, logo du site.
   Décision propriétaire 2026-12-21 : remplace l'ancien symbole. */
export default function BrandMark({ size = 40 }: { size?: number; withBadge?: boolean }) {
  return (
    <img
      className="brand-mark"
      src="/visiona-logo.webp"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ display: 'block', flexShrink: 0, borderRadius: '50%', objectFit: 'cover' }}
    />
  )
}
