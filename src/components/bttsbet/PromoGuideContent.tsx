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

export default function PromoGuideContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const partner = PARTNERS[bookmaker]
  const copy = COPY[lang]
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const others = (Object.keys(PARTNERS) as Bookmaker[]).filter((item) => item !== bookmaker)

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-guide={`${bookmaker}-${lang}`} aria-labelledby={`promo-guide-${bookmaker}-${lang}`} className="relative z-10 mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
      <div className="rounded-xl border border-white/10 bg-[#141414] p-4 sm:p-6">
        <h2 id={`promo-guide-${bookmaker}-${lang}`} className="text-lg font-bold text-white sm:text-xl">{partner.name} — {copy.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.intro}</p>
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
          {others.map((item) => <Link key={item} href={`${prefix}${PARTNERS[item].href}`} className="text-[#63D471] underline underline-offset-4">{PARTNERS[item].name} · {PARTNERS[item].code}</Link>)}
        </nav>
        <p className="mt-5 text-xs leading-5 text-[#7A8590]">{copy.responsible}</p>
      </div>
    </section>
  )
}
