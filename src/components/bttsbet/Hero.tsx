'use client'

import { useEffect, useState } from 'react'
import { useScrollAnimation } from '@/hooks/useAnimations'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import { generateMatchSlug } from '@/lib/match-slug'
import AnimatedTitle from './HeroWordmark'
import MovingGradientButton from './MovingGradientButton'
import BookmakerCardLinks from './BookmakerCardLinks'
import HeroHologram from './HeroHologram'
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

  const [featured, setFeatured] = useState<FeedItem | null>(null)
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
        setFeatured(upcoming[0] || null)
        setReady(true)
      })
    return () => { cancelled = true }
  }, [])

  const m = featured
  const diff = m ? dayDiff(m.date) : 999
  const dayLabel = !m
    ? ''
    : diff === 0 ? t.home2.mcToday : diff === 1 ? t.home2.mcTomorrow : formatDay(m.date, lang)

  const picks: MarketPick[] = m ? publicPicks(m) : []
  const featuredMarkets = [
    { key: 'btts', label: 'BTTS', pick: picks.find(p => isBttsMarket(p.type)) },
    { key: 'over25', label: 'Over 2.5', pick: picks.find(p => isOver25Market(p.type)) },
  ]

  const pickWord = (word: string) =>
    word === 'Oui' ? t.predictions.bttsYes : word === 'Non' ? t.predictions.bttsNo : word

  const liveHref = m && m.home && m.away && m.date
    ? localizedPath(`/match/${generateMatchSlug(m.home, m.away, m.date)}`, lang)
    : ''

  const pipeline = [
    { n: '01', title: t.home2.met1T },
    { n: '02', title: t.home2.met2T },
    { n: '03', title: t.home2.met3T },
    { n: '04', title: t.home2.met4T },
  ]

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
              <a href={localizedPath('/historique', lang)} data-cta="hero-history" className="hp-btn-ghost">
                {t.home2.heroCtaSecondary}
              </a>
              <a
                href={`${localizedPath('/vip', lang === 'ar' ? 'en' : lang)}#historique-vip`}
                data-cta="hero-vip-history"
                className="hp-btn-vip-history"
                aria-label={lang === 'en' ? 'View VIP prediction history' : lang === 'ar' ? 'عرض سجل توقعات VIP' : 'Consulter l’historique des pronostics VIP'}
              >
                <span className="hp-btn-vip-history__spark" aria-hidden="true">✦</span>
                {lang === 'en' ? 'VIP history' : lang === 'ar' ? 'سجل VIP' : 'Historique VIP'}
                <span className="hp-btn-vip-history__tag" aria-hidden="true">VIP</span>
              </a>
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

          {/* ═══ Carte « Signal en vedette » — vraies données du flux ═══ */}
          <aside className="hp-live-zone" aria-label={t.home2.heroLiveEyebrow}>
            <div className="hp-live-halo" aria-hidden="true" />
            <article className="hp-live">
              <header className="hp-live__head">
                <p className="hp-live__eyebrow">
                  <span className="hp-live__pulse" aria-hidden="true" />
                  {t.home2.heroLiveEyebrow}
                </p>
                <span className="hp-live__badge">{t.home2.heroLiveBadge}</span>
              </header>

              {!ready ? (
                <div className="hp-live__skeleton" aria-hidden="true" />
              ) : m ? (
                <>
                  <div className="hp-live__meta">
                    <span className="hp-live__league">{m.league}</span>
                    <span className="hp-live__when">
                      <time dateTime={`${m.date}T${m.time || '00:00'}:00Z`}>{m.time}</time>
                      <small>{t.home2.mcTz}</small>
                      <em>{dayLabel}</em>
                    </span>
                  </div>

                  <div className="hp-live__teams">
                    <div className="hp-live__team">
                      {m.homeLogo && <img src={m.homeLogo} alt="" width={30} height={30} loading="lazy" />}
                      <span>{m.home}</span>
                    </div>
                    <div className="hp-live__sep" aria-hidden="true"><i>VS</i></div>
                    <div className="hp-live__team">
                      {m.awayLogo && <img src={m.awayLogo} alt="" width={30} height={30} loading="lazy" />}
                      <span>{m.away}</span>
                    </div>
                  </div>

                  <div className="hp-live__markets" aria-label={lang === 'en' ? 'Featured markets' : lang === 'ar' ? 'الأسواق المعروضة' : 'Marchés présentés'}>
                    {featuredMarkets.map(({ key, label, pick }) => {
                      const odds = formatOdds(pick)
                      return (
                        <div key={key} className={`hp-live__market-card hp-live__market-card--${key}`}>
                          <span className="hp-live__market-label">{label}</span>
                          <strong>{pick ? pickWord(pick.prediction) : (lang === 'en' ? 'Not published' : lang === 'ar' ? 'غير منشور' : 'Non publié')}</strong>
                          <small>{odds ? `Cote ${odds}` : (lang === 'en' ? 'Odds unavailable' : lang === 'ar' ? 'السعر غير متاح' : 'Cote non fournie')}</small>
                        </div>
                      )
                    })}
                  </div>

                  <div className="hp-live__vip-slot">
                    <div>
                      <span className="hp-live__vip-label">{lang === 'en' ? 'VIP selection' : lang === 'ar' ? 'اختيار VIP' : 'Sélection VIP'}</span>
                      <strong>{lang === 'en' ? 'Members only' : lang === 'ar' ? 'للأعضاء فقط' : 'Réservée aux membres'}</strong>
                    </div>
                    <a href={localizedPath('/vip', lang === 'ar' ? 'en' : lang)} aria-label={lang === 'en' ? 'Access VIP membership' : lang === 'ar' ? 'الدخول إلى VIP' : 'Accéder à l’espace VIP'}>🔒 {lang === 'en' ? 'Access VIP' : lang === 'ar' ? 'دخول VIP' : 'Accéder au VIP'}</a>
                  </div>

                  {picks.length > 0 && (
                    <div className="hp-live__bookmakers">
                      <BookmakerCardLinks locale={lang} placement="hero-featured-match" />
                    </div>
                  )}

                  <footer className="hp-live__foot">
                    <span className="hp-live__pub">
                      <span className="hp-status-dot" aria-hidden="true" />
                      {lang === 'en' ? 'Public selection' : lang === 'ar' ? 'اختيار عام' : 'Sélection publique'}
                    </span>
                    {liveHref && (
                      <a href={liveHref} className="hp-live__open" data-cta="hero-live-open">
                        {t.home2.mcOpen}
                        
                      </a>
                    )}
                  </footer>
                </>
              ) : (
                /* Fallback factuel : pipeline de traitement (aucune donnée inventée) */
                <div className="hp-live__pipeline">
                  <ol>
                    {pipeline.map(s => (
                      <li key={s.n}>
                        <span className="hp-live__step-n" aria-hidden="true">{s.n}</span>
                        <span className="hp-live__step-t">{s.title}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="hp-live__pipeline-note">{t.home2.mcEmptyText}</p>
                </div>
              )}
            </article>
          </aside>
        </div>
      </div>
    </section>
  )
}
