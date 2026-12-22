import Link from 'next/link'

export type PromoLang = 'fr' | 'en' | 'ar'

type RelatedLink = { href: string; label: string }

const HUB_FR = '/codes-promo'
const HUB_EN = '/en/promo-codes'

/**
 * Maillage interne contextuel des pages promotionnelles.
 * - Les quatre opérateurs sont présentés dans les guides de codes promo ; leur disponibilité et les offres proposées varient selon les pays.
 * - 888starz : page générale du code promo ↔ page tutoriel btts221.
 * - hubs : /codes-promo (FR) et /en/promo-codes (EN) reliés depuis chaque page
 *   FR/EN. Aucun lien hub depuis l'arabe : l'arabe ne publie que les cinq
 *   routes promo autorisées (voir ARABIC_PROMO_PATHS), les liens AR restent
 *   donc exclusivement entre pages AR publiées.
 */
export function buildPromoRelatedLinks(bookmaker: string, lang: PromoLang): RelatedLink[] {
  if (bookmaker === 'hub') {
    return lang === 'fr'
      ? [
          { href: '/code-promo-1xbet', label: 'Code promo 1xBet vipbtts — guide complet (FR)' },
          { href: '/code-promo-linebet', label: 'Code promo Linebet VISION221 — guide complet (FR)' },
          { href: '/code-promo-melbet', label: 'Code promo Melbet Bttswin — guide complet (FR)' },
          { href: '/bonus-888starz', label: 'Code promo 888Starz btts221 — guide complet (FR)' },
          { href: HUB_EN, label: 'Bookmaker promo codes 2026 — English hub' },
        ]
      : [
          { href: '/en/code-promo-1xbet', label: '1xBet promo code vipbtts — full guide (EN)' },
          { href: '/en/code-promo-linebet', label: 'Linebet promo code VISION221 — full guide (EN)' },
          { href: '/en/code-promo-melbet', label: 'Melbet promo code Bttswin — full guide (EN)' },
          { href: '/en/bonus-888starz', label: '888Starz promo code btts221 — full guide (EN)' },
          { href: HUB_FR, label: 'Codes promo bookmakers 2026 — hub francophone' },
        ]
  }

  if (lang === 'ar') {
    const arabicMesh: Record<string, RelatedLink[]> = {
      linebet: [
        { href: '/ar/code-promo-1xbet', label: 'برومو كود 1xBet vipbtts — الدليل الكامل' },
        { href: '/ar/code-promo-melbet', label: 'برومو كود Melbet Bttswin — الدليل الكامل' },
        { href: '/ar/bonus-888starz', label: 'برومو كود 888Starz btts221 — الدليل الكامل' },
        { href: '/ar/bonus-888starz-btts221', label: 'أين تُدخل رمز 888Starz btts221؟ دليل التطبيق' },
      ],
      '1xbet': [
        { href: '/ar/code-promo-linebet', label: 'رمز Linebet الترويجي VISION221 — الدليل الكامل' },
        { href: '/ar/code-promo-melbet', label: 'برومو كود Melbet Bttswin — الدليل الكامل' },
        { href: '/ar/bonus-888starz', label: 'برومو كود 888Starz btts221 — الدليل الكامل' },
        { href: '/ar/bonus-888starz-btts221', label: 'أين تُدخل رمز 888Starz btts221؟ دليل التطبيق' },
      ],
      melbet: [
        { href: '/ar/code-promo-linebet', label: 'رمز Linebet الترويجي VISION221 — الدليل الكامل' },
        { href: '/ar/code-promo-1xbet', label: 'برومو كود 1xBet vipbtts — الدليل الكامل' },
        { href: '/ar/bonus-888starz', label: 'برومو كود 888Starz btts221 — الدليل الكامل' },
        { href: '/ar/bonus-888starz-btts221', label: 'أين تُدخل رمز 888Starz btts221؟ دليل التطبيق' },
      ],
      '888starz': [
        { href: '/ar/code-promo-linebet', label: 'رمز Linebet الترويجي VISION221 — الدليل الكامل' },
        { href: '/ar/code-promo-1xbet', label: 'برومو كود 1xBet vipbtts — الدليل الكامل' },
        { href: '/ar/code-promo-melbet', label: 'برومو كود Melbet Bttswin — الدليل الكامل' },
      ],
    }
    return arabicMesh[bookmaker] ?? []
  }


  const sameLanguageGuides: Record<string, RelatedLink[]> = {
    linebet: lang === 'fr'
      ? [
          { href: '/code-promo-1xbet', label: 'Code promo 1xBet vipbtts — guide complet' },
          { href: '/code-promo-melbet', label: 'Code promo Melbet Bttswin — guide complet' },
          { href: '/bonus-888starz', label: 'Code promo 888Starz btts221 — guide complet' },
        ]
      : [
          { href: '/en/code-promo-1xbet', label: '1xBet promo code vipbtts — full guide' },
          { href: '/en/code-promo-melbet', label: 'Melbet promo code Bttswin — full guide' },
          { href: '/en/bonus-888starz', label: '888Starz promo code btts221 — full guide' },
        ],
    '888starz': lang === 'fr'
      ? [
          { href: '/code-promo-1xbet', label: 'Code promo 1xBet vipbtts — guide complet' },
          { href: '/code-promo-linebet', label: 'Code promo Linebet VISION221 — guide complet' },
          { href: '/code-promo-melbet', label: 'Code promo Melbet Bttswin — guide complet' },
        ]
      : [
          { href: '/en/code-promo-1xbet', label: '1xBet promo code vipbtts — full guide' },
          { href: '/en/code-promo-linebet', label: 'Linebet promo code VISION221 — full guide' },
          { href: '/en/code-promo-melbet', label: 'Melbet promo code Bttswin — full guide' },
        ],
    '888starz-tutorial': lang === 'fr'
      ? [
          { href: '/code-promo-1xbet', label: 'Code promo 1xBet vipbtts — guide complet' },
          { href: '/code-promo-linebet', label: 'Code promo Linebet VISION221 — guide complet' },
          { href: '/code-promo-melbet', label: 'Code promo Melbet Bttswin — guide complet' },
        ]
      : [
          { href: '/en/code-promo-1xbet', label: '1xBet promo code vipbtts — full guide' },
          { href: '/en/code-promo-linebet', label: 'Linebet promo code VISION221 — full guide' },
          { href: '/en/code-promo-melbet', label: 'Melbet promo code Bttswin — full guide' },
        ],
  }

  if (bookmaker === 'linebet') {
    return lang === 'fr'
      ? [
          { href: '/en/code-promo-linebet', label: 'Linebet promo code VISION221 — English guide' },
          { href: HUB_FR, label: 'Tous les codes promo' },
          ...sameLanguageGuides.linebet,
        ]
      : [
          { href: '/code-promo-linebet', label: 'Guide Linebet : code promo et vérification' },
          { href: HUB_EN, label: 'All promo codes' },
          ...sameLanguageGuides.linebet,
        ]
  }

  if (bookmaker === '888starz') {
    return lang === 'fr'
      ? [
          { href: '/bonus-888starz-btts221', label: 'Où saisir le code 888Starz btts221 ? Tutoriel d’application pas à pas' },
          { href: HUB_FR, label: 'Tous les codes promo' },
          ...sameLanguageGuides['888starz'],
        ]
      : [
          { href: '/en/bonus-888starz-btts221', label: 'Where to enter the 888Starz btts221 code — step-by-step tutorial' },
          { href: HUB_EN, label: 'All promo codes' },
          ...sameLanguageGuides['888starz'],
        ]
  }

  // Page tutoriel btts221 : renvoie vers la page « offre » 888Starz complète.
  if (bookmaker === '888starz-tutorial') {
    return lang === 'fr'
      ? [
          { href: '/bonus-888starz', label: 'Code promo 888Starz btts221 : présentation de l’offre' },
          { href: HUB_FR, label: 'Tous les codes promo' },
          ...sameLanguageGuides['888starz-tutorial'],
        ]
      : [
          { href: '/en/bonus-888starz', label: '888Starz promo code btts221: offer overview' },
          { href: HUB_EN, label: 'All promo codes' },
          ...sameLanguageGuides['888starz-tutorial'],
        ]
  }

  // 1xbet et melbet : hub + guides des autres bookmakers dans la même langue.
  const otherBase = bookmaker === '1xbet'
    ? [
        { href: lang === 'fr' ? '/code-promo-melbet' : '/en/code-promo-melbet', label: lang === 'fr' ? 'Code promo Melbet Bttswin — guide complet' : 'Melbet promo code Bttswin — full guide' },
        { href: lang === 'fr' ? '/code-promo-linebet' : '/en/code-promo-linebet', label: lang === 'fr' ? 'Code promo Linebet VISION221 — guide complet' : 'Linebet promo code VISION221 — full guide' },
        { href: lang === 'fr' ? '/bonus-888starz' : '/en/bonus-888starz', label: lang === 'fr' ? 'Code promo 888Starz btts221 — guide complet' : '888Starz promo code btts221 — full guide' },
      ]
    : [
        { href: lang === 'fr' ? '/code-promo-1xbet' : '/en/code-promo-1xbet', label: lang === 'fr' ? 'Code promo 1xBet vipbtts — guide complet' : '1xBet promo code vipbtts — full guide' },
        { href: lang === 'fr' ? '/code-promo-linebet' : '/en/code-promo-linebet', label: lang === 'fr' ? 'Code promo Linebet VISION221 — guide complet' : 'Linebet promo code VISION221 — full guide' },
        { href: lang === 'fr' ? '/bonus-888starz' : '/en/bonus-888starz', label: lang === 'fr' ? 'Code promo 888Starz btts221 — guide complet' : '888Starz promo code btts221 — full guide' },
      ]
  return [
    ...otherBase,
    { href: lang === 'fr' ? HUB_FR : HUB_EN, label: lang === 'fr' ? 'Tous les codes promo' : 'All promo codes' },
  ]
}

const HEADING: Record<PromoLang, string> = {
  fr: 'Pages associées',
  en: 'Related pages',
  ar: 'صفحات ذات صلة',
}

export default function PromoRelatedLinks({ bookmaker, lang }: { bookmaker: string; lang: PromoLang }) {
  const links = buildPromoRelatedLinks(bookmaker, lang)
  if (!links.length) return null
  return (
    <nav aria-label={HEADING[lang]} className="mx-auto w-full max-w-4xl px-4 py-8">
      <div data-site-card="true" className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[var(--at-text-1)]">{HEADING[lang]}</h2>
        <ul className="mt-4 space-y-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="font-medium text-[var(--at-accent-bright)] underline decoration-[var(--at-accent-line)] underline-offset-4 hover:text-[var(--at-text-1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--at-accent-bright)]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
