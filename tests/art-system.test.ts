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
    // Liquid Glass (2026-12-20, demande propriétaire) est la couche finale,
    // chargée après le système de cartes Concept C.
    const lastImport = layout.lastIndexOf('import "./')
    expect(layout.slice(lastImport)).toContain('liquid-glass-2026.css')
    expect(layout.indexOf('./liquid-glass-2026.css')).toBeGreaterThan(layout.indexOf('./site-card-system.css'))
    expect(layout).not.toContain('hologram-2026.css')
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
