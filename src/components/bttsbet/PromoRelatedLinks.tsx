import Link from 'next/link'
import { getDakarDateString } from '@/lib/dakar-date'

export type PromoLang = 'fr' | 'en' | 'ar'

type RelatedLink = { href: string; label: string }

const HUB_FR = '/codes-promo'
const HUB_EN = '/en/promo-codes'

/**
 * Maillage interne contextuel des pages promotionnelles.
 * - linebet vs senegal : différenciation d'intention (international vs Sénégal)
 *   avec des ancres descriptives dans les deux sens.
 * - 888starz : page « offre » ↔ page « tutoriel btts221 ».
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

  if (bookmaker === 'linebet') {
    return lang === 'fr'
      ? [
          { href: '/code-promo-linebet-senegal', label: 'Offre Linebet Sénégal : code VISION221 et bonus annoncé 300 % (décembre 2026)' },
          { href: '/en/code-promo-linebet', label: 'Linebet promo code VISION221 — English guide' },
          { href: HUB_FR, label: 'Tous les codes promo partenaires' },
        ]
      : [
          { href: '/en/code-promo-linebet-senegal', label: 'Linebet promo code Senegal VISION221 — December 2026 offer' },
          { href: '/code-promo-linebet', label: 'Guide Linebet en français (offre internationale)' },
          { href: HUB_EN, label: 'All partner promo codes' },
        ]
  }

  if (bookmaker === 'linebet-senegal') {
    return lang === 'fr'
      ? [
          { href: '/code-promo-linebet', label: 'Guide international Linebet : inscription et bonus (tous pays)' },
          { href: '/en/code-promo-linebet-senegal', label: 'Linebet promo code Senegal — English version' },
          { href: HUB_FR, label: 'Tous les codes promo partenaires' },
        ]
      : [
          { href: '/en/code-promo-linebet', label: 'International Linebet promo code guide (all countries)' },
          { href: '/code-promo-linebet-senegal', label: 'Guide Linebet Sénégal en français' },
          { href: HUB_EN, label: 'All partner promo codes' },
        ]
  }

  if (bookmaker === '888starz') {
    return lang === 'fr'
      ? [
          { href: '/bonus-888starz-btts221', label: 'Où saisir le code 888Starz btts221 ? Tutoriel d’application pas à pas' },
          { href: HUB_FR, label: 'Tous les codes promo partenaires' },
        ]
      : [
          { href: '/en/bonus-888starz-btts221', label: 'Where to enter the 888Starz btts221 code — step-by-step tutorial' },
          { href: HUB_EN, label: 'All partner promo codes' },
        ]
  }

  // Page tutoriel btts221 : renvoie vers la page « offre » 888Starz complète.
  if (bookmaker === '888starz-tutorial') {
    return lang === 'fr'
      ? [
          { href: '/bonus-888starz', label: 'Code promo 888Starz btts221 : bonus annoncé jusqu’à 300 % et conditions' },
          { href: HUB_FR, label: 'Tous les codes promo partenaires' },
        ]
      : [
          { href: '/en/bonus-888starz', label: '888Starz promo code btts221: advertised bonus up to 300% and terms' },
          { href: HUB_EN, label: 'All partner promo codes' },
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
    { href: lang === 'fr' ? HUB_FR : HUB_EN, label: lang === 'fr' ? 'Tous les codes promo partenaires' : 'All partner promo codes' },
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
      <div className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-5 sm:p-6">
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
        <p className="mt-5 border-t border-[var(--at-line)] pt-4 text-xs leading-5 text-[var(--at-text-3)]">
          {lang === 'fr'
            ? `Page générée le ${getDakarDateString()} — les bonus annoncés et leur disponibilité dépendent du pays et du compte : vérifiez toujours les conditions officielles avant tout dépôt. 18+.`
            : lang === 'en'
              ? `Page generated on ${getDakarDateString()} — advertised bonuses and their availability depend on your country and account: always verify official terms before depositing. 18+.`
              : `تاريخ إنشاء الصفحة ${getDakarDateString()} — المكافآت المعلنة وتوفرها تعتمد على بلدك وحسابك: تحقق دائمًا من الشروط الرسمية قبل الإيداع. +18.`}
        </p>
      </div>
    </nav>
  )
}
