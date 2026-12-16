type Lang = 'fr' | 'en' | 'ar'

const COPY = {
  fr: {
    title: 'Code partenaire Linebet VISION221 : vérification',
    intro: 'BTTSPredict présente VISION221 comme code partenaire dans le cadre de son partenariat international avec Linebet. La disponibilité du service, l’éligibilité au code et les conditions de l’offre dépendent du pays du compte et des règles de Linebet.',
    stepsTitle: 'Comment activer le code',
    steps: [
      ['Copier le code', 'Recopiez VISION221 en respectant les majuscules et sans espace.'],
      ['Saisir le code', 'Entrez VISION221 dans le champ de code promotionnel proposé par Linebet lors de l’inscription ou du dépôt.'],
      ['Activer l’offre', 'Si le code est accepté, consultez dans votre compte les conditions exactes de l’offre affichée par Linebet avant tout dépôt.'],
    ],
    countryTitle: 'Partenariat international, disponibilité selon le pays',
    country: 'Le partenariat BTTSPredict–Linebet est international, et non limité au Sénégal ou à l’Afrique. L’accès au service et l’éligibilité à une promotion dépendent toutefois du pays du compte et des règles de Linebet.',
    faqTitle: 'Questions fréquentes',
    faq: [
      ['Quel est le code présenté ?', 'VISION221, avec les lettres majuscules.'],
      ['Le code garantit-il un bonus ?', 'Non. Le partenariat est international, mais cela ne garantit pas l’accès à une promotion précise. Vérifiez les conditions et l’éligibilité dans votre compte Linebet.'],
      ['Que faire si le code est refusé ?', 'Vérifiez la saisie puis contactez l’assistance Linebet : un caractère incorrect bloque l’activation du code.'],
    ],
    note: '18+ · Les paris comportent un risque de perte. Aucun gain n’est garanti. Lien affilié.',
  },
  en: {
    title: 'Linebet partner code VISION221: verification',
    intro: 'BTTSPredict presents VISION221 under its international partnership with Linebet. Service access, code eligibility and offer terms depend on the account country and Linebet\'s rules.',
    stepsTitle: 'How to activate the code',
    steps: [
      ['Copy the code', 'Copy VISION221 exactly, keeping the capital letters and adding no spaces.'],
      ['Enter the code', 'Type VISION221 into the promo-code field offered by Linebet during sign-up or deposit.'],
      ['Activate the offer', 'If the code is accepted, check the exact offer terms shown in your Linebet account before depositing.'],
    ],
    countryTitle: 'International partnership, country-specific availability',
    country: 'BTTSPredict\'s partnership with Linebet is international, not Senegal-only or Africa-only. Service access and promotion eligibility still depend on the account country and Linebet\'s rules.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Which code is displayed?', 'VISION221, with capital letters.'],
      ['Does the code guarantee a bonus?', 'No. The partnership is international, but that does not guarantee access to a specific promotion. Check the eligibility and terms in your Linebet account.'],
      ['What if the code is rejected?', 'Check the spelling, then contact Linebet support: a wrong character blocks the code activation.'],
    ],
    note: '18+ · Betting carries a risk of loss. No winnings are guaranteed. Affiliate link.',
  },
  ar: {
    title: 'رمز Linebet الشريك VISION221: التحقق',
    intro: 'تقدم BTTSPredict الرمز VISION221 ضمن شراكتها الدولية مع Linebet. ويعتمد الوصول إلى الخدمة وأهلية الرمز وشروط العرض على بلد الحساب وقواعد Linebet.',
    stepsTitle: 'كيفية تفعيل الرمز',
    steps: [
      ['انسخ الرمز', 'انسخ VISION221 كما هو مع الحفاظ على الأحرف الكبيرة ومن دون مسافات.'],
      ['أدخل الرمز', 'اكتب VISION221 في خانة الرمز الترويجي التي توفرها Linebet عند التسجيل أو الإيداع.'],
      ['فعّل العرض', 'إذا تم قبول الرمز، فتحقق من شروط العرض الدقيقة الظاهرة في حساب Linebet قبل الإيداع.'],
    ],
    countryTitle: 'شراكة دولية وتوفر حسب البلد',
    country: 'شراكة BTTSPredict مع Linebet دولية وليست مقتصرة على السنغال أو أفريقيا. ومع ذلك، يعتمد الوصول إلى الخدمة وأهلية العرض على بلد الحساب وقواعد Linebet.',
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      ['ما الرمز المعروض؟', 'VISION221 مع الحفاظ على الأحرف الكبيرة.'],
      ['هل يضمن الرمز مكافأة؟', 'لا. الشراكة دولية، لكن ذلك لا يضمن الوصول إلى عرض ترويجي محدد. تحقق من الأهلية والشروط في حساب Linebet.'],
      ['ماذا أفعل إذا رُفض الرمز؟', 'تحقق من كتابته ثم تواصل مع دعم Linebet: حرف خاطئ يمنع تفعيل الرمز.'],
    ],
    note: '+18 · المراهنات تنطوي على خطر الخسارة. لا توجد أرباح مضمونة. رابط إحالة.',
  },
} as const

export default function LinebetInternationalGuide({ lang }: { lang: Lang }) {
  const copy = COPY[lang]
  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-linebet-international-guide className="relative z-10 mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
      <div className="rounded-xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-6">
        <h2 className="text-lg font-bold text-[var(--at-text-1)] sm:text-xl">{copy.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--at-text-2)]">{copy.intro}</p>
        <h3 className="mt-5 text-sm font-bold text-[var(--at-text-1)]">{copy.stepsTitle}</h3>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          {copy.steps.map((step, index) => {
            const [title, body] = step
            return (
              <li key={title} className="rounded-lg border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
                <span className="text-xs font-bold text-[var(--at-accent-bright)]">0{index + 1}</span>
                <h4 className="mt-1 text-sm font-semibold text-[var(--at-text-1)]">{title}</h4>
                <p className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{body}</p>
              </li>
            )
          })}
        </ol>
        <h3 className="mt-5 text-sm font-bold text-[var(--at-text-1)]">{copy.countryTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--at-text-2)]">{copy.country}</p>
        <h3 className="mt-5 text-sm font-bold text-[var(--at-text-1)]">{copy.faqTitle}</h3>
        <dl className="mt-2 grid gap-2 sm:grid-cols-3">
          {copy.faq.map((item) => {
            const [question, answer] = item
            return (
              <div key={question} className="rounded-lg border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
                <dt className="text-sm font-semibold text-[var(--at-text-1)]">{question}</dt>
                <dd className="mt-1 text-xs leading-5 text-[var(--at-text-2)]">{answer}</dd>
              </div>
            )
          })}
        </dl>
        <p className="mt-5 border-s-2 border-[var(--at-accent)] ps-3 text-xs leading-5 text-[var(--at-text-3)]">{copy.note}</p>
      </div>
    </section>
  )
}
