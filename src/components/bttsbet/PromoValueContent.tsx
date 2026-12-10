/**
 * Compact, evidence-safe status panel shared by partner promo pages.
 * A displayed partner code is not proof that an operator will activate a bonus.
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
    title: 'À vérifier avant toute inscription ou tout dépôt',
    intro: 'BTTSPredict affiche le code partenaire ci-dessus. Nous ne confirmons pas qu’il active une promotion précise ni que cette promotion est disponible pour chaque pays ou compte.',
    code: 'Code présenté',
    activation: 'Activation',
    activationText: 'Saisissez le code uniquement si l’opérateur affiche un champ prévu à cet effet. Vérifiez qu’il est accepté dans votre compte.',
    offer: 'Bonus et conditions',
    offerText: 'Aucun montant, cashback, bonus hebdomadaire ou pari gratuit n’est confirmé ici pour ce code. Lisez les conditions de l’offre réellement affichée par l’opérateur.',
    terms: 'Consulter les règles officielles',
    links: 'Ressources BTTSPredict',
    results: 'Résultats vérifiés',
    history: 'Historique',
    method: 'Méthodologie',
    hub: 'Tous les codes promo',
  },
  en: {
    title: 'Check before signing up or depositing',
    intro: 'BTTSPredict displays the partner code above. We do not confirm that it activates a specific promotion or that an offer is available for every country or account.',
    code: 'Code displayed',
    activation: 'Activation',
    activationText: 'Enter the code only if the operator displays a field for it. Check that it is accepted in your account.',
    offer: 'Bonus and terms',
    offerText: 'No amount, cashback, weekly bonus or free bet is confirmed here for this code. Read the terms of the offer actually shown by the operator.',
    terms: 'Read official terms',
    links: 'BTTSPredict resources',
    results: 'Verified results',
    history: 'History',
    method: 'Methodology',
    hub: 'All promo codes',
  },
  ar: {
    title: 'تحقق قبل التسجيل أو الإيداع',
    intro: 'تعرض BTTSPredict رمز الشريك أعلاه. ولا نؤكد أنه يفعّل عرضاً محدداً أو أن العرض متاح لكل بلد أو حساب.',
    code: 'الرمز المعروض',
    activation: 'التفعيل',
    activationText: 'أدخل الرمز فقط إذا عرض المشغّل خانة مخصصة له. تحقق من قبوله في حسابك.',
    offer: 'المكافأة والشروط',
    offerText: 'لم يتم تأكيد أي مبلغ أو استرداد نقدي أو مكافأة أسبوعية أو رهان مجاني مرتبط بهذا الرمز هنا. اقرأ شروط العرض الذي يظهر فعلياً لدى المشغّل.',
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
      <div className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-6">
        <h2 id={`promo-status-${bookmaker}-${lang}`} className="text-lg font-bold text-[var(--at-text-1)] sm:text-xl">{copy.title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--at-text-2)]">{copy.intro}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
            <dt className="text-xs font-semibold text-[var(--at-text-3)]">{copy.code}</dt>
            <dd className="mt-1 font-mono text-lg font-bold text-[var(--at-accent-bright)]"><bdi dir="ltr">{info.code}</bdi></dd>
          </div>
          <div className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
            <dt className="text-sm font-semibold text-[var(--at-text-1)]">{copy.activation}</dt>
            <dd className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{copy.activationText}</dd>
          </div>
          <div className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
            <dt className="text-sm font-semibold text-[var(--at-text-1)]">{copy.offer}</dt>
            <dd className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{copy.offerText}</dd>
          </div>
        </dl>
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
