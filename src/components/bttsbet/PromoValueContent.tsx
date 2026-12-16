import OneXbetCountryCaps from './OneXbetCountryCaps'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const FACTS = {
  linebet: {
    name: 'LineBet', code: 'VISION221',
    fr: { deposit: 'Selon le pays, la devise et les moyens de paiement proposés par LineBet', bonus: 'Bonus de 200 % annoncé ; plafond et attribution exacte au code à confirmer', wagering: 'À confirmer dans le récapitulatif de l’offre', bets: 'À confirmer dans le règlement applicable au compte', deadline: 'À confirmer dans le compte', codeStatus: 'Partenariat international BTTSPredict ; code VISION221' },
    en: { deposit: 'Depends on country, currency and LineBet payment methods', bonus: '200% bonus advertised; cap and exact code attribution to be confirmed', wagering: 'Confirm in the offer summary', bets: 'Confirm in the rules applicable to the account', deadline: 'Confirm in the account', codeStatus: 'BTTSPredict international partnership; code VISION221' },
    ar: { deposit: 'بحسب البلد والعملة ووسائل الدفع المتاحة لدى LineBet', bonus: 'مكافأة معلنة بنسبة 200%؛ يجب تأكيد السقف وربطها بالرمز', wagering: 'تحقق من ملخص العرض', bets: 'تحقق من القواعد المطبقة على الحساب', deadline: 'تحقق من الحساب', codeStatus: 'شراكة دولية مع BTTSPredict؛ الرمز VISION221' },
  },
  melbet: {
    name: 'MelBet', code: 'Bttswin',
    fr: { deposit: 'À confirmer selon le pays et le compte', bonus: 'Offre exacte associée à Bttswin en attente de confirmation', wagering: 'À confirmer auprès de MelBet', bets: 'À confirmer auprès de MelBet', deadline: 'À confirmer auprès de MelBet', codeStatus: 'Partenariat international BTTSPredict ; code Bttswin' },
    en: { deposit: 'To be confirmed for the country and account', bonus: 'Exact offer linked to Bttswin awaiting confirmation', wagering: 'Confirm with MelBet', bets: 'Confirm with MelBet', deadline: 'Confirm with MelBet', codeStatus: 'BTTSPredict international partnership; code Bttswin' },
    ar: { deposit: 'يجب التأكيد بحسب البلد والحساب', bonus: 'العرض الدقيق المرتبط بالرمز Bttswin بانتظار التأكيد', wagering: 'تحقق من MelBet', bets: 'تحقق من MelBet', deadline: 'تحقق من MelBet', codeStatus: 'شراكة دولية مع BTTSPredict؛ الرمز Bttswin' },
  },
  '1xbet': {
    name: '1xBet Global', code: 'vipbtts',
    fr: { deposit: 'Selon le pays, la devise et les moyens de paiement du compte 1xBet Global', bonus: '300 % du premier dépôt éligible ; plafond défini selon le marché et le compte', wagering: '5 fois le montant du bonus, à confirmer dans l’offre Global affichée', bets: 'Combinés sportifs d’au moins 3 événements, cote minimale annoncée de 1,40 par sélection ; vérifier les règles du compte', deadline: '30 jours après activation, à vérifier dans le compte', codeStatus: 'Partenariat international 1xBet Global ; code vipbtts' },
    en: { deposit: 'Depends on country, currency and payment methods on the 1xBet Global account', bonus: '300% of the first eligible deposit; cap set by market and account', wagering: '5 times the bonus amount; confirm in the Global offer shown', bets: 'Sports accumulators with at least 3 events and stated minimum odds of 1.40 per selection; check account rules', deadline: '30 days after activation; confirm in the account', codeStatus: 'International 1xBet Global partnership; code vipbtts' },
    ar: { deposit: 'بحسب البلد والعملة ووسائل الدفع في حساب 1xBet Global', bonus: '300% من أول إيداع مؤهل؛ ويحدد السقف بحسب السوق والحساب', wagering: 'خمسة أضعاف مبلغ المكافأة؛ تحقق من عرض Global الظاهر', bets: 'رهانات رياضية تجميعية من 3 أحداث على الأقل وبمعامل معلن 1.40 لكل اختيار؛ تحقق من قواعد الحساب', deadline: '30 يوماً بعد التفعيل؛ تحقق من الحساب', codeStatus: 'شراكة دولية مع 1xBet Global؛ الرمز vipbtts' },
  },
  '888starz': {
    name: '888Starz', code: 'btts221',
    fr: { deposit: 'À confirmer selon le pays et le compte', bonus: 'Offre exacte associée à btts221 en attente de confirmation', wagering: 'À confirmer auprès de 888Starz', bets: 'À confirmer auprès de 888Starz', deadline: 'À confirmer auprès de 888Starz', codeStatus: 'Partenariat international BTTSPredict ; code btts221' },
    en: { deposit: 'To be confirmed for the country and account', bonus: 'Exact offer linked to btts221 awaiting confirmation', wagering: 'Confirm with 888Starz', bets: 'Confirm with 888Starz', deadline: 'Confirm with 888Starz', codeStatus: 'BTTSPredict international partnership; code btts221' },
    ar: { deposit: 'يجب التأكيد بحسب البلد والحساب', bonus: 'العرض الدقيق المرتبط بالرمز btts221 بانتظار التأكيد', wagering: 'تحقق من 888Starz', bets: 'تحقق من 888Starz', deadline: 'تحقق من 888Starz', codeStatus: 'شراكة دولية مع BTTSPredict؛ الرمز btts221' },
  },
} as const

const LABELS = {
  fr: {
    title: 'Partenariat international et conditions', intro: 'BTTSPredict présente ces quatre bookmakers comme des partenaires internationaux, et non comme des partenariats réservés au Sénégal ou à une région. L’accès au service, les offres, les devises et les règles peuvent néanmoins varier selon le pays, la réglementation et le compte. Les conditions non confirmées restent signalées comme telles.',
    bonus: 'Offre publique observée', deposit: 'Dépôt minimum', wagering: 'Wagering', bets: 'Paris admissibles', deadline: 'Délai', code: 'Statut du code', guide: 'Procédure de vérification', steps: [
      ['Ouvrir le site officiel', 'Passez par le lien partenaire BTTSPredict et vérifiez le domaine, le pays et la devise affichés. Une page localisée pour un territoire ne prouve pas les conditions applicables à tous les autres marchés.'],
      ['Repérer le champ de code', 'Cherchez un champ nommé code promo, code partenaire ou code de recommandation. Son emplacement peut changer selon le formulaire, l’application et la version du site.'],
      ['Saisir le code exact', 'Copiez le code indiqué sur cette page en respectant les majuscules et minuscules. Ne créez pas un second compte si le code est refusé ou si vous avez oublié de le saisir.'],
      ['Lire l’offre avant de payer', 'Vérifiez le pourcentage, le plafond, le dépôt minimum, le calcul du wagering, les cotes, les marchés exclus et la date limite. Faites une capture personnelle du récapitulatif réellement affiché.'],
      ['Confirmer le crédit', 'Après validation, contrôlez le solde bonus et l’historique des promotions. Si rien n’apparaît, demandez une confirmation écrite au support avant tout dépôt supplémentaire.'],
    ],
    notice: 'Les captures du formulaire doivent être prises sur le parcours officiel réellement affiché à l’utilisateur. Aucune capture reconstituée ou maquette n’est présentée comme preuve.',
    faq: 'Points à vérifier avant un dépôt', q: [
      ['Le code est-il garanti ?', 'Non. BTTSPredict affiche ce code partenaire, mais seule une confirmation de l’opérateur dans le formulaire ou le compte valide son acceptation.'],
      ['Puis-je utiliser les conditions d’un autre pays ?', 'Non. Le pays, la devise, la méthode de paiement et le statut du compte peuvent modifier les conditions. Utilisez le règlement lié à votre compte.'],
      ['Le bonus est-il immédiatement retirable ?', 'Pas nécessairement. Un solde promotionnel peut être soumis à un wagering, à des limites de retrait ou à des conditions de conversion.'],
      ['Que faire si le champ n’apparaît pas ?', 'Ne supposez pas que le code sera ajouté après coup. Demandez au support où et à quel moment un code partenaire peut être enregistré.'],
    ],
    source: 'Conditions publiques consultées le 16 décembre 2026 lorsque les pages officielles étaient accessibles. Toute donnée non confirmée est explicitement signalée ; les règles affichées dans le compte prévalent sur ce résumé.',
    official: 'Consulter le règlement officiel', registration: 'Formulaire d’inscription', resources: 'Ressources BTTSPredict', results: 'Résultats vérifiés', history: 'Historique', method: 'Méthodologie', hub: 'Tous les codes promo',
  },
  en: {
    title: 'International partnership and terms', intro: 'BTTSPredict presents these bookmakers as international partners, not as partnerships limited to Senegal or one region. Service access, offers, currencies and rules may still vary by country, regulation and account. Unconfirmed terms remain clearly labelled.',
    bonus: 'Public offer observed', deposit: 'Minimum deposit', wagering: 'Wagering', bets: 'Eligible bets', deadline: 'Time limit', code: 'Code status', guide: 'Verification procedure', steps: [
      ['Open the official website', 'Use the BTTSPredict partner link and check the domain, country and currency shown. A page localized for one territory does not prove the terms available in every other market.'],
      ['Find the code field', 'Look for a field labelled promo code, partner code or referral code. Its position may change across the form, app and website version.'],
      ['Enter the exact code', 'Copy the code shown on this page, preserving its capitalization. Do not create a second account if the code is rejected or you forgot to enter it.'],
      ['Read the offer before paying', 'Check the percentage, cap, minimum deposit, wagering calculation, odds, excluded markets and expiry date. Save your own screenshot of the actual summary shown to you.'],
      ['Confirm the credit', 'After submitting, check the bonus balance and promotion history. If nothing appears, request written confirmation from support before making another deposit.'],
    ],
    notice: 'Screenshots of the form must come from the official journey actually shown to the user. No reconstructed image or mock-up is presented as evidence.',
    faq: 'Checks to make before depositing', q: [
      ['Is the code guaranteed?', 'No. BTTSPredict displays this partner code, but only operator confirmation in the form or account validates acceptance.'],
      ['Can I use terms from another country?', 'No. Country, currency, payment method and account status can change the terms. Use the rules attached to your account.'],
      ['Can I withdraw the bonus immediately?', 'Not necessarily. A promotional balance may be subject to wagering, withdrawal limits or conversion rules.'],
      ['What if the field does not appear?', 'Do not assume the code can be added later. Ask support where and when a partner code can be registered.'],
    ],
    source: 'Public terms checked on 16 December 2026 where official pages were accessible. Unconfirmed data is labelled explicitly; the rules shown in the account take priority over this summary.',
    official: 'Read official rules', registration: 'Registration form', resources: 'BTTSPredict resources', results: 'Verified results', history: 'History', method: 'Methodology', hub: 'All promo codes',
  },
  ar: {
    title: 'الشروط الخاصة بكل شركة', intro: 'يفصل هذا الدليل بين المعلومات العامة التي ينشرها المشغّل ورمز الشريك الذي تعرضه BTTSPredict. وتُذكر الشروط غير المؤكدة بصفتها غير مؤكدة؛ فلا ينبغي تخمينها أو نقلها من بلد آخر.',
    bonus: 'العرض العام الذي تمت معاينته', deposit: 'الحد الأدنى للإيداع', wagering: 'متطلبات الرهان', bets: 'الرهانات المؤهلة', deadline: 'المهلة', code: 'حالة الرمز', guide: 'خطوات التحقق', steps: [
      ['افتح الموقع الرسمي', 'استخدم رابط الشريك في BTTSPredict وتحقق من النطاق والبلد والعملة الظاهرة. الصفحة المخصصة لبلد آخر لا تثبت الشروط المتاحة في السنغال.'],
      ['اعثر على خانة الرمز', 'ابحث عن خانة باسم promo code أو partner code أو referral code. قد يتغير موضعها حسب النموذج والتطبيق وإصدار الموقع.'],
      ['أدخل الرمز كما هو', 'انسخ الرمز المعروض في هذه الصفحة مع الحفاظ على الأحرف الكبيرة والصغيرة. لا تنشئ حساباً ثانياً إذا رُفض الرمز أو نسيت إدخاله.'],
      ['اقرأ العرض قبل الدفع', 'تحقق من النسبة والحد الأقصى والحد الأدنى للإيداع وطريقة حساب متطلبات الرهان والمعاملات والأسواق المستثناة وتاريخ الانتهاء. احتفظ بلقطة شاشة شخصية للملخص الظاهر فعلياً.'],
      ['تأكد من إضافة المكافأة', 'بعد الإرسال تحقق من رصيد المكافأة وسجل العروض. إذا لم يظهر شيء، اطلب تأكيداً مكتوباً من الدعم قبل إجراء إيداع آخر.'],
    ],
    notice: 'يجب أن تأتي لقطات شاشة النموذج من المسار الرسمي الذي يظهر للمستخدم فعلياً. لا تُعرض أي صورة معاد تركيبها أو نموذج تجريبي على أنها دليل.',
    faq: 'تحققات مهمة قبل الإيداع', q: [
      ['هل الرمز مضمون؟', 'لا. تعرض BTTSPredict رمز الشريك، لكن تأكيد المشغّل داخل النموذج أو الحساب وحده يثبت قبوله.'],
      ['هل يمكنني استخدام شروط بلد آخر؟', 'لا. قد يغيّر البلد والعملة وطريقة الدفع وحالة الحساب الشروط. اعتمد القواعد المرتبطة بحسابك.'],
      ['هل يمكن سحب المكافأة فوراً؟', 'ليس بالضرورة. قد يخضع رصيد المكافأة لمتطلبات رهان أو حدود سحب أو قواعد تحويل.'],
      ['ماذا أفعل إذا لم تظهر الخانة؟', 'لا تفترض إمكانية إضافة الرمز لاحقاً. اسأل الدعم أين ومتى يمكن تسجيل رمز الشريك.'],
    ],
    source: 'تمت مراجعة الشروط العامة في 16 ديسمبر 2026 عندما كانت الصفحات الرسمية متاحة. تم توضيح البيانات غير المؤكدة صراحةً؛ والقواعد الظاهرة في الحساب لها الأولوية على هذا الملخص.',
    official: 'قراءة القواعد الرسمية', registration: 'نموذج التسجيل', resources: 'موارد BTTSPredict', results: 'النتائج الموثقة', history: 'السجل', method: 'المنهجية', hub: 'جميع الرموز الترويجية',
  },
} as const

const DETAILS = {
  linebet: {
    fr: ['BTTSPredict est partenaire international de LineBet. Le partenariat et le code VISION221 ne sont pas réservés au Sénégal ni à une région particulière.', 'Le bonus de 200 % a été annoncé dans les contenus précédents. Son plafond, le dépôt minimum, le wagering, les cotes et les délais doivent être confirmés pour le marché et le compte concernés avant d’être présentés comme définitifs.', 'Les conditions commerciales et les moyens de paiement peuvent varier selon le pays et l’entité opératrice. Le récapitulatif affiché dans le compte LineBet prévaut.'],
    en: ['BTTSPredict is an international LineBet partner. The partnership and VISION221 code are not limited to Senegal or a particular region.', 'The 200% bonus appeared in previous content. Its cap, minimum deposit, wagering, odds and deadlines must be confirmed for the relevant market and account before being presented as final terms.', 'Commercial terms and payment methods may vary by country and operating entity. The offer summary shown in the LineBet account takes precedence.'],
    ar: ['BTTSPredict شريك دولي لـ LineBet. ولا تقتصر الشراكة أو الشيفرة VISION221 على السنغال أو منطقة محددة.', 'وردت مكافأة 200% في المحتوى السابق. ويجب تأكيد السقف والحد الأدنى للإيداع ومتطلبات الرهان والمعاملات والمهل للسوق والحساب المعني قبل عرضها كشروط نهائية.', 'قد تختلف الشروط التجارية ووسائل الدفع بحسب البلد والجهة المشغلة. وتكون الأولوية لملخص العرض الظاهر في حساب LineBet.'],
  },
  melbet: {
    fr: ['BTTSPredict est partenaire international de MelBet et suit le code Bttswin. La relation partenaire n’est pas limitée au Sénégal.', 'Les conditions d’une promotion consultée sur une version nationale de MelBet ne peuvent pas être transposées automatiquement à tous les marchés ni attribuées au code Bttswin sans confirmation écrite de l’opérateur.', 'Le pourcentage, le plafond, le dépôt minimum, le wagering, les paris admissibles et les délais restent à confirmer pour l’offre liée au compte concerné.'],
    en: ['BTTSPredict is an international MelBet partner and tracks code Bttswin. The partnership is not limited to Senegal.', 'Terms found on a country-specific MelBet website cannot automatically be applied to every market or attributed to Bttswin without written operator confirmation.', 'The percentage, cap, minimum deposit, wagering, qualifying bets and deadlines remain to be confirmed for the offer linked to the relevant account.'],
    ar: ['BTTSPredict شريك دولي لـ MelBet ويتابع الرمز Bttswin. ولا تقتصر الشراكة على السنغال.', 'لا يجوز تعميم شروط عرض منشور على موقع MelBet خاص ببلد معين على جميع الأسواق أو نسبتها إلى Bttswin دون تأكيد كتابي من المشغل.', 'لا تزال نسبة المكافأة والسقف والحد الأدنى للإيداع ومتطلبات الرهان والرهانات المؤهلة والمهل بحاجة إلى تأكيد للحساب المعني.'],
  },
  '1xbet': {
    fr: ['Le partenariat BTTSPredict concerne 1xBet Global et son programme international, pas 1xBet Sénégal ni un programme national distinct. Le code partenaire est vipbtts.', 'L’offre sportive communiquée pour ce partenariat est de 300 % du premier dépôt éligible. Les plafonds, devises, moyens de paiement et conditions détaillées dépendent du marché et de l’offre effectivement présentée par 1xBet Global.', 'Les informations provenant d’un marché national ne doivent pas être utilisées comme conditions universelles. Vérifiez le domaine international, le récapitulatif de l’offre et le règlement applicable au compte avant tout dépôt.'],
    en: ['BTTSPredict’s partnership is with 1xBet Global and its international affiliate programme, not 1xBet Senegal or a separate national programme. The partner code is vipbtts.', 'The sports offer communicated for this partnership is 300% of the first eligible deposit. Caps, currencies, payment methods and detailed terms depend on the market and the offer actually displayed by 1xBet Global.', 'Information from a national market must not be presented as universal terms. Check the international domain, offer summary and rules applicable to the account before depositing.'],
    ar: ['شراكة BTTSPredict هي مع 1xBet Global وبرنامجها الدولي، وليست مع 1xBet السنغال أو برنامج وطني منفصل. رمز الشريك هو vipbtts.', 'العرض الرياضي الذي تم إبلاغ BTTSPredict به هو 300% من أول إيداع مؤهل. وتعتمد السقوف والعملات ووسائل الدفع والشروط التفصيلية على السوق والعرض الظاهر فعلياً لدى 1xBet Global.', 'لا يجوز عرض المعلومات الخاصة بسوق وطني على أنها شروط عالمية. تحقق من النطاق الدولي وملخص العرض والقواعد المطبقة على الحساب قبل الإيداع.'],
  },
  '888starz': {
    fr: ['BTTSPredict est partenaire international de 888Starz et suit le code btts221. La relation partenaire n’est pas limitée au Sénégal.', 'Les conditions générales ou une bannière internationale ne prouvent pas que le code btts221 déclenche une promotion précise. Le bonus, le plafond, le dépôt minimum, le wagering, les cotes et le délai doivent être confirmés pour le compte concerné.', 'Les règles locales et les restrictions d’accès peuvent varier. Le récapitulatif de l’offre et la réponse écrite de 888Starz constituent les références pour publier les conditions commerciales.'],
    en: ['BTTSPredict is an international 888Starz partner and tracks code btts221. The partnership is not limited to Senegal.', 'General terms or an international banner do not prove that code btts221 triggers a specific promotion. The bonus, cap, minimum deposit, wagering, odds and deadline must be confirmed for the relevant account.', 'Local rules and access restrictions may vary. The account offer summary and written confirmation from 888Starz are the references for publishing commercial terms.'],
    ar: ['BTTSPredict شريك دولي لـ 888Starz ويتابع الرمز btts221. ولا تُعرض الشراكة على أنها مقتصرة على السنغال.', 'لا تكفي الشروط العامة أو اللافتة الدولية لإثبات أن الرمز btts221 يفعّل عرضاً محدداً. يجب تأكيد المكافأة والسقف والحد الأدنى للإيداع ومتطلبات الرهان والمعاملات والمهلة للحساب المعني.', 'قد تختلف القواعد المحلية وقيود الوصول. ويُعد ملخص العرض في الحساب والتأكيد الكتابي من 888Starz مرجعاً لنشر الشروط التجارية.'],
  },
}

const REGISTRATION_URLS = {
  linebet: 'https://linebet.com/en/registration',
  melbet: 'https://melbet.com/en',
  '1xbet': 'https://1xbet.com/en',
  '888starz': 'https://888starz.com/en/registration',
}

const URLS = {
  linebet: 'https://linebet.com/en/promotions/1st',
  melbet: 'https://melbet.com/web-api/rulespdf',
  '1xbet': 'https://1xbet.com/en/information/rules/1',
  '888starz': 'https://888starz.com/web-api/rulespdf',
}

export default function PromoValueContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const facts = FACTS[bookmaker]
  const values = facts[lang]
  const labels = LABELS[lang]
  const prefix = lang === 'fr' ? '' : '/' + lang
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const hubHref = lang === 'fr' ? '/codes-promo' : '/en/promo-codes'
  return (
    <article lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-editorial={bookmaker + '-' + lang}
      className="mx-auto my-6 w-full min-w-0 max-w-4xl overflow-x-clip px-4 sm:px-6">
      <div data-site-card="true" className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-7">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--at-text-3)]">BTTSPredict · {facts.name}</p>
          <h2 className="mt-2 text-xl font-bold text-[var(--at-text-1)] sm:text-2xl">{labels.title}</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{labels.intro}</p>
          <p className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--at-line)] bg-[var(--at-surface-2)] px-3 py-2 text-sm font-semibold text-[var(--at-text-1)]">{labels.code}: <bdi dir="ltr" className="font-mono text-[var(--at-accent-bright)]">{facts.code}</bdi></p>
        </header>
        <section className="mt-5 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4">
          <h3 className="font-bold text-[var(--at-text-1)]">{labels.bonus}</h3>
          <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{values.bonus}</p>
        </section>
        {bookmaker === '1xbet' ? <OneXbetCountryCaps lang={lang} /> : null}
        <section className="mt-5" aria-label={labels.title}>
          <div className="overflow-x-auto rounded-xl border border-[var(--at-line)]">
            <table className="w-full min-w-[460px] border-collapse text-start text-sm">
              <tbody>
                {[
                  [labels.deposit, values.deposit],
                  [labels.wagering, values.wagering],
                  [labels.bets, values.bets],
                  [labels.deadline, values.deadline],
                  [labels.code, values.codeStatus],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-[var(--at-line)] last:border-b-0">
                    <th scope="row" className="w-2/5 bg-[var(--at-surface-2)] px-3 py-3 text-start font-semibold text-[var(--at-text-1)]">{label}</th>
                    <td className="px-3 py-3 leading-6 text-[var(--at-text-2)]">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{labels.guide}</h3>
          <ol className="mt-3 grid gap-3">
            {labels.steps.map((step, index) => (
              <li key={step[0]} className="flex gap-3 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3 sm:p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--at-accent-soft)] text-sm font-extrabold text-[var(--at-accent-bright)]">{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h4 className="font-semibold text-[var(--at-text-1)]">{step[0]}</h4>
                  <p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{step[1]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{labels.title} · {facts.name}</h3>
          {DETAILS[bookmaker][lang].map((paragraph) => <p key={paragraph.slice(0, 42)} className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{paragraph}</p>)}
        </section>
        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{labels.faq}</h3>
          <dl className="mt-3 grid gap-3">
            {labels.q.map((item) => (
              <div key={item[0]} className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3 sm:p-4">
                <dt className="font-semibold text-[var(--at-text-1)]">{item[0]}</dt>
                <dd className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{item[1]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <footer className="mt-6 border-t border-[var(--at-line)] pt-4">
          <p className="text-xs leading-6 text-[var(--at-text-3)]">{bookmaker === '1xbet' ? ({ fr: 'Partenariat international avec 1xBet Global pour le code vipbtts. Les plafonds, l’accès et les conditions commerciales dépendent du marché et du récapitulatif affiché dans le compte Global.', en: 'International partnership with 1xBet Global for code vipbtts. Caps, access and commercial terms depend on the market and the offer summary displayed in the Global account.', ar: 'شراكة دولية مع 1xBet Global للرمز vipbtts. تعتمد السقوف والوصول والشروط التجارية على السوق وملخص العرض الظاهر في حساب Global.' }[lang]) : labels.source}</p>
          <p className="mt-2 text-xs leading-6 text-[var(--at-text-3)]">{labels.notice}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"><a href={URLS[bookmaker]} target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{labels.official} · {facts.name}</a><a href={REGISTRATION_URLS[bookmaker]} target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{labels.registration} · {facts.name}</a></div>
          <nav aria-label={labels.resources} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
            <a href={publicPrefix + '/resultats-verifies'} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.results}</a>
            <a href={publicPrefix + '/historique'} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.history}</a>
            <a href={publicPrefix + '/methodologie'} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.method}</a>
            {lang !== 'ar' && <a href={hubHref} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.hub}</a>}
          </nav>
        </footer>
      </div>
    </article>
  )
}
