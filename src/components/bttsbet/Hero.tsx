'use client'

import { useScrollAnimation } from '@/hooks/useAnimations'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import AnimatedTitle from './HeroWordmark'
import MovingGradientButton from './MovingGradientButton'

/**
 * Hero v4 — « signal terminal » premium.
 *
 * Colonne gauche : eyebrow, H1 (accents dégradés), texte, 2 CTA internes,
 * puis bandeau défilant des grands clubs européens suivis (décoratif,
 * logos locaux, défilement infini, pause au survol, désactivable via
 * prefers-reduced-motion).
 * Sous le hero : un ticker compact des matchs à venir du flux predictions.json,
 * avec uniquement les marchés publics suivis (BTTS et Over 2.5).
 * Aucune sélection ni cote n'est inventée.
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


          </div>


        </div>
      </div>
    </section>
  )
}
