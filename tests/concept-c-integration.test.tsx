import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, waitFor } from '@testing-library/react'
import ConceptCMatchCard from '@/components/bttsbet/ConceptCMatchCard'
import type { BttsTodayMatchData } from '@/lib/btts-today-dashboard-data'

const copyTextToClipboard = vi.hoisted(() => vi.fn())
vi.mock('@/lib/clipboard', () => ({ copyTextToClipboard }))

/**
 * Tests d'intégration Concept C ↔ BttsTodayDashboard.
 *
 * ⚠️ Données de test fictives (équipes/cotes inventées) — leur rôle est
 * uniquement de vérifier le MAPPING : chaque valeur affichée doit venir
 * d'un champ de production (aiPicks, odds, aiExtendedMarkets, matchCount*).
 * Aucune probabilité, cote ou statistique n'est fabriquée par la carte.
 */

const baseMatch: BttsTodayMatchData = {
  key: '2026-12-14|18:30|Premier League|Arsenal|Chelsea',
  home: 'Arsenal',
  away: 'Chelsea',
  league: 'Premier League',
  date: '2099-12-14', // date loin dans le futur → toujours "scheduled"
  time: '18:30',
  homeLogo: 'https://example.com/arsenal.png',
  awayLogo: 'https://example.com/chelsea.png',
  bttsProb: 0.68,
  over25Prob: 0.71,
  aiPicks: [
    { type: 'BTTS', market: 'BTTS', prediction: 'Oui', proba: 0.68 },
    { type: 'Over 2.5', market: 'O2.5', prediction: 'Oui', proba: 0.71 },
  ],
  aiSource: 'gemini-stats-v1',
  dataSource: 'ESPN_TEAM_SCHEDULE',
  matchCountHome: 12,
  matchCountAway: 10,
  aiKeyFact: 'Fait clé du match (donnée de test)',
  aiAnalysis: 'Analyse longue du match (donnée de test)',
  aiFormSummary: 'Forme récente des équipes (donnée de test)',
  aiKeyFactEn: 'Match key fact (test data)',
  aiAnalysisEn: 'Long analysis of the match (test data)',
  aiFormSummaryEn: 'Recent form of both teams (test data)',
  odds: {
    provider: 'Pinnacle',
    home: 1.85,
    draw: 3.4,
    away: 2.1,
    over25: 1.72,
  },
  aiExtendedMarkets: {
    corners: { total: { selection: 'Over', line: 9.5, probability: 0.64 } },
    exact_score: { score: '2-1', probability: 0.11 },
  },
}

const NOW = Date.parse('2099-12-14T10:00:00Z')

describe('ConceptCMatchCard — mapping données réelles', () => {
  beforeEach(() => {
    copyTextToClipboard.mockReset()
    copyTextToClipboard.mockResolvedValue(true)
  })

  it('rend les deux marchés avec les probabilités aiPicks exactes (0..1 → %)', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const pcts = Array.from(container.querySelectorAll('.cc3-pct')).map(el => el.textContent)
    expect(pcts).toEqual(['68%', '71%'])
    const bars = Array.from(container.querySelectorAll('.cc3-bar')).map(el => el.getAttribute('aria-valuenow'))
    expect(bars).toEqual(['68', '71'])
    const names = Array.from(container.querySelectorAll('.cc3-mname')).map(el => el.textContent)
    expect(names).toEqual(['BTTS', 'Bonjour !Over 2.5'])
    expect(container.querySelectorAll('.cc3-mname .cc3-ball svg.premium-icon')).toHaveLength(1)
    expect(container.querySelectorAll('.cc3-visiona-mini img')).toHaveLength(1)
  })

  it('affiche les cotes réelles uniquement (tuiles 1/N/2/O2.5 du provider publié)', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const tiles = Array.from(container.querySelectorAll('.cc3-otile')).map(el => el.textContent)
    expect(tiles).toEqual(['11.85', 'N3.4', '22.1', 'O2.51.72'])
    expect(container.querySelector('.cc3-oddsline')!.textContent).toContain('Pinnacle')
  })

  it('sans valeur de cote exploitable : aucun libellé de bookmaker ni tuile vide', () => {
    const { container } = render(
      <ConceptCMatchCard
        match={{ ...baseMatch, odds: { provider: 'Pinnacle', home: null, draw: null, away: null, over25: null } }}
        index={0}
        status="scheduled"
        lang="fr"
        now={NOW}
      />,
    )
    expect(container.querySelectorAll('.cc3-otile')).toHaveLength(0)
    expect(container.querySelector('.cc3-oddsline')).toBeNull()
    expect(container.querySelector('.cc3-prov')?.textContent).not.toContain('Pinnacle')
    expect(container.querySelector('.cc3-prov')?.textContent).toContain('ESPN')
  })

  it('sans cotes publiées : aucune tuile, aucune cote inventée', () => {
    const { container } = render(
      <ConceptCMatchCard match={{ ...baseMatch, odds: null }} index={0} status="scheduled" lang="fr" now={NOW} />,
    )
    expect(container.querySelectorAll('.cc3-otile')).toHaveLength(0)
    expect(container.querySelector('.cc3-oddsline')).toBeNull()
  })

  it('marché manquant → lien VIP explicite (jamais de marché improvisé)', () => {
    const { container } = render(
      <ConceptCMatchCard
        match={{ ...baseMatch, aiPicks: [{ type: 'BTTS', market: 'BTTS', prediction: 'Oui', proba: 0.55 }], over25Prob: undefined }}
        index={0}
        status="scheduled"
        lang="fr"
        now={NOW}
      />,
    )
    const link = container.querySelector('[data-testid="missing-market-vip-link"]')
    expect(link).not.toBeNull()
    expect(link!.getAttribute('data-missing-market')).toBe('Over 2.5')
    expect(container.querySelectorAll('.cc3-mkt')).toHaveLength(1)
  })

  it('marchés étendus : probabilities réelles aiExtendedMarkets rendues, max 4 puces', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const chips = Array.from(container.querySelectorAll('.cc3-xchip')).map(el => el.textContent)
    expect(chips).toHaveLength(2)
    expect(chips[0]).toContain('9.5')
    expect(chips[0]).toContain('64%')
    expect(chips[1]).toContain('Score exact')
    expect(chips[1]).toContain('•-•')
    expect(chips[1]).not.toContain('2-1')
    expect(chips[1]).not.toContain('11%')
  })

  it('une sélection Non affiche Oui comme côté opposé, dans les trois langues', () => {
    for (const lang of ['fr', 'en', 'ar'] as const) {
      const { container } = render(
        <ConceptCMatchCard
          match={{
            ...baseMatch,
            aiPicks: [{ type: 'BTTS', market: 'BTTS', prediction: 'Non', proba: 0.61 }],
          }}
          index={0}
          status="scheduled"
          lang={lang}
          now={NOW}
        />,
      )
      expect(container.querySelector('.cc3-side--on')?.textContent).toMatch(/Non|No|لا/)
      expect(container.querySelector('.cc3-mkt .cc3-side:last-child')?.textContent).toMatch(/Oui|Yes|نعم/)
    }
  })

  it('transmet le score final seulement si les picks ont un statut WON/LOST et un score cohérent', () => {
    const settled = {
      ...baseMatch,
      aiPicks: [
        { type: 'BTTS' as const, market: 'BTTS' as const, prediction: 'Oui' as const, proba: 0.68, status: 'WON', isWon: true, finalScore: '2-1' },
        { type: 'Over 2.5' as const, market: 'O2.5' as const, prediction: 'Oui' as const, proba: 0.71, status: 'WON', isWon: true, finalScore: '2-1' },
      ],
    }
    const { container } = render(
      <ConceptCMatchCard match={settled} index={0} status="scheduled" lang="fr" now={NOW} />,
    )
    expect(container.querySelector('.cc3-badge--done')).not.toBeNull()
    expect(Array.from(container.querySelectorAll('.cc3-score')).map(node => node.textContent)).toEqual(['2', '1'])
    expect(container.querySelectorAll('.cc3-rrow')).toHaveLength(2)
    expect(container.querySelector('.cc3-result')?.textContent).toContain('Gagné · 2-1')
  })

  it('rejette un statut WON/LOST incompatible avec le score et la sélection', () => {
    const inconsistent = {
      ...baseMatch,
      aiPicks: [
        { type: 'BTTS' as const, market: 'BTTS' as const, prediction: 'Oui' as const, proba: 0.68, status: 'WON', finalScore: '1-0' },
      ],
    }
    const { container } = render(
      <ConceptCMatchCard match={inconsistent} index={0} status="scheduled" lang="fr" now={NOW} />,
    )
    expect(container.querySelectorAll('.cc3-score')).toHaveLength(0)
    expect(container.querySelector('.cc3-result')).toBeNull()
  })

  it('rejette le score si les marchés réglés se contredisent', () => {
    const inconsistent = {
      ...baseMatch,
      aiPicks: [
        { type: 'BTTS' as const, market: 'BTTS' as const, prediction: 'Oui' as const, proba: 0.68, status: 'WON', finalScore: '2-1' },
        { type: 'Over 2.5' as const, market: 'O2.5' as const, prediction: 'Oui' as const, proba: 0.71, status: 'LOST', finalScore: '1-0' },
      ],
    }
    const { container } = render(
      <ConceptCMatchCard match={inconsistent} index={0} status="scheduled" lang="fr" now={NOW} />,
    )
    expect(container.querySelectorAll('.cc3-score')).toHaveLength(0)
    expect(container.querySelector('.cc3-result')).toBeNull()
  })

  it('rejette les probabilités non finies ou hors intervalle', () => {
    const { container } = render(
      <ConceptCMatchCard
        match={{
          ...baseMatch,
          aiPicks: [
            { type: 'BTTS', market: 'BTTS', prediction: 'Oui', proba: Number.NaN },
            { type: 'Over 2.5', market: 'O2.5', prediction: 'Oui', proba: 1.2 },
          ],
        }}
        index={0}
        status="scheduled"
        lang="fr"
        now={NOW}
      />,
    )
    expect(container.querySelectorAll('.cc3-mkt')).toHaveLength(0)
  })

  it('ne rend que les cotes décimales finies supérieures à 1', () => {
    const { container } = render(
      <ConceptCMatchCard
        match={{ ...baseMatch, odds: { provider: 'Pinnacle', home: 0, draw: Number.POSITIVE_INFINITY, away: 2.2, over25: 1 } }}
        index={0}
        status="scheduled"
        lang="fr"
        now={NOW}
      />,
    )
    expect(Array.from(container.querySelectorAll('.cc3-otile')).map(node => node.textContent)).toEqual(['22.2'])
    expect(container.querySelector('.cc3-oddsline')?.textContent).toContain('Pinnacle')
  })

  it('provenance véridique : source réelle + échantillon observé', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const prov = container.querySelector('.cc3-prov')!.textContent!
    expect(prov).toContain('Pinnacle')
    expect(prov).toContain('22 matchs récents')
  })

  it('provenance sans cotes : retombe sur la source des données (ESPN)', () => {
    const { container } = render(
      <ConceptCMatchCard match={{ ...baseMatch, odds: null }} index={0} status="scheduled" lang="fr" now={NOW} />,
    )
    expect(container.querySelector('.cc3-prov')!.textContent).toContain('ESPN')
  })

  it('analyse repliable : fait clé, analyse, forme + bouton de partage présents', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const details = container.querySelector('.cc3-details')
    expect(details).not.toBeNull()
    const summary = container.querySelector('.cc3-details summary')!
    expect(summary.textContent).toContain('Analyse et données')
    const body = container.querySelector('.cc3-details-body')!.textContent!
    expect(body).toContain('Fait clé du match')
    expect(body).toContain('Forme récente des équipes')
    expect(body).toContain('Analyse longue du match')
    const share = container.querySelector('.cc3-details-body .btx-share-button')
    expect(share).not.toBeNull()
    expect(share!.textContent).toContain('Partager')
  })

  it('sans texte d’analyse : panneau secondaire cotes seulement, pas de bouton Analyse mort', () => {
    const { container } = render(
      <ConceptCMatchCard
        match={{
          ...baseMatch,
          aiKeyFact: undefined,
          aiAnalysis: undefined,
          aiFormSummary: undefined,
          aiAbsences: undefined,
          aiOddsInsight: undefined,
        }}
        index={0}
        status="scheduled"
        lang="fr"
        now={NOW}
      />,
    )
    expect(container.querySelector('.cc3-details summary')?.textContent).toContain('Pinnacle')
    expect(container.querySelector('.cc3-details-body')?.textContent).toContain('1.85')
    expect(container.querySelector('[data-cc3-action="analyse"]')).toBeNull()
  })

  it('accès détail : ancre native vers la fiche du match localisée', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const link = container.querySelector('a[data-cc3-action="match"]') as HTMLAnchorElement
    expect(link).not.toBeNull()
    expect(link.getAttribute('href')).toBe('/match/arsenal-vs-chelsea-2099-12-14')
  })

  it('emplacement VIP : teaser présent (data-testid vip-market-teaser)', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    expect(container.querySelector('[data-testid="vip-market-teaser"]')).not.toBeNull()
  })

  it('aucun nom de fournisseur d’analyse IA visible (règle produit/SEO)', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    expect(/gemini/i.test(container.innerHTML)).toBe(false)
  })

  it('statut live et terminé : badges explicites', () => {
    const { container: live } = render(
      <ConceptCMatchCard match={{ ...baseMatch, date: '2099-12-14', time: '09:00' }} index={0} status="scheduled" lang="fr" now={NOW} />,
    )
    expect(live.querySelector('.cc3-badge--live')).not.toBeNull()
    const { container: finished } = render(
      <ConceptCMatchCard match={baseMatch} index={0} status="finished" lang="fr" now={NOW} />,
    )
    expect(finished.querySelector('.cc3-badge--done')).not.toBeNull()
  })

  it('compte à rebours réel pour un match à venir (fuseau Dakar)', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const cd = container.querySelector('.cc3-countdown')
    expect(cd).not.toBeNull()
    expect(cd!.textContent).toContain('Commence dans')
    expect(cd!.getAttribute('role')).toBe('status')
  })

  it('jour relatif calculé avec le même instant Dakar que le dashboard', () => {
    const justBeforeDakarMidnight = Date.parse('2099-12-13T23:59:00Z')
    const { container } = render(
      <ConceptCMatchCard
        match={{ ...baseMatch, date: '2099-12-14' }}
        index={0}
        status="scheduled"
        lang="fr"
        now={justBeforeDakarMidnight}
      />,
    )
    expect(container.querySelector('.cc3-day')?.textContent).toBe('Demain')
  })

  it('i18n EN : libellés de la carte en anglais', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="en" now={NOW} />)
    expect(container.querySelector('.cc3-details summary')!.textContent).toContain('Analysis & data')
    expect(container.querySelector('a[data-cc3-action="match"]')!.textContent).toContain('Match sheet')
    expect(container.querySelector('.cc3-prov')!.textContent).toContain('recent matches')
  })

  it('i18n AR : libellés arabes et aria du marché BTTS complet', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="ar" now={NOW} />)
    expect(container.querySelector('a[data-cc3-action="match"]')!.textContent).toContain('بطاقة المباراة')
    const barAria = container.querySelector('.cc3-bar')!.getAttribute('aria-label')!
    expect(barAria).toContain('كلا الفريقين يسجلان')
    expect(container.querySelector('.cc3-prov')!.textContent).toContain('مباريات حديثة')
  })


  it('interactions : sélection BTTS/Over, aria-pressed, copie exacte du marché choisi et analyse', async () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const markets = () => Array.from(container.querySelectorAll('[data-cc3-market]')) as HTMLButtonElement[]
    expect(markets().map(el => [el.dataset.cc3Market, el.getAttribute('aria-pressed')])).toEqual([
      ['BTTS', 'true'],
      ['O2.5', 'false'],
    ])

    fireEvent.click(markets()[1])
    expect(markets().map(el => [el.dataset.cc3Market, el.getAttribute('aria-pressed')])).toEqual([
      ['BTTS', 'false'],
      ['O2.5', 'true'],
    ])

    fireEvent.click(container.querySelector('[data-cc3-action="copy"]')!)
    await waitFor(() => expect(copyTextToClipboard).toHaveBeenCalledTimes(1))
    expect(copyTextToClipboard).toHaveBeenCalledWith([
      'Arsenal contre Chelsea — BTTSPredict',
      'Premier League · 14/12/2099 · 18:30 GMT',
      'Over 2.5 : Oui · 71\u00a0% · Cote 1.72',
      `${window.location.origin}/match/arsenal-vs-chelsea-2099-12-14`,
    ].join('\n'))
    await waitFor(() => expect(container.querySelector('[data-cc3-action="copy"]')?.textContent).toContain('Copié'))
    expect(container.querySelector('[data-cc3-action="copy"]')?.getAttribute('data-copy-state')).toBe('success')

    fireEvent.click(markets()[0])
    expect(markets().map(el => el.getAttribute('aria-pressed'))).toEqual(['true', 'false'])
    expect(container.querySelector('[data-cc3-action="copy"]')?.textContent).toContain('Copier')
    fireEvent.click(container.querySelector('[data-cc3-action="copy"]')!)
    await waitFor(() => expect(copyTextToClipboard).toHaveBeenCalledTimes(2))
    expect(copyTextToClipboard).toHaveBeenLastCalledWith([
      'Arsenal contre Chelsea — BTTSPredict',
      'Premier League · 14/12/2099 · 18:30 GMT',
      'BTTS — Les deux équipes marquent : Oui · 68\u00a0%',
      `${window.location.origin}/match/arsenal-vs-chelsea-2099-12-14`,
    ].join('\n'))

    const details = container.querySelector('.cc3-details') as HTMLDetailsElement
    const summary = details.querySelector('summary')!
    expect(details.open).toBe(false)
    fireEvent.click(summary)
    expect(details.open).toBe(true)
    fireEvent.click(summary)
    expect(details.open).toBe(false)
    expect(container.querySelector('a[data-cc3-action="match"]')?.getAttribute('href')).toBe('/match/arsenal-vs-chelsea-2099-12-14')
    expect(container.querySelector('[data-testid="vip-market-teaser"]')).not.toBeNull()
  })

  it('presse-papiers en échec : retour localisé honnête, jamais « Copié »', async () => {
    copyTextToClipboard.mockResolvedValue(false)
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    fireEvent.click(container.querySelector('[data-cc3-action="copy"]')!)
    await waitFor(() => expect(container.querySelector('[data-cc3-action="copy"]')?.textContent).toContain('Échec de la copie'))
    const copy = container.querySelector('[data-cc3-action="copy"]')!
    expect(copy.getAttribute('data-copy-state')).toBe('failed')
    expect(copy.textContent).not.toContain('Copié')
  })

  it('contenu copié localisé EN et AR selon le marché sélectionné', async () => {
    const en = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="en" now={NOW} />)
    fireEvent.click(en.container.querySelectorAll('[data-cc3-market]')[1])
    fireEvent.click(en.container.querySelector('[data-cc3-action="copy"]')!)
    await waitFor(() => expect(copyTextToClipboard).toHaveBeenCalledTimes(1))
    expect(copyTextToClipboard).toHaveBeenLastCalledWith([
      'Arsenal vs Chelsea — BTTSPredict',
      'Premier League · 14/12/2099 · 18:30 GMT',
      'Over 2.5 : Yes · 71% · Odds 1.72',
      `${window.location.origin}/en/match/arsenal-vs-chelsea-2099-12-14`,
    ].join('\n'))
    await waitFor(() => expect(en.container.querySelector('[data-cc3-action="copy"]')?.textContent).toContain('Copied'))

    const ar = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="ar" now={NOW} />)
    fireEvent.click(ar.container.querySelectorAll('[data-cc3-market]')[1])
    fireEvent.click(ar.container.querySelector('[data-cc3-action="copy"]')!)
    await waitFor(() => expect(copyTextToClipboard).toHaveBeenCalledTimes(2))
    const arabicText = copyTextToClipboard.mock.calls[1][0] as string
    expect(arabicText).toContain('Arsenal ضد Chelsea — BTTSPredict')
    expect(arabicText).toContain('أكثر من 2.5 هدف : نعم')
    expect(arabicText).toContain('الأودز 1.72')
    expect(arabicText).toContain(`${window.location.origin}/match/arsenal-vs-chelsea-2099-12-14`)
    await waitFor(() => expect(ar.container.querySelector('[data-cc3-action="copy"]')?.textContent).toContain('تم النسخ'))
  })

  it('échec de copie localisé EN et AR', async () => {
    copyTextToClipboard.mockResolvedValue(false)
    for (const [lang, expected] of [['en', 'Copy failed'], ['ar', 'فشل النسخ']] as const) {
      const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang={lang} now={NOW} />)
      fireEvent.click(container.querySelector('[data-cc3-action="copy"]')!)
      await waitFor(() => expect(container.querySelector('[data-cc3-action="copy"]')?.textContent).toContain(expected))
      expect(container.querySelector('[data-cc3-action="copy"]')?.getAttribute('data-copy-state')).toBe('failed')
    }
  })

  it('noms très longs réels : complets dans le DOM, sans donnée modifiée', () => {
    const match = { ...baseMatch, home: 'Brighton & Hove Albion', away: 'West Bromwich Albion' }
    const { container } = render(<ConceptCMatchCard match={match} index={0} status="scheduled" lang="ar" now={NOW} />)
    expect(Array.from(container.querySelectorAll('.cc3-tname')).map(el => el.textContent)).toEqual([
      'Brighton & Hove Albion',
      'West Bromwich Albion',
    ])
  })

  it('aucun handler inline dans le rendu de la carte (server-safe)', () => {
    const { container } = render(<ConceptCMatchCard match={baseMatch} index={0} status="scheduled" lang="fr" now={NOW} />)
    const card = container.querySelector('.cc3-card')!
    // Les seuls onclick autorisés sont ceux des sous-composants interactifs du
    // site (partage) ; la carte cc3 elle-même n'en porte aucun.
    expect(card.querySelector('.cc3-top')!.innerHTML).not.toContain('onclick')
    expect(card.querySelector('.cc3-main')!.innerHTML).not.toContain('onclick')
    expect(card.querySelector('.cc3-arow')!.innerHTML).not.toContain('onclick')
  })
})
