'use client'

/**
 * ConceptCMatchCard — carte Concept C du tableau de bord BTTSPredict.
 *
 * ADAPTATEUR DE DONNÉES RÉELLES (aucune valeur inventée) :
 *   reprend exactement les mêmes champs de production que l'ancienne carte
 *   PredictionCardV2 consommée par BttsTodayDashboard :
 *   - sélections et probabilités : match.aiPicks (Gemini validés, 0..1)
 *     via bttsProb / over25Prob — jamais de probabilité locale ou empirique ;
 *   - cotes : match.odds (provider réel, valeurs réelles, tuiles masquées
 *     si absentes) ;
 *   - marchés étendus : match.aiExtendedMarkets (buts par équipe, corners,
 *     cartons, score exact, buteur — probabilités réelles publiées) ;
 *   - provenance : provider des cotes ou dataSource + nombre de matchs
 *     observés (matchCountHome + matchCountAway), tels quels ;
 *   - lien match : generateMatchSlug + localizedPath (routes réelles) ;
 *   - analyse : textes Gemini localisés (key fact, forme, analyse, absences,
 *     insight cotes) dans un panneau repliable natif + bouton de partage.
 *
 * Parité fonctionnelle avec PredictionCardV2 (§ mission) : BTTS et Over 2.5,
 * cotes et probabilités réelles, marchés supplémentaires, analyse repliable,
 * partage, provenance, états (live/terminé), accès détail match, emplacement
 * VIP, marché manquant → lien VIP explicite, compte à rebours, i18n FR/EN/AR.
 *
 * La carte pure (PredictionCardCompact) reste sans état ni handler : tout
 * l'interactif (partage, logos réels, teaser VIP) arrive en ReactNode slots.
 */

import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { generateMatchSlug } from '@/lib/match-slug'
import { localizedPath, type Locale } from '@/lib/i18n'
import { getDakarMatchStatus, getDakarDayDiff, parseDakarDateTime } from '@/lib/dakar-date'
import type { BttsTodayMatchData as MatchData, BttsTodayExtendedMarkets } from '@/lib/btts-today-dashboard-data'
import { selectLocalizedAnalysis } from '@/lib/localized-analysis'
import ShareAnalysisButton from './ShareAnalysisButton'
import { copyTextToClipboard } from '@/lib/clipboard'
import TeamLogo from './TeamLogo'
import VipMarketTeaser from './VipMarketTeaser'
import MissingMarketVipLink, { type MissingMarket } from './MissingMarketVipLink'
import {
  PredictionCardCompact,
  type ConceptCExtraMarketRow,
  type ConceptCLabels,
  type ConceptCOddsTile,
  type ConceptCPrediction,
} from '@/components/design/ConceptC'
import '@/components/design/ConceptC/concept-c.css'

type CardStatus = 'live' | 'scheduled' | 'finished'

/* ── Helpers de présentation (identiques à ceux du dashboard) ───────────── */

function fmtPct(p: number | undefined, locale: Locale = 'fr'): string {
  if (p == null || !Number.isFinite(p)) return '—'
  return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : locale === 'ar' ? 'ar' : 'fr-FR', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(p)
}

function normalizeDataSource(s: string | undefined, locale: Locale): string {
  if (!s) return '—'
  if (s === 'ESPN_TEAM_SCHEDULE') return 'ESPN'
  if (s === 'LEAGUE_FALLBACK') return locale === 'en' ? 'League data' : locale === 'ar' ? 'بيانات البطولة' : 'Données de la ligue'
  return s
}

function countdownValue(date: string, time: string, now: number): { days: number; hours: number; minutes: number } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time || '')) return null
  try {
    const kickoff = parseDakarDateTime(date, time)
    if (!kickoff) return null
    const diffMs = kickoff.getTime() - now
    if (diffMs <= 0) return null
    const totalMin = Math.floor(diffMs / 60000)
    return {
      days: Math.floor(totalMin / 1440),
      hours: Math.floor((totalMin % 1440) / 60),
      minutes: totalMin % 60,
    }
  } catch { return null }
}

function formatCountdown({ days, hours, minutes }: { days: number; hours: number; minutes: number }, lang: Locale): string {
  if (days > 0) return lang === 'en' ? `${days}d ${hours}h` : `${days} j ${hours} h`
  if (hours > 0) return lang === 'en' ? `${hours}h ${minutes}min` : `${hours} h ${minutes} min`
  return lang === 'en' ? `${minutes}min` : `${minutes} min`
}

function dayLabelFor(date: string, lang: Locale, now: number): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
  const diff = getDakarDayDiff(date, new Date(now))
  if (diff === 0) return lang === 'en' ? 'Today' : lang === 'ar' ? 'اليوم' : 'Aujourd’hui'
  if (diff === 1) return lang === 'en' ? 'Tomorrow' : lang === 'ar' ? 'غداً' : 'Demain'
  return null
}

/* ── Libellés de la carte Concept C (FR par défaut, EN / AR) ────────────── */

const MARKET_BTTS = 'BTTS'
const MARKET_O25 = 'O2.5'

const CC3_LABELS: Record<Locale, Partial<ConceptCLabels>> = {
  fr: {
    matchSheet: 'Fiche du match',
    analyse: 'Analyse et données',
    noMarkets: 'Marchés en préparation — aucune donnée disponible',
    unavailable: 'Action indisponible — lien non configuré',
    extraMarketsAria: 'Marchés complémentaires du match',
    copy: 'Copier',
    copied: 'Copié',
    copyFailed: 'Échec de la copie',
    odds: 'Cote',
  },
  en: {
    matchSheet: 'Match sheet',
    analyse: 'Analysis & data',
    soon: 'Upcoming',
    live: 'LIVE',
    done: 'Finished',
    yes: 'Yes',
    no: 'No',
    noMarkets: 'Markets in preparation — no data available',
    unavailable: 'Action unavailable — link not configured',
    extraMarketsAria: 'Additional match markets',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    odds: 'Odds',
  },
  ar: {
    matchSheet: 'بطاقة المباراة',
    analyse: 'التحليل والبيانات',
    soon: 'قادمة',
    live: 'مباشر',
    done: 'انتهت',
    yes: 'نعم',
    no: 'لا',
    noMarkets: 'الأسواق قيد الإعداد — لا توجد بيانات متاحة',
    unavailable: 'الإجراء غير متوفر — لم يتم تكوين الرابط',
    extraMarketsAria: 'أسواق إضافية للمباراة',
    copy: 'نسخ',
    copied: 'تم النسخ',
    copyFailed: 'فشل النسخ',
    odds: 'الأودز',
  },
}

function marketVisualName(market: 'BTTS' | 'O2.5', lang: Locale, overrides?: Partial<Record<'BTTS' | 'O2.5', string>>): string {
  if (overrides?.[market]) return overrides[market]!
  if (market === MARKET_BTTS) return `${MARKET_BTTS}`
  return lang === 'ar' ? 'أكثر من 2.5' : 'Over 2.5'
}

function marketAriaName(market: 'BTTS' | 'O2.5', lang: Locale, overrides?: Partial<Record<'BTTS' | 'O2.5', string>>): string {
  if (overrides?.[market]) return overrides[market]!
  if (market === MARKET_BTTS) {
    return lang === 'en'
      ? 'BTTS — Both teams to score'
      : lang === 'ar'
        ? 'كلا الفريقين يسجلان'
        : 'BTTS — Les deux équipes marquent'
  }
  return lang === 'en'
    ? 'Over 2.5 goals'
    : lang === 'ar'
      ? 'أكثر من 2.5 هدف'
      : 'Over 2.5 buts'
}

const MISSING_MARKET_LABEL: Record<MissingMarket, Record<Locale, string>> = {
  BTTS: { fr: 'BTTS', en: 'BTTS', ar: 'BTTS' },
  'Over 2.5': { fr: 'Over 2.5', en: 'Over 2.5', ar: 'أكثر من 2.5' },
}

/* ── Marchés étendus réels → rangées Concept C (miroir de PredictionCardV2) */

function validProbability(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1
}

function buildExtraMarketRows(
  xm: BttsTodayExtendedMarkets | undefined,
  home: string,
  away: string,
  lang: Locale,
  includeIcons = true,
): ConceptCExtraMarketRow[] {
  const rows: ConceptCExtraMarketRow[] = []
  if (!xm) return rows
  const pct = (p: number) => Math.round(p * 100)

  for (const [side, team] of [['home', home], ['away', away]] as const) {
    const picks = xm.team_goals?.[side]
    if (!picks) continue
    for (const [key, pick] of Object.entries(picks)) {
      if (pick && validProbability(pick.probability)) {
        const line = pick.line ?? key.replace(/^over_/, '').replace('_', '.')
        rows.push({ id: `goals-${side}-${key}`, label: team, selection: `${pick.selection} ${line}`, prob: pct(pick.probability) })
      }
    }
  }

  const secondaryLabels = {
    corners: lang === 'en' ? 'Corners' : lang === 'ar' ? 'الركنيات' : 'Corners',
    cards: lang === 'en' ? 'Cards' : lang === 'ar' ? 'البطاقات' : 'Cartons',
    total: lang === 'en' ? 'Match total' : lang === 'ar' ? 'إجمالي المباراة' : 'Total du match',
  }
  for (const market of ['corners', 'cards'] as const) {
    const icon = ''
    for (const side of ['home', 'away', 'total'] as const) {
      const pick = xm[market]?.[side]
      if (pick && validProbability(pick.probability)) {
        const team = side === 'home' ? home : side === 'away' ? away : secondaryLabels.total
        rows.push({
          id: `${market}-${side}`,
          label: `${secondaryLabels[market]} · ${team}`,
          selection: `${pick.selection} ${pick.line ?? ''}`.trim(),
          prob: pct(pick.probability),
        })
      }
    }
  }

  const exact = xm.exact_score
  if (exact && (exact.locked === true || (exact.score && validProbability(exact.probability)))) {
    // Score exact verrouillé : présence signalée, sélection et probabilité
    // jamais rendues côté visiteur, même si une donnée brute réapparaissait.
    rows.push({
      id: 'exact-score',
      label: includeIcons ? (lang === 'en' ? 'Exact score' : lang === 'ar' ? 'النتيجة الدقيقة' : 'Score exact') : (lang === 'en' ? 'Exact score' : lang === 'ar' ? 'النتيجة الدقيقة' : 'Score exact'),
      locked: true,
    })
  }

  const scorer = (xm.possible_scorers || []).find(player => player?.name && player?.team && validProbability(player.probability))
  if (scorer) {
    rows.push({
      id: 'scorer',
      label: includeIcons ? (lang === 'en' ? 'Possible scorer' : lang === 'ar' ? 'الهداف المحتمل' : 'Buteur possible') : (lang === 'en' ? 'Possible scorer' : lang === 'ar' ? 'الهداف المحتمل' : 'Buteur possible'),
      selection: scorer.name,
      prob: pct(scorer.probability),
    })
  }

  return rows
}

/* ── Cotes réelles → tuiles (aucune tuile sans valeur publiée) ──────────── */

function buildOddsTiles(odds: NonNullable<MatchData['odds']>): ConceptCOddsTile[] {
  const tiles: ConceptCOddsTile[] = []
  const validOdds = (value: unknown): value is number =>
    typeof value === 'number' && Number.isFinite(value) && value > 1
  if (validOdds(odds.home)) tiles.push({ label: '1', value: String(odds.home) })
  if (validOdds(odds.draw)) tiles.push({ label: 'N', value: String(odds.draw) })
  if (validOdds(odds.away)) tiles.push({ label: '2', value: String(odds.away) })
  if (validOdds(odds.over25)) tiles.push({ label: 'O2.5', value: String(odds.over25), hot: odds.over25 >= 2.0 })
  return tiles
}

function parseFinalScore(value: unknown): { home: number; away: number; label: string } | null {
  if (typeof value !== 'string') return null
  const match = /^(\d{1,2})\s*-\s*(\d{1,2})$/.exec(value.trim())
  if (!match) return null
  const home = Number(match[1])
  const away = Number(match[2])
  if (!Number.isInteger(home) || !Number.isInteger(away)) return null
  return { home, away, label: `${home}-${away}` }
}

function buildVerifiedResult(aiPicks: MatchData['aiPicks'], lang: Locale): {
  homeScore: number
  awayScore: number
  results: NonNullable<ConceptCPrediction['results']>
} | null {
  const settled = aiPicks.flatMap(pick => {
    const status = String(pick.status ?? '').toUpperCase()
    const score = parseFinalScore(pick.finalScore)
    return (status === 'WON' || status === 'LOST') && score
      ? [{ pick, status, score }]
      : []
  })
  if (settled.length === 0) return null

  const scoreLabels = new Set(settled.map(item => item.score.label))
  if (scoreLabels.size !== 1) return null

  const score = settled[0].score
  const hasConsistentOutcome = settled.every(({ pick, status, score: finalScore }) => {
    const actualYes = pick.market === 'BTTS'
      ? finalScore.home > 0 && finalScore.away > 0
      : finalScore.home + finalScore.away >= 3
    const selectedYes = pick.prediction === 'Oui'
    return (status === 'WON') === (actualYes === selectedYes)
  })
  if (!hasConsistentOutcome) return null

  const wonLabel = lang === 'en' ? 'Won' : lang === 'ar' ? 'فاز' : 'Gagné'
  const lostLabel = lang === 'en' ? 'Lost' : lang === 'ar' ? 'خسر' : 'Perdu'
  return {
    homeScore: score.home,
    awayScore: score.away,
    results: settled.map(({ pick, status }) => ({
      name: pick.market === 'BTTS' ? 'BTTS' : (lang === 'ar' ? 'أكثر من 2.5' : 'Over 2.5'),
      ok: status === 'WON',
      note: `${status === 'WON' ? wonLabel : lostLabel} · ${score.label}`,
    })),
  }
}

/* Forme réelle publiée (last5String "V-N-D") → lettres localisées.
   Aucune forme inventée : chaîne absente ou illisible → undefined. */
function localizedForm(value: string | undefined, lang: Locale): Array<{ letter: string; kind: 'win' | 'draw' | 'loss' }> | undefined {
  if (!value) return undefined
  const letters = value.split(/[^A-Za-z]/).filter(Boolean).map(letter => letter.toUpperCase())
  if (letters.length === 0 || letters.some(letter => !['V', 'N', 'D', 'W', 'L'].includes(letter))) return undefined
  const map: Record<string, { kind: 'win' | 'draw' | 'loss'; label: Record<Locale, string> }> = {
    V: { kind: 'win', label: { fr: 'V', en: 'W', ar: 'ف' } },
    W: { kind: 'win', label: { fr: 'V', en: 'W', ar: 'ف' } },
    N: { kind: 'draw', label: { fr: 'N', en: 'D', ar: 'ت' } },
    D: { kind: 'loss', label: { fr: 'D', en: 'L', ar: 'خ' } },
    L: { kind: 'loss', label: { fr: 'D', en: 'L', ar: 'خ' } },
  }
  return letters.slice(-5).map(letter => ({ letter: map[letter].label[lang], kind: map[letter].kind }))
}

/* Cote principale réelle d'un marché : seul Over 2.5 est publié dans
   match.odds (over25/under25). BTTS n'a pas de cote publiée → undefined,
   la carte affiche « — » honnêtement, jamais une cote inventée. */
function marketMainOdds(match: MatchData, market: 'BTTS' | 'O2.5', prediction: string): string | undefined {
  if (market !== 'O2.5' || !match.odds) return undefined
  const value = prediction === 'Oui' ? match.odds.over25 : match.odds.under25
  return typeof value === 'number' && Number.isFinite(value) && value > 1 ? String(value) : undefined
}


function localizedCopyText({
  match,
  marketId,
  marketName,
  pickLabel,
  probability,
  odds,
  oddsLabel,
  matchPath,
  lang,
}: {
  match: MatchData
  marketId: string
  marketName: string
  pickLabel: string
  probability: number
  odds?: string
  oddsLabel: string
  matchPath: string
  lang: Locale
}): string {
  const locale = lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar' : 'fr-FR'
  const versus = lang === 'en' ? 'vs' : lang === 'ar' ? 'ضد' : 'contre'
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(match.date)
    ? new Date(`${match.date}T00:00:00Z`)
    : null
  const localizedDate = parsedDate && Number.isFinite(parsedDate.getTime())
    ? new Intl.DateTimeFormat(locale, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).format(parsedDate)
    : match.date
  const localizedProbability = new Intl.NumberFormat(locale, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.min(100, probability)) / 100)
  const localizedMarket = marketId === 'BTTS'
    ? marketName
    : lang === 'ar'
      ? 'أكثر من 2.5 هدف'
      : 'Over 2.5'
  return [
    `${match.home} ${versus} ${match.away} — BTTSPredict`,
    `${match.league} · ${localizedDate} · ${match.time} GMT`,
    `${localizedMarket} : ${pickLabel} · ${localizedProbability}${odds ? ` · ${oddsLabel} ${odds}` : ''}`,
    typeof window !== 'undefined' ? `${window.location.origin}${matchPath}` : matchPath,
  ].join('\n')
}

/* ── Composant ──────────────────────────────────────────────────────────── */

export default function ConceptCMatchCard({ match, index, status, lang, now, additionalAnalysis, statusLabel, dataAttributes, onAnalysisOpen, labelsOverride, marketNamesOverride, marketAriaNamesOverride, includeExtraMarketIcons = true, oddsHeadingOverride, primaryMarket, resultBadgeOverride, dimmed, countdownLabelOverride, showMissingMarketLink = true }: {
  match: MatchData
  index: number
  status: CardStatus
  lang: Locale
  now?: number
  additionalAnalysis?: ReactNode
  statusLabel?: string
  dataAttributes?: { 'data-match'?: string; 'data-match-date'?: string; 'data-match-league'?: string; 'data-kickoff'?: string }
  onAnalysisOpen?: () => void
  labelsOverride?: Partial<ConceptCLabels>
  marketNamesOverride?: Partial<Record<'BTTS' | 'O2.5', string>>
  marketAriaNamesOverride?: Partial<Record<'BTTS' | 'O2.5', string>>
  includeExtraMarketIcons?: boolean
  oddsHeadingOverride?: string
  primaryMarket?: 'BTTS' | 'O2.5'
  resultBadgeOverride?: { status: 'won' | 'lost' | 'verifying'; label: string; score?: string }
  dimmed?: boolean
  countdownLabelOverride?: string | null
  showMissingMarketLink?: boolean
}) {
  // Use a deterministic first render on both server and browser. The live clock
  // starts after hydration, avoiding a server/client timestamp mismatch.
  const [clientNow, setClientNow] = useState(0)
  const [selectedMarketId, setSelectedMarketId] = useState<string | undefined>(undefined)
  const [copyState, setCopyState] = useState<'idle' | 'success' | 'failed'>('idle')
  const copyTimer = useRef<number | undefined>(undefined)
  const reflectionFrame = useRef<number | undefined>(undefined)
  const cardWrapRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [pressed, setPressed] = useState(false)
  /* Carte vivante immersive : entrée à l'écran (barres qui se remplissent,
     logos qui flottent) + inclinaison 3D douce qui suit le scroll, comme
     si la carte regardait le visiteur passer. Aucune donnée touchée. */
  useEffect(() => {
    const el = cardWrapRef.current
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let scrollFrame: number | undefined
    const applyScrollTilt = () => {
      scrollFrame = undefined
      if (reduced) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const progress = Math.max(-1, Math.min(1, ((rect.top + rect.height / 2) - vh / 2) / (vh / 2)))
      el.style.setProperty('--scroll-tilt', `${(-progress * 2.4).toFixed(2)}deg`)
      el.style.setProperty('--scroll-lift', `${(Math.abs(progress) * 6).toFixed(1)}px`)
    }
    const onScroll = () => {
      if (scrollFrame !== undefined) return
      scrollFrame = window.requestAnimationFrame(applyScrollTilt)
    }
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setInView(true)
          applyScrollTilt()
          window.addEventListener('scroll', onScroll, { passive: true })
        } else {
          window.removeEventListener('scroll', onScroll)
        }
      }
    }, { threshold: 0.18, rootMargin: '40px 0px' })
    io.observe(el)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (scrollFrame !== undefined) window.cancelAnimationFrame(scrollFrame)
    }
  }, [])
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setClientNow(Date.now()))
    // Compte à rebours vivant : une mise à jour douce toutes les 30 secondes,
    // seulement quand aucun horodatage figé n'est fourni par le parent.
    const timer = typeof now === 'number'
      ? undefined
      : window.setInterval(() => setClientNow(Date.now()), 30000)
    return () => {
      window.cancelAnimationFrame(frame)
      if (timer !== undefined) window.clearInterval(timer)
    }
  }, [now])
  useEffect(() => () => {
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])
  const effectiveNow = typeof now === 'number' && Number.isFinite(now) && now > 0 && Number.isFinite(new Date(now).getTime()) ? now : clientNow
  const cardLabels: Partial<ConceptCLabels> = {
    ...CC3_LABELS[lang],
    ...labelsOverride,
    ...(statusLabel ? { done: statusLabel } : {}),
  }
  const localized = (fr?: string, en?: string) => selectLocalizedAnalysis(fr, en, lang)
  const vKeyFact = localized(match.aiKeyFact, match.aiKeyFactEn)
  const vAnalysis = localized(match.aiAnalysis, match.aiAnalysisEn)
  const vFormSummary = localized(match.aiFormSummary, match.aiFormSummaryEn)
  const vAbsences = localized(match.aiAbsences, match.aiAbsencesEn)
  const vOddsInsight = localized(match.aiOddsInsight, match.aiOddsInsightEn)

  /* Statut fin : un match « programmé » d'aujourd'hui bascule en live/terminé
     via getDakarMatchStatus — exactement comme l'ancienne carte. */
  const bttsPick = match.aiPicks.find(pick => pick.market === 'BTTS' && validProbability(pick.proba))
  const over25Pick = match.aiPicks.find(pick => pick.market === 'O2.5' && validProbability(pick.proba))
  const aiPicks = match.aiPicks
  const verifiedResult = useMemo(() => buildVerifiedResult(aiPicks, lang), [aiPicks, lang])

  /* Statut fin : un résultat publié cohérent prime sur l'horloge ; sinon le
     classement temporel existant du dashboard reste inchangé. */
  const fine: CardStatus = useMemo(() => {
    if (verifiedResult || status === 'finished') return 'finished'
    const s = getDakarMatchStatus(match.date, match.time, new Date(effectiveNow))
    if (s === 'live') return 'live'
    if (s === 'finished') return 'finished'
    return 'scheduled'
  }, [status, match.date, match.time, effectiveNow, verifiedResult])
  const otherMissingMarket: MissingMarket | undefined = showMissingMarketLink ? (bttsPick
    ? (!over25Pick ? 'Over 2.5' : undefined)
    : (!bttsPick && over25Pick ? 'BTTS' : undefined)) : undefined

  const matchPath = localizedPath(`/match/${generateMatchSlug(match.home, match.away, match.date)}`, lang)

  /* Provenance véridique — bookmaker des cotes ou source des données, plus
     l'échantillon observé, tels qu'ils sortent du pipeline public. */
  const observedCount = typeof match.matchCountHome === 'number' && typeof match.matchCountAway === 'number'
    ? match.matchCountHome + match.matchCountAway
    : null
  const oddsTiles = match.odds ? buildOddsTiles(match.odds) : []
  const oddsProvider = oddsTiles.length > 0 ? match.odds?.provider : undefined
  const sourceLabel = oddsProvider ?? (match.dataSource ? normalizeDataSource(match.dataSource, lang) : undefined)
  const provenanceLabel = [
    sourceLabel ? `${lang === 'en' ? 'Source' : lang === 'ar' ? 'المصدر' : 'Source'} ${sourceLabel}` : null,
    observedCount != null ? `${observedCount} ${lang === 'en' ? 'recent matches' : lang === 'ar' ? 'مباريات حديثة' : 'matchs récents'}` : null,
  ].filter(Boolean).join(' · ') || undefined

  const countdown = effectiveNow > 0 && fine === 'scheduled' ? countdownValue(match.date, match.time, effectiveNow) : null
  const generatedCountdownLabel = fine === 'live'
    ? (lang === 'fr' ? 'Match en cours' : lang === 'en' ? 'Match in progress' : 'المباراة جارية')
    : countdown
      ? (lang === 'fr'
          ? `Commence dans ${formatCountdown(countdown, lang)}`
          : lang === 'en'
            ? `Starts in ${formatCountdown(countdown, lang)}`
            : `يبدأ بعد ${formatCountdown(countdown, lang)}`)
      : undefined
  const countdownLabel = countdownLabelOverride !== undefined ? countdownLabelOverride ?? undefined : generatedCountdownLabel

  /* Panneau d'analyse repliable — mêmes contenus que PredictionCardV2,
     dans le même ordre (fait clé, forme, analyse, partage). */
  const analysisBits: string[] = []
  if (vAnalysis) analysisBits.push(vAnalysis)
  if (vOddsInsight) analysisBits.push(vOddsInsight)
  if (vAbsences) analysisBits.push(vAbsences)
  const hasDetails = !!(vKeyFact || vFormSummary || analysisBits.length > 0 || additionalAnalysis)

  const analysisPanel = hasDetails
    ? {
        summary: cardLabels.analyse ?? 'Analyse et données',
        onToggle: (open: boolean) => { if (open) onAnalysisOpen?.() },
        content: (
          <>
            {vKeyFact && <p><strong>{vKeyFact}</strong></p>}
            {vFormSummary && <p>{vFormSummary}</p>}
            {analysisBits.length > 0 && (
              <p>{analysisBits.reduce<string[]>((acc, bit, i) => (i === 0 ? [bit] : [...acc, ' ', bit]), [])}</p>
            )}
            {additionalAnalysis}
            <div className="pcv2__details-actions">
              <ShareAnalysisButton
                home={match.home}
                away={match.away}
                league={match.league}
                date={match.date}
                time={match.time}
                bttsProbability={fmtPct(match.bttsProb, lang)}
                over25Probability={fmtPct(match.over25Prob, lang)}
                path={matchPath}
                locale={lang}
              />
            </div>
          </>
        ),
      }
    : undefined

  const fallbackResultScore = resultBadgeOverride?.score ? parseFinalScore(resultBadgeOverride.score) : null
  const fallbackResults: NonNullable<ConceptCPrediction['results']> | undefined = resultBadgeOverride
    ? [{
        name: '',
        ok: resultBadgeOverride.status === 'won',
        status: resultBadgeOverride.status,
        note: resultBadgeOverride.label,
      }]
    : undefined
  const displayResult = verifiedResult ?? (resultBadgeOverride ? {
    homeScore: fallbackResultScore?.home,
    awayScore: fallbackResultScore?.away,
    results: fallbackResults,
  } : null)

  const marketRows: ConceptCPrediction['markets'] = [
    ...(bttsPick ? [{
      id: 'BTTS',
      name: marketVisualName('BTTS', lang, marketNamesOverride),
      ariaName: marketAriaName('BTTS', lang, marketAriaNamesOverride),
      pick: bttsPick.prediction === 'Oui' ? ('oui' as const) : ('non' as const),
      prob: Math.max(0, Math.min(100, bttsPick.proba * 100)),
      probOther: Math.max(0, Math.min(100, (1 - bttsPick.proba) * 100)),
      otherLabel: bttsPick.prediction === 'Oui'
        ? (cardLabels.no ?? 'Non')
        : (cardLabels.yes ?? 'Oui'),
      odds: marketMainOdds(match, 'BTTS', bttsPick.prediction),
    }] : []),
    ...(over25Pick ? [{
      id: 'O2.5',
      name: marketVisualName('O2.5', lang, marketNamesOverride),
      ariaName: marketAriaName('O2.5', lang, marketAriaNamesOverride),
      pick: over25Pick.prediction === 'Oui' ? ('oui' as const) : ('non' as const),
      prob: Math.max(0, Math.min(100, over25Pick.proba * 100)),
      probOther: Math.max(0, Math.min(100, (1 - over25Pick.proba) * 100)),
      otherLabel: over25Pick.prediction === 'Oui'
        ? (cardLabels.no ?? 'Non')
        : (cardLabels.yes ?? 'Oui'),
      odds: marketMainOdds(match, 'O2.5', over25Pick.prediction),
    }] : []),
  ]
  const primaryMarketId = primaryMarket ?? (bttsPick ? 'BTTS' : over25Pick ? 'O2.5' : undefined)
  const orderedMarketRows = primaryMarketId === 'O2.5'
    ? [...marketRows].sort((a, b) => Number(b.id === 'O2.5') - Number(a.id === 'O2.5'))
    : marketRows
  const markedMarketRows = orderedMarketRows.map(row => ({ ...row, primary: row.id === primaryMarketId }))

  /* Données de la carte — exclusivement des champs de production réels. */
  const cc3Data: ConceptCPrediction = {
    id: match.key,
    league: match.league,
    kickoff: match.time || '--:--',
    dayLabel: effectiveNow > 0 ? (dayLabelFor(match.date, lang, effectiveNow) ?? undefined) : undefined,
    status: fine === 'live' ? 'live' : fine === 'finished' ? 'finished' : 'upcoming',
    home: match.home,
    away: match.away,
    markets: markedMarketRows,
    oddsLabel: oddsTiles.length > 0 ? (oddsHeadingOverride ?? (oddsProvider ? `${oddsProvider}` : undefined)) : undefined,
    odds: oddsTiles.length > 0 ? oddsTiles : undefined,
    homeScore: displayResult?.homeScore,
    awayScore: displayResult?.awayScore,
    homeForm: localizedForm(match.homeForm, lang),
    awayForm: localizedForm(match.awayForm, lang),
    results: displayResult?.results,
    matchUrl: matchPath,
  }

  const effectiveSelectedMarketId = markedMarketRows.some(row => row.id === selectedMarketId)
    ? selectedMarketId
    : primaryMarketId
  const handleCardClick = async (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    const marketButton = target.closest<HTMLElement>('[data-cc3-market]')
    if (marketButton?.dataset.cc3Market) {
      setSelectedMarketId(marketButton.dataset.cc3Market)
      setCopyState('idle')
      return
    }
    if (!target.closest('[data-cc3-action="copy"]')) return
    const row = markedMarketRows.find(item => item.id === effectiveSelectedMarketId) ?? markedMarketRows[0]
    if (!row) return
    const pickLabel = row.pick === 'oui'
      ? (cardLabels.yes ?? (lang === 'en' ? 'Yes' : lang === 'ar' ? 'نعم' : 'Oui'))
      : (cardLabels.no ?? (lang === 'en' ? 'No' : lang === 'ar' ? 'لا' : 'Non'))
    const text = localizedCopyText({
      match,
      marketId: row.id,
      marketName: row.ariaName ?? row.name.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''),
      pickLabel,
      probability: row.prob,
      odds: row.odds,
      oddsLabel: cardLabels.odds ?? (lang === 'en' ? 'Odds' : lang === 'ar' ? 'الأودز' : 'Cote'),
      matchPath,
      lang,
    })
    const copied = await copyTextToClipboard(text)
    setCopyState(copied ? 'success' : 'failed')
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2400)
  }

  // Lumière + inclinaison 3D qui suivent doucement le doigt ou la souris
  // (throttlé par rAF) : la carte vit sous la main du visiteur.
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100
    const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100
    if (reflectionFrame.current !== undefined) return
    reflectionFrame.current = window.requestAnimationFrame(() => {
      reflectionFrame.current = undefined
      el.style.setProperty('--mx', `${x.toFixed(1)}%`)
      el.style.setProperty('--my', `${y.toFixed(1)}%`)
      el.style.setProperty('--tilt-y', `${(((x - 50) / 50) * 3.2).toFixed(2)}deg`)
      el.style.setProperty('--tilt-x', `${(((50 - y) / 50) * 2.6).toFixed(2)}deg`)
      el.style.setProperty('--par-x', `${(((x - 50) / 50) * 5).toFixed(1)}px`)
      el.style.setProperty('--par-y', `${(((y - 50) / 50) * 4).toFixed(1)}px`)
    })
  }
  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--par-x', '0px')
    el.style.setProperty('--par-y', '0px')
    setPressed(false)
  }

  return (
    <div
      ref={cardWrapRef}
      className={`btx-rev btx-live${inView ? ' is-inview' : ''}${pressed ? ' is-pressed' : ''}`}
      onClick={handleCardClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={{ ['--d' as string]: `${Math.min(index, 8) * 40}ms`, opacity: dimmed ? 0.85 : undefined }}
    >
      <PredictionCardCompact
        data={cc3Data}
        labels={cardLabels}
        homeLogoSlot={match.homeLogo ? <span className="cc3-logoslot"><TeamLogo src={match.homeLogo} name={match.home} /></span> : undefined}
        awayLogoSlot={match.awayLogo ? <span className="cc3-logoslot"><TeamLogo src={match.awayLogo} name={match.away} /></span> : undefined}
        countdownLabel={countdownLabel}
        provenanceLabel={provenanceLabel}
        vipTeaserSlot={<VipMarketTeaser locale={lang} />}
        missingMarketSlot={otherMissingMarket
          ? (
            <div className="cc3-mmtile">
              <span className="cc3-mmtile-label">{MISSING_MARKET_LABEL[otherMissingMarket][lang]}</span>
              <MissingMarketVipLink locale={lang} market={otherMissingMarket} />
            </div>
          )
          : undefined}
        analysisPanel={analysisPanel}
        extraMarkets={buildExtraMarketRows(match.aiExtendedMarkets, match.home, match.away, lang, includeExtraMarketIcons)}
        showIdBadge={false}
        dataAttributes={dataAttributes}
        selectedMarketId={effectiveSelectedMarketId}
        copied={copyState === 'success'}
        copyFailed={copyState === 'failed'}
      />
    </div>
  )
}
