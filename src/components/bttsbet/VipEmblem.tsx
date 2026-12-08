'use client'

import { useId } from 'react'

/**
 * VipEmblem — emblème VIP exclusif BTTSPredict.
 *
 * Identité propre de la plateforme (ni une couronne générique, ni une icône
 * de bibliothèque) : un « V » taillé comme une pierre précieuse (facettes),
 * coiffé d'un éclat à quatre branches qui rappelle la lumière du logo
 * BTTSPredict. Il porte le positionnement « Plateforme N°1 Mondiale ·
 * BTTS & Over 2.5 Master » et l'offre VIP Diamond+.
 *
 * Deux rendus, pour un même tracé :
 *  - outline (défaut)      : trait 1.5 sur currentColor, discret, aligné sur
 *                            la famille d'icônes de navigation ;
 *  - premium (data-active) : V rempli en gradient lavande (couleur VIP du
 *                            système art-2026), facettes blanches, éclat clair.
 *
 * Le basculement est piloté par le DOM/CSS (attribut data-active ou la classe
 * .is-active d'un ancêtre) : aucune logique JS supplémentaire. Respecte
 * prefers-reduced-motion (aucune animation propre) et rester reconnaissable
 * à 16 px.
 */

type Props = {
  /** Version premium (gradient lavande). Ignoré si un ancêtre .is-active gère l'état. */
  active?: boolean
  size?: number
  className?: string
  title?: string
}

export default function VipEmblem({ active = false, size = 22, className, title }: Props) {
  // Identifiant de gradient unique par instance (plusieurs emblèmes par page).
  const gradientId = `vip-emblem-g-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg
      className={className ? `vip-emblem ${className}` : 'vip-emblem'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      data-active={active ? 'true' : undefined}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* ── Version outline (repos, suit currentColor) ── */}
      <g className="vip-emblem__outline" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.6 5.2H8.3L12 14.6 15.7 5.2h4.7L12 21.2Z" />
        <path d="M12 .7l.95 2.4L12 5.5l-.95-2.4Z" />
        <path d="M9.6 3.1 12 2.15l2.4.95L12 4.05Z" />
      </g>

      {/* ── Version premium (actif / CTA VIP) ── */}
      <g className="vip-emblem__premium" style={{ display: 'none' }}>
        <defs>
          <linearGradient id={gradientId} x1="4" y1="4.5" x2="20" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C8C9F7" />
            <stop offset="0.55" stopColor="#9B9DEB" />
            <stop offset="1" stopColor="#6E70C9" />
          </linearGradient>
        </defs>
        {/* V facetté */}
        <path d="M3.6 5.2H8.3L12 14.6 15.7 5.2h4.7L12 21.2Z" fill={`url(#${gradientId})`} />
        {/* Facettes (lumières blanches de la taille) */}
        <path d="M8.3 5.2 12 14.6 15.7 5.2" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.9 5.2 12 19.2M18.1 5.2 12 19.2" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="0.9" strokeLinecap="round" />
        {/* Éclat */}
        <path d="M12 .7l.95 2.4L12 5.5l-.95-2.4Z" fill="#E9EAFF" />
        <path d="M9.6 3.1 12 2.15l2.4.95L12 4.05Z" fill="#B7B8F3" />
      </g>
    </svg>
  )
}
