import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const hero = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/Hero.tsx'), 'utf8')
const card = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/ConceptCMatchCard.tsx'), 'utf8')
const compactCard = readFileSync(resolve(__dirname, '..', 'src/components/design/ConceptC/PredictionCardCompact.tsx'), 'utf8')
const conceptStyles = readFileSync(resolve(__dirname, '..', 'src/components/design/ConceptC/concept-c.css'), 'utf8')
const art = readFileSync(resolve(__dirname, '..', 'src/app/art-2026.css'), 'utf8')

describe('homepage hero cleanup and unified match card', () => {
  it('removes the complete trust strip and featured-match ticker from the homepage hero', () => {
    expect(hero).toContain('hp-hero__trust') // restauration selective confiance 2026-12-21, sans ticker
    expect(hero).not.toContain('hp-signal-ticker')
    expect(hero).not.toContain('featuredMatches')
    expect(hero).not.toContain('predictions.json')
    expect(hero).toContain('hero-history')
    expect(hero).toContain('hero-vip-history')
    expect(hero).toContain('hero-open-matchs')
  })

  it('removes duplicate boilerplate and uses concise homepage copy in all locales', () => {
    const matchCenter = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/MatchCenter.tsx'), 'utf8')
    const i18n = readFileSync(resolve(__dirname, '..', 'src/lib/i18n.ts'), 'utf8')
    expect(matchCenter).not.toContain('PUBLIC PICKS · VERIFIED RESULTS')
    expect(matchCenter).not.toContain('Pick percentages come from validated selections')
    const footer = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/Footer.tsx'), 'utf8')
    const archive = readFileSync(resolve(__dirname, '..', 'src/components/bttsbet/ArchiveSummaryCards.tsx'), 'utf8')
    expect(footer).toContain('const isHomepage = pathname === \'/\' || pathname === \'/en\'')
    expect(footer).toContain('{!isHomepage && <p className="hp-footer-disclaimer">')
    expect(archive).not.toContain('details are shown separately')
    expect(i18n).toContain('Meilleurs pronostics BTTS, Over 2.5 et surbets | Analyses foot fiables')
    expect(i18n).toContain('Best BTTS, Over 2.5 and surebets picks | Reliable football analysis')
    expect(i18n).toContain('أفضل توقعات BTTS و Over 2.5 والسيربيت | تحليلات كرة قدم موثوقة')
    expect(i18n).not.toContain('No signal currently meets our criteria.')
    expect(i18n).toContain('Des résultats consultables, pas des promesses.')
    expect(i18n).toContain('Checkable results, not promises.')
    expect(i18n).toContain('نتائج قابلة للتحقق، لا وعود.')
    expect(i18n).toContain('Aucun match ne dispose d’un pronostic publié pour le moment.')
    expect(i18n).toContain('No match has a published pick at the moment.')
  })

  it('keeps the real shared card content and native interactions', () => {
    expect(card).toContain('TeamLogo')
    expect(card).toContain('buildOddsTiles')
    expect(card).toContain('VipMarketTeaser')
    expect(card).toContain('vipTeaserSlot={<VipMarketTeaser locale={lang} />}')
    expect(compactCard).toContain('className="cc3-details" onToggle=')
    expect(compactCard).toContain('variant="solid"')
    expect(compactCard).toContain('href={data.matchUrl}')
  })

  it('styles the production card for graphite, ice-blue, responsive and accessible interaction states', () => {
    expect(conceptStyles).toContain('.cc3-card:hover')
    expect(conceptStyles).toContain('.cc3-card :focus-visible')
    expect(conceptStyles).toContain('@media (max-width:380px)')
    expect(conceptStyles).toContain('@media (prefers-reduced-motion:reduce)')
    expect(conceptStyles).toContain('.cc3-vipslot')
    expect(conceptStyles).toContain('.cc3-otile')
  })
})
