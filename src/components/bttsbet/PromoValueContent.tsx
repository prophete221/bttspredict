/**
 * Compact operator-specific verification panel shared by partner promo pages.
 * It avoids repeating the same generic benefit paragraph below every landing page.
 * Commercial benefits remain visible in the primary hero and localized FAQ.
 */
type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const INFO: Record<Bookmaker, { name: string; code: string; terms: string }> = {
  linebet: { name: 'Linebet', code: 'VISION221', terms: 'https://linebet.com/fr/bonus/rules' },
  '1xbet': { name: '1xBet', code: 'vipbtts', terms: 'https://1xbet.com/en/information/rules/6' },
  melbet: { name: 'Melbet', code: 'Bttswin', terms: 'https://guidebook.melbet.com/terms-and-conditions/' },
  '888starz': { name: '888Starz', code: 'btts221', terms: 'https://888starz.com/fr/information/rules/terms/14' },
}

const COPY = {
  fr: {
    title: 'Avant de valider le code',
    intro: 'Le code partenaire est présenté comme utilisable à l’international. Les avantages annoncés sur cette page doivent apparaître dans votre compte ; les règles officielles de l’opérateur déterminent les conditions applicables.',
    checks: [
      { title: 'Vérifiez le code', body: 'Respectez exactement les majuscules et minuscules indiquées dans le guide.' },
      { title: 'Contrôlez l’offre affichée', body: 'Avant de déposer, vérifiez dans votre compte le bonus, le cashback et les avantages hebdomadaires proposés.' },
      { title: 'Lisez les conditions', body: 'Vérifiez l’éligibilité, les éventuelles exigences de mise, les limites et la date d’expiration dans les règles officielles.' },
    ],
    terms: 'Règles officielles',
    links: 'Ressources BTTSPredict',
    results: 'Résultats vérifiés',
    history: 'Historique',
    method: 'Méthodologie',
    hub: 'Tous les codes promo',
  },
  en: {
    title: 'Before you confirm the code',
    intro: 'The partner code is presented as usable internationally. The benefits described on this page should appear in your account; the operator’s official rules determine the applicable terms.',
    checks: [
      { title: 'Check the code', body: 'Match the exact upper- and lower-case characters shown in this guide.' },
      { title: 'Review the offer in your account', body: 'Before depositing, check the bonus, cashback and weekly benefits actually displayed to you.' },
      { title: 'Read the terms', body: 'Check eligibility, any wagering requirements, limits and expiry date in the official rules.' },
    ],
    terms: 'Official rules',
    links: 'BTTSPredict resources',
    results: 'Verified results',
    history: 'History',
    method: 'Methodology',
    hub: 'All promo codes',
  },
  ar: {
    title: 'قبل تأكيد الرمز',
    intro: 'يُعرض رمز الشريك على أنه صالح للاستخدام دولياً. يجب أن تظهر المزايا المذكورة في هذه الصفحة داخل حسابك؛ وتحدد القواعد الرسمية للمشغّل الشروط المطبقة.',
    checks: [
      { title: 'تحقق من الرمز', body: 'استخدم الأحرف الكبيرة والصغيرة تماماً كما وردت في هذا الدليل.' },
      { title: 'راجع العرض في حسابك', body: 'قبل الإيداع، تحقق من المكافأة والاسترداد النقدي والمزايا الأسبوعية الظاهرة لك فعلياً.' },
      { title: 'اقرأ الشروط', body: 'تحقق من الأهلية ومتطلبات الرهان والحدود وتاريخ الانتهاء في القواعد الرسمية.' },
    ],
    terms: 'القواعد الرسمية',
    links: 'موارد BTTSPredict',
    results: 'النتائج الموثّقة',
    history: 'السجل',
    method: 'المنهجية',
    hub: 'جميع الرموز الترويجية',
  },
} as const

export default function PromoValueContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const copy = COPY[lang]
  const info = INFO[bookmaker]
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const hubHref = lang === 'fr' ? '/codes-promo' : '/en/promo-codes'

  return (
    <section
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      aria-labelledby={`promo-checks-${bookmaker}-${lang}`}
      data-promo-value={`${bookmaker}-${lang}`}
      className="mx-auto my-5 w-full min-w-0 max-w-4xl overflow-x-clip px-4 sm:px-6"
    >
      <div data-site-card="true" className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id={`promo-checks-${bookmaker}-${lang}`} className="text-lg font-bold text-[var(--at-text-1)] sm:text-xl">{copy.title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--at-text-2)]">{copy.intro}</p>
          </div>
          <span className="shrink-0 rounded-lg border border-[var(--at-line)] bg-[var(--at-surface-2)] px-3 py-2 font-mono text-sm font-bold text-[var(--at-accent-bright)]">
            <bdi dir="ltr">{info.code}</bdi>
          </span>
        </div>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {copy.checks.map((check, index) => (
            <li key={check.title} data-site-card="sub" className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
              <span className="text-xs font-bold text-[var(--at-accent-bright)]">0{index + 1}</span>
              <h3 className="mt-1 text-sm font-semibold text-[var(--at-text-1)]">{check.title}</h3>
              <p className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{check.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--at-line)] pt-4">
          <a href={info.terms} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[var(--at-accent-bright)] underline underline-offset-4">
            {copy.terms} · {info.name}
          </a>
          <nav aria-label={copy.links} className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            <a href={`${publicPrefix}/resultats-verifies`} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.results}</a>
            <a href={`${publicPrefix}/historique`} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.history}</a>
            <a href={`${publicPrefix}/methodologie`} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.method}</a>
            {lang !== 'ar' && <a href={hubHref} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.hub}</a>}
          </nav>
        </div>
      </div>
    </section>
  )
}
