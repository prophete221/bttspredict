'use client'

import { useEffect, useRef } from 'react'

/**
 * BTTSPredict Signal Core : emblème propriétaire de lecture des signaux.
 * SVG léger, décoratif et statique en mode reduced-motion.
 */
export default function HeroHologram() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof window === 'undefined') return
    let observer: IntersectionObserver | null = null
    const sync = () => {
      const paused = document.hidden || root.getAttribute('data-offscreen') === 'true'
      root.classList.toggle('hp-holo--paused', paused)
    }
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) root.setAttribute('data-offscreen', entry.isIntersecting ? 'false' : 'true')
        sync()
      }, { threshold: 0.02 })
      observer.observe(root)
    }
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      document.removeEventListener('visibilitychange', sync)
      observer?.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className="hp-holo hp-signal-core" aria-hidden="true">
      <svg className="hp-holo__scene" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id="btts-signal-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9DBAFF" stopOpacity=".12" />
            <stop offset="50%" stopColor="#83C9F0" stopOpacity=".9" />
            <stop offset="100%" stopColor="#B7B8F3" stopOpacity=".28" />
          </linearGradient>
          <radialGradient id="btts-signal-core" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#DCEBFF" stopOpacity=".22" />
            <stop offset="100%" stopColor="#65B9E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g fill="none" stroke="url(#btts-signal-line)" strokeWidth="1.4">
          <path d="M40 90H360M200 12V168" strokeOpacity=".2" strokeDasharray="3 9" />
          <circle cx="200" cy="90" r="66" strokeOpacity=".32" strokeDasharray="2 8" />
          <circle cx="200" cy="90" r="48" strokeOpacity=".65" />
          <circle cx="200" cy="90" r="31" strokeOpacity=".9" />
          <path d="M200 42 242 66 242 114 200 138 158 114 158 66Z" strokeOpacity=".55" />
          <path d="M158 66 200 90 242 66M158 114 200 90 242 114" strokeOpacity=".34" />
        </g>
        <circle cx="200" cy="90" r="43" fill="url(#btts-signal-core)" />
        <g className="hp-signal-core__mark" fill="none" stroke="#DCEBFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7">
          <path d="M181 119V61H207C231 61 231 91 207 91H181M207 91 226 119" />
          <path d="M238 55V125" stroke="#9B9DEB" strokeWidth="3" />
        </g>
        <g fill="#9DBAFF">
          <circle cx="134" cy="48" r="3" /><circle cx="266" cy="48" r="3" />
          <circle cx="134" cy="132" r="3" /><circle cx="266" cy="132" r="3" />
        </g>
        <path className="hp-signal-core__scan" d="M104 90H296" stroke="#B7B8F3" strokeWidth="1.5" strokeDasharray="18 18" opacity=".7" />
      </svg>
    </div>
  )
}
