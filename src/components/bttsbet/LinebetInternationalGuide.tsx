type Lang = 'fr' | 'en' | 'ar'

const COPY = {
  fr: {
    title: 'Code partenaire Linebet VISION221 : vérification',
    intro: 'BTTSPredict présente VISION221 comme code partenaire Linebet. Son acceptation et une éventuelle promotion associée n’ont pas été confirmées indépendamment. La disponibilité dépend du pays et du compte.',
    stepsTitle: 'Comment vérifier le code',
    steps: [
      ['Copier le code', 'Recopiez VISION221 en respectant les majuscules et sans espace.'],
      ['Vérifier le champ', 'Saisissez-le uniquement si Linebet affiche un champ de code promotionnel, puis vérifiez son acceptation.'],
      ['Lire les conditions', 'Consultez les règles affichées pour votre pays et votre compte avant toute décision de dépôt.'],
    ],
    countryTitle: 'Disponibilité selon le pays',
    country: 'Cette page ne confirme pas que VISION221 fonctionne dans tous les pays, ni au Sénégal ou dans un autre marché précis. Demandez confirmation à Linebet et vérifiez les règles locales.',
    faqTitle: 'Questions fréquentes',
    faq: [
      ['Quel est le code présenté ?', 'VISION221, avec les lettres majuscules.'],
      ['Le code garantit-il un bonus ?', 'Non. Aucun bonus précis ni montant n’est confirmé pour ce code.'],
      ['Que faire si le code est refusé ?', 'Vérifiez la saisie et demandez à l’assistance Linebet si le code est disponible pour votre compte.'],
    ],
    note: '18+ · Les paris comportent un risque de perte. Aucun gain n’est garanti. Lien affilié.',
  },
  en: {
    title: 'Linebet partner code VISION221: verification',
    intro: 'BTTSPredict displays VISION221 as a Linebet partner code. Its acceptance and any associated promotion have not been independently confirmed. Availability depends on country and account.',
    stepsTitle: 'How to check the code',
    steps: [
      ['Copy the code', 'Copy VISION221 exactly, keeping the capital letters and adding no spaces.'],
      ['Check for a field', 'Enter it only if Linebet displays a promo-code field, then confirm that it is accepted.'],
      ['Read the terms', 'Review the rules shown for your country and account before deciding whether to deposit.'],
    ],
    countryTitle: 'Availability by country',
    country: 'This page does not confirm that VISION221 works in every country, including Senegal or any other specific market. Ask Linebet and check local rules.',
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Which code is displayed?', 'VISION221, with capital letters.'],
      ['Does the code guarantee a bonus?', 'No. No specific bonus or amount is confirmed for this code.'],
      ['What if the code is rejected?', 'Check the spelling and ask Linebet support whether the code is available for your account.'],
    ],
    note: '18+ · Betting carries a risk of loss. No winnings are guaranteed. Affiliate link.',
  },
  ar: {
    title: 'رمز Linebet الشريك VISION221: التحقق',
    intro: 'تعرض BTTSPredict الرمز VISION221 كرمز شريك لـ Linebet. ولم يتم تأكيد قبوله أو أي عرض مرتبط به بشكل مستقل. يعتمد التوفر على البلد والحساب.',
    stepsTitle: 'كيفية التحقق من الرمز',
    steps: [
      ['انسخ الرمز', 'انسخ VISION221 كما هو مع الحفاظ على الأحرف الكبيرة ومن دون مسافات.'],
      ['تحقق من الخانة', 'أدخله فقط إذا عرضت Linebet خانة للرمز الترويجي، ثم تأكد من قبوله.'],
      ['اقرأ الشروط', 'راجع القواعد المعروضة لبلدك وحسابك قبل اتخاذ قرار الإيداع.'],
    ],
    countryTitle: 'التوفر حسب البلد',
    country: 'لا تؤكد هذه الصفحة أن VISION221 يعمل في كل البلدان، بما فيها السنغال أو أي سوق محدد آخر. اطلب التأكيد من Linebet وراجع القواعد المحلية.',
    faqTitle: 'الأسئلة الشائعة',
    faq: [
      ['ما الرمز المعروض؟', 'VISION221 مع الحفاظ على الأحرف الكبيرة.'],
      ['هل يضمن الرمز مكافأة؟', 'لا. لم يتم تأكيد أي مكافأة محددة أو مبلغ لهذا الرمز.'],
      ['ماذا أفعل إذا رُفض الرمز؟', 'تحقق من كتابته واسأل دعم Linebet عما إذا كان متاحاً لحسابك.'],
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
