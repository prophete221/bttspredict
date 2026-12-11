'use client'

import { useEffect, useState } from 'react'
import { useScrollAnimation } from '@/hooks/useAnimations'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { generateMatchSlug } from '@/lib/match-slug'
import AnimatedTitle from './HeroWordmark'
import MovingGradientButton from './MovingGradientButton'
import { getDakarDayDiff, hasDakarKickoffPassed } from '@/lib/dakar-date'

/**
 * Hero v4 — « signal terminal » premium.
 *
 * Colonne gauche : eyebrow, H1 (accents dégradés), texte, 2 CTA internes,
 * puis bandeau défilant des grands clubs européens suivis (décoratif,
 * logos locaux, défilement infini, pause au survol, désactivable via
 * prefers-reduced-motion).
 * Colonne droite : carte « Signal en vedette » — un match à venir du flux
 * predictions.json, avec uniquement les marchés publics suivis (BTTS et Over 2.5).
 * sans aucune statistique inventée. Fallback si flux vide : pipeline
 * de traitement factuel (4 étapes de la méthode).
 * La carte « Centre de transparence » est supprimée (décision produit).
 * Aucun pourcentage de réussite affiché ici.
 */

/**
 * Logos des grands clubs suivis — fichiers locaux (public/logos/clubs/),
 * téléchargés depuis la même source ESPN que les logos d'équipes des matchs.
 * Purement décoratif : aucun club n'endosse ce site.
 */
const CLUB_LOGOS = [
  'real-madrid', 'barcelona', 'manchester-united', 'liverpool', 'bayern',
  'psg', 'chelsea', 'manchester-city', 'arsenal', 'juventus', 'ac-milan',
  'inter', 'dortmund', 'atletico', 'tottenham',
] as const

interface MarketPick {
  type: string
  prediction: string
  confidence?: number
  odds?: number
  coteProposee?: number
}

interface FeedItem {
  match: string
  home: string
  away: string
  league: string
  date: string
  time: string
  homeLogo?: string
  awayLogo?: string
  confidence?: number
  reliabilityScore?: number
  predictions?: MarketPick[]
  type?: string
  prediction?: string
}

/** Écart en jours métier à Dakar entre la date du match et aujourd'hui. */
function dayDiff(dateStr: string): number {
  return getDakarDayDiff(dateStr)
}

function formatDay(dateStr: string, lang: Locale): string {
  try {
    const loc = lang === 'en' ? 'en-GB' : lang === 'ar' ? 'ar' : 'fr-FR'
    const d = new Date(dateStr + 'T12:00:00Z')
    return new Intl.DateTimeFormat(loc, { weekday: 'short', day: '2-digit', month: 'short', timeZone: 'Africa/Dakar' }).format(d)
  } catch { return dateStr }
}

/** Richesse de données réelles d'un match — sert à choisir la vedette. */
function isTrackedMarket(type: string): boolean {
  const market = type.toLowerCase().replace(/[^a-z0-9.]/g, '')
  return market.includes('btts') || market.includes('bothteamstoscore') || market.includes('over2.5') || market.includes('over25')
}

function publicPicks(match: FeedItem): MarketPick[] {
  const candidates = match.predictions?.length
    ? match.predictions
    : match.type ? [{ type: match.type, prediction: match.prediction || '', confidence: match.confidence }] : []
  return candidates.filter((pick) => isTrackedMarket(pick.type)).slice(0, 2)
}

function dataRichness(m: FeedItem): number {
  return publicPicks(m).length * 8 + (m.reliabilityScore !== undefined ? 1 : 0)
}

function isBttsMarket(type: string): boolean {
  const market = type.toLowerCase().replace(/[^a-z0-9.]/g, '')
  return market.includes('btts') || market.includes('bothteamstoscore')
}

function isOver25Market(type: string): boolean {
  const market = type.toLowerCase().replace(/[^a-z0-9.]/g, '')
  return market.includes('over2.5') || market.includes('over25') || market.includes('o2.5') || market.includes('o25')
}

function formatOdds(pick?: MarketPick): string | null {
  const value = pick?.odds ?? pick?.coteProposee
  return typeof value === 'number' && Number.isFinite(value) && value > 1
    ? value.toFixed(2)
    : null
}

function plainTitle(text: string) {
  return text.replace(/[\[\]]/g, '')
}

function accentOf(text: string) {
  const m = text.match(/\[(.+?)\]/)
  return m ? m[1] : undefined
}

export default function Hero({ initialLocale }: { initialLocale?: Locale } = {}) {
  const [sectionRef] = useScrollAnimation(0.05)
  const { lang: detectedLang } = useLanguage()
  const lang = initialLocale ?? detectedLang
  const t = translationsFor(lang)

  const [featuredMatches, setFeaturedMatches] = useState<FeedItem[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch('/predictions.json')
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
      .then(pred => {
        if (cancelled) return
        const raw: FeedItem[] = Array.isArray(pred?.free)
          ? pred.free
          : Array.isArray(pred?.predictions) ? pred.predictions : []
        // Signal en vedette : prochain match à venir avec les données les plus riches
        const upcoming = raw
          .filter(m => !hasDakarKickoffPassed(m.date, m.time) && publicPicks(m).length > 0)
          .sort((a, b) => dataRichness(b) - dataRichness(a))
        setFeaturedMatches(upcoming.slice(0, 6))
        setReady(true)
      })
    return () => { cancelled = true }
  }, [])

  const m = featuredMatches[0] ?? null
  const diff = m ? dayDiff(m.date) : 999
  const dayLabel = !m
    ? ''
    : diff === 0 ? t.home2.mcToday : diff === 1 ? t.home2.mcTomorrow : formatDay(m.date, lang)

  const pickWord = (word: string) =>
    word === 'Oui' ? t.predictions.bttsYes : word === 'Non' ? t.predictions.bttsNo : word

  const liveHref = m && m.home && m.away && m.date
    ? localizedPath(`/match/${generateMatchSlug(m.home, m.away, m.date)}`, lang)
    : ''



  return (
    <section ref={sectionRef} className="hp-hero hp-hero--refonte relative overflow-hidden">
      {/* Ambiance : halos lumineux + grille fine (décoratif) */}
      <div className="hp-hero__glow hp-hero__glow--a" aria-hidden="true" />
      <div className="hp-hero__glow hp-hero__glow--b" aria-hidden="true" />
      <div className="hp-hero__gridbg" aria-hidden="true" />

      <div className="hp-hero__inner relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="hp-hero__grid">
          {/* ═══ Colonne message ═══ */}
          <div className="hp-hero__copy">
            {/* Bandeau défilant — grands clubs suivis (décoratif, logos locaux) */}
            <div className="hp-clubs" aria-hidden="true">
              <div className="hp-clubs__track">
                {[0, 1].map(copy => (
                  <div className="hp-clubs__group" key={copy}>
                    {CLUB_LOGOS.map(slug => (
                      <img
                        key={`${copy}-${slug}`}
                        src={`/logos/clubs/${slug}.png`}
                        alt=""
                        width={500}
                        height={500}
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <h1 className="hp-hero__title">
              <AnimatedTitle
                text={plainTitle(t.home2.heroTitle1)}
                accent={accentOf(t.home2.heroTitle1)}
              />
              <AnimatedTitle
                text={plainTitle(t.home2.heroTitle2)}
                accent={accentOf(t.home2.heroTitle2)}
                className="hp-hero__title-line2"
              />
            </h1>

            <p className="hp-hero__text">{t.home2.heroText}</p>

            <div className="hp-hero__cta-zone">
              <MovingGradientButton
                href="#matchs"
                dataCta="hero-open-matchs"
                colors={{ fill: '#F4F6FB', hoverFill: '#FFFFFF', textColor: '#0A1017', hoverTextColor: '#05070B' }}
              >
                {t.home2.heroCtaPrimary}
                
              </MovingGradientButton>
              <div className="hp-hero__history-actions">
                <a href={localizedPath('/historique', lang)} data-cta="hero-history" className="hp-btn-ghost">{t.home2.heroCtaSecondary}</a>
                <a href={`${localizedPath('/vip', lang === 'ar' ? 'en' : lang)}#historique-vip`} data-cta="hero-vip-history" className="hp-btn-vip-history" aria-label={lang === 'en' ? 'View VIP prediction history' : lang === 'ar' ? 'عرض سجل توقعات VIP' : 'Consulter l’historique des pronostics VIP'}>
                  <span className="hp-btn-vip-history__spark" aria-hidden="true">✦</span>
                  {lang === 'en' ? 'VIP history' : lang === 'ar' ? 'سجل VIP' : 'Historique VIP'}
                  <span className="hp-btn-vip-history__tag" aria-hidden="true">VIP</span>
                </a>
              </div>
            </div>

            <ul className="hp-hero__trust" aria-label={lang === 'en' ? 'Platform signals' : lang === 'ar' ? 'إشارات المنصة' : 'Signaux plateforme'}>
              <li>
                <span className="hp-hero__trust-k">{lang === 'en' ? 'Markets' : lang === 'ar' ? 'الأسواق' : 'Marchés'}</span>
                <span className="hp-hero__trust-v">BTTS · O2.5</span>
              </li>
              <li>
                <span className="hp-hero__trust-k">{lang === 'en' ? 'Method' : lang === 'ar' ? 'المنهج' : 'Méthode'}</span>
                <span
                  className="hp-hero__trust-v"
                  title={lang === 'en' ? 'Picks are published, then their results are checked in the public verified history.' : lang === 'ar' ? 'تُنشر الاختيارات ثم تُقارن نتائجها في السجل العام الموثق.' : 'Les sélections sont publiées, puis leurs résultats sont vérifiés dans l’historique public.'}
                >
                  {lang === 'en' ? 'Verified public history' : lang === 'ar' ? 'سجل عام موثق' : 'Historique public vérifié'}
                </span>
              </li>
              <li>
                <span className="hp-hero__trust-k">{lang === 'en' ? 'Timezone' : lang === 'ar' ? 'التوقيت' : 'Fuseau'}</span>
                <span className="hp-hero__trust-v">GMT</span>
              </li>
            </ul>

          </div>


        </div>
        <div className="hp-signal-ticker" aria-label={lang === 'en' ? 'Featured match signals' : lang === 'ar' ? 'إشارات المباريات' : 'Signaux des matchs'}>
          {ready && m ? (
            <div className="hp-signal-ticker__viewport">
              <div className="hp-signal-ticker__track">
                {[0, 1].map(copy => (
                  <div className="hp-signal-ticker__group" key={copy} aria-hidden={copy === 1}>
                    {featuredMatches.map(signal => {
                      const signalPicks = publicPicks(signal)
                      const signalDiff = dayDiff(signal.date)
                      const signalDayLabel = signalDiff === 0 ? t.home2.mcToday : signalDiff === 1 ? t.home2.mcTomorrow : formatDay(signal.date, lang)
                      const signalHref = signal.home && signal.away && signal.date
                        ? localizedPath(`/match/${generateMatchSlug(signal.home, signal.away, signal.date)}`, lang)
                        : ''
                      const markets = [
                        { key: 'btts', label: 'BTTS', pick: signalPicks.find(p => isBttsMarket(p.type)) },
                        { key: 'over25', label: 'Over 2.5', pick: signalPicks.find(p => isOver25Market(p.type)) },
                      ]
                      return (
                        <div className="hp-signal-ticker__item" key={`${signal.date}-${signal.home}-${signal.away}`}>
                          <span className="hp-signal-ticker__live"><i />SIGNAL</span>
                          <span className="hp-signal-ticker__league">{signal.league}</span>
                          <span className="hp-signal-ticker__match">{signal.home} <b>VS</b> {signal.away}</span>
                          <span className="hp-signal-ticker__time">{signal.time} GMT · {signalDayLabel}</span>
                          {markets.map(({ key, label, pick }) => (
                            <span className={`hp-signal-ticker__market hp-signal-ticker__market--${key}`} key={key}>
                              <b>{label}</b>{pick ? pickWord(pick.prediction) : (lang === 'en' ? 'Not published' : lang === 'ar' ? 'غير منشور' : 'Non publié')}
                              {formatOdds(pick) ? <small>{formatOdds(pick)}</small> : null}
                            </span>
                          ))}
                          {signalHref && <a href={signalHref} tabIndex={copy === 1 ? -1 : undefined}>{lang === 'en' ? 'Analysis' : lang === 'ar' ? 'التحليل' : 'Analyse'}</a>}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          ) : <div className="hp-signal-ticker__empty" role="status">{lang === 'en' ? 'Match signals are being prepared' : lang === 'ar' ? 'جارٍ إعداد إشارات المباريات' : 'Les signaux des matchs sont en préparation'}</div>}
        </div>
      </div>
    </section>
  )
}
