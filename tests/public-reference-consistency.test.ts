import fs from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (path: string) => fs.readFileSync(path, 'utf8')
const ai = read('public/ai.txt')
const llms = read('public/llms.txt')
const legal = read('src/app/mentions-legales/page.tsx')
const methodology = read('src/app/methodologie/page.tsx')
const vipPlans = read('src/app/vip/VipPlans.tsx')
const archive = JSON.parse(read('public/win-history.json'))

describe('public trust and reference consistency', () => {
  it('keeps the approved brand phrases while removing unsupported identity and contact claims', () => {
    for (const content of [ai, llms]) {
      expect(content).toContain('Plateforme N°1 Mondiale')
      expect(content).toContain('BTTS & Over 2.5 Master')
      expect(content).not.toMatch(/Elon Ervri|New Jersey|support@bttspredict|WhatsApp|540 670 4172/i)
      expect(content).not.toMatch(/moteur IA nouvelle génération|next-generation AI engine|AI-powered engine/i)
      expect(content).not.toMatch(/Essentiel|lifetime|à vie/i)
    }
  })

  it('matches the public VIP reference with the currently displayed offer and checkout state', () => {
    for (const content of [ai, llms]) {
      expect(content).toMatch(/72-hour|72 heures/)
      expect(content).toMatch(/USD 10|10 USD/)
      expect(content).toMatch(/USD 30|30 USD/)
      expect(content).toMatch(/official BTTSPredict crypto checkout|checkout crypto officiel/)
    }
    expect(vipPlans).toContain('72 heures')
    expect(vipPlans).toContain('$10')
    expect(vipPlans).toContain('$30')
    expect(vipPlans).toContain('USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.')
    expect(vipPlans).toContain('Payer en crypto')
    expect(vipPlans).toContain('L’accès découverte de 72 heures suit le parcours bookmaker et nécessite un dépôt de 3 $ auprès du bookmaker, pas auprès de BTTSPredict.')
  })

  it('describes publication and verification without inventing a local prediction engine', () => {
    expect(methodology).toContain('flux public')
    expect(methodology).toContain('Les probabilités affichées correspondent à la sélection validée.')
    expect(methodology).not.toMatch(/moteur IA nouvelle génération|calibration continue/i)
  })

  it('keeps the legal page clear about betting versus digital VIP subscriptions', () => {
    expect(legal).toContain('ne prend pas de paris sportifs')
    expect(legal).toContain('ne reçoit pas de dépôts destinés aux bookmakers')
    expect(legal).toContain('abonnement numérique')
    expect(legal).toContain('paiement crypto officiel')
    expect(legal).not.toMatch(/non vérifiés|n&apos;ont pas été vérifiés|cette page ne confirme|ne détermine pas la responsabilité/i)
    expect(legal).not.toContain('ne collecte aucun fonds')
  })

  it('keeps every public archive total and breakdown arithmetically consistent', () => {
    const stats = archive.stats
    const history = archive.history as Array<{ status: string; market: string; tier: string }>
    const count = (field: 'status' | 'market' | 'tier', value: string) =>
      history.filter((row) => row[field] === value).length
    expect(stats.total).toBe(stats.won + stats.lost)
    expect(history.length).toBe(stats.total)
    expect(count('status', 'WON')).toBe(stats.won)
    expect(count('status', 'LOST')).toBe(stats.lost)
    expect(stats.byType.btts.total + stats.byType.over25.total).toBe(stats.total)
    expect(stats.byType.btts.won + stats.byType.over25.won).toBe(stats.won)
    expect(stats.byType.btts.lost + stats.byType.over25.lost).toBe(stats.lost)
    expect(stats.gold.total + stats.standard.total).toBe(stats.total)
    expect(count('tier', 'GOLD')).toBe(stats.gold.total)
    expect(count('tier', 'STANDARD')).toBe(stats.standard.total)
    expect(stats.archivedTotal).toBe(stats.total + stats.pending + stats.unverifiable)
    expect(stats.rate).toBe(Math.round((stats.won / stats.total) * 1000) / 10)
    expect(archive.trackingPeriod.insufficientVolume).toBe(stats.total < 30)
    expect(archive.trackingPeriod.disclaimer).not.toMatch(/volume.*insuffisant/i)
    expect(archive.generatedAt).toBeTruthy()
    for (const day of stats.trend14) {
      expect(day.total).toBe(day.won + day.lost)
      expect(day.rate).toBe(Math.round((day.won / day.total) * 1000) / 10)
    }
  })
})


describe('public source files contain no fabricated authority or technical claims', () => {
  const humans = read('public/humans.txt')
  const howItWorks = read('src/components/bttsbet/HowItWorks.tsx')
  const schemas = read('src/lib/seoSchemas.ts')
  const terms = read('src/app/cgu/page.tsx')
  const localizedLegal = read('src/components/bttsbet/LocalizedLegalPage.tsx')

  it('does not publish invented team, founder, location or contact details', () => {
    expect(humans).not.toMatch(/Fondateur|Localisation|Dakar, Sénégal|support@|WhatsApp|Expert Football Senior/i)
    expect(schemas).not.toMatch(/support@|15406704172|wa\.me|addressLocality|LocalBusiness|award:|foundingDate|Expert BTTSPredict|prophete221/i)
  })

  it('uses the documented publication process instead of unsupported AI-engine marketing', () => {
    expect(howItWorks).toContain('flux public')
    expect(howItWorks).toContain('aucun pronostic')
    expect(howItWorks).not.toMatch(/Moteur IA|IA BTTSPredict|Poisson|200\+|50 000|calibration/i)
    expect(terms).not.toMatch(/analyse IA|algorithme d&apos;analyse|indice de confiance plus élevé|aucun fonds/i)
  })

  it('keeps localized legal summaries consistent with the public VIP application', () => {
    expect(localizedLegal).toContain('declared deposit amount')
    expect(localizedLegal).toContain('montant du dépôt déclaré')
    expect(localizedLegal).not.toMatch(/do not request financial data|ne demandons pas de données financières|ne détenons pas de fonds|hold user funds|not been verified/i)
  })
})


describe('public VIP and payment boundaries', () => {
  const plans = read('src/app/vip/VipPlans.tsx')
  const widget = read('src/components/bttsbet/VipCardWidget.tsx')
  const about = read('src/components/bttsbet/About.tsx')
  const reach = read('src/components/bttsbet/GlobalReach.tsx')
  const vipSports = read('src/components/bttsbet/VipSports.tsx')
  const howToGetVip = read('src/components/bttsbet/HowToGetVip.tsx')

  it('does not expose wallet addresses or private runtime configuration publicly', () => {
    expect(plans).toContain('USDT TRC20 · TRX · Bitcoin · Solana · Dogecoin.')
    expect(plans).not.toMatch(/VIP_WALLET_|TTCJM274f1qdpp|bc1qgagyayau|HhCZ5RaHQuva|DBeAihhaP42t/i)
    expect(plans).not.toMatch(/send payment to|envoyer un paiement à/i)
  })

  it('removes the unconfirmed WhatsApp contact and legacy VIP claims from visible components', () => {
    for (const content of [widget, about, reach, vipSports, howToGetVip]) {
      expect(content).not.toMatch(/wa\.me|WhatsApp|15406704172|24\/7|2 437|50 000|4,2\/5|10 €|3 000 XOF|Aviator|Value Bets FIFA/i)
    }
  })
})


describe('homepage and responsible-play page consistency', () => {
  const hero = read('src/components/bttsbet/Hero.tsx')
  const plans = read('src/app/vip/VipPlans.tsx')
  const widget = read('src/components/bttsbet/VipCardWidget.tsx')
  const responsible = read('src/app/jouer-responsable/page.tsx')
  const vipPage = read('src/app/vip/page.tsx')
  const historyPage = read('src/app/historique/page.tsx')
  const correctScorePage = read('src/app/ai-correct-score-predictions/page.tsx')
  const matchCenter = read('src/components/bttsbet/MatchCenter.tsx')
  const matchCard = read('src/components/bttsbet/ConceptCMatchCard.tsx')

  it('keeps the homepage focused on the two markets in the verified archive without the removed hero strip', () => {
    expect(hero).not.toContain('hp-hero__trust') // retrait proprietaire 2026-12-22, ne pas restaurer
    expect(matchCenter).toContain("import ConceptCMatchCard from './ConceptCMatchCard'")
    expect(matchCenter).toContain('<ConceptCMatchCard')
    expect(matchCard).toContain("const MARKET_BTTS = 'BTTS'")
    expect(matchCard).toContain("const MARKET_O25 = 'O2.5'")
    expect(matchCard).toContain('buildExtraMarketRows')
    expect(matchCard).toContain('buildOddsTiles')
    expect(hero).not.toContain('BTTS · O2.5 · CS')
    expect(hero).not.toContain('ai_exact_score')
    expect(hero).not.toContain('Recent form + λ')
    expect(correctScorePage).toContain('CorrectScoreFeed')
    expect(correctScorePage).toContain('Explore estimated exact scores for upcoming fixtures')
    expect(correctScorePage).not.toContain('There is currently no validated correct-score pick')
    expect(correctScorePage).not.toContain('Aucune sélection de score exact validée')
  })

  it('does not show internal payment setup or unsupported contact channels in current VIP pages', () => {
    for (const content of [vipPage, plans, widget]) {
      expect(content).not.toMatch(/send payment to|envoyer un paiement à/i)
      expect(content).not.toMatch(/wa\.me|15406704172|24\/7 support/i)
    }
  })

  it('keeps responsible-play guidance free of bookmaker promotions and unverified phone numbers', () => {
    expect(responsible).not.toMatch(/FreePredictionsWidget|VipCardWidget|LinebetApkButton|09 74|33 867|wa\.me/i)
    expect(responsible).toContain('Joueurs Info Service')
    expect(responsible).toContain('services d’urgence locaux')
  })

  it('does not claim the history archive has insufficient volume', () => {
    expect(historyPage).not.toMatch(/volume insuffisant|insufficient volume/i)
  })
})
