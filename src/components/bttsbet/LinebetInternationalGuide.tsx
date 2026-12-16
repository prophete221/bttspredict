type Lang = 'fr' | 'en' | 'ar'

const COPY = {
  fr: {
    title: 'Partenariat international LineBet · code VISION221',
    intro: 'BTTSPredict est partenaire international de LineBet. Le code VISION221 est présenté dans le cadre de ce partenariat, qui n’est pas limité au Sénégal ni à une région particulière. L’accès au site et les offres peuvent toutefois dépendre du pays, de la réglementation et du compte.',
    stepsTitle: 'Comment vérifier le code',
    steps: [
      ['Accéder à LineBet', 'Utilisez le lien partenaire BTTSPredict et vérifiez que le site officiel vous permet légalement de créer un compte depuis votre pays.'],
      ['Saisir VISION221', 'Si le formulaire propose un champ partenaire ou promotionnel, saisissez le code en respectant les majuscules.'],
      ['Lire l’offre affichée', 'Avant tout dépôt, vérifiez le bonus réellement attribué, le plafond, le dépôt minimum, le wagering, les cotes admissibles et la date limite.'],
    ],
    countryTitle: 'Partenariat international, conditions selon le marché',
    country: 'Le partenariat BTTSPredict–LineBet est international. Cela ne signifie pas que l’offre est disponible dans chaque juridiction : les restrictions légales, les devises, les moyens de paiement et les promotions peuvent varier.',
    faqTitle: 'Questions fréquentes',
    faq: [
      ['Le partenariat est-il réservé au Sénégal ?', 'Non. Il s’agit d’un partenariat international. Le pays de résidence peut néanmoins déterminer l’accès au service et les conditions proposées.'],
      ['Le code garantit-il automatiquement un bonus ?', 'Non. Vérifiez que VISION221 est accepté et que l’offre apparaît dans votre compte avant de déposer.'],
      ['Les conditions sont-elles identiques dans tous les pays ?', 'Pas nécessairement. Le récapitulatif affiché dans votre compte et le règlement applicable à votre marché font foi.'],
    ],
    note: '18+ · Les paris comportent un risque de perte. Aucun gain n’est garanti. Lien affilié.',
  },
  en: {
    title: 'LineBet international partnership · VISION221 code',
    intro: 'BTTSPredict is an international LineBet partner. Code VISION221 is presented under this partnership, which is not limited to Senegal or one particular region. Website access and offers may still depend on country, regulation and account.',
    stepsTitle: 'How to check the code',
    steps: [
      ['Access LineBet', 'Use the BTTSPredict partner link and check that the official website legally allows account creation from your country.'],
      ['Enter VISION221', 'If the form provides a partner or promo field, enter the code with the exact capital letters.'],
      ['Read the displayed offer', 'Before depositing, check the bonus actually credited, cap, minimum deposit, wagering, qualifying odds and expiry date.'],
    ],
    countryTitle: 'International partnership, market-specific terms',
    country: 'The BTTSPredict–LineBet partnership is international. This does not mean the offer is available in every jurisdiction: legal restrictions, currencies, payment methods and promotions may vary.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Is the partnership limited to Senegal?', 'No. It is an international partnership. Your country of residence may still determine service access and the terms offered.'],
      ['Does the code automatically guarantee a bonus?', 'No. Check that VISION221 is accepted and that the offer appears in your account before depositing.'],
      ['Are the terms identical in every country?', 'Not necessarily. The offer summary in your account and the rules applicable to your market take precedence.'],
    ],
    note: '18+ · Betting carries a risk of loss. No winnings are guaranteed. Affiliate link.',
  },
  ar: {
    title: 'شراكة LineBet الدولية · الرمز VISION221',
    intro: 'BTTSPredict شريك دولي لـ LineBet. ويُعرض الرمز VISION221 ضمن هذه الشراكة التي لا تقتصر على السنغال أو منطقة محددة. ومع ذلك قد يعتمد الوصول إلى الموقع والعروض على البلد والتنظيم والحساب.',
    stepsTitle: 'كيفية التحقق من الرمز',
    steps: [
      ['الدخول إلى LineBet', 'استخدم رابط الشريك BTTSPredict وتحقق من أن الموقع الرسمي يسمح قانونياً بإنشاء حساب من بلدك.'],
      ['أدخل VISION221', 'إذا وفر النموذج خانة للشريك أو الرمز الترويجي، فأدخل الرمز مع الحفاظ على الأحرف الكبيرة.'],
      ['اقرأ العرض الظاهر', 'قبل الإيداع، تحقق من المكافأة المضافة فعلياً والسقف والحد الأدنى للإيداع ومتطلبات الرهان والمعاملات المؤهلة وتاريخ الانتهاء.'],
    ],
    countryTitle: 'شراكة دولية وشروط تختلف حسب السوق',
    country: 'شراكة BTTSPredict وLineBet دولية. لكن ذلك لا يعني توفر العرض في كل ولاية قضائية؛ فقد تختلف القيود القانونية والعملات ووسائل الدفع والعروض.',
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      ['هل تقتصر الشراكة على السنغال؟', 'لا. إنها شراكة دولية. ومع ذلك قد يحدد بلد الإقامة إمكانية الوصول إلى الخدمة والشروط المعروضة.'],
      ['هل يضمن الرمز الحصول على مكافأة تلقائياً؟', 'لا. تحقق من قبول VISION221 وظهور العرض في حسابك قبل الإيداع.'],
      ['هل الشروط متطابقة في جميع البلدان؟', 'ليس بالضرورة. تكون الأولوية لملخص العرض في حسابك والقواعد المطبقة على سوقك.'],
    ],
    note: '18+ · تنطوي المراهنات على مخاطر الخسارة. لا توجد أرباح مضمونة. رابط تابع.',
  },
} as const

export default function LinebetInternationalGuide({ lang }: { lang: Lang }) {
  const copy = COPY[lang]
  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-linebet-international-guide className="relative z-10 mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
      <div className="rounded-2xl border border-[var(--at-line)] bg-[var(--at-surface-1)] p-4 sm:p-6">
        <h2 className="text-xl font-bold text-[var(--at-text-1)]">{copy.title}</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{copy.intro}</p>
        <h3 className="mt-6 font-bold text-[var(--at-text-1)]">{copy.stepsTitle}</h3>
        <ol className="mt-3 grid gap-3">
          {copy.steps.map(([title, description], index) => (
            <li key={title} className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
              <strong className="text-[var(--at-text-1)]">{String(index + 1).padStart(2, '0')} · {title}</strong>
              <p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{description}</p>
            </li>
          ))}
        </ol>
        <h3 className="mt-6 font-bold text-[var(--at-text-1)]">{copy.countryTitle}</h3>
        <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{copy.country}</p>
        <h3 className="mt-6 font-bold text-[var(--at-text-1)]">{copy.faqTitle}</h3>
        <dl className="mt-3 grid gap-3">
          {copy.faq.map(([question, answer]) => (
            <div key={question} className="rounded-xl border border-[var(--at-line)] p-3">
              <dt className="font-semibold text-[var(--at-text-1)]">{question}</dt>
              <dd className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-t border-[var(--at-line)] pt-4 text-xs text-[var(--at-text-3)]">{copy.note}</p>
      </div>
    </section>
  )
}
