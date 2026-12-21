import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const homepage = readFileSync('src/app/page.tsx', 'utf8')
const constants = readFileSync('src/lib/constants.ts', 'utf8')
const footer = readFileSync('src/components/bttsbet/Footer.tsx', 'utf8')
const hero = readFileSync('src/components/bttsbet/Hero.tsx', 'utf8')
const matchCenter = readFileSync('src/components/bttsbet/MatchCenter.tsx', 'utf8')
const card = readFileSync('src/components/bttsbet/ConceptCMatchCard.tsx', 'utf8')
const compactCard = readFileSync('src/components/design/ConceptC/PredictionCardCompact.tsx', 'utf8')
const redesignCss = readFileSync('src/app/refonte-2026.css', 'utf8') + readFileSync('src/app/identity-2026.css', 'utf8')

describe('homepage SEO structure and market styling', () => {
  it('keeps a truthful FAQ schema aligned with four distinct visible homepage FAQs', () => {
    expect(constants).toContain('export const HOME_FAQ_ITEMS = [FAQ_ITEMS[0], FAQ_ITEMS[1], FAQ_ITEMS[3], FAQ_ITEMS[2]]')
    expect(footer).toContain("pathname === '/' ? HOME_FAQ_ITEMS")
    expect(homepage).toContain("'@type': 'FAQPage'")
    expect(homepage).toContain('mainEntity: HOME_FAQ_ITEMS.map')
    expect(homepage).toContain('JSON.stringify(faqJsonLd)')
  })

  it('keeps dashboard mobile order and BTTS/Over colors distinct after the Glacier redesign', () => {
    const dashboardCss = readFileSync('src/app/football-intelligence.css', 'utf8')
    const matchPage = readFileSync('src/app/match/[slug]/page.tsx', 'utf8')
    const artCss = readFileSync('src/app/art-2026.css', 'utf8')
    expect(dashboardCss).not.toMatch(/grid-template-areas:\s*"filters"\s*"insights"\s*"feed"/)
    expect(dashboardCss).toContain('#btts-today-dashboard .btx-prob[data-market="BTTS"] .btx-prob__value')
    expect(dashboardCss).toContain('#btts-today-dashboard .btx-prob[data-market="O2.5"] .btx-prob__value')
    // Cahier des charges §3.2/§5 : BTTS = bleu glacier, Over 2.5 = lavande —
    // distincts, lisibles, et plus aucun vert bookmaker comme identité de marché.
    expect(artCss).toContain('--id-btts: var(--at-accent);')
    expect(artCss).toContain('--id-over: var(--at-lav);')
    expect(matchPage).toContain('data-market={marketKey}')
    expect(matchPage).toContain("const marketColor = isBtts ? '#65B9E8' : isOver ? '#9B9DEB'")
  })

  it('preserves structured SEO fields and does not attach an unverified Linebet bonus to the home link', () => {
    expect(homepage).toContain("datePublished: '2026-01-01'")
    expect(homepage).toContain('dateModified: new Date().toISOString().slice(0, 10)')
    expect(homepage).toContain('keywords:')
    expect(homepage).toContain('Code Promo Linebet</a>')
    expect(homepage).not.toContain('300% worldwide')
  })

  it('keeps BTTS and Over market variants in the real shared match card, not the removed homepage ticker', () => {
    // Le hero d'accueil ne porte plus de ticker de match ni de marché redondant.
    expect(hero).toContain('hp-hero__trust') // restauration selective confiance 2026-12-21, sans ticker
    expect(hero).not.toContain('hp-signal-ticker')
    expect(hero).not.toContain('signalPicks')
    // Concept C conserve les identifiants de marché sur chaque rangée, jamais par position.
    expect(card).toContain("id: 'BTTS'")
    expect(card).toContain("id: 'O2.5'")
    expect(compactCard).toContain('data-market={market.id}')
    expect(redesignCss).toContain('.bp-feature__pick.is-btts strong')
    expect(redesignCss).toContain('.bp-feature__pick.is-over strong')
    expect(redesignCss).toContain('#main-content .btp-market.btp-market--btts')
    expect(redesignCss).toContain('#main-content .btp-market.btp-market--over25')
  })
})
