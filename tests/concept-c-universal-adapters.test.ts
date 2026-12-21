import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const source = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')

describe('Concept C universal match-card adapters', () => {
  it('uses the same Concept C match adapter in the Match Center', () => {
    const matchCenter = source('src/components/bttsbet/MatchCenter.tsx')
    expect(matchCenter).toContain("import ConceptCMatchCard from './ConceptCMatchCard'")
    expect(matchCenter).toContain('<ConceptCMatchCard')
    expect(matchCenter).toContain('aiPicks')
    expect(matchCenter).toContain('dataAttributes')
    expect(matchCenter).toContain("marketNamesOverride={lang === 'fr'")
    expect(matchCenter).toContain("matchSheet: 'Match details'")
    expect(matchCenter).not.toContain('PredictionCardV2')
  })

  it('uses the Concept C match adapter for free prediction cards', () => {
    const freePredictions = source('src/components/bttsbet/FreePredictions.tsx')
    expect(freePredictions).toContain("import ConceptCMatchCard from './ConceptCMatchCard'")
    expect(freePredictions).toContain('<ConceptCMatchCard')
    expect(freePredictions).toContain('aiExtendedMarkets')
    expect(freePredictions).toContain('additionalAnalysis')
    expect(freePredictions).toContain("trackAffiliateAction('platform', 'prediction_view'")
    expect(freePredictions).toContain('if (!editorial && !legacyCard)')
    expect(freePredictions).toContain('prediction-match-card--editorial')
    const combinedPage = source('src/components/bttsbet/LocalizedCombinedPredictionsClient.tsx')
    expect(combinedPage).not.toContain('presentation="editorial"') // design actuel conserve, contenu restaure dans cartes actuelles
    expect(freePredictions).toContain('legacyCard?: boolean')
    const protectedOverPage = source('src/app/[locale]/over-2-5/predictions/today/page.tsx')
    expect(protectedOverPage).not.toContain('legacyCard') // design actuel conserve
  })

  it('hydrates the shared match-card clock from the SSR seed and refreshes after hydration', () => {
    const adapter = source('src/components/bttsbet/ConceptCMatchCard.tsx')
    expect(adapter).toContain('const [clientNow, setClientNow] = useState(0)')
    expect(adapter).toContain("Number.isFinite(now) && now > 0 && Number.isFinite(new Date(now).getTime())")
    expect(adapter).toContain('window.requestAnimationFrame(() => setClientNow(Date.now()))')
    expect(adapter).toContain('effectiveNow > 0 && fine === \'scheduled\'')
    expect(adapter).toContain('getDakarDayDiff(date, new Date(now))')
    expect(adapter).toContain('dayLabel: effectiveNow > 0 ? (dayLabelFor(match.date, lang, effectiveNow) ?? undefined) : undefined,')
    expect(adapter).not.toContain('dayLabelFor(match.date, lang, now)')
    expect(source('src/components/bttsbet/CompetitionPageContent.tsx')).not.toContain('now={Date.now()}')
    expect(source('src/components/bttsbet/FreePredictions.tsx')).not.toContain('now={Date.now()}')
    const matchCenter = source('src/components/bttsbet/MatchCenter.tsx')
    expect(matchCenter).toContain('const initialNowTs = initialFeed?.nowTs ?? 0')
    expect(matchCenter).toContain('useState<number>(initialNowTs)')
    expect(matchCenter).toContain('window.requestAnimationFrame(() => setNowTs(Date.now()))')
    expect(matchCenter).toContain('window.setInterval(() => setNowTs(Date.now()), 30_000)')
    expect(matchCenter).not.toContain('now={nowTs}')
    expect(matchCenter).not.toContain("grid.classList.add('mc3d')")
  })

  it('keeps family-specific analysis inside the shared collapsible panel', () => {
    const adapter = source('src/components/bttsbet/ConceptCMatchCard.tsx')
    expect(adapter).toContain('additionalAnalysis?: ReactNode')
    expect(adapter).toContain('{additionalAnalysis}')
    expect(adapter).toContain('dataAttributes?')
    expect(adapter).toContain('statusLabel?')
    expect(adapter).toContain('onAnalysisOpen?: () => void')
    const compact = source('src/components/design/ConceptC/PredictionCardCompact.tsx')
    expect(compact).toContain('onToggle?: (open: boolean) => void')
    expect(compact).toContain('{hasResults && (')
    expect(compact).toContain('data.markets.map((m) =>')
    expect(compact).toContain('r.status ? `cc3-res--${r.status}`')
  })
})
