import OneXbetCountryCaps from './OneXbetCountryCaps'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const FACTS = {
  linebet: {
    name: 'LineBet', code: 'VISION221',
    fr: { deposit: 'Non lisible sur la page officielle consultée', bonus: '100 %, plafond 65 597,74 XOF', wagering: '5 fois le bonus', bets: 'Combiné de 3 événements minimum ; au moins 3 sélections à 1,40 ou plus', deadline: '30 jours à compter de l’inscription', codeStatus: 'Champ promo visible ; acceptation de VISION221 non testée' },
    en: { deposit: 'Not readable on the official page inspected', bonus: '100%, capped at XOF 65,597.74', wagering: '5 times the bonus', bets: 'Accumulator with at least 3 events; at least 3 selections at 1.40 odds or higher', deadline: '30 days from registration', codeStatus: 'Promo field visible; VISION221 acceptance not tested' },
    ar: { deposit: 'غير مقروء في الصفحة الرسمية التي تمت معاينتها', bonus: '100%، بحد أقصى 65,597.74 XOF', wagering: '5 أضعاف المكافأة', bets: 'رهان تجميعي من 3 أحداث على الأقل؛ 3 اختيارات على الأقل بمعامل 1.40 أو أكثر', deadline: '30 يوماً من تاريخ التسجيل', codeStatus: 'خانة الرمز ظاهرة؛ لم يتم اختبار قبول VISION221' },
  },
  melbet: {
    name: 'MelBet', code: 'Bttswin',
    fr: { deposit: '600 XOF', bonus: '200 %, plafond 130 000 XOF', wagering: '8 fois le bonus', bets: 'Combiné d’au moins 3 sélections ; 3 sélections au moins à 2,10 ou plus', deadline: '30 jours à compter de l’inscription', codeStatus: 'Code BTTSPredict ; rattachement à cette offre non confirmé' },
    en: { deposit: 'XOF 600', bonus: '200%, capped at XOF 130,000', wagering: '8 times the bonus', bets: 'Accumulator with at least 3 selections; at least 3 selections at 2.10 odds or higher', deadline: '30 days from registration', codeStatus: 'BTTSPredict code; link to this offer not confirmed' },
    ar: { deposit: '600 XOF', bonus: '200%، بحد أقصى 130,000 XOF', wagering: '8 أضعاف المكافأة', bets: 'رهان تجميعي من 3 اختيارات على الأقل؛ 3 اختيارات على الأقل بمعامل 2.10 أو أكثر', deadline: '30 يوماً من تاريخ التسجيل', codeStatus: 'رمز BTTSPredict؛ لم يتم تأكيد ارتباطه بهذا العرض' },
  },
  '1xbet': {
    name: '1xBet', code: 'vipbtts',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '300 % du premier dépôt éligible ; plafond selon le pays (78 000 XOF au Sénégal)', wagering: '5 fois le montant du bonus', bets: 'Paris sportifs combinés d’au moins 3 événements ; cote minimale de 1,40 pour chaque sélection', deadline: '30 jours après activation du bonus', codeStatus: 'Code partenaire BTTSPredict : vipbtts ; contrôler le récapitulatif de l’offre' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '300% of the first eligible deposit; country cap applies (XOF 78,000 in Senegal)', wagering: '5 times the bonus amount', bets: 'Sports accumulators with at least 3 events; minimum odds of 1.40 for each selection', deadline: '30 days after bonus activation', codeStatus: 'BTTSPredict partner code: vipbtts; check the offer summary' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '300% من أول إيداع مؤهل؛ ويُطبق الحد الأقصى حسب البلد (78,000 XOF في السنغال)', wagering: 'خمسة أضعاف مبلغ المكافأة', bets: 'رهانات رياضية تجميعية تضم 3 أحداث على الأقل؛ معامل لا يقل عن 1.40 لكل اختيار', deadline: '30 يوماً بعد تفعيل المكافأة', codeStatus: 'رمز شريك BTTSPredict: vipbtts؛ تحقق من ملخص العرض' },
  },
  '888starz': {
    name: '888Starz', code: 'btts221',
    fr: { deposit: 'Non confirmé pour btts221 au Sénégal', bonus: 'Offre mondiale affichée : jusqu’à 400 USD/EUR, 200 % sur les 4 premiers dépôts ; disponibilité Sénégal non établie', wagering: 'Non confirmé pour ce code', bets: 'Types de paris et cotes minimales non confirmés', deadline: 'Non confirmé pour ce code', codeStatus: 'Code affiché par BTTSPredict ; acceptation non testée' },
    en: { deposit: 'Not confirmed for btts221 in Senegal', bonus: 'Global banner: up to USD/EUR 400, 200% on the first 4 deposits; Senegal availability not established', wagering: 'Not confirmed for this code', bets: 'Bet types and minimum odds not confirmed', deadline: 'Not confirmed for this code', codeStatus: 'Code displayed by BTTSPredict; acceptance not tested' },
    ar: { deposit: 'غير مؤكد للرمز btts221 في السنغال', bonus: 'الإعلان العالمي: حتى 400 USD/EUR، و200% على أول 4 إيداعات؛ التوفر في السنغال غير مثبت', wagering: 'غير مؤكد لهذا الرمز', bets: 'أنواع الرهانات والحد الأدنى للمعامل غير مؤكدين', deadline: 'غير مؤكد لهذا الرمز', codeStatus: 'رمز تعرضه BTTSPredict؛ لم يتم اختبار القبول' },
  },
} as const

const LABELS = {
  fr: {
    title: 'Conditions propres à la marque', intro: 'Cette fiche distingue les informations publiques de l’opérateur du code partenaire affiché par BTTSPredict. Une condition non confirmée est indiquée comme telle : elle ne doit pas être devinée ni extrapolée depuis un autre pays.',
    bonus: 'Offre publique observée', deposit: 'Dépôt minimum', wagering: 'Wagering', bets: 'Paris admissibles', deadline: 'Délai', code: 'Statut du code', guide: 'Procédure de vérification', steps: [
      ['Ouvrir le site officiel', 'Passez par le lien partenaire BTTSPredict et vérifiez le domaine, le pays et la devise affichés. Une page localisée pour un autre territoire ne prouve pas les conditions applicables au Sénégal.'],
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
    title: 'Brand-specific terms', intro: 'This guide separates the operator’s public information from the partner code displayed by BTTSPredict. An unconfirmed condition is labelled as such: it must not be guessed or borrowed from another country.',
    bonus: 'Public offer observed', deposit: 'Minimum deposit', wagering: 'Wagering', bets: 'Eligible bets', deadline: 'Time limit', code: 'Code status', guide: 'Verification procedure', steps: [
      ['Open the official website', 'Use the BTTSPredict partner link and check the domain, country and currency shown. A page localized for another territory does not prove the terms available in Senegal.'],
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
    fr: ['LineBet présente un champ de code promotionnel dans le formulaire public examiné. C’est un élément utile pour expliquer le parcours, mais il ne démontre pas que VISION221 est actif. Le code doit être accepté et rattaché à une offre visible avant que l’utilisateur ne considère la promotion comme acquise.', 'La page officielle consultée pour le Sénégal affiche un bonus sportif de premier dépôt de 100 %, plafonné à 65 597,74 XOF. Le dépôt minimum exact n’était pas lisible. Il est préférable de signaler cette lacune plutôt que d’importer un minimum observé sur un autre marché ou un autre moyen de paiement.', 'Le règlement consulté indique un wagering de cinq fois le bonus et des combinés d’au moins trois événements, dont au moins trois sélections doivent atteindre une cote de 1,40 ou plus. À titre d’exemple, un bonus hypothétique de 10 000 XOF demanderait 50 000 XOF de mises admissibles à 5× ; ce calcul ne confirme pas l’éligibilité de VISION221. Les règles précisent aussi qu’un opt-in est nécessaire avant le premier dépôt et que le bonus ne se cumule pas avec d’autres promotions. Aucun retrait n’est autorisé avant que les exigences de mise soient remplies. Vérifiez les exclusions et la date exacte de fin dans votre compte.', 'La durée affichée est de 30 jours. Vérifiez le point de départ exact et la date d’expiration dans le compte : activation, attribution du bonus et premier dépôt ne sont pas toujours le même événement. Conservez une preuve du règlement présenté le jour de l’inscription.',
    'Le formulaire sénégalais propose plusieurs choix avant l’envoi : bonus sportif de premier dépôt jusqu’à 65 597,74 XOF, pack Casino + Games jusqu’à 983 966,1 XOF avec 150 free spins, ou refus des bonus. Le pays est préselectionné sur Sénégal et la devise sur XOF. Cette sélection doit être relue avant de poursuivre.',
    'Le champ « Promo code (if you have one) » apparaît sous le champ de confirmation du mot de passe et au-dessus du bouton REGISTER. Il accepte la saisie d’un code alphanumérique, mais LineBet ne valide pas VISION221 avant l’envoi du formulaire. La validité du code reste donc inconnue tant qu’une confirmation n’est pas affichée.',
    'Les règles indiquent que l’utilisateur doit activer l’option bonus dans les paramètres du compte ou dans la page de dépôt avant le premier dépôt. Le bonus ne peut pas être cumulé avec une autre promotion et une seule participation est permise par client, famille, adresse ou IP. Le délai de 30 jours commence à l’inscription et les gains liés au bonus expirent avec celui-ci.'],
    en: ['LineBet displays a promo-code field on the public registration form inspected. This is useful for explaining the journey, but it does not demonstrate that VISION221 is active. The code must be accepted and attached to an offer visible in the account before a user treats the promotion as granted.', 'The official Senegal page inspected displays a 100% sports first-deposit bonus capped at XOF 65,597.74. The exact minimum deposit was not readable. It is better to state that gap than to import a minimum from another market or payment method.', 'The rules inspected state wagering of five times the bonus and accumulators with at least three events, at least three selections having odds of 1.40 or higher. For example, a hypothetical XOF 10,000 bonus would require XOF 50,000 in qualifying stakes at 5×; this calculation does not confirm VISION221 eligibility. Only stakes that actually meet the criteria should count. Void bets, cash-outs or special markets may be treated differently in the full rules.', 'The displayed period is 30 days. Check the exact start point and expiry date in the account: activation, bonus credit and first deposit are not always the same event. Keep a copy of the rules shown on the registration date.',
    'The Senegal registration form offers several choices before submission: a sports first-deposit bonus up to XOF 65,597.74, a Casino + Games package up to XOF 983,966.1 plus 150 free spins, or rejecting bonuses. Senegal is preselected as the country and XOF as the currency. Review this choice before proceeding.',
    'The “Promo code (if you have one)” field appears below the password confirmation field and above the REGISTER button. It accepts an alphanumeric code entry, but LineBet does not validate VISION221 before the form is submitted. The code therefore remains unverified until a confirmation is displayed.',
    'The rules state that customers must opt in to bonuses through Account Settings or the Deposit page before their first deposit. The bonus cannot be combined with another promotion, and only one bonus is allowed per customer, family, address or IP. The 30-day period begins at registration, and bonus-related winnings expire with the bonus.'],
    ar: ['تعرض LineBet خانة للرمز الترويجي في نموذج التسجيل العام الذي تمت معاينته. وهذا مفيد لشرح خطوات التسجيل، لكنه لا يثبت أن VISION221 نشط. يجب قبول الرمز وربطه بعرض ظاهر في الحساب قبل اعتبار المكافأة ممنوحة.', 'تعرض الصفحة الرسمية الخاصة بالسنغال مكافأة رياضية لأول إيداع بنسبة 100% وبحد أقصى 65,597.74 XOF. لم يكن الحد الأدنى الدقيق للإيداع مقروءاً. من الأفضل توضيح هذه الفجوة بدلاً من نقل حد أدنى من سوق آخر أو وسيلة دفع مختلفة.', 'تذكر القواعد التي تمت معاينتها متطلبات رهان تعادل خمسة أضعاف المكافأة ورهانات تجميعية من ثلاثة أحداث على الأقل، على أن تحقق ثلاثة اختيارات على الأقل معامل 1.40 أو أكثر. مثال افتراضي: مكافأة 10,000 XOF تتطلب رهانات مؤهلة بقيمة 50,000 XOF عند 5×؛ ولا يثبت هذا الحساب أهلية VISION221. يجب احتساب الرهانات التي تستوفي المعايير فعلياً فقط. وقد تُعامل الرهانات الملغاة أو السحب المبكر أو الأسواق الخاصة بشكل مختلف في القواعد الكاملة.', 'المدة المعروضة هي 30 يوماً. تحقق من نقطة البداية الدقيقة وتاريخ الانتهاء في الحساب؛ فالتفعيل وإضافة المكافأة وأول إيداع ليست دائماً الحدث نفسه. احتفظ بنسخة من القواعد الظاهرة يوم التسجيل.',
    'يعرض نموذج التسجيل في السنغال عدة اختيارات قبل الإرسال: مكافأة رياضية لأول إيداع حتى 65,597.74 XOF، أو باقة Casino + Games حتى 983,966.1 XOF مع 150 لفة مجانية، أو رفض المكافآت. يتم اختيار السنغال مسبقاً كبلد وXOF كعملة. راجع الاختيار قبل المتابعة.',
    'تظهر خانة «Promo code (if you have one)» أسفل حقل تأكيد كلمة المرور وفوق زر REGISTER. تقبل الخانة إدخال رمز أبجدي رقمي، لكن LineBet لا تتحقق من VISION221 قبل إرسال النموذج. لذلك يظل الرمز غير مؤكد إلى أن تظهر رسالة قبول.',
    'تنص القواعد على ضرورة تفعيل خيار المكافأة من إعدادات الحساب أو صفحة الإيداع قبل أول إيداع. لا يمكن جمع المكافأة مع عرض ترويجي آخر، وتُسمح مشاركة واحدة فقط لكل عميل أو عائلة أو عنوان أو IP. تبدأ مدة الثلاثين يوماً من تاريخ التسجيل وتنتهي معها الأرباح المرتبطة بالمكافأة.'],
  },
  melbet: {
    fr: ['La fiche publique MelBet consultée au Sénégal affiche une offre sportive de 200 % jusqu’à 130 000 XOF, avec un dépôt minimum de 600 XOF. Ces chiffres décrivent l’offre publique observée, pas une validation automatique du code Bttswin. Le récapitulatif affiché au compte doit confirmer l’association du code à la promotion.', 'Le wagering public consulté est de huit fois le bonus. Exemple purement arithmétique : un dépôt de 1 000 XOF donnant 2 000 XOF de bonus implique 16 000 XOF de mises admissibles à 8×. Calculez toujours le volume sur le bonus réellement crédité, et non sur le plafond théorique de 130 000 XOF.', 'Les conditions consultées exigent un combiné d’au moins trois sélections, dont au moins trois doivent afficher une cote de 2,10 ou plus. Les paris remboursés et les paris handicap/total ne comptent pas dans le wagering. Le règlement prévoit aussi un bonus unique par client, un opt-in avant le dépôt et des restrictions de retrait : lisez les exceptions avant d’accepter.', 'La période affichée est de 30 jours à compter de l’inscription. Notez la date d’inscription et l’échéance dans votre compte ; une attribution après dépôt ne doit pas être confondue avec le point de départ indiqué au règlement.',
    'Le règlement prévoit une seule offre par client et exige que l’utilisateur accepte les bonus avant le premier dépôt. La promotion est créditée automatiquement après le premier dépôt lorsque les critères sont respectés. Les dates de début et de règlement des événements doivent rester dans la période de validité.', 'Les retraits sont bloqués avant la satisfaction des conditions, avec des exceptions précises : un retrait jusqu’au total des dépôts peut être possible si le solde restant atteint au moins deux fois le bonus, sans inclure bonus et gains. Aucun retrait n’est possible si le solde restant est inférieur au bonus et que des paris ne sont pas réglés. Le client peut aussi refuser le bonus avant la fin du wagering si le solde dépasse le bonus, mais le bonus et les gains associés sont alors abandonnés.', 'Le formulaire MelBet Sénégal propose un champ « Promo code (if you have one) » sous la zone du code de confirmation et avant le bouton d’inscription. Bttswin n’est toutefois mentionné sur aucune des pages officielles consultées. La présence du champ indique où un code peut être saisi ; elle ne prouve pas que Bttswin est reconnu par le système.', 'Avant le dépôt, vérifiez le montant net crédité, les éventuels frais du moyen de paiement et l’identité du compte. Un minimum de 600 XOF est indiqué pour l’offre publique consultée, mais l’opérateur peut appliquer des contrôles de paiement et de profil. Ne multipliez pas les comptes pour réessayer un code : le règlement prévoit une seule participation par client.'],
    en: ['The public MelBet page inspected for Senegal displays a 200% sports offer up to XOF 130,000, with a XOF 600 minimum deposit. These figures describe the public offer observed, not automatic validation of Bttswin. The summary shown in the account must confirm that the code is attached to the promotion.', 'The public wagering requirement inspected is eight times the bonus. A simple example: a XOF 1,000 deposit that earns a XOF 2,000 bonus would require XOF 16,000 in qualifying stakes at 8×. Always calculate turnover from the bonus actually credited, not the theoretical XOF 130,000 cap.', 'The inspected conditions require an accumulator with at least three selections, of which at least three must have odds of 2.10 or higher. Refunded bets and handicap/total bets do not count toward wagering. Read the full exclusions before accepting; the exact rule text takes priority.', 'The displayed period is 30 days from registration. Record the registration date and expiry in your account; a later bonus credit should not be confused with the start point stated in the rules.',
    'The rules provide one offer per customer and require the customer to opt in to bonuses before the first deposit. The promotion is credited automatically after the first deposit when the criteria are met. Event start and settlement dates must fall within the validity period.', 'Withdrawals are blocked before the conditions are met, subject to specific exceptions: a withdrawal up to the total deposits may be possible if the remaining balance is at least twice the bonus, excluding bonus and winnings. No withdrawal is allowed if the remaining balance is below the bonus and there are unsettled bets. A customer may also reject the bonus before completing wagering if the balance exceeds the bonus, but the bonus and related winnings are forfeited.', 'The MelBet Senegal registration form provides a “Promo code (if you have one)” field below the confirmation-code area and above the registration button. Bttswin is not mentioned on any official page inspected. The field shows where a code may be entered; it does not prove that Bttswin is recognized by the system.', 'Before depositing, check the net credited amount, any payment-method fees and the account identity details. The public offer inspected states a XOF 600 minimum, but the operator may apply payment and profile checks. Do not create multiple accounts to retry a code: the rules provide one participation per customer.'],
    ar: ['تعرض صفحة MelBet العامة التي تمت معاينتها للسنغال عرضاً رياضياً بنسبة 200% حتى 130,000 XOF، مع حد أدنى للإيداع قدره 600 XOF. تصف هذه الأرقام العرض العام الذي ظهر، ولا تعني قبول الرمز Bttswin تلقائياً. يجب أن يؤكد الملخص الظاهر في الحساب ربط الرمز بالعرض.', 'متطلبات الرهان العامة التي تمت معاينتها تساوي ثمانية أضعاف المكافأة. مثال حسابي فقط: إذا أودعت 1,000 XOF وحصلت على مكافأة 2,000 XOF، فستحتاج إلى رهانات مؤهلة بقيمة 16,000 XOF وفق معامل 8×. احسب الحجم دائماً بناءً على المكافأة المضافة فعلياً، وليس الحد الأقصى النظري البالغ 130,000 XOF.', 'تشترط القواعد المعاينة رهانا تجميعياً من ثلاثة اختيارات على الأقل، على أن تحقق ثلاثة اختيارات على الأقل معامل 2.10 أو أكثر. ولا تُحتسب الرهانات المستردة ورهانات الهانديكاب/الإجمالي ضمن متطلبات الرهان. اقرأ الاستثناءات الكاملة قبل القبول؛ فنص القاعدة الدقيق هو المرجع.', 'المدة المعروضة 30 يوماً من تاريخ التسجيل. سجّل تاريخ التسجيل والانتهاء في حسابك؛ ولا تخلط بين إضافة المكافأة لاحقاً ونقطة البداية المحددة في القواعد.',
    'تنص القواعد على عرض واحد لكل عميل، وتشترط تفعيل الاشتراك في المكافآت قبل أول إيداع. تُضاف المكافأة تلقائياً بعد أول إيداع عند استيفاء المعايير. ويجب أن تقع تواريخ بداية الأحداث وتسويتها ضمن فترة صلاحية العرض.', 'تُمنع عمليات السحب قبل استيفاء الشروط، مع استثناءات محددة: قد يُسمح بسحب مبلغ يصل إلى إجمالي الإيداعات إذا كان الرصيد المتبقي يساوي ضعفي المكافأة على الأقل، دون احتساب المكافأة والأرباح. ولا يُسمح بالسحب إذا كان الرصيد المتبقي أقل من قيمة المكافأة وكانت هناك رهانات لم تتم تسويتها. ويمكن للعميل رفض المكافأة قبل إكمال متطلبات الرهان إذا تجاوز الرصيد قيمة المكافأة، لكنه يفقد المكافأة والأرباح المرتبطة بها.', 'يوفر نموذج التسجيل في MelBet السنغال خانة «Promo code (if you have one)» أسفل منطقة رمز التأكيد وقبل زر التسجيل. لكن Bttswin لم يرد ذكره في أي صفحة رسمية تمت معاينتها. وجود الخانة يوضح مكان إدخال الرمز، ولا يثبت أن النظام يتعرف على Bttswin.', 'قبل الإيداع تحقق من صافي المبلغ المضاف ورسوم وسيلة الدفع وبيانات هوية الحساب. يذكر العرض العام الذي تمت معاينته حداً أدنى قدره 600 XOF، لكن قد يطبق المشغّل فحوصات إضافية للدفع والملف الشخصي. لا تنشئ حسابات متعددة لإعادة تجربة الرمز؛ فالقواعد تنص على مشاركة واحدة لكل عميل.'],
  },
  '1xbet': {
    fr: [
      'Le code partenaire 1xBet suivi par BTTSPredict est vipbtts (minuscules). L’offre sportive communiquée pour cette page correspond à 300 % du premier dépôt éligible. Le bonus est calculé à trois fois le dépôt, dans la limite du plafond attribué au pays du compte. BTTSPredict conserve son propre code et n’utilise pas le code concurrent MEN444.',
      'Le dépôt minimum indiqué est de 1 € ou son équivalent dans la devise locale. Le plafond sénégalais est de 78 000 XOF ; certains autres pays disposent de plafonds distincts. Pour les pays non individualisés dans le tableau, le plafond de référence communiqué est de 130 €. Le montant réellement accordé dépend du dépôt admissible, du plafond local et de l’offre disponible dans le compte.',
      'Les conditions sportives communiquées imposent un wagering de cinq fois le montant du bonus, et non du dépôt plus bonus. Exemple : un dépôt admissible de 10 000 XOF génère un bonus de 30 000 XOF ; le volume de mises à réaliser est donc de 150 000 XOF. Les paris admissibles sont des combinés d’au moins trois événements, avec une cote minimale de 1,40 pour chaque sélection.',
      'Le délai indiqué est de 30 jours après l’activation du bonus. Notez la date et l’heure de départ affichées dans le compte. Cette fiche concerne le bonus de paris sportifs ; les offres de casino, free spins et autres promotions sont distinctes et ne sont pas incluses.',
      'Selon les conditions communiquées par le propriétaire de BTTSPredict, aucune vérification d’identité n’est nécessaire pour activer ce bonus. Cela n’exclut pas des contrôles réglementaires ou liés au compte ultérieurement, notamment avant un retrait. Les règles locales et le récapitulatif affiché dans le compte prévalent.',
      'Saisissez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, puis vérifiez que le compte affiche bien le bonus de 300 %, le dépôt pris en compte, le plafond en devise locale et le délai de 30 jours avant de miser. Si le récapitulatif ne correspond pas, ne déposez pas et contactez le support sans créer de compte supplémentaire.',
      'La disponibilité du bookmaker et de la promotion dépend du pays, de la réglementation locale et des conditions d’accès de l’opérateur. La présence d’un pays dans une liste SEO ou d’un plafond indicatif ne garantit pas l’éligibilité. Les plafonds sont des limites de bonus, pas des gains garantis ; les paris comportent un risque de perte.'
    ],
    en: [
      'The 1xBet partner code tracked by BTTSPredict is vipbtts (lowercase). The sports offer supplied for this guide is 300% of the first eligible deposit. The bonus is calculated at three times the deposit, subject to the cap assigned to the account country. BTTSPredict keeps its own code and does not use the competitor code MEN444.',
      'The stated minimum deposit is €1 or its equivalent in local currency. The Senegal cap is XOF 78,000; some other countries have separate caps. For countries not individually listed in the table, the supplied reference cap is €130. The actual credit depends on the qualifying deposit, local cap and offer available in the account.',
      'The supplied sports conditions require wagering five times the bonus amount, not the deposit plus bonus. Example: an eligible XOF 10,000 deposit generates a XOF 30,000 bonus; the qualifying turnover is therefore XOF 150,000. Qualifying bets are sports accumulators with at least three events and minimum odds of 1.40 for every selection.',
      'The stated time limit is 30 days after bonus activation. Record the start date and time shown in the account. This guide covers the sports bonus; casino offers, free spins and other promotions are separate and are not included.',
      'According to the terms supplied by the BTTSPredict owner, identity verification is not required to activate this bonus. This does not rule out later regulatory or account checks, including before a withdrawal. Local rules and the offer summary displayed in the account take priority.',
      'Enter vipbtts in the partner or promotion field provided during registration, then check that the account shows the 300% bonus, qualifying deposit, local-currency cap and 30-day period before betting. If the summary does not match, do not deposit; contact support instead of opening another account.',
      'Bookmaker and promotion availability depends on the country, local regulation and the operator’s access conditions. A country appearing in an SEO list or indicative cap table is not a guarantee of eligibility. Caps are bonus limits, not promised winnings; betting involves risk of loss.'
    ],
    ar: [
      'رمز الشريك لدى 1xBet الذي تتابعه BTTSPredict هو vipbtts بالأحرف الصغيرة. ووفق الشروط التي زوّدنا بها مالك الموقع، تبلغ المكافأة الرياضية 300% من أول إيداع مؤهل. تُحسب المكافأة بثلاثة أضعاف الإيداع، مع مراعاة السقف المحدد لبلد الحساب. تحتفظ BTTSPredict برمزها الخاص ولا تستخدم رمز المنافس MEN444.',
      'الحد الأدنى المحدد للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية. يبلغ سقف السنغال 78,000 XOF، وتوجد حدود مختلفة لبعض البلدان الأخرى. أما البلدان غير المدرجة بصورة منفصلة في الجدول، فسقف المرجع المقدم لها هو 130 يورو. ويتوقف المبلغ الفعلي على الإيداع المؤهل والسقف المحلي والعرض المتاح في الحساب.',
      'تشترط قواعد الرهان الرياضية المقدمة المراهنة بخمسة أضعاف مبلغ المكافأة، وليس مجموع الإيداع والمكافأة. مثال: إيداع مؤهل بقيمة 10,000 XOF يمنح مكافأة 30,000 XOF؛ وبالتالي يبلغ إجمالي الرهانات المؤهلة 150,000 XOF. ويجب أن تكون الرهانات تجميعية رياضية تضم ثلاثة أحداث على الأقل، وبمعامل لا يقل عن 1.40 لكل اختيار.',
      'مدة الاستخدام المحددة هي 30 يوماً بعد تفعيل المكافأة. سجّل تاريخ ووقت البداية الظاهرين في الحساب. يشرح هذا الدليل المكافأة الرياضية فقط؛ أما عروض الكازينو واللفات المجانية والعروض الأخرى فهي منفصلة وغير مشمولة.',
      'وفق الشروط التي قدمها مالك BTTSPredict، لا يلزم التحقق من الهوية لتفعيل هذه المكافأة. لكن قد تُطلب لاحقاً فحوصات تنظيمية أو متعلقة بالحساب، خصوصاً قبل السحب. وتكون الأولوية للقواعد المحلية وملخص العرض الظاهر في الحساب.',
      'أدخل vipbtts في خانة الشريك أو الرمز الترويجي التي تظهر أثناء التسجيل، ثم تحقق من أن الحساب يعرض مكافأة 300% والإيداع المؤهل والسقف بالعملة المحلية ومهلة الثلاثين يوماً قبل المراهنة. إذا لم يتطابق الملخص، فلا تودع الأموال وتواصل مع الدعم بدلاً من إنشاء حساب آخر.',
      'يعتمد توفر شركة المراهنات والعرض على البلد والتشريعات المحلية وشروط وصول المشغّل. إدراج بلد في قائمة SEO أو جدول سقوف إرشادي لا يضمن الأهلية. السقوف حدود للمكافأة وليست أرباحاً مضمونة؛ وتنطوي المراهنات على احتمال الخسارة.'
    ],
  },
  '888starz': {
    fr: ['Les règles générales de 888Starz consultées ne confirment pas une offre de bienvenue spécifique au Sénégal liée à btts221. Une promotion peut être réservée à certains territoires, aux nouveaux comptes ou à une période précise. Un visuel ou un taux annoncé pour un autre pays ne doit pas être présenté comme une condition locale.', 'Avant tout dépôt, vérifiez le montant minimum, le plafond du bonus, la formule de wagering, les cotes minimales et les types de paris autorisés. Demandez également si les paris annulés, les cash-outs ou certains marchés sont exclus. Sans ces détails, la valeur réelle de l’offre ne peut pas être calculée.', 'Le champ de saisie peut être présenté comme promo code, referral code ou partner code. Si le formulaire ne le propose pas, demandez au support si btts221 doit être communiqué avant l’inscription ou s’il existe une procédure autorisée pour les comptes existants.', 'Conservez le récapitulatif de l’offre, le règlement et la réponse du support. Si le code est accepté mais qu’aucune promotion n’apparaît, attendez une confirmation écrite avant de considérer le bonus comme crédité. N’ouvrez pas un second compte pour réessayer.',
    'La bannière mondiale 888Starz consultée annonce un pack sportif jusqu’à 400 USD/EUR et 200 % sur les quatre premiers dépôts. Il s’agit d’un message global, pas d’une preuve que la même offre est disponible au Sénégal ou payable en XOF.',
    'Les pages détaillées du pack de bienvenue et du premier dépôt n’ont pas affiché l’intégralité de leurs conditions pendant l’inspection ; plusieurs zones sont restées sous forme de blocs de chargement. Aucun dépôt minimum, multiplicateur de mise, seuil de cote ou délai propre au Sénégal ne peut donc être affirmé à partir de ces pages.',
    'La description officielle de l’inscription évoque de façon générale un champ spécial pour le code promo pendant l’inscription et une rubrique ultérieure sous Bonuses and Gifts. Toutefois, le formulaire inspecté n’a pas confirmé visuellement un champ pour btts221 et ce code n’est pas cité dans les pages publiques de l’opérateur.',
    'Vérifiez si le Sénégal est un pays admissible, quelle devise est acceptée, si l’offre est réservée aux nouveaux clients et si une condition de premier dépôt s’applique. Ne vous fiez pas à la bannière USD/EUR si votre compte affiche une autre offre ou aucune promotion.'],
    en: ['The general 888Starz rules reviewed do not confirm a Senegal welcome offer specifically linked to btts221. A promotion may be limited to certain territories, new accounts or a specific campaign period. A visual or rate advertised for another country must not be presented as a local condition.', 'Before depositing, check the minimum amount, bonus cap, wagering formula, minimum odds and permitted bet types. Also ask whether void bets, cash-outs or specific markets are excluded. Without these details, the real value of the offer cannot be calculated.', 'The entry field may be labelled promo code, referral code or partner code. If the form does not provide one, ask support whether btts221 must be supplied before registration or whether an approved process exists for existing accounts.', 'Keep the offer summary, rules and support reply. If the code is accepted but no promotion appears, wait for written confirmation before treating the bonus as credited. Do not open a second account to try again.',
    'The global 888Starz banner inspected advertises a sports welcome package up to USD/EUR 400 and 200% across the first four deposits. This is a global headline, not proof that the same offer is available to a visitor in Senegal or payable in XOF.',
    'The detailed welcome-package and first-deposit pages did not render their full terms during inspection; several sections remained as loading placeholders. For that reason, no Senegal minimum deposit, wagering multiplier, qualifying odds or expiry period can be stated responsibly from those pages.',
    'The official registration description refers generally to a special promo-code field during sign-up and a later entry area under Bonuses and Gifts. However, the inspected form did not visibly confirm a field for btts221, and the code itself was not listed on the operator’s public pages.',
    'Check whether Senegal is an eligible country, which currency is accepted, whether the offer is limited to new customers and whether a first-deposit condition applies. Do not rely on the USD/EUR banner if the account displays a different offer or no promotion at all.'],
    ar: ['لا تؤكد القواعد العامة لـ 888Starz التي تمت مراجعتها وجود عرض ترحيبي خاص بالسنغال مرتبط بالرمز btts221. قد يقتصر العرض على مناطق معينة أو حسابات جديدة أو فترة حملة محددة. ولا ينبغي تقديم صورة أو نسبة معلنة في بلد آخر على أنها شرط محلي.', 'قبل الإيداع تحقق من الحد الأدنى للمبلغ والحد الأقصى للمكافأة ومعادلة متطلبات الرهان والحد الأدنى للمعامل وأنواع الرهانات المسموح بها. اسأل أيضاً عما إذا كانت الرهانات الملغاة أو السحب المبكر أو أسواق معينة مستثناة. من دون هذه التفاصيل لا يمكن حساب القيمة الفعلية للعرض.', 'قد تسمى خانة الإدخال promo code أو referral code أو partner code. إذا لم يوفر النموذج خانة، اسأل الدعم هل يجب تقديم btts221 قبل التسجيل أو هل توجد طريقة معتمدة للحسابات الحالية.', 'احتفظ بملخص العرض والقواعد ورد الدعم. إذا قُبل الرمز ولم يظهر أي عرض، فانتظر تأكيداً مكتوباً قبل اعتبار المكافأة مضافة. لا تفتح حساباً ثانياً لإعادة المحاولة.',
    'يعلن الشريط العالمي الذي تمت معاينته في 888Starz عن باقة رياضية ترحيبية تصل إلى 400 USD/EUR و200% على أول أربعة إيداعات. هذا إعلان عالمي ولا يثبت توفر العرض نفسه لزائر في السنغال أو الدفع بعملة XOF.',
    'لم تعرض صفحات باقة الترحيب وأول إيداع الشروط التفصيلية كاملة أثناء الفحص؛ إذ بقيت عدة أقسام على شكل عناصر تحميل. لذلك لا يمكن تأكيد حد أدنى للإيداع أو مضاعف رهان أو معامل مؤهل أو مهلة خاصة بالسنغال من هذه الصفحات.',
    'تشير صفحة التسجيل الرسمية بصورة عامة إلى خانة خاصة للرمز الترويجي أثناء التسجيل وإلى قسم لاحق ضمن Bonuses and Gifts. لكن النموذج الذي تمت معاينته لم يؤكد ظهور خانة للرمز btts221، كما لم يرد ذكر الرمز نفسه في الصفحات العامة للمشغّل.',
    'تحقق مما إذا كانت السنغال ضمن البلدان المؤهلة، وما العملة المقبولة، وهل العرض مخصص للعملاء الجدد، وهل يشترط أول إيداع. لا تعتمد على إعلان USD/EUR إذا كان حسابك يعرض عرضاً مختلفاً أو لا يعرض أي مكافأة.'],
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
          <p className="text-xs leading-6 text-[var(--at-text-3)]">{bookmaker === '1xbet' ? ({ fr: 'Conditions commerciales communiquées par le propriétaire de BTTSPredict pour le code vipbtts. Les plafonds géographiques proviennent du tableau de référence fourni ; ils ne remplacent pas la confirmation de disponibilité et du montant dans le compte 1xBet.', en: 'Commercial terms supplied by the BTTSPredict owner for code vipbtts. Geographic caps come from the supplied reference table; they do not replace confirmation of availability and the credited amount in the 1xBet account.', ar: 'الشروط التجارية التي قدمها مالك BTTSPredict للرمز vipbtts. تستند السقوف الجغرافية إلى جدول المرجع المقدم؛ ولا تغني عن تأكيد التوفر والمبلغ المضاف داخل حساب 1xBet.' }[lang]) : labels.source}</p>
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
