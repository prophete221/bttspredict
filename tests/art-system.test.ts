import { readFileSync, readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Cahier des charges de refonte artistique intégrale — verrouillage du système
 * « Glacier Data » (art-2026.css) :
 *   §3.1 couleurs bookmaker/casino bannies (or, néon, vert fluo) ;
 *   §3.2 palette tokenisée centralisée ;
 *   §4 hiérarchie typographique (plus de mono-caps partout) ;
 *   §5 nouveau langage de cartes pcv2 ;
 *   §11 focus visible + reduced-motion ;
 *   §8 sécurité responsive.
 */

const art = readFileSync(resolve(__dirname, '..', 'src/app/art-2026.css'), 'utf8')
const layout = readFileSync(resolve(__dirname, '..', 'src/app/layout.tsx'), 'utf8')
const cardV2 = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/PredictionCardV2.tsx'), 'utf8')

// Couleurs d'identité interdites par le cahier des charges §3.1.
const BANNED = ['#B8FF1A', '#D4FF66', '#C7F464', '#CFF09E', '#F5C96B', '#F0B23A', '#FFC95E', '#D9C58C', '#E8C268']

function scanDir(dir: string, exts: string[]): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = resolve(dir, entry)
    if (statSync(full).isDirectory()) out.push(...scanDir(full, exts))
    else if (exts.some(e => entry.endsWith(e))) out.push(full)
  }
  return out
}

describe('art-2026 — palette Glacier Data (§3)', () => {
  it('loads the global Concept C card system after the art system', () => {
    const lastImport = layout.lastIndexOf('import "./')
    expect(layout.slice(lastImport)).toContain('identite-signal-noir-2026.css')
    expect(layout.indexOf('./identite-signal-noir-2026.css')).toBeGreaterThan(layout.indexOf('./site-card-system.css'))
    expect(layout.indexOf('./art-2026.css')).toBeGreaterThan(layout.indexOf('./hologram-2026.css'))
    expect(layout.indexOf('./site-card-system.css')).toBeGreaterThan(layout.indexOf('./art-2026.css'))
  })

  it('centralizes the §3.2 palette tokens (surfaces, texte, accents)', () => {
    expect(art).toContain('--at-bg: #0B1017')
    expect(art).toContain('--at-surface-1: #111A24')
    expect(art).toContain('--at-surface-2: #182433')
    expect(art).toContain('--at-text-1: #EAF0F6')
    expect(art).toContain('--at-text-2: #AAB7C5')
    expect(art).toContain('--at-accent: #65B9E8')
    expect(art).toContain('--at-lav: #9B9DEB')
  })

  it('redirects legacy tokens so the whole platform follows the new palette', () => {
    expect(art).toContain('--id-ink-0: var(--at-bg)')
    expect(art).toContain('--color-bg-main: var(--at-bg)')
    expect(art).toContain('--color-vip-accent: var(--at-lav)')
    expect(art).toContain('--color-market-btts: var(--at-accent)')
    expect(art).toContain('--color-market-over: var(--at-lav)')
  })

  it('keeps semantic WIN/LOST/PENDING colors functional and non-decorative', () => {
    expect(art).toContain('--at-win: #4CC38A')
    expect(art).toContain('--at-lost: #E06972')
    expect(art).toContain('--at-pending: #D9A548')
  })

  it('no banned casino identity color remains anywhere in src', () => {
    const files = scanDir(resolve(__dirname, '..', 'src'), ['.tsx', '.ts', '.css'])
    const offenders: string[] = []
    for (const f of files) {
      const content = readFileSync(f, 'utf8')
      for (const color of BANNED) {
        if (content.includes(color)) offenders.push(`${f} → ${color}`)
      }
    }
    expect(offenders).toEqual([])
  })
})

describe('art-2026 — cartes de pronostics V2 (§5)', () => {
  it('defines the pcv2 card language (structure, focus, probabilité, méta)', () => {
    expect(art).toContain('.pcv2 {')
    expect(art).toContain('.pcv2__head')
    expect(art).toContain('.pcv2__fixture')
    expect(art).toContain('.pcv2__focus')
    expect(art).toContain('.pcv2__probbar')
    expect(art).toContain('.pcv2__meta')
    expect(art).toContain('.pcv2__details')
  })

  it('renders a scannable card: fixture → focal pick → discreet detail access', () => {
    expect(cardV2).toContain('pcv2__head')
    expect(cardV2).toContain('pcv2__fixture')
    expect(cardV2).toContain('pcv2__focus')
    expect(cardV2).toContain('pcv2__more')
    expect(cardV2).toContain('<details className="pcv2__details">')
    expect(cardV2).toContain('pcv2__odds-strip')
    expect(cardV2).toContain("open: 'Fiche du match'")
    expect(art).toContain('.pcv2__more:focus-visible')
    expect(cardV2.indexOf('pcv2__odds-strip')).toBeLessThan(cardV2.indexOf('<details className="pcv2__details">'))
    expect(art).toContain('.pcv2__odds-strip')
  })

  it('never invents data: missing probability renders an explicit neutral state', () => {
    expect(cardV2).toContain('noProb')
    expect(cardV2).toContain('noOdds')
    expect(cardV2).toContain('heroPct != null')
  })

  it('today dashboard uses a responsive card grid (fini la colonne géante)', () => {
    const art2 = art
    expect(art2).toContain('.btx-grid {')
    expect(art2).toContain('repeat(2, minmax(0, 1fr))')
    expect(art2).toContain('repeat(3, minmax(0, 1fr))')
  })

  it('prediction cards use probability bars with numeric values (§5.3)', () => {
    expect(cardV2).toContain('pcv2__probbar-fill')
    expect(cardV2).toContain('fmtPctValue')
    expect(cardV2).toContain('aria-label={`${fmtPctValue(heroPct)}')
  })
})

describe('art-2026 — accessibilité et lisibilité (§11)', () => {
  it('has visible keyboard focus rings', () => {
    expect(art).toContain('a:focus-visible')
    expect(art).toContain('--at-focus-ring')
  })

  it('respects prefers-reduced-motion on cards and skeletons', () => {
    expect(art).toContain('prefers-reduced-motion: reduce')
    expect(art.match(/prefers-reduced-motion: reduce/g)?.length).toBeGreaterThanOrEqual(2)
  })

  it('keeps touch targets at least 44px for filters and details', () => {
    expect(art).toContain('min-height: 44px')
  })
})

describe('art-2026 — identité préservée (§2/§14)', () => {
  it('does not remove the protected brand slogans from the site', () => {
    const hero = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/Hero.tsx'), 'utf8')
    expect(hero).toContain('hp-hero__title')
    // Les slogans « Plateforme N°1 Mondiale » / « BTTS & Over 2.5 Master »
    // vivent dans les traductions verrouillées (i18n home2) — intactes.
    const i18n = readFileSync(resolve(__dirname, '..', 'src/lib/i18n.ts'), 'utf8')
    expect(i18n).toContain('Plateforme')
  })

  it('keeps the hologram hero (§12) and disables it under reduced-motion', () => {
    expect(layout).toContain('hologram-2026.css')
    const holo = readFileSync(resolve(__dirname, '..', 'src/app/hologram-2026.css'), 'utf8')
    expect(holo).toContain('prefers-reduced-motion')
  })
})
