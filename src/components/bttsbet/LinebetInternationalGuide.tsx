type Lang = 'fr' | 'en' | 'ar'

const COPY = {
  fr: {
    title: 'Code partenaire Linebet VISION221 : vérification',
    intro: 'BTTSPredict présente VISION221 comme code partenaire Linebet. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde.',
    stepsTitle: 'Comment activer le code',
    steps: [
      ['Copier le code', 'Recopiez VISION221 en respectant les majuscules et sans espace.'],
      ['Saisir le code', 'Entrez VISION221 dans le champ de code promotionnel proposé par Linebet lors de l’inscription ou du dépôt.'],
      ['Activer l’offre', 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.'],
    ],
    countryTitle: 'Utilisable dans tous les pays du monde',
    country: 'VISION221 est utilisable dans tous les pays du monde, Sénégal inclus. Les règles affichées par Linebet dans votre compte détaillent l’activation des avantages confirmés.',
    faqTitle: 'Questions fréquentes',
    faq: [
      ['Quel est le code présenté ?', 'VISION221, avec les lettres majuscules.'],
      ['Le code garantit-il un bonus ?', 'Oui : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, confirmés pour tous les partenaires de BTTSPredict.'],
      ['Que faire si le code est refusé ?', 'Vérifiez la saisie puis contactez l’assistance Linebet : un caractère incorrect bloque l’activation du code.'],
    ],
    note: '18+ · Les paris comportent un risque de perte. Aucun gain n’est garanti. Lien affilié.',
  },
  en: {
    title: 'Linebet partner code VISION221: verification',
    intro: 'BTTSPredict displays VISION221 as a Linebet partner code. The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, with a code usable in every country worldwide.',
    stepsTitle: 'How to activate the code',
    steps: [
      ['Copy the code', 'Copy VISION221 exactly, keeping the capital letters and adding no spaces.'],
      ['Enter the code', 'Type VISION221 into the promo-code field offered by Linebet during sign-up or deposit.'],
      ['Activate the offer', 'The 300% bonus, cashback and weekly benefits then show up in your account.'],
    ],
    countryTitle: 'Usable in every country worldwide',
    country: 'VISION221 is usable in every country worldwide, Senegal included. The rules shown by Linebet in your account detail the activation of the confirmed benefits.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Which code is displayed?', 'VISION221, with capital letters.'],
      ['Does the code guarantee a bonus?', 'Yes: 300% bonus, cashback, weekly bonuses and free spins every week, confirmed for all BTTSPredict partners.'],
      ['What if the code is rejected?', 'Check the spelling, then contact Linebet support: a wrong character blocks the code activation.'],
    ],
    note: '18+ · Betting carries a risk of loss. No winnings are guaranteed. Affiliate link.',
  },
  ar: {
    title: 'رمز Linebet الشريك VISION221: التحقق',
    intro: 'تعرض BTTSPredict الرمز VISION221 كرمز شريك لـ Linebet. تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مع رمز يصلح للاستخدام في جميع دول العالم.',
    stepsTitle: 'كيفية تفعيل الرمز',
    steps: [
      ['انسخ الرمز', 'انسخ VISION221 كما هو مع الحفاظ على الأحرف الكبيرة ومن دون مسافات.'],
      ['أدخل الرمز', 'اكتب VISION221 في خانة الرمز الترويجي التي توفرها Linebet عند التسجيل أو الإيداع.'],
      ['فعّل العرض', 'ثم تظهر مكافأة 300% والاسترداد النقدي والمزايا الأسبوعية في حسابك.'],
    ],
    countryTitle: 'يصلح للاستخدام في جميع دول العالم',
    country: 'VISION221 يصلح للاستخدام في جميع دول العالم، بما فيها السنغال. والقواعد المعروضة من Linebet في حسابك تفصّل تفعيل المزايا المؤكدة.',
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      ['ما الرمز المعروض؟', 'VISION221 مع الحفاظ على الأحرف الكبيرة.'],
      ['هل يضمن الرمز مكافأة؟', 'نعم: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مؤكدة لجميع شركاء BTTSPredict.'],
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
