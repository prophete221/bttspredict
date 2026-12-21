'use client'

import { useScrollAnimation } from '@/hooks/useAnimations'
import { useLanguage } from './LanguageSwitcher'
import { translationsFor, type Locale, localizedPath } from '@/lib/i18n'
import AnimatedTitle from './HeroWordmark'
import MovingGradientButton from './MovingGradientButton'
import PremiumIcon from './PremiumIcon'

/**
 * Hero v4 — « signal terminal » premium.
 *
 * Colonne gauche : eyebrow, H1 (accents dégradés), texte, 2 CTA internes,
 * puis les accès à l'historique public et VIP. Le Match Center présente
 * ensuite les rencontres et sélections publiées.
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
                <a href={localizedPath('/historique', lang)} data-cta="hero-history" className="hp-btn-ghost" aria-label={lang === 'en' ? 'View the free prediction history' : lang === 'ar' ? 'عرض سجل التوقعات المجانية' : 'Consulter l’historique des pronostics gratuits'}>
                  {lang === 'en' ? 'Free prediction history' : lang === 'ar' ? 'سجل التوقعات المجانية' : 'Historique pronostics gratuits'}
                </a>
                <a href={`${localizedPath('/vip', lang)}#historique-vip`} data-cta="hero-vip-history" className="hp-btn-vip-history" aria-label={lang === 'en' ? 'View the VIP prediction history' : lang === 'ar' ? 'عرض سجل توقعات VIP' : 'Consulter l’historique des pronostics VIP'}>
                  <span className="hp-btn-vip-history__spark" aria-hidden="true"><PremiumIcon name="spark" size={13} /></span>
                  {lang === 'en' ? 'VIP prediction history' : lang === 'ar' ? 'سجل توقعات VIP' : 'Historique pronostics VIP'}
                </a>
              </div>
            </div>
            <div className="hp-hero__trust" aria-label={lang === 'en' ? 'Public picks and verified results' : lang === 'ar' ? 'اختيارات عامة ونتائج قابلة للتحقق' : 'Sélections publiques et résultats vérifiés'}>
              <p className="hp-hero__trust-title">{lang === 'en' ? 'PUBLIC PICKS · VERIFIED RESULTS' : lang === 'ar' ? 'اختيارات عامة · نتائج قابلة للتحقق' : 'SÉLECTIONS PUBLIQUES · RÉSULTATS VÉRIFIÉS'}</p>
              <ul className="hp-hero__trust-list">
                <li><span>{lang === 'en' ? 'Markets' : lang === 'ar' ? 'الأسواق' : 'Marchés'}</span><strong>BTTS · O2.5</strong></li>
                <li><span>{lang === 'en' ? 'Method' : lang === 'ar' ? 'المنهجية' : 'Méthode'}</span><a href={localizedPath('/historique', lang)}>{lang === 'en' ? 'Verified public history' : lang === 'ar' ? 'سجل عام موثق' : 'Historique public vérifié'}</a></li>
                <li><span>{lang === 'en' ? 'Timezone' : lang === 'ar' ? 'المنطقة الزمنية' : 'Fuseau'}</span><strong>GMT</strong></li>
              </ul>
              <p className="hp-hero__trust-note">{lang === 'en' ? 'Pick percentages come from validated selections; recent form and odds are context data, not guarantees.' : lang === 'ar' ? 'تأتي نسب الاختيارات من اختيارات موثقة؛ الشكل الأخير والأودز بيانات سياقية وليست ضمانات.' : 'Les pourcentages viennent de sélections validées ; la forme récente et les cotes sont des données de contexte, pas des garanties.'} <a href={localizedPath('/methodologie', lang)}>{lang === 'en' ? 'documented method' : lang === 'ar' ? 'منهجية موثقة' : 'méthode documentée'}</a> · <a href={localizedPath('/resultats-verifies', lang)}>{lang === 'en' ? 'publicly verifiable history' : lang === 'ar' ? 'سجل قابل للتحقق علناً' : 'historique vérifiable publiquement'}</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
