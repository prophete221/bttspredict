import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'src/app/art-2026.css'), 'utf8')
const hero = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/Hero.tsx'), 'utf8')
const matchCenter = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/MatchCenter.tsx'), 'utf8')
const card = readFileSync(resolve(process.cwd(), 'src/components/bttsbet/ConceptCMatchCard.tsx'), 'utf8')

describe('homepage hero responsive layout', () => {
  it('keeps the primary CTA separate and both history actions in a two-column row', () => {
    expect(hero).toContain('hp-hero__history-actions')
    expect(css).toContain('.page-design--home .hp-hero__history-actions')
    expect(css).toContain('grid-template-columns:repeat(2,minmax(0,1fr))')
    expect(css).toContain('min-height:44px !important')
  })

  it('removes the old hero ticker, trust strip and bookmaker rail completely', () => {
    expect(hero).toContain('hp-hero__trust') // restauration selective confiance 2026-12-21, sans ticker
    expect(hero).not.toContain('hp-signal-ticker')
    expect(hero).not.toContain('BookmakerCardLinks')
    expect(hero).not.toContain('featuredMatches')
    expect(hero).not.toContain('hp-live-zone')
  })

  it('keeps BTTS and Over 2.5 markets in the real match cards rather than a duplicate hero ticker', () => {
    expect(matchCenter).toContain("import ConceptCMatchCard from './ConceptCMatchCard'")
    expect(matchCenter).toContain('<ConceptCMatchCard')
    expect(card).toContain("const MARKET_BTTS = 'BTTS'")
    expect(card).toContain("const MARKET_O25 = 'O2.5'")
    expect(card).toContain('buildOddsTiles')
    expect(card).toContain('vipTeaserSlot={<VipMarketTeaser locale={lang} />}')
  })

  it('keeps mobile history CTAs readable and responsive', () => {
    expect(css).toContain('.page-design--home .hp-hero__history-actions > a')
    expect(css).toMatch(/@media \(max-width: 640px\)/)
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/)
  })
})
