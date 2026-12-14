/**
 * Compact status panel shared by partner promo pages.
 * Owner-supplied promotional details: 300% bonus, cashback, weekly bonuses
 * and free spins. Availability and eligibility remain operator-dependent.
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
    title: 'Avantages partenaires annoncés',
    intro: 'BTTSPredict présente le code partenaire ci-dessus. Les informations partenaires annoncent un bonus de 300 %, du cashback et des avantages hebdomadaires. Le code est communiqué pour un usage international ; l’éligibilité dépend des règles locales et du compte.',
    code: 'Code présenté',
    activation: 'Activation',
    activationText: 'Si l’opérateur propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y le code. Vérifiez ensuite si l’offre apparaît dans votre compte et lisez ses conditions.',
    offer: 'Avantages annoncés',
    offerText: 'Les informations partenaires mentionnent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Les conditions varient selon l’offre et le compte.',
    worldwide: 'Portée mondiale',
    worldwideText: 'Le code est communiqué pour un usage international. L’accès au site, l’éligibilité et les conditions de l’offre restent soumis aux règles de l’opérateur dans chaque pays.',
    terms: 'Consulter les règles officielles',
    links: 'Ressources BTTSPredict',
    results: 'Résultats vérifiés',
    history: 'Historique',
    method: 'Méthodologie',
    hub: 'Tous les codes promo',
  },
  en: {
    title: 'Advertised partner benefits',
    intro: 'BTTSPredict displays the partner code above. Partner information advertises a 300% bonus, cashback and weekly benefits. The code is shared for international use; eligibility depends on local rules and the account.',
    code: 'Code displayed',
    activation: 'Activation',
    activationText: 'If the operator offers a promo field during sign-up or deposit, enter the code there. Then check whether the offer appears in your account and read its terms.',
    offer: 'Advertised benefits',
    offerText: 'Partner information mentions a 300% bonus, cashback, weekly bonuses and free spins every week. Terms vary by offer and account.',
    worldwide: 'Worldwide reach',
    worldwideText: 'The code is shared for international use. Access, eligibility and offer terms remain subject to the operator’s rules in each country.',
    terms: 'Read official terms',
    links: 'BTTSPredict resources',
    results: 'Verified results',
    history: 'History',
    method: 'Methodology',
    hub: 'All promo codes',
  },
  ar: {
    title: 'المزايا الشريكة المعلنة',
    intro: 'تعرض BTTSPredict رمز الشريك أعلاه. تشير معلومات الشريك إلى مكافأة 300% واسترداد نقدي ومزايا أسبوعية. الرمز مخصص للاستخدام الدولي، لكن الأهلية تعتمد على القواعد المحلية والحساب.',
    code: 'الرمز المعروض',
    activation: 'التفعيل',
    activationText: 'إذا وفّر المشغّل خانة للرمز الترويجي أثناء التسجيل أو الإيداع، فأدخل الرمز فيها. ثم تحقق من ظهور العرض في حسابك واقرأ شروطه.',
    offer: 'المزايا المعلنة',
    offerText: 'تذكر معلومات الشريك مكافأة 300% واسترداداً نقدياً ومكافآت أسبوعية ولفات مجانية كل أسبوع. تختلف الشروط حسب العرض والحساب.',
    worldwide: 'تغطية عالمية',
    worldwideText: 'الرمز مخصص للاستخدام الدولي. ويظل الوصول والأهلية وشروط العرض خاضعة لقواعد المشغّل في كل بلد.',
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
