/**
 * Compact status panel shared by partner promo pages.
 * Owner-confirmed commercial claims (2026-12-10): 300 % bonus, cashback,
 * weekly bonuses, free spins every week, codes usable in every country.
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
    title: 'Avantages partenaires confirmés',
    intro: 'BTTSPredict présente le code partenaire ci-dessus. Les avantages suivants sont confirmés pour tous les partenaires bookmakers du site, et le code est utilisable dans tous les pays du monde.',
    code: 'Code présenté',
    activation: 'Activation',
    activationText: 'Saisissez le code dans le champ promotionnel proposé par l’opérateur lors de l’inscription ou du dépôt, puis contrôlez l’offre affichée dans votre compte.',
    offer: 'Avantages confirmés',
    offerText: 'Bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine : quatre avantages confirmés par BTTSPredict pour tous ses partenaires.',
    worldwide: 'Portée mondiale',
    worldwideText: 'Le code partenaire est utilisable dans tous les pays du monde. Les règles affichées par l’opérateur dans votre compte détaillent l’activation.',
    terms: 'Consulter les règles officielles',
    links: 'Ressources BTTSPredict',
    results: 'Résultats vérifiés',
    history: 'Historique',
    method: 'Méthodologie',
    hub: 'Tous les codes promo',
  },
  en: {
    title: 'Confirmed partner benefits',
    intro: 'BTTSPredict displays the partner code above. The following benefits are confirmed for every partner bookmaker on the site, and the code is usable in every country worldwide.',
    code: 'Code displayed',
    activation: 'Activation',
    activationText: 'Enter the code in the promo field offered by the operator during sign-up or deposit, then review the offer shown in your account.',
    offer: 'Confirmed benefits',
    offerText: '300% bonus, cashback, weekly bonuses and free spins every week: four benefits confirmed by BTTSPredict for all its partners.',
    worldwide: 'Worldwide reach',
    worldwideText: 'The partner code is usable in every country worldwide. The rules shown by the operator in your account detail the activation.',
    terms: 'Read official terms',
    links: 'BTTSPredict resources',
    results: 'Verified results',
    history: 'History',
    method: 'Methodology',
    hub: 'All promo codes',
  },
  ar: {
    title: 'المزايا الشريكة المؤكدة',
    intro: 'تعرض BTTSPredict رمز الشريك أعلاه. المزايا التالية مؤكدة لجميع شركاء المراهنات في الموقع، والرمز يصلح للاستخدام في جميع دول العالم.',
    code: 'الرمز المعروض',
    activation: 'التفعيل',
    activationText: 'أدخل الرمز في خانة الرمز الترويجي التي يوفرها المشغّل عند التسجيل أو الإيداع، ثم راجع العرض المعروض في حسابك.',
    offer: 'المزايا المؤكدة',
    offerText: 'مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع: أربع مزايا مؤكدة من BTTSPredict لجميع شركائه.',
    worldwide: 'تغطية عالمية',
    worldwideText: 'الرمز الشريك يصلح للاستخدام في جميع دول العالم. والقواعد المعروضة من المشغّل في حسابك تفصّل التفعيل.',
    terms: 'قراءة الشروط الرسمية',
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
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-labelledby={`promo-status-${bookmaker}-${lang}`}
      data-promo-value={`${bookmaker}-${lang}`}
      className="mx-auto my-5 w-full min-w-0 max-w-4xl overflow-x-clip px-4 sm:px-6">
      <div data-site-card="true" className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-6">
        <h2 id={`promo-status-${bookmaker}-${lang}`} className="text-lg font-bold text-[var(--at-text-1)] sm:text-xl">{copy.title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--at-text-2)]">{copy.intro}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          <div data-site-card="sub" className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
            <dt className="text-xs font-semibold text-[var(--at-text-3)]">{copy.code}</dt>
            <dd className="mt-1 font-mono text-lg font-bold text-[var(--at-accent-bright)]"><bdi dir="ltr">{info.code}</bdi></dd>
          </div>
          <div data-site-card="sub" className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
            <dt className="text-sm font-semibold text-[var(--at-text-1)]">{copy.activation}</dt>
            <dd className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{copy.activationText}</dd>
          </div>
          <div data-site-card="sub" className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
            <dt className="text-sm font-semibold text-[var(--at-text-1)]">{copy.offer}</dt>
            <dd className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{copy.offerText}</dd>
          </div>
        </dl>
        <div data-site-card="sub" className="mt-3 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3" data-promo-worldwide>
          <p className="text-sm font-semibold text-[var(--at-text-1)]">{copy.worldwide}</p>
          <p className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{copy.worldwideText}</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--at-line)] pt-4">
          <a href={info.terms} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[var(--at-accent-bright)] underline underline-offset-4">{copy.terms} · {info.name}</a>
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
