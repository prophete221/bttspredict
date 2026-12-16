type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const BOOKMAKERS: Record<Bookmaker, { name: string; code: string }> = {
  linebet: { name: 'LineBet', code: 'VISION221' },
  '1xbet': { name: '1xBet', code: 'vipbtts' },
  melbet: { name: 'MelBet', code: 'Bttswin' },
  '888starz': { name: '888Starz', code: 'btts221' },
}

const COPY = {
  fr: {
    title: 'Code partenaire et conditions de l’offre',
    intro: 'Retrouvez le code partenaire et consultez les conditions affichées par l’opérateur pour votre pays avant toute inscription ou dépôt.',
    code: 'Code partenaire',
    offerTitle: 'Offre disponible',
    offer: 'Les promotions, leur montant et leurs conditions dépendent du pays et du compte. Consultez l’offre officielle qui apparaît lors de votre inscription.',
    termsTitle: 'À vérifier avant de déposer',
    terms: [
      ['Éligibilité', 'Vérifiez que le service et l’offre sont disponibles dans votre pays et pour votre type de compte.'],
      ['Dépôt minimum et plafond', 'Consultez les montants et la devise indiqués dans les conditions locales.'],
      ['Conditions de mise', 'Lisez les exigences de mise, les cotes minimales, les paris admissibles et les éventuelles exclusions.'],
      ['Durée et retrait', 'Vérifiez la date limite, les règles de retrait et les conditions de conversion du bonus.'],
    ],
    stepsTitle: 'Comment utiliser le code',
    steps: [
      ['Ouvrir le site officiel', 'Accédez au site de l’opérateur et vérifiez que vous êtes sur la version correspondant à votre pays.'],
      ['Saisir le code', 'Si un champ de code partenaire ou promotionnel est proposé, saisissez le code exactement comme indiqué ci-dessus.'],
      ['Vérifier l’offre', 'Avant de confirmer l’inscription ou le dépôt, vérifiez que le code est accepté et lisez le récapitulatif complet de l’offre.'],
    ],
    note: 'Les conditions affichées par l’opérateur pour votre compte prévalent. N’effectuez pas de dépôt si le code ou l’offre attendue n’apparaît pas clairement.',
    official: 'Conditions officielles',
    registration: 'Inscription',
    resources: 'Ressources BTTSPredict',
    results: 'Résultats vérifiés',
    history: 'Historique',
    method: 'Méthodologie',
    hub: 'Tous les codes promo',
    responsible: '18+. Les paris comportent un risque de perte. Jouez de manière responsable.',
  },
  en: {
    title: 'Partner code and offer terms',
    intro: 'Find the partner code and check the terms displayed by the operator for your country before registering or depositing.',
    code: 'Partner code',
    offerTitle: 'Available offer',
    offer: 'Promotions, amounts and terms depend on the country and account. Check the official offer shown during registration.',
    termsTitle: 'Check before depositing',
    terms: [
      ['Eligibility', 'Check that the service and offer are available in your country and for your account type.'],
      ['Minimum deposit and cap', 'Read the amounts and currency stated in the local terms.'],
      ['Wagering requirements', 'Check wagering, minimum odds, eligible bets and any exclusions.'],
      ['Validity and withdrawals', 'Check the expiry date, withdrawal rules and bonus-conversion conditions.'],
    ],
    stepsTitle: 'How to use the code',
    steps: [
      ['Open the official website', 'Visit the operator and make sure you are using the version available for your country.'],
      ['Enter the code', 'If a partner-code or promo-code field is provided, enter the code exactly as shown above.'],
      ['Check the offer', 'Before confirming registration or a deposit, make sure the code is accepted and read the full offer summary.'],
    ],
    note: 'The terms shown by the operator for your account take priority. Do not deposit if the expected code or offer is not clearly displayed.',
    official: 'Official terms',
    registration: 'Register',
    resources: 'BTTSPredict resources',
    results: 'Verified results',
    history: 'History',
    method: 'Methodology',
    hub: 'All promo codes',
    responsible: '18+. Betting involves the risk of loss. Please gamble responsibly.',
  },
  ar: {
    title: 'رمز الشريك وشروط العرض',
    intro: 'تعرّف على رمز الشريك وراجع الشروط التي يعرضها المشغّل لبلدك قبل التسجيل أو الإيداع.',
    code: 'رمز الشريك',
    offerTitle: 'العرض المتاح',
    offer: 'تختلف العروض والمبالغ والشروط حسب البلد والحساب. راجع العرض الرسمي الظاهر أثناء التسجيل.',
    termsTitle: 'تحقق قبل الإيداع',
    terms: [
      ['الأهلية', 'تحقق من توفر الخدمة والعرض في بلدك ونوع حسابك.'],
      ['الحد الأدنى للإيداع والسقف', 'راجع المبالغ والعملة المحددة في الشروط المحلية.'],
      ['متطلبات الرهان', 'تحقق من متطلبات الرهان والمعاملات الدنيا والرهانات المؤهلة والاستثناءات.'],
      ['المدة والسحب', 'راجع تاريخ الانتهاء وقواعد السحب وشروط تحويل المكافأة.'],
    ],
    stepsTitle: 'كيفية استخدام الرمز',
    steps: [
      ['افتح الموقع الرسمي', 'انتقل إلى موقع المشغّل وتأكد من استخدام النسخة المتاحة في بلدك.'],
      ['أدخل الرمز', 'إذا ظهرت خانة لرمز الشريك أو الرمز الترويجي، فأدخل الرمز كما هو موضح أعلاه.'],
      ['تحقق من العرض', 'قبل تأكيد التسجيل أو الإيداع، تأكد من قبول الرمز واقرأ ملخص العرض كاملاً.'],
    ],
    note: 'تسري الشروط التي يعرضها المشغّل لحسابك. لا تودع الأموال إذا لم يظهر الرمز أو العرض المطلوب بوضوح.',
    official: 'الشروط الرسمية',
    registration: 'التسجيل',
    resources: 'موارد BTTSPredict',
    results: 'النتائج الموثقة',
    history: 'السجل',
    method: 'المنهجية',
    hub: 'جميع الرموز الترويجية',
    responsible: '+18. تنطوي المراهنات على مخاطر الخسارة. العب بمسؤولية.',
  },
} as const

const REGISTRATION_URLS = {
  linebet: 'https://linebet.com/en/registration',
  melbet: 'https://melbet-sn.com/en/registration',
  '1xbet': 'https://1xbet.sn/en/registration',
  '888starz': 'https://888starz.com/en/registration',
}

const URLS = {
  linebet: 'https://linebet.com/en/promotions/1st',
  melbet: 'https://melbet-sn.com/en/bonus/rules/1st',
  '1xbet': 'https://1xbet.sn/fr/bonus/rules',
  '888starz': 'https://888starz.com/web-api/rulespdf',
}

export default function PromoValueContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const brand = BOOKMAKERS[bookmaker]
  const copy = COPY[lang]
  const prefix = lang === 'fr' ? '' : '/' + lang
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const hubHref = lang === 'fr' ? '/codes-promo' : '/en/promo-codes'

  return (
    <article lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-editorial={bookmaker + '-' + lang}
      className="mx-auto my-6 w-full min-w-0 max-w-4xl overflow-x-clip px-4 sm:px-6">
      <div data-site-card="true" className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-7">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--at-text-3)]">BTTSPredict · {brand.name}</p>
          <h2 className="mt-2 text-xl font-bold text-[var(--at-text-1)] sm:text-2xl">{copy.title}</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{copy.intro}</p>
          <p className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--at-line)] bg-[var(--at-surface-2)] px-3 py-2 text-sm font-semibold text-[var(--at-text-1)]">
            {copy.code}: <bdi dir="ltr" className="font-mono text-[var(--at-accent-bright)]">{brand.code}</bdi>
          </p>
        </header>

        <section className="mt-5 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4">
          <h3 className="font-bold text-[var(--at-text-1)]">{copy.offerTitle}</h3>
          <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{copy.offer}</p>
        </section>

        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{copy.termsTitle}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {copy.terms.map(([title, description]) => (
              <li key={title} className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3 sm:p-4">
                <h4 className="font-semibold text-[var(--at-text-1)]">{title}</h4>
                <p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{copy.stepsTitle}</h3>
          <ol className="mt-3 grid gap-3">
            {copy.steps.map(([title, description], index) => (
              <li key={title} className="flex gap-3 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3 sm:p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--at-accent-soft)] text-sm font-extrabold text-[var(--at-accent-bright)]">{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h4 className="font-semibold text-[var(--at-text-1)]">{title}</h4>
                  <p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-5 rounded-xl border border-[var(--at-line)] px-4 py-3 text-sm leading-7 text-[var(--at-text-2)]">{copy.note}</p>

        <footer className="mt-6 border-t border-[var(--at-line)] pt-4">
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <a href={URLS[bookmaker]} target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{copy.official} · {brand.name}</a>
            <a href={REGISTRATION_URLS[bookmaker]} target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{copy.registration} · {brand.name}</a>
          </div>
          <nav aria-label={copy.resources} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
            <a href={publicPrefix + '/resultats-verifies'} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.results}</a>
            <a href={publicPrefix + '/historique'} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.history}</a>
            <a href={publicPrefix + '/methodologie'} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.method}</a>
            {lang !== 'ar' && <a href={hubHref} className="text-[var(--at-text-2)] underline underline-offset-4">{copy.hub}</a>}
          </nav>
          <p className="mt-4 text-xs leading-6 text-[var(--at-text-3)]">{copy.responsible}</p>
        </footer>
      </div>
    </article>
  )
}
