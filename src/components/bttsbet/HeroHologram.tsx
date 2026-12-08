'use client'

import { useEffect, useRef } from 'react'

/**
 * Hero holographique (brief refonte §6) — remplace l'image statique du hero.
 *
 * Scene SVG pure (aucune dépendance ajoutée) :
 * - terrain tactique en arrière-plan (lignes, rond central, surfaces) ;
 * - ballon holographique au centre avec motif pentagones ;
 * - deux anneaux orbitaux + traînée de balayage + particules discrètes ;
 * - mouvement lent et maîtrisé, piloté uniquement en CSS.
 *
 * Contraintes respectées :
 * - `prefers-reduced-motion: reduce` → aucune animation (rendu statique complet,
 *   qui sert aussi de fallback sans JavaScript car le SVG est rendu côté serveur) ;
 * - animations mises en pause quand l'onglet est masqué ou la carte hors écran
 *   (économie CPU/batterie sur Android) ;
 * - décoratif : `aria-hidden` + `pointer-events: none`, ne gêne aucune lecture.
 */
export default function HeroHologram() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof window === 'undefined') return
    let observer: IntersectionObserver | null = null
    const sync = () => {
      const hidden = typeof document !== 'undefined' && document.hidden
      const offscreen = root.getAttribute('data-offscreen') === 'true'
      root.classList.toggle('hp-holo--paused', Boolean(hidden || offscreen))
    }
    try {
      if (typeof IntersectionObserver === 'function') {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) root.setAttribute('data-offscreen', entry.isIntersecting ? 'false' : 'true')
          sync()
        }, { threshold: 0.02 })
        observer.observe(root)
      }
    } catch { /* IntersectionObserver indisponible : la scène reste animée via CSS. */ }
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      document.removeEventListener('visibilitychange', sync)
      if (observer) observer.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className="hp-holo" aria-hidden="true">
      <svg className="hp-holo__scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <radialGradient id="hp-holo-ball" cx="42%" cy="36%" r="72%">
            <stop offset="0%" stopColor="#DFF6FC" stopOpacity="0.95" />
            <stop offset="34%" stopColor="#9ADBE3" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#2E6FA3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0A2238" stopOpacity="0.12" />
          </radialGradient>
          <radialGradient id="hp-holo-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6FC6DF" stopOpacity="0.22" />
            <stop offset="62%" stopColor="#3E7BFA" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#3E7BFA" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hp-holo-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ADBE3" stopOpacity="0.05" />
            <stop offset="55%" stopColor="#9ADBE3" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#9ADBE3" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Terrain tactique en arrière-plan */}
        <g className="hp-holo__field" stroke="url(#hp-holo-line)" fill="none" strokeWidth="1.4">
          <line x1="0" y1="150" x2="400" y2="150" />
          <circle cx="200" cy="150" r="54" />
          <circle cx="200" cy="150" r="4" fill="#9ADBE3" fillOpacity="0.35" stroke="none" />
          <rect x="118" y="36" width="164" height="108" rx="3" />
          <rect x="150" y="20" width="100" height="34" rx="3" />
          <path d="M158 144 A46 46 0 0 1 242 144" />
          <rect x="8" y="86" width="34" height="128" rx="3" />
          <rect x="358" y="86" width="34" height="128" rx="3" />
        </g>

        {/* Halo central */}
        <circle cx="200" cy="150" r="118" fill="url(#hp-holo-halo)" />

        {/* Anneaux orbitaux lents */}
        <g className="hp-holo__rings">
          <ellipse className="hp-holo__ring hp-holo__ring--a" cx="200" cy="150" rx="96" ry="34" fill="none" stroke="#9ADBE3" strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="3 9" />
          <ellipse className="hp-holo__ring hp-holo__ring--b" cx="200" cy="150" rx="72" ry="24" fill="none" stroke="#6FC6DF" strokeOpacity="0.42" strokeWidth="1" strokeDasharray="22 12" />
        </g>

        {/* Traînée de balayage holographique */}
        <circle className="hp-holo__sweep" cx="200" cy="150" r="58" fill="none" stroke="#DFF6FC" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="30 335" strokeLinecap="round" />

        {/* Ballon holographique */}
        <g className="hp-holo__ball">
          <circle cx="200" cy="150" r="44" fill="url(#hp-holo-ball)" stroke="#BFEAF2" strokeOpacity="0.55" strokeWidth="1.2" />
          <g fill="#EAFBFF" fillOpacity="0.9">
            <path d="M200 128.5 214 139l-5.4 17h-17.2L186 139Z" />
            <path d="M200 106.5 209 113l-3.5 11h-11L191 113Z" fillOpacity="0.6" />
            <path d="M172.5 130.5 183 138l-4.4 13.5-13.5-1.2Z" fillOpacity="0.55" />
            <path d="M227.5 130.5 235 150.3l-13.6 1.2-4.4-13.5Z" fillOpacity="0.55" />
            <path d="M189 174.5 196.6 165h6.8l7.6 9.5-8.4 6.7Z" fillOpacity="0.55" />
          </g>
          <g stroke="#EAFBFF" strokeOpacity="0.5" strokeWidth="1" fill="none">
            <path d="M200 128.5V106.5M214 139l13.5-8.5M208.6 156l6.9 12.2M191.4 156l-6.9 12.2M186 139l-13.5-8.5" />
          </g>
        </g>

        {/* Particules discrètes */}
        <g fill="#CFF1F7">
          <circle className="hp-holo__p hp-holo__p--1" cx="118" cy="96" r="1.6" />
          <circle className="hp-holo__p hp-holo__p--2" cx="296" cy="112" r="1.3" />
          <circle className="hp-holo__p hp-holo__p--3" cx="140" cy="212" r="1.4" />
          <circle className="hp-holo__p hp-holo__p--4" cx="272" cy="216" r="1.7" />
          <circle className="hp-holo__p hp-holo__p--5" cx="330" cy="70" r="1.2" />
          <circle className="hp-holo__p hp-holo__p--6" cx="70" cy="160" r="1.3" />
        </g>
      </svg>
    </div>
  )
}
