'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import PremiumIcon from './PremiumIcon'

interface MatchAnalyticsChartsProps {
  bttsProb?: number
  over25Prob?: number
  lang?: 'fr' | 'en' | 'ar'
}

type MarketId = 'btts' | 'over'

function percent(value?: number): number | null {
  if (value == null || !Number.isFinite(value) || value < 0 || value > 1) return null
  return value * 100
}

/**
 * Les probabilités du match, à toucher.
 *
 * Seules les deux probabilités déjà publiées sont utilisées : la jauge, la
 * courbe de comparaison et le compteur animé ne font que les présenter.
 * Aucune valeur n'est recalculée ni inventée.
 */
export default function MatchAnalyticsCharts(props: MatchAnalyticsChartsProps) {
  const lang = props.lang ?? 'fr'
  const labels = lang === 'en'
    ? {
        title: 'How likely is each pick?',
        hint: 'Tap a market — the gauge follows your choice.',
        btts: 'BTTS',
        bttsSub: 'Both teams to score',
        over: 'Over 2.5',
        overSub: 'At least 3 goals in the match',
        yes: 'Yes',
        no: 'No',
        chance: 'chance',
        compare: 'The two markets side by side',
        note: 'These are the probabilities published with the picks. They help you weigh the risk — they never guarantee a result.',
        aria: 'Interactive gauge of the published BTTS and Over 2.5 probabilities',
      }
    : lang === 'ar'
      ? {
          title: 'ما احتمال كل اختيار؟',
          hint: 'المس سوقاً وسيتحرك المؤشر مع اختيارك.',
          btts: 'BTTS',
          bttsSub: 'كلا الفريقين يسجلان',
          over: 'Over 2.5',
          overSub: 'ثلاثة أهداف على الأقل في المباراة',
          yes: 'نعم',
          no: 'لا',
          chance: 'احتمال',
          compare: 'السوقان جنباً إلى جنب',
          note: 'هذه هي الاحتمالات المنشورة مع الاختيارات. تساعدك على تقدير المخاطرة ولا تضمن أي نتيجة.',
          aria: 'مؤشر تفاعلي لاحتمالي BTTS وOver 2.5 المنشورين',
        }
      : {
          title: 'Quelles sont les chances de chaque pronostic ?',
          hint: 'Touche un marché : la jauge suit ton choix.',
          btts: 'BTTS',
          bttsSub: 'Les deux équipes marquent',
          over: 'Over 2,5',
          overSub: 'Au moins 3 buts dans le match',
          yes: 'Oui',
          no: 'Non',
          chance: 'de chances',
          compare: 'Les deux marchés côte à côte',
          note: 'Ce sont les probabilités publiées avec les pronostics. Elles aident à mesurer le risque, elles ne garantissent jamais un résultat.',
          aria: 'Jauge interactive des probabilités BTTS et Over 2,5 publiées',
        }

  const markets = useMemo(() => ([
    { id: 'btts' as MarketId, name: labels.btts, sub: labels.bttsSub, value: percent(props.bttsProb) },
    { id: 'over' as MarketId, name: labels.over, sub: labels.overSub, value: percent(props.over25Prob) },
  ].filter(market => market.value != null) as Array<{ id: MarketId; name: string; sub: string; value: number }>),
  [labels.btts, labels.bttsSub, labels.over, labels.overSub, props.bttsProb, props.over25Prob])

  const [selectedId, setSelectedId] = useState<MarketId>('btts')
  const selected = markets.find(market => market.id === selectedId) ?? markets[0]

  // Compteur doux : le pourcentage glisse vers la valeur publiée du marché
  // choisi, sans clignoter. Respecte prefers-reduced-motion.
  const [shown, setShown] = useState(0)
  const shownRef = useRef(0)
  useEffect(() => {
    if (!selected) return
    const target = selected.value
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = reduced ? target : shownRef.current
    const start = performance.now()
    const duration = reduced ? 0 : 900
    let frame = 0
    const tick = (now: number) => {
      const t = duration === 0 ? 1 : Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const value = from + (target - from) * eased
      shownRef.current = value
      setShown(value)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [selected])

  if (!selected) return null

  const localeTag = lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar-EG-u-nu-latn' : 'fr-FR'
  const format = (value: number) => new Intl.NumberFormat(localeTag, {
    style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1,
  }).format(value / 100)

  // Jauge demi-cercle : longueur d'arc proportionnelle à la probabilité.
  const arcLength = 251.33
  const arcOffset = arcLength * (1 - Math.min(100, Math.max(0, shown)) / 100)

  // Courbe de comparaison : relie uniquement les deux probabilités publiées.
  const points = markets.map((market, index) => {
    const x = markets.length === 1 ? 320 : 90 + index * 460
    const y = 168 - (Math.min(100, Math.max(0, market.value)) / 100) * 128
    return { ...market, x, y }
  })
  const line = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x} ${point.y}`).join(' ')
  const area = `${line} L${points[points.length - 1].x} 176 L${points[0].x} 176 Z`

  return (
    <section className="match-live" aria-labelledby="match-analytics-title">
      <div className="match-live__head">
        <h2 id="match-analytics-title" className="match-live__title">{labels.title}</h2>
        <p className="match-live__hint">{labels.hint}</p>
      </div>

      <div className="match-live__markets" role="group" aria-label={labels.aria}>
        {markets.map(market => (
          <button
            key={market.id}
            type="button"
            aria-pressed={selected.id === market.id}
            className={`match-live__market${selected.id === market.id ? ' is-active' : ''}`}
            onClick={() => setSelectedId(market.id)}
          >
            <span className="match-live__market-name"><PremiumIcon name="ball" size={14} /> {market.name}</span>
            <span className="match-live__market-sub">{market.sub}</span>
            <span className="match-live__market-value">{format(market.value)}</span>
          </button>
        ))}
      </div>

      <div className="match-live__gauge" role="img" aria-label={`${selected.name} : ${format(selected.value)} ${labels.chance}`}>
        <svg viewBox="0 0 200 112" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="match-live-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8fc3e8" />
              <stop offset="55%" stopColor="#c3c6dd" />
              <stop offset="100%" stopColor="#e8cf9a" />
            </linearGradient>
          </defs>
          <path className="match-live__arc-track" d="M20 100 A80 80 0 0 1 180 100" />
          <path
            className="match-live__arc-value"
            d="M20 100 A80 80 0 0 1 180 100"
            pathLength={arcLength}
            strokeDasharray={arcLength}
            strokeDashoffset={arcOffset}
          />
        </svg>
        <div className="match-live__gauge-center">
          <strong>{format(shown)}</strong>
          <span>{selected.name} · {labels.chance}</span>
        </div>
      </div>

      <div className="match-live__split" aria-hidden="true">
        <span className="match-live__split-yes" style={{ width: `${Math.min(100, Math.max(0, shown))}%` }}>
          {labels.yes} {format(shown)}
        </span>
        <span className="match-live__split-no">
          {labels.no} {format(100 - shown)}
        </span>
      </div>

      {points.length > 1 && (
        <figure className="match-live__compare">
          <figcaption>{labels.compare}</figcaption>
          <svg viewBox="0 0 640 196" role="img" aria-label={markets.map(market => `${market.name} ${format(market.value)}`).join(' · ')}>
            <defs>
              <linearGradient id="match-live-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8fc3e8" />
                <stop offset="100%" stopColor="#c3c6dd" />
              </linearGradient>
              <linearGradient id="match-live-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(143,195,232,.26)" />
                <stop offset="100%" stopColor="rgba(143,195,232,0)" />
              </linearGradient>
            </defs>
            {[40, 104, 168].map(y => (
              <line key={y} className="match-live__grid" x1="24" x2="616" y1={y} y2={y} />
            ))}
            <path className="match-live__area" d={area} />
            <path className="match-live__line" d={line} pathLength={100} />
            {points.map(point => (
              <g key={point.id}>
                <circle
                  className={`match-live__dot${selected.id === point.id ? ' is-active' : ''}`}
                  cx={point.x}
                  cy={point.y}
                  r={selected.id === point.id ? 9 : 7}
                >
                  <title>{point.name} : {format(point.value)}</title>
                </circle>
                <text className="match-live__point-label" x={point.x} y={Math.max(18, point.y - 18)} textAnchor="middle">
                  {format(point.value)}
                </text>
                <text className="match-live__point-name" x={point.x} y="192" textAnchor="middle">
                  {point.name}
                </text>
              </g>
            ))}
          </svg>
        </figure>
      )}

      <p className="match-live__note">{labels.note}</p>
    </section>
  )
}
