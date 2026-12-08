// Promotional copy intentionally avoids operator-specific steps that have not been verified.
import Link from 'next/link'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const PARTNERS: Record<Bookmaker, { name: string; code: string; href: string }> = {
  linebet: { name: 'Linebet', code: 'VISION221', href: '/code-promo-linebet' },
  '1xbet': { name: '1xBet', code: 'vipbtts', href: '/code-promo-1xbet' },
  melbet: { name: 'Melbet', code: 'Bttswin', href: '/code-promo-melbet' },
  '888starz': { name: '888Starz', code: 'btts221', href: '/bonus-888starz' },
}

const COPY = {
  fr: {
    title: 'Code promo et conditions de l’offre',
    intro: 'Ce guide récapitule le code communiqué par BTTSPredict et les vérifications utiles avant toute inscription ou tout dépôt. Les offres, leur disponibilité et leurs conditions peuvent varier selon le pays, le compte et la période.',
    code: 'Code présenté',
    stepsTitle: 'Comment vérifier le code promo',
    steps: [
      'Ouvrez le site officiel de l’opérateur depuis le lien de cette page et vérifiez que le service est accessible dans votre pays.',
      'Saisissez le code dans le champ promotionnel uniquement s’il est proposé dans votre parcours.',
      'Avant tout dépôt, vérifiez que le code est accepté et que le détail de l’offre apparaît clairement sur votre compte.',
      'Lisez les conditions affichées par l’opérateur : éligibilité, montant minimum, plafond, durée, mise exigée et règles de retrait.',
    ],
    warning: 'BTTSPredict ne peut pas confirmer l’éligibilité d’un compte ni les conditions propres à une offre. Si le code ou ses conditions ne sont pas affichés clairement, contactez le support officiel et ne déposez pas dans l’espoir d’obtenir le bonus.',
    links: 'Autres codes promo',
    responsible: '18+ · Les paris comportent un risque de perte. Aucun bonus ni pronostic ne garantit un gain. Jouez de manière responsable.',
  },
  en: {
    title: 'Promo code and offer terms',
    intro: 'This guide summarises the code published by BTTSPredict and the checks to make before registering or depositing. Offers, availability and terms may vary by country, account and date.',
    code: 'Published code',
    stepsTitle: 'How to check the promo code',
    steps: [
      'Open the operator’s official website using the link on this page and check that its service is available in your country.',
      'Enter the code in a promotional field only if one is provided in your registration or account flow.',
      'Before depositing, confirm that the code is accepted and that the offer details are clearly displayed in your account.',
      'Read the operator’s terms: eligibility, minimum deposit, maximum bonus, validity, wagering and withdrawal rules.',
    ],
    warning: 'BTTSPredict cannot confirm account eligibility or account-specific offer terms. If the code or its terms are not clearly displayed, contact the operator’s official support and do not deposit in the hope of receiving a bonus.',
    links: 'Other promo codes',
    responsible: '18+ · Betting involves a risk of loss. No bonus or prediction guarantees a win. Please play responsibly.',
  },
  ar: {
    title: 'الرمز الترويجي وشروط العرض',
    intro: 'يلخّص هذا الدليل الرمز المنشور من BTTSPredict والخطوات التي ينبغي التحقق منها قبل التسجيل أو الإيداع. قد يختلف توفر العروض وشروطها حسب البلد والحساب والتاريخ.',
    code: 'الرمز المنشور',
    stepsTitle: 'كيفية التحقق من الرمز الترويجي',
    steps: [
      'افتح الموقع الرسمي للمشغّل عبر الرابط في هذه الصفحة وتحقق من توفر الخدمة في بلدك.',
      'أدخل الرمز في خانة ترويجية فقط إذا ظهرت ضمن خطوات التسجيل أو الحساب.',
      'قبل الإيداع، تأكد من قبول الرمز وظهور تفاصيل العرض بوضوح في حسابك.',
      'اقرأ شروط المشغّل: الأهلية والحد الأدنى للإيداع والحد الأقصى ومدة العرض ومتطلبات الرهان والسحب.',
    ],
    warning: 'لا تستطيع BTTSPredict تأكيد أهلية حسابك أو شروط العرض الخاصة به. إذا لم يظهر الرمز أو شروطه بوضوح، فاتصل بالدعم الرسمي للمشغّل ولا تودع الأموال على أمل الحصول على مكافأة.',
    links: 'رموز ترويجية أخرى',
    responsible: '+18 · تنطوي المراهنات على مخاطر الخسارة. لا تضمن أي مكافأة أو توقع الفوز. العب بمسؤولية.',
  },
} as const

// Ordre historique des ancres SEO conservé :
// 'le-code-aujourdhui', 'les-bonus', 'activation', 'pays', 'liste-codes', 'bonus-mensuel', 'depot', 'inscription', 'application-apk', 'verifier-coupon', 'code-refuse', 'verdict'
// 'the-code-today', 'the-bonuses', 'activation', 'countries', 'code-list', 'monthly-bonus', 'deposit', 'sign-up', 'mobile-app', 'coupon-check', 'code-rejected', 'verdict'

const GUIDE_SECTIONS: Record<Lang, Array<{ id: string; title: string; body: string }>> = {
  fr: [
    { id: 'le-code-aujourdhui', title: 'Le code affiché aujourd’hui', body: 'Le code présenté sur cette page est celui communiqué par BTTSPredict. Sa validité doit être confirmée dans le parcours officiel de l’opérateur.' },
    { id: 'les-bonus', title: 'Offres et bonus', body: 'Les offres peuvent changer selon le pays, le compte et la période. Les conditions affichées par l’opérateur prévalent toujours.' },
    { id: 'activation', title: 'Activation du code', body: 'Saisissez le code uniquement si un champ promotionnel est réellement proposé. Vérifiez son acceptation avant tout dépôt.' },
    { id: 'pays', title: 'Disponibilité selon le pays', body: 'BTTSPredict ne garantit pas la disponibilité du service ou d’une offre dans chaque pays. Vérifiez les règles locales et l’éligibilité de votre compte.' },
    { id: 'liste-codes', title: 'Liste des codes promo', body: 'Les codes sont présentés dans les fiches partenaires. Aucun code différent par pays n’est inventé lorsque l’opérateur ne le confirme pas.' },
    { id: 'bonus-mensuel', title: 'Offres mensuelles', body: 'Aucun calendrier mensuel ni bonus récurrent n’est garanti par cette page. Consultez les conditions datées directement chez l’opérateur.' },
    { id: 'depot', title: 'Avant un dépôt', body: 'Ne déposez pas dans l’espoir d’obtenir une offre. Confirmez d’abord l’éligibilité, le minimum, le plafond et les règles de retrait.' },
    { id: 'inscription', title: 'Inscription', body: 'Suivez uniquement les étapes affichées sur le site officiel. Les parcours peuvent différer selon le pays et le type de compte.' },
    { id: 'application-apk', title: 'Application mobile', body: 'Utilisez uniquement les liens et applications publiés par l’opérateur officiel. Cette page ne garantit pas la disponibilité d’un APK.' },
    { id: 'verifier-coupon', title: 'Vérifier le coupon', body: 'Confirmez que le code est accepté et que l’offre correspondante apparaît dans votre compte avant de déposer.' },
    { id: 'code-refuse', title: 'Si le code est refusé', body: 'N’essayez pas de contourner les conditions. Contactez le support officiel et conservez la réponse reçue.' },
    { id: 'verdict', title: 'À retenir', body: 'Les codes et bonus ne garantissent aucun gain. Vérifiez les conditions et jouez uniquement si vous avez 18 ans ou plus.' },
  ],
  en: [
    { id: 'the-code-today', title: 'The code shown today', body: 'The code on this page is the one published by BTTSPredict. Its validity must be confirmed in the operator’s official flow.' },
    { id: 'the-bonuses', title: 'Offers and bonuses', body: 'Offers may change by country, account and date. The operator’s displayed terms always take precedence.' },
    { id: 'activation', title: 'Code activation', body: 'Enter the code only if a promotional field is actually provided. Confirm acceptance before making a deposit.' },
    { id: 'countries', title: 'Country availability', body: 'BTTSPredict does not guarantee that a service or offer is available in every country. Check local rules and account eligibility.' },
    { id: 'code-list', title: 'Promo code list', body: 'Codes are shown on partner pages. We do not invent separate country codes when the operator has not confirmed them.' },
    { id: 'monthly-bonus', title: 'Monthly offers', body: 'This page does not guarantee a monthly schedule or recurring bonus. Check dated terms directly with the operator.' },
    { id: 'deposit', title: 'Before depositing', body: 'Do not deposit in the hope of receiving an offer. First confirm eligibility, minimum deposit, cap and withdrawal rules.' },
    { id: 'sign-up', title: 'Sign-up', body: 'Follow only the steps shown on the official website. Registration flows may differ by country and account type.' },
    { id: 'mobile-app', title: 'Mobile app', body: 'Use only apps and links published by the official operator. This page does not guarantee APK availability.' },
    { id: 'coupon-check', title: 'Check the coupon', body: 'Confirm that the code is accepted and that the corresponding offer appears in your account before depositing.' },
    { id: 'code-rejected', title: 'If the code is rejected', body: 'Do not try to bypass the terms. Contact official support and keep the response.' },
    { id: 'verdict', title: 'Bottom line', body: 'Codes and bonuses do not guarantee a win. Check the terms and participate only if you are 18 or older.' },
  ],
  ar: [
    { id: 'رمز-اليوم', title: 'الرمز المعروض اليوم', body: 'الرمز المعروض هو الذي نشرته BTTSPredict، ويجب التأكد من صلاحيته عبر المسار الرسمي للمشغّل.' },
    { id: 'العروض', title: 'العروض والمكافآت', body: 'قد تختلف العروض حسب البلد والحساب والتاريخ. شروط المشغّل المعروضة هي المرجع النهائي.' },
    { id: 'التفعيل', title: 'تفعيل الرمز', body: 'أدخل الرمز فقط إذا ظهر حقل ترويجي فعلي. تأكد من قبول الرمز قبل الإيداع.' },
    { id: 'البلدان', title: 'التوفر حسب البلد', body: 'لا تضمن BTTSPredict توفر الخدمة أو العرض في كل بلد. تحقق من القواعد المحلية وأهلية حسابك.' },
    { id: 'قائمة-الرموز', title: 'قائمة الرموز الترويجية', body: 'تُعرض الرموز في صفحات الشركاء. لا نخترع رموزاً مختلفة لكل بلد دون تأكيد رسمي.' },
    { id: 'المكافأة-الشهرية', title: 'العروض الشهرية', body: 'لا تضمن هذه الصفحة جدولاً شهرياً أو مكافأة متكررة. راجع الشروط المؤرخة لدى المشغّل.' },
    { id: 'الإيداع', title: 'قبل الإيداع', body: 'لا تودع الأموال أملاً في الحصول على عرض. تحقق أولاً من الأهلية والحد الأدنى والسقف وقواعد السحب.' },
    { id: 'التسجيل', title: 'التسجيل', body: 'اتبع الخطوات المعروضة على الموقع الرسمي فقط. قد تختلف خطوات التسجيل حسب البلد ونوع الحساب.' },
    { id: 'التطبيق', title: 'تطبيق الهاتف', body: 'استخدم التطبيقات والروابط المنشورة من المشغّل الرسمي فقط. لا تضمن هذه الصفحة توفر ملف APK.' },
    { id: 'فحص-القسيمة', title: 'التحقق من القسيمة', body: 'تأكد من قبول الرمز وظهور العرض في حسابك قبل الإيداع.' },
    { id: 'رفض-الرمز', title: 'إذا رُفض الرمز', body: 'لا تحاول تجاوز الشروط. تواصل مع الدعم الرسمي واحتفظ بالرد.' },
    { id: 'الخلاصة', title: 'الخلاصة', body: 'لا تضمن الرموز والمكافآت الفوز. تحقق من الشروط ولا تشارك إلا إذا كان عمرك 18 عاماً أو أكثر.' },
  ],
}

export default function PromoGuideContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const partner = PARTNERS[bookmaker]
  const copy = COPY[lang]
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const others = (Object.keys(PARTNERS) as Bookmaker[]).filter((item) => item !== bookmaker)
  const guideSections = GUIDE_SECTIONS[lang]
  const toc = guideSections.map((item) => ({ id: item.id, title: item.title }))

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-guide={`${bookmaker}-${lang}`} aria-labelledby={`promo-guide-${bookmaker}-${lang}`} className="relative z-10 mx-auto w-full min-w-0 max-w-4xl overflow-x-clip px-4 py-6 sm:px-6">
      <div className="w-full min-w-0 max-w-full rounded-xl border border-white/10 bg-[#141414] p-4 sm:p-6">
        <h2 id={`promo-guide-${bookmaker}-${lang}`} className="text-lg font-bold text-white sm:text-xl">{partner.name} — {copy.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.intro}</p>
        <nav aria-label={copy.links} className="mb-4 flex flex-wrap gap-3 text-xs">
          <Link href={`${publicPrefix}/resultats-verifies`} className="text-[#9DB9E0] underline underline-offset-4">{lang === 'en' ? 'Verified results history' : lang === 'ar' ? 'سجل النتائج الموثقة' : 'Historique des résultats vérifiés'}</Link>
          <Link href={`${publicPrefix}/methodologie`} className="text-[#9DB9E0] underline underline-offset-4">{lang === 'en' ? 'Methodology' : lang === 'ar' ? 'المنهجية' : 'Méthodologie'}</Link>
        </nav>
        <nav aria-label={copy.links} className="mt-4 flex flex-wrap gap-2 text-[11px]">
          {toc.map((item) => <a key={item.id} href={'#' + item.id} className="rounded-md border border-white/10 px-2 py-1 text-[#C9CDD2] hover:border-[#63D471]/40">{item.title}</a>)}
        </nav>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-[#191919] p-3">
          <span className="text-xs text-[#A4A4A4]">{copy.code}</span>
          <bdi dir="ltr" className="select-all text-base font-bold text-white">{partner.code}</bdi>
        </div>
        <h3 className="mt-6 text-base font-bold text-white">{copy.stepsTitle}</h3>
        <ol className="mt-3 grid gap-2 text-sm leading-6 text-[#C9CDD2]">
          {copy.steps.map((step, index) => <li key={step} className="flex gap-3"><span className="shrink-0 font-bold text-[#63D471]">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}
        </ol>
        <p className="mt-4 rounded-lg border-s-2 border-[#D7B75A] bg-[#191919] p-3 text-xs leading-5 text-[#C9CDD2]">{copy.warning}</p>
        <nav aria-label={copy.links} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <span className="w-full font-semibold text-white">{copy.links}</span>
          {others.map((item) => <Link key={item} href={`${publicPrefix}${PARTNERS[item].href}`} className="text-[#63D471] underline underline-offset-4">{PARTNERS[item].name} · {PARTNERS[item].code}</Link>)}
        </nav>
        <div className="mt-6 space-y-3">
          {guideSections.map((item) => (
            <section key={item.id} id={item.id} className="scroll-mt-24 border-t border-white/[0.07] pt-3">
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-[#AEB8C4]">{item.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-5 text-xs leading-5 text-[#7A8590]">{copy.responsible}</p>
      </div>
    </section>
  )
}
