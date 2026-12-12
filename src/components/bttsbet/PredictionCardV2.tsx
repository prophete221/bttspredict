'use client'

/**
 * PredictionCardV2 — nouveau langage de carte de pronostics (cahier des
 * charges refonte artistique intégrale, §5).
 *
 * Structure nouvelle (pas un recoloriage) :
 *   en-tête (compétition + statut) → affiche (équipes + heure locale) →
 *   point focal (marché + sélection + barre de probabilité numérotée) →
 *   marché complémentaire → méta fraîcheur → accès détail discret.
 *
 * Honnêteté des données (§15) :
 *   - aucune probabilité, cote ou statistique inventée : si la donnée manque,
 *     le champ est masqué ou remplacé par un état neutre explicite ;
 *   - la cote n'est affichée que si elle vient d'une source réelle ;
 *   - l'analyse longue vit dans un panneau repliable, pas dans la carte.
 *
 * Accessibilité (§11) : cibles ≥ 44 px, focus visible, libellés explicites,
 * information jamais portée par la couleur seule (libellé + valeur).
 */

import type { ReactNode } from 'react'
import Link from 'next/link'
import TeamLogo from './TeamLogo'
import MissingMarketVipLink from './MissingMarketVipLink'
import VipMarketTeaser from './VipMarketTeaser'

export interface PredictionCardV2Pick {
  market: 'BTTS' | 'O2.5'
  prediction: 'Oui' | 'Non'
  proba: number
}

export interface PredictionCardV2ExtendedPick {
  selection: string
  line?: number | null
  probability: number
  reason?: string
  sample_size?: number
}
export interface PredictionCardV2ExtendedMarkets {
  team_goals?: { home?: Record<string, PredictionCardV2ExtendedPick>; away?: Record<string, PredictionCardV2ExtendedPick> }
  corners?: { home?: PredictionCardV2ExtendedPick; away?: PredictionCardV2ExtendedPick; total?: PredictionCardV2ExtendedPick }
  cards?: { home?: PredictionCardV2ExtendedPick; away?: PredictionCardV2ExtendedPick; total?: PredictionCardV2ExtendedPick }
  possible_scorers?: Array<{ name: string; team: string; goals_recent?: number; probability: number; lineup_confirmed?: boolean }>
  exact_score?: { score: string; probability: number; reason?: string; sample_size?: number }
}
export interface PredictionCardV2Props {
  home: string
  away: string
  homeLogo?: string
  awayLogo?: string
  league: string
  date: string
  time?: string
  status?: 'scheduled' | 'live' | 'finished'
  heroPick?: PredictionCardV2Pick | null
  otherPick?: PredictionCardV2Pick | null
  otherMissingMarket?: 'BTTS' | 'Over 2.5' | null
  extendedMarkets?: PredictionCardV2ExtendedMarkets | null
  showVipTeaser?: boolean
  odds?: { provider?: string; home?: number | null; draw?: number | null; away?: number | null; over25?: number | null } | null
  sourceLabel?: string
  observedMatches?: number | null
  countdown?: string | null
  analysis?: ReactNode | null
  keyFact?: ReactNode | null
  formSummary?: ReactNode | null
  detailsExtra?: ReactNode | null
  matchPath?: string | null
  lang: 'fr' | 'en' | 'ar'
  ariaLabel?: string
  dimmed?: boolean
  resultBadge?: { status: 'won' | 'lost' | 'verifying'; label: string; score?: string } | null
  dataAttributes?: { 'data-match'?: string; 'data-match-date'?: string; 'data-match-league'?: string }
}

function clampPct(p: number | undefined | null): number | null {
  if (p == null || !Number.isFinite(p)) return null
  return Math.min(100, Math.max(0, p * 100))
}

function fmtPctValue(p: number): string {
  return `${Math.round(p)} %`
}

export default function PredictionCardV2({
  home,
  away,
  homeLogo,
  awayLogo,
  league,
  date,
  time,
  status = 'scheduled',
  heroPick,
  otherPick,
  otherMissingMarket,
  extendedMarkets,
  showVipTeaser = false,
  odds,
  sourceLabel,
  observedMatches,
  countdown,
  analysis,
  keyFact,
  formSummary,
  detailsExtra,
  matchPath,
  lang,
  ariaLabel,
  dimmed,
  resultBadge,
  dataAttributes,
}: PredictionCardV2Props) {
  const L = lang === 'en'
    ? {
        main: 'Main pick', market: (m: 'BTTS' | 'O2.5') => (m === 'BTTS' ? 'BTTS — Both teams to score' : 'Over 2.5 goals'),
        est: 'estimated probability', odds: 'Odds', fixture: 'Fixture', upcoming: 'Upcoming', live: 'Live', finished: 'Finished',
        analysis: 'Analysis & data', hide: 'Hide', open: 'Match details', noProb: 'No probability published for this pick',
        noOdds: 'No market odds available', source: 'Source', recent: 'recent matches',
      }
    : lang === 'ar'
      ? {
          main: 'التنبؤ الرئيسي', market: (m: 'BTTS' | 'O2.5') => (m === 'BTTS' ? 'كلا الفريقين يسجلان' : 'أكثر من 2.5 هدف'),
          est: 'احتمال تقديري', odds: 'الأودز', fixture: 'المباراة', upcoming: 'قادمة', live: 'مباشر', finished: 'انتهت',
          analysis: 'التحليل والبيانات', hide: 'إخفاء', open: 'تفاصيل المباراة', noProb: 'لا يوجد احتمال منشور لهذا التوقع',
          noOdds: 'لا توجد أودز متاحة', source: 'المصدر', recent: 'مباريات حديثة',
        }
      : {
          main: 'Pronostic principal', market: (m: 'BTTS' | 'O2.5') => (m === 'BTTS' ? 'BTTS — Les deux équipes marquent' : 'Over 2.5 buts'),
          est: 'probabilité estimée', odds: 'Cotes', fixture: 'Affiche', upcoming: 'À venir', live: 'En direct', finished: 'Terminé',
          analysis: 'Analyse et données', hide: 'Masquer', open: 'Fiche du match', noProb: 'Aucune probabilité publiée pour cette sélection',
          noOdds: 'Aucune cote de marché disponible', source: 'Source', recent: 'matchs récents',
        }

  const statusChip = status === 'live'
    ? { cls: 'pcv2__status pcv2__status--live', label: L.live }
    : status === 'finished'
      ? { cls: 'pcv2__status pcv2__status--finished', label: L.finished }
      : { cls: 'pcv2__status', label: L.upcoming }

  // Résultat vérifié : couleur sémantique + libellé explicite (jamais la
  // couleur seule — §3.3/§11). Le score final reste un fait observé (§15).
  const resultChip = resultBadge
    ? { cls: `pcv2__status pcv2__status--result pcv2__status--${resultBadge.status}`, label: resultBadge.label }
    : null

  const heroPct = clampPct(heroPick?.proba)
  const otherPct = clampPct(otherPick?.proba)
  const hasOdds = !!(odds && (odds.home != null || odds.draw != null || odds.away != null || odds.over25 != null))
  const hasDetails = !!(analysis || keyFact || formSummary || detailsExtra)

  const marketDay = lang === 'en' ? 'Today' : lang === 'ar' ? 'اليوم' : 'Aujourd’hui'
  const marketTomorrow = lang === 'en' ? 'Tomorrow' : lang === 'ar' ? 'غداً' : 'Demain'
  let dayLabel: string | null = null
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const today = new Date()
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    const tomorrow = new Date(today.getTime() + 86400000)
    const tomorrowStr = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`
    if (date === todayStr) dayLabel = marketDay
    else if (date === tomorrowStr) dayLabel = marketTomorrow
  }

  const compactMarketRows: Array<{ key: string; icon: string; label: string; selection: string; probability?: number }> = []
  const validProbability = (value: unknown): value is number =>
    typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1
  for (const [side, team] of [['home', home], ['away', away]] as const) {
    const picks = extendedMarkets?.team_goals?.[side]
    if (!picks) continue
    for (const [key, pick] of Object.entries(picks)) {
      if (pick && validProbability(pick.probability)) {
        const line = pick.line ?? key.replace(/^over_/, '').replace('_', '.')
        compactMarketRows.push({ key: `goals-${side}-${key}`, icon: '⚽', label: team, selection: `${pick.selection} ${line}`, probability: pick.probability })
      }
    }
  }
  for (const market of ['corners', 'cards'] as const) {
    const icon = market === 'corners' ? '🚩' : '🟨'
    const label = market === 'corners'
      ? (lang === 'en' ? 'Corners' : lang === 'ar' ? 'الركنيات' : 'Corners')
      : (lang === 'en' ? 'Cards' : lang === 'ar' ? 'البطاقات' : 'Cartons')
    for (const side of ['home', 'away', 'total'] as const) {
      const pick = extendedMarkets?.[market]?.[side]
      if (pick && validProbability(pick.probability)) {
        const team = side === 'home' ? home : side === 'away' ? away : (lang === 'en' ? 'Match total' : lang === 'ar' ? 'إجمالي المباراة' : 'Total du match')
        compactMarketRows.push({ key: `${market}-${side}`, icon, label: `${label} · ${team}`, selection: `${pick.selection} ${pick.line ?? ''}`.trim(), probability: pick.probability })
      }
    }
  }
  const exact = extendedMarkets?.exact_score
  if (exact?.score && validProbability(exact.probability)) {
    compactMarketRows.push({ key: 'exact-score', icon: '🎯', label: lang === 'en' ? 'Exact score' : lang === 'ar' ? 'النتيجة الدقيقة' : 'Score exact', selection: exact.score, probability: exact.probability })
  }
  const scorer = (extendedMarkets?.possible_scorers || []).find(player => player?.name && player?.team && validProbability(player.probability))
  if (scorer) compactMarketRows.push({ key: 'scorer', icon: '🥅', label: lang === 'en' ? 'Possible scorer' : lang === 'ar' ? 'الهداف المحتمل' : 'Buteur possible', selection: scorer.name, probability: scorer.probability })

  const aria = ariaLabel ?? `${home} ${lang === 'ar' ? 'ضد' : 'vs'} ${away} — ${league}`

  return (
    <article
      className="pcv2"
      data-market={heroPick?.market ?? undefined}
      aria-label={aria}
      style={dimmed ? { opacity: 0.85 } : undefined}
      {...dataAttributes}
    >
      {/* ── En-tête : compétition + statut + résultat vérifié ── */}
      <header className="pcv2__head">
        <span className="pcv2__comp"><span className="pcv2__comp-icon" aria-hidden="true">🏆</span><span>{league}</span></span>
        <span className="pcv2__head-chips">
          {resultChip && (
            <span className={resultChip.cls}>
              <span className="pcv2__status-dot" aria-hidden="true" />
              {resultChip.label}
              {resultBadge?.score && <b className="pcv2__status-score">{resultBadge.score}</b>}
            </span>
          )}
          <span className={statusChip.cls}>
            <span className="pcv2__status-icon" aria-hidden="true">{status === 'live' ? '🔴' : status === 'finished' ? '✓' : '🗓️'}</span>
            <span className="pcv2__status-dot" aria-hidden="true" />
            {statusChip.label}
          </span>
        </span>
      </header>

      {/* ── Affiche ── */}
      <div className="pcv2__fixture">
        <div className="pcv2__team">
          <TeamLogo src={homeLogo} name={home} />
          <span className="pcv2__team-name">{home}</span>
        </div>
        <div className="pcv2__kick">
          {resultBadge?.score ? (
            <span className="pcv2__score">{resultBadge.score}</span>
          ) : (
            <span className="pcv2__kick-time">{time || '--:--'}</span>
          )}
          {dayLabel && <span className="pcv2__kick-day">{dayLabel}</span>}
          <span className="pcv2__vs" aria-hidden="true">VS</span>
        </div>
        <div className="pcv2__team">
          <TeamLogo src={awayLogo} name={away} />
          <span className="pcv2__team-name">{away}</span>
        </div>
      </div>

      {countdown && (
        <p className="pcv2__kick-day" style={{ textAlign: 'center', margin: '0 0 6px' }} role="status">{countdown}</p>
      )}

      {/* ── Deux marchés principaux présentés à égalité ── */}
      <div className={heroPick && otherPick ? "pcv2__market-pair" : undefined}>
      {/* ── Marché BTTS / Over 2.5 ── */}
      <div className="pcv2__focus">
        <div className="pcv2__focus-row">
          <span className="pcv2__market">
            <svg className="pcv2__market-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              {heroPick?.market === 'O2.5'
                ? <><circle cx="12" cy="12" r="9" /><path d="M8 14h8M8 10h8" /></>
                : <><path d="M5 12c2.5-4 4.5-4 7 0s4.5 4 7 0" /><path d="M12 5v14" /></>}
            </svg>
            {heroPick ? L.market(heroPick.market) : L.main}
          </span>
          {heroPick && (
            <strong className="pcv2__selection" data-prediction={heroPick.prediction === 'Oui' ? 'yes' : 'no'}>
              {heroPick.prediction === 'Oui'
                ? (lang === 'en' ? 'Yes' : lang === 'ar' ? 'نعم' : 'Oui')
                : (lang === 'en' ? 'No' : lang === 'ar' ? 'لا' : 'Non')}
            </strong>
          )}
        </div>

        {heroPct != null ? (
          <div className="pcv2__prob">
            <div className="pcv2__prob-head">
              <span className="pcv2__prob-label">{L.est}</span>
              <span className="pcv2__probval" role="img" aria-label={`${fmtPctValue(heroPct)} — ${L.est}`}>{fmtPctValue(heroPct)}</span>
            </div>
            <div className="pcv2__probbar" aria-hidden="true">
              <div className="pcv2__probbar-fill" style={{ width: `${heroPct}%` }} />
            </div>
          </div>
        ) : heroPick ? (
          <p className="pcv2__prob-missing">{L.noProb}</p>
        ) : null}
      </div>

      {/* ── Marché complémentaire (tuile) — ou fallback VIP si absent ── */}
      {otherPick ? (
        <div className="pcv2__tiles">
          <div className="pcv2__tile" data-market={otherPick.market}>
            <div className="pcv2__tile-k">
              <span className="pcv2__tile-market-label"><span aria-hidden="true">{otherPick.market === 'BTTS' ? '⚽' : '🎯'}</span>{L.market(otherPick.market)}</span>
              <span data-prediction={otherPick.prediction === 'Oui' ? 'yes' : 'no'}>
                {otherPick.prediction === 'Oui' ? (lang === 'en' ? 'Yes' : lang === 'ar' ? 'نعم' : 'Oui') : (lang === 'en' ? 'No' : lang === 'ar' ? 'لا' : 'Non')}
              </span>
            </div>
            {otherPct != null ? (
              <>
                <div className="pcv2__tile-v" role="img" aria-label={`${fmtPctValue(otherPct)} — ${L.market(otherPick.market)}`}>{fmtPctValue(otherPct)}</div>
                <div className="pcv2__tilebar" aria-hidden="true"><div className="pcv2__tilebar-fill" style={{ width: `${otherPct}%` }} /></div>
              </>
            ) : (
              <div className="pcv2__tile-v" style={{ color: 'var(--at-text-3)', fontWeight: 500 }}>—</div>
            )}
          </div>
        </div>
      ) : otherMissingMarket ? (
        <div className="pcv2__tiles">
          <div className="pcv2__tile" data-market={otherMissingMarket === 'BTTS' ? 'BTTS' : 'O2.5'}>
            <div className="pcv2__tile-k"><span className="pcv2__tile-market-label"><span aria-hidden="true">{otherMissingMarket === 'BTTS' ? '⚽' : '🎯'}</span>{L.market(otherMissingMarket === 'BTTS' ? 'BTTS' : 'O2.5')}</span></div>
            <MissingMarketVipLink locale={lang} market={otherMissingMarket} />
          </div>
        </div>
      ) : null}
      </div>

      {compactMarketRows.length > 0 && (
        <div className="pcv2__market-strip" aria-label={lang === 'en' ? 'Additional match markets' : lang === 'ar' ? 'أسواق إضافية للمباراة' : 'Marchés complémentaires du match'}>
          {compactMarketRows.slice(0, 4).map(row => (
            <div className="pcv2__market-chip" key={row.key}>
              <span className="pcv2__market-chip-label"><span aria-hidden="true">{row.icon}</span>{row.label}</span>
              <strong>{row.selection}</strong>
              {row.probability != null && <span className="pcv2__market-chip-prob">{Math.round(row.probability * 100)}%</span>}
            </div>
          ))}
        </div>
      )}
      {/* Verified market odds are visible in the card, only when a source publishes them. */}
      {hasOdds && odds && (
        <div className="pcv2__odds-strip" aria-label={L.odds} dir="ltr">
          <span className="pcv2__odds-title"><span aria-hidden="true">📊</span> {L.odds}</span>
          {odds.home != null && <span className="pcv2__odds-value"><small>1</small><b>{odds.home}</b></span>}
          {odds.draw != null && <span className="pcv2__odds-value"><small>N</small><b>{odds.draw}</b></span>}
          {odds.away != null && <span className="pcv2__odds-value"><small>2</small><b>{odds.away}</b></span>}
          {odds.over25 != null && <span className="pcv2__odds-value pcv2__odds-value--over"><small>O2.5</small><b>{odds.over25}</b></span>}
          {(odds.provider || sourceLabel) && <span className="pcv2__odds-source">{odds.provider || sourceLabel}</span>}
        </div>
      )}
      {showVipTeaser && <div className="pcv2__vip-slot"><VipMarketTeaser locale={lang} /></div>}

      {/* ── Détails maîtrisés : analyse, forme, cotes réelles ── */}
      {hasDetails && (
        <details className="pcv2__details">
          <summary>
            <span>{L.analysis}</span>
            <svg className="pcv2__details-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <div className="pcv2__details-body">
            {keyFact && <p><strong>{keyFact}</strong></p>}
            {formSummary && <p>{formSummary}</p>}
            {analysis && <p>{analysis}</p>}
            {detailsExtra}

          </div>
        </details>
      )}

      {/* ── Méta : fraîcheur + accès détail discret ── */}
      <footer className="pcv2__meta">
        <span className="pcv2__fresh" dir="ltr">
          {(sourceLabel || observedMatches != null) && (
            <>
              {sourceLabel && <span>{`${L.source} ${sourceLabel}`}</span>}
              {sourceLabel && observedMatches != null && <span aria-hidden="true">·</span>}
              {observedMatches != null && <span>{`${observedMatches} ${L.recent}`}</span>}
            </>
          )}
        </span>
        {matchPath && (
          <div className="pcv2__actions">
            <Link href={matchPath} className="pcv2__more pcv2__action pcv2__action--details" aria-label={`${L.open} — ${home} ${lang === 'ar' ? 'ضد' : 'vs'} ${away}`}>
              <span aria-hidden="true">⚽</span>
              <span>{L.open}</span>
            </Link>
            <Link href={lang === 'fr' ? '/vip' : `/${lang}/vip`} className="pcv2__action pcv2__action--vip">
              <span aria-hidden="true">👑</span>
              <span>VIP</span>
            </Link>
          </div>
        )}
      </footer>
    </article>
  )
}
