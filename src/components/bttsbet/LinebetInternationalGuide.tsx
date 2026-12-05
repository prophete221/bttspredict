import { getDakarDateString } from '@/lib/dakar-date'

type Lang = 'fr' | 'en' | 'ar'

const COPY = {
  fr: {
    updated: 'Guide mis à jour le',
    introTitle: 'Quel est le code promo Linebet ?',
    intro: 'Le code promo Linebet présenté par BTTSPredict est VISION221 — Cette page explique comment le vérifier et où le saisir si Linebet propose un champ de code pour votre inscription. Le fait qu’un code soit présenté comme international ne garantit pas son acceptation dans chaque pays ou pour chaque compte.',
    useTitle: 'Comment utiliser le code promo Linebet VISION221 ?',
    use: [
      ['Vérifier votre éligibilité', 'Ouvrez Linebet depuis le lien officiel et vérifiez que le service et l’offre sont disponibles pour votre pays et votre compte.'],
      ['Commencer l’inscription Linebet', 'Choisissez uniquement un mode d’inscription proposé dans le formulaire officiel.'],
      ['Saisir VISION221', 'Si un champ « Code promo » ou « Code promotionnel » apparaît, entrez VISION221 exactement, en majuscules et sans espace.'],
      ['Lire les conditions avant de déposer', 'Vérifiez que l’offre correspondante est affichée, puis lisez le plafond, les exigences de mise, les délais et les règles de retrait. Ne déposez pas si ces conditions ne sont pas claires.'],
    ],
    bonusTitle: 'Bonus Linebet : ce qui est annoncé et ce qui reste à vérifier',
    bonus: 'L’offre communiquée avec VISION221 annonce un bonus de dépôt pouvant aller jusqu’à 300 %, du cashback et des bonus hebdomadaires. Ces avantages sont des annonces, pas une confirmation des conditions applicables à votre compte. Le montant, la devise, le plafond, l’éligibilité, les exigences de mise et la disponibilité peuvent varier.',
    countryTitle: 'Le code promo Linebet fonctionne-t-il dans tous les pays ?',
    country: 'Non, il ne faut pas supposer qu’un code fonctionne partout. La disponibilité dépend des pays desservis par Linebet, des règles locales et des conditions appliquées au compte. Vérifiez directement auprès de Linebet si VISION221 est accepté dans votre pays. BTTSPredict ne publie pas de liste de pays admissibles non confirmée.',
    signupTitle: 'Inscription Linebet : où saisir le code promo ?',
    signup: 'L’emplacement du champ peut varier selon le parcours d’inscription, le pays ou la version du site et de l’application. Si aucun champ n’apparaît, demandez à l’assistance Linebet où le code peut être saisi. Ne créez pas un deuxième compte pour essayer de contourner un refus.',
    couponTitle: 'Coupon Linebet : code promo ou coupon de pari ?',
    coupon: 'Un code promo comme VISION221 concerne une offre liée à l’inscription ou au compte. Un coupon de pari est un ticket contenant une ou plusieurs sélections. Ce sont deux éléments différents : vérifiez le code dans le parcours d’inscription et le coupon dans l’historique des paris.',
    questionsTitle: 'Questions fréquentes sur le code promo Linebet',
    questions: [
      ['Quel est le code promo Linebet ?', 'Le code présenté sur cette page est VISION221 — Vérifiez sa reconnaissance par Linebet avant tout dépôt.'],
      ['Vous cherchez « Linebet code promo » ?', 'La formulation désigne la même recherche : le code affiché par BTTSPredict est VISION221 — Son acceptation dépend de votre pays et de votre compte.'],
      ['Le code promo Linebet expire-t-il ?', 'Aucune date d’expiration n’est confirmée ici. Vérifiez la validité de VISION221 et les conditions actuelles directement auprès de Linebet.'],
      ['Que faire si Linebet refuse VISION221 ?', 'Vérifiez la saisie, l’éligibilité de votre compte et les conditions de votre pays avec l’assistance officielle avant tout dépôt.'],
    ],
    note: '18+ · Les paris sportifs comportent un risque de perte. Aucun gain n’est garanti. BTTSPredict peut percevoir une commission via ses liens affiliés.',
  },
  en: {
    updated: 'Guide updated on',
    introTitle: 'What is the Linebet promo code?',
    intro: 'The Linebet promo code presented by BTTSPredict is VISION221 — This guide explains how to check it and where to enter it if Linebet provides a promo-code field during registration. Calling a code international does not guarantee acceptance in every country or on every account.',
    useTitle: 'How do you use the Linebet promo code VISION221?',
    use: [
      ['Check availability', 'Open Linebet through its official link and check that the service and offer are available for your country and account.'],
      ['Start Linebet sign-up', 'Choose only a registration method shown in the official form.'],
      ['Enter VISION221', 'If a “Promo code” field appears, enter VISION221 exactly, in capital letters and with no spaces.'],
      ['Read the terms before depositing', 'Check that the matching offer is displayed, then review its cap, wagering requirements, deadlines and withdrawal rules. Do not deposit if the terms are unclear.'],
    ],
    bonusTitle: 'Linebet bonus: what is advertised and what you must check',
    bonus: 'The offer communicated with VISION221 advertises a deposit bonus of up to 300%, cashback and weekly bonuses. These are advertised benefits, not confirmation of the terms applicable to your account. Amounts, currency, caps, eligibility, wagering requirements and availability may vary.',
    countryTitle: 'Does the Linebet promo code work in every country?',
    country: 'Do not assume that a code works everywhere. Availability depends on the countries served by Linebet, local rules and the terms applied to your account. Ask Linebet directly whether VISION221 is accepted in your country. BTTSPredict does not publish an unverified list of eligible countries.',
    signupTitle: 'Linebet sign-up: where do you enter the promo code?',
    signup: 'The field location may vary by registration method, country, or website and app version. If no field appears, ask Linebet support where the code can be entered. Do not create a second account to work around a rejection.',
    couponTitle: 'Linebet coupon: promo code or betting coupon?',
    coupon: 'A promo code such as VISION221 relates to an offer connected with registration or an account. A betting coupon is a ticket containing one or more selections. They are different: check the promo code during registration and the coupon in your bet history.',
    questionsTitle: 'Linebet promo code FAQs',
    questions: [
      ['What is the Linebet promo code?', 'The code shown on this page is VISION221 — Check that Linebet recognises it before depositing.'],
      ['Does Linebet accept VISION221 in my country?', 'Availability depends on your country and account. Confirm acceptance and the current terms with Linebet directly.'],
      ['Does the Linebet promo code expire?', 'No expiry date is confirmed here. Check the validity of VISION221 and the current terms directly with Linebet.'],
      ['What if Linebet rejects VISION221?', 'Check the spelling, account eligibility and country-specific terms with official support before depositing.'],
    ],
    note: '18+ · Sports betting carries a risk of loss. No winnings are guaranteed. BTTSPredict may earn a commission from affiliate links.',
  },
  ar: {
    updated: 'آخر تحديث للدليل في',
    introTitle: 'ما هو الرمز الترويجي لـ Linebet؟',
    intro: 'الرمز الترويجي الذي تعرضه BTTSPredict لـ Linebet هو VISION221 — يشرح هذا الدليل كيفية التحقق منه وأين يمكن إدخاله إذا وفّرت Linebet خانة للرمز أثناء التسجيل. وصف الرمز بأنه دولي لا يضمن قبوله في كل بلد أو لكل حساب.',
    useTitle: 'كيف تستخدم رمز Linebet الترويجي VISION221؟',
    use: [
      ['تحقق من التوافر', 'افتح Linebet عبر الرابط الرسمي وتحقق من توفر الخدمة والعرض لبلدك وحسابك.'],
      ['ابدأ التسجيل في Linebet', 'اختر طريقة التسجيل التي يعرضها النموذج الرسمي فقط.'],
      ['أدخل VISION221', 'إذا ظهرت خانة للرمز الترويجي، فأدخل VISION221 كما هو، بأحرف كبيرة ومن دون مسافات.'],
      ['اقرأ الشروط قبل الإيداع', 'تحقق من ظهور العرض المطابق، ثم راجع السقف وشروط المراهنة والمواعيد وقواعد السحب. لا تودع إذا لم تكن الشروط واضحة.'],
    ],
    bonusTitle: 'مكافأة Linebet: ما هو معلن وما يجب التحقق منه',
    bonus: 'العرض المرتبط بـ VISION221 يعلن عن مكافأة إيداع تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. هذه مزايا معلنة وليست تأكيدًا للشروط المطبقة على حسابك. قد تختلف المبالغ والعملة والسقف والأهلية وشروط المراهنة والتوافر.',
    countryTitle: 'هل يعمل رمز Linebet الترويجي في جميع البلدان؟',
    country: 'لا تفترض أن الرمز يعمل في كل مكان. يعتمد التوافر على البلدان التي تخدمها Linebet والقواعد المحلية والشروط المطبقة على حسابك. اسأل Linebet مباشرة عما إذا كان VISION221 مقبولًا في بلدك. لا تنشر BTTSPredict قائمة غير مؤكدة بالبلدان المؤهلة.',
    signupTitle: 'التسجيل في Linebet: أين تدخل الرمز الترويجي؟',
    signup: 'قد يختلف موضع الخانة حسب طريقة التسجيل والبلد وإصدار الموقع أو التطبيق. إذا لم تظهر الخانة، اسأل دعم Linebet عن مكان إدخال الرمز. لا تنشئ حسابًا ثانيًا لتجاوز الرفض.',
    couponTitle: 'قسيمة Linebet: رمز ترويجي أم قسيمة رهان؟',
    coupon: 'الرمز الترويجي مثل VISION221 يتعلق بعرض مرتبط بالتسجيل أو الحساب. أما قسيمة الرهان فهي تذكرة تضم اختيارًا واحدًا أو أكثر. هذان شيئان مختلفان: تحقق من الرمز أثناء التسجيل ومن القسيمة في سجل رهاناتك.',
    questionsTitle: 'الأسئلة الشائعة حول رمز Linebet الترويجي',
    questions: [
      ['ما هو رمز Linebet الترويجي؟', 'الرمز المعروض في هذه الصفحة هو VISION221 — تحقق من قبوله لدى Linebet قبل الإيداع.'],
      ['هل تقبل Linebet الرمز VISION221 في بلدي؟', 'يعتمد التوافر على بلدك وحسابك. تأكد من القبول والشروط الحالية مباشرة لدى Linebet.'],
      ['هل تنتهي صلاحية رمز Linebet الترويجي؟', 'لا يوجد تاريخ انتهاء مؤكد هنا. تحقق من صلاحية VISION221 والشروط الحالية مباشرة لدى Linebet.'],
      ['ماذا أفعل إذا رفضت Linebet الرمز VISION221؟', 'تحقق من كتابة الرمز وأهلية الحساب وشروط بلدك مع الدعم الرسمي قبل الإيداع.'],
    ],
    note: '+18 · المراهنات الرياضية تنطوي على خطر الخسارة. لا توجد أرباح مضمونة. قد تحصل BTTSPredict على عمولة من روابط الإحالة.',
  },
} as const

export default function LinebetInternationalGuide({ lang }: { lang: Lang }) {
  const copy = COPY[lang]
  const today = getDakarDateString()
  const [year, month, day] = today.split('-')
  const dateLabel = lang === 'fr' ? `${day}/${month}/${year}` : today

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-linebet-international-guide
      className="relative z-10 mx-auto w-full min-w-0 max-w-4xl overflow-x-clip px-4 pb-10 pt-6 sm:px-6">
      <div className="w-full min-w-0 max-w-full rounded-xl border border-[#303030] bg-[#141414] p-4 sm:p-6">
        <p className="mb-4 text-xs font-semibold text-[#9DABBB]">{copy.updated} <time dateTime={today}>{dateLabel}</time></p>
        <article>
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.introTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.intro}</p>
        </article>
        <article className="mt-7">
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.useTitle}</h2>
          <ol className="mt-3 grid gap-3">
            {copy.use.map((step, index) => {
              const [title, body] = step
              return (
              <li key={title} className="flex gap-3 rounded-lg border border-white/10 bg-[#191919] p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2F7DFF] text-xs font-bold text-white">{String(index + 1).padStart(2, '0')}</span>
                <div><h3 className="text-sm font-semibold text-white">{title}</h3><p className="mt-1 text-xs leading-5 text-[#A4A4A4]">{body}</p></div>
              </li>
              )
            })}
          </ol>
        </article>
        <article className="mt-7">
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.bonusTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.bonus}</p>
        </article>
        <article className="mt-7">
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.countryTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.country}</p>
        </article>
        <article className="mt-7">
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.signupTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.signup}</p>
        </article>
        <article className="mt-7">
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.couponTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.coupon}</p>
        </article>
        <article className="mt-7">
          <h2 className="text-lg font-bold text-white sm:text-xl">{copy.questionsTitle}</h2>
          <div className="mt-3 space-y-3">
            {copy.questions.map((item) => {
              const [question, answer] = item
              return (
              <div key={question} className="rounded-lg border border-white/10 bg-[#191919] p-3">
                <h3 className="text-sm font-semibold text-white">{question}</h3>
                <p className="mt-1 text-xs leading-5 text-[#A4A4A4]">{answer}</p>
              </div>
              )
            })}
          </div>
        </article>
        <p className="mt-7 border-s-2 border-[#2F7DFF] ps-3 text-xs leading-5 text-[#A4A4A4]">{copy.note}</p>
      </div>
    </section>
  )
}
