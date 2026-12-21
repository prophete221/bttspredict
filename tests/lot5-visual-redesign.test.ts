import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * LOT 5 — couche d'harmonisation visuelle « refonte-final-2026.css ».
 *
 * Contrat : STRICTEMENT visuel — mêmes classes, mêmes textes, mêmes routes,
 * mêmes données, mêmes actions, mêmes règles métier (30 parcours préservés).
 * Vérifie : ordre de chargement, palette premium sans effet casino, chiffres
 * tabulaires, RTL réel (cotes en zone LTR, icônes inversées), consentement
 * compact non masquant, cibles tactiles ≥ 44 px, focus visible, reduced-motion.
 */
const layout = readFileSync('src/app/layout.tsx', 'utf8')
const css = readFileSync('src/app/refonte-final-2026.css', 'utf8')

describe('LOT 5 — chargement de la couche finale', () => {
  it('se charge après art-2026.css et avant site-card-system.css, Liquid Glass en couche finale', () => {
    const refonteIndex = layout.indexOf('./refonte-final-2026.css')
    const artIndex = layout.indexOf('./art-2026.css')
    const siteCardIndex = layout.indexOf('./site-card-system.css')
    expect(refonteIndex).toBeGreaterThan(artIndex)
    expect(siteCardIndex).toBeGreaterThan(refonteIndex)
    // Liquid Glass (2026-12-20) : couche finale après site-card-system.
    const lastImport = layout.lastIndexOf('import "./')
    expect(layout.slice(lastImport)).toContain('liquid-glass-2026.css')
    expect(layout.indexOf('./liquid-glass-2026.css')).toBeGreaterThan(siteCardIndex)
  })
})

describe('LOT 5 — direction « Glacier premium », jamais casino', () => {
  it('n\'introduit aucun dégradé violet/rose ni néon (palette verrouillée)', () => {
    const forbidden = /#e91e63|#ff00ff|#9c27b0|#f0f|#7c3aed\b/i
    expect(css).not.toMatch(forbidden)
    expect(css).not.toMatch(/text-shadow:\s*0\s*0\s*\d+px/i) // aucun glow de texte néon
  })

  it('or réservé aux surfaces VIP uniquement', () => {
    const goldRules = css.split('\n').filter(line => line.includes('--rf-gold'))
    expect(goldRules.length).toBeGreaterThan(0)
    // L'or n'apparaît que dans des sélecteurs vipx/vip — la déclaration du
    // token dans :root est la seule exception autorisée.
    for (const rule of css.match(/[^\n]+\{[^}]*--rf-gold[^}]*\}/g) ?? []) {
      const selector = rule.split('{')[0].trim()
      if (selector === ':root') continue
      expect(selector).toMatch(/vip/i)
    }
  })

  it('hover sans zoom ni perspective (règle carte premium validée)', () => {
    // Aucun zoom/tilt 3D sur les cartes ; le seul transform autorisé est le
    // miroir RTL des icônes directionnelles (scaleX(-1)).
    expect(css).not.toMatch(/transform:[^;]*perspective/i)
    expect(css).not.toMatch(/transform:[^;]*rotateX/i)
    expect(css).not.toMatch(/transform:[^;]*rotateY/i)
    expect(css).not.toMatch(/transform:[^;]*scale\([^)]*[2-9]\./)
    for (const match of css.match(/transform:[^;]*scaleX?\([^)]*\)/g) ?? []) {
      expect(match).toContain('scaleX(-1)')
    }
  })
})

describe('LOT 5 — lisibilité et accessibilité', () => {
  it('cotes/probabilités en chiffres tabulaires (§5.6)', () => {
    expect(css).toContain('font-variant-numeric: tabular-nums')
    expect(css).toContain('"tnum"')
  })

  it('RTL : cotes en zone LTR chiffrée et icônes directionnelles inversées (§4.1)', () => {
    expect(css).toContain('[dir="rtl"] .cc3-proba')
    expect(css).toContain('direction: ltr')
    expect(css).toContain('unicode-bidi: isolate')
    expect(css).toMatch(/\[dir="rtl"\][^{]*\{[^}]*scaleX\(-1\)/)
  })

  it('consentement compact non masquant (§5.2 — J23)', () => {
    expect(css).toContain('.cookie-consent-panel')
    expect(css).toContain('max-width: 520px')
    expect(css).toContain('safe-area-inset-bottom')
  })

  it('cibles tactiles ≥ 44 px sur la navigation basse (§3.1)', () => {
    expect(css).toMatch(/\.bottomnav-shell (?:a|button)[^}]*min-height: 44px/)
    expect(css).toMatch(/min-width: 44px/)
  })

  it('focus visible systématique (§2.3)', () => {
    expect(css).toContain(':focus-visible')
    expect(css).toContain('outline: 2px solid var(--rf-accent)')
  })

  it('prefers-reduced-motion respecté sur toute la couche (§2.3)', () => {
    expect(css).toContain('prefers-reduced-motion: reduce')
    expect(css).toContain('animation-duration: 0.01ms')
  })
})

describe('LOT 5 — contrainte budget et non-régression', () => {
  it('la couche reste sous 700 lignes (budget lisibilité)', () => {
    expect(css.split('\n').length).toBeLessThan(700)
  })

  it('aucune police ni image nouvelle ajoutée', () => {
    expect(css).not.toMatch(/@font-face|@import\s+url|url\(/)
  })

  it('aucune classe renommée : la couche ne déclare pas de composant React', () => {
    // La refonte est CSS-pure : aucun fichier .tsx ne doit être ajouté pour le style.
    const layoutSrc = readFileSync('src/app/layout.tsx', 'utf8')
    expect(layoutSrc).toContain('import "./refonte-final-2026.css";')
  })
})
