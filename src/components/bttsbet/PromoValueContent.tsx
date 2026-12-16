import OneXbetCountryCaps from './OneXbetCountryCaps'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const FACTS = {
  linebet: {
    name: 'LineBet', code: 'VISION221',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '200 %, plafond de 78 000 XOF au Sénégal ; plafond de référence de 130 € dans les autres marchés', wagering: '5 fois le bonus crédité', bets: 'Combiné d’au moins 3 sélections ; chaque sélection à une cote minimale de 1,40', deadline: '30 jours après activation du bonus', codeStatus: 'Code partenaire VISION221 ; vérifier son acceptation dans le récapitulatif LineBet' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '200%, capped at XOF 78,000 in Senegal; €130 reference cap in other markets', wagering: '5 times the credited bonus', bets: 'Accumulator with at least 3 selections; each selection at minimum odds of 1.40', deadline: '30 days after bonus activation', codeStatus: 'VISION221 partner code; confirm acceptance in the LineBet offer summary' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '200%، بحد أقصى 78,000 XOF في السنغال؛ وسقف مرجعي 130 يورو في الأسواق الأخرى', wagering: 'خمسة أضعاف المكافأة المضافة', bets: 'رهان تجميعي من 3 اختيارات على الأقل؛ معامل كل اختيار 1.40 كحد أدنى', deadline: '30 يوماً بعد تفعيل المكافأة', codeStatus: 'رمز الشريك VISION221؛ تحقق من قبوله في ملخص عرض LineBet' },
  },
  melbet: {
    name: 'MelBet', code: 'Bttswin',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '200 %, plafond de 78 000 XOF au Sénégal ; plafond de référence de 130 € dans les autres marchés', wagering: '5 fois le bonus crédité', bets: 'Combiné d’au moins 3 sélections ; chaque sélection à une cote minimale de 1,40', deadline: '30 jours après activation du bonus', codeStatus: 'Code partenaire Bttswin' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '200%, capped at XOF 78,000 in Senegal; €130 reference cap in other markets', wagering: '5 times the credited bonus', bets: 'Accumulator with at least 3 selections; each selection at minimum odds of 1.40', deadline: '30 days after bonus activation', codeStatus: 'Bttswin partner code' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '200%، بحد أقصى 78,000 XOF في السنغال؛ وسقف مرجعي 130 يورو في الأسواق الأخرى', wagering: 'خمسة أضعاف المكافأة المضافة', bets: 'رهان تجميعي من 3 اختيارات على الأقل؛ معامل كل اختيار 1.40 كحد أدنى', deadline: '30 يوماً بعد تفعيل المكافأة', codeStatus: 'رمز الشريك Bttswin' },
  },
  '1xbet': {
    name: '1xBet', code: 'vipbtts',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '300 % du premier dépôt éligible ; plafond selon le pays (78 000 XOF au Sénégal)', wagering: '5 fois le montant du bonus', bets: 'Paris sportifs combinés d’au moins 3 événements ; cote minimale de 1,40 pour chaque sélection', deadline: '30 jours après activation du bonus', codeStatus: 'Code partenaire BTTSPredict : vipbtts ; contrôler le récapitulatif de l’offre' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '300% of the first eligible deposit; country cap applies (XOF 78,000 in Senegal)', wagering: '5 times the bonus amount', bets: 'Sports accumulators with at least 3 events; minimum odds of 1.40 for each selection', deadline: '30 days after bonus activation', codeStatus: 'BTTSPredict partner code: vipbtts; check the offer summary' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '300% من أول إيداع مؤهل؛ ويُطبق الحد الأقصى حسب البلد (78,000 XOF في السنغال)', wagering: 'خمسة أضعاف مبلغ المكافأة', bets: 'رهانات رياضية تجميعية تضم 3 أحداث على الأقل؛ معامل لا يقل عن 1.40 لكل اختيار', deadline: '30 يوماً بعد تفعيل المكافأة', codeStatus: 'رمز شريك BTTSPredict: vipbtts؛ تحقق من ملخص العرض' },
  },
  '888starz': {
    name: '888Starz', code: 'btts221',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '300 %, plafond de 78 000 XOF au Sénégal ; plafond de référence de 130 € dans les autres marchés', wagering: '5 fois le bonus crédité', bets: 'Combiné d’au moins 3 sélections ; chaque sélection à une cote minimale de 1,40', deadline: '30 jours après activation du bonus', codeStatus: 'Code partenaire btts221' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '300%, capped at XOF 78,000 in Senegal; €130 reference cap in other markets', wagering: '5 times the credited bonus', bets: 'Accumulator with at least 3 selections; each selection at minimum odds of 1.40', deadline: '30 days after bonus activation', codeStatus: 'btts221 partner code' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '300%، بحد أقصى 78,000 XOF في السنغال؛ وسقف مرجعي 130 يورو في الأسواق الأخرى', wagering: 'خمسة أضعاف المكافأة المضافة', bets: 'رهان تجميعي من 3 اختيارات على الأقل؛ معامل كل اختيار 1.40 كحد أدنى', deadline: '30 يوماً بعد تفعيل المكافأة', codeStatus: 'رمز الشريك btts221' },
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
    fr: [
      'BTTSPredict présente VISION221 comme code partenaire LineBet pour les marchés africains. Le Sénégal reste ciblé, mais la page s’adresse aussi aux internautes du Kenya, du Nigeria, de l’Ouganda, de l’Afrique du Sud et des marchés francophones. La disponibilité du site et de l’offre doit être vérifiée dans le pays de l’utilisateur.',
      'L’offre annoncée avec VISION221 est un bonus de 200 %, plafonné à 78 000 XOF au Sénégal et à un plafond de référence de 130 € dans les autres marchés. Le dépôt minimum annoncé est de 1 € ou son équivalent en monnaie locale, selon les moyens de paiement disponibles.',
      'Le wagering est de cinq fois le bonus effectivement crédité. Exemple : pour un bonus de 10 000 XOF, le volume de mises admissibles à réaliser est de 50 000 XOF. Le calcul porte sur le bonus reçu, pas sur le plafond maximal.',
      'Pour satisfaire la condition de pari, il faut un combiné d’au moins trois sélections et chaque sélection doit atteindre une cote minimale de 1,40. Le délai annoncé est de 30 jours. Vérifiez dans votre compte la date de départ, les marchés exclus et le statut final du code avant de déposer.',
    ],
    en: [
      'BTTSPredict presents VISION221 as a LineBet partner code for African markets. Senegal remains a target, but this page also addresses users in Kenya, Nigeria, Uganda, South Africa and Francophone markets. Check that the website and offer are available in your country.',
      'The offer advertised with VISION221 is a 200% bonus capped at XOF 78,000 in Senegal, with a €130 reference cap in other markets. The advertised minimum deposit is €1 or its local-currency equivalent, subject to available payment methods.',
      'Wagering is five times the bonus actually credited. Example: a XOF 10,000 bonus requires XOF 50,000 in qualifying stakes. The calculation is based on the bonus received, not the maximum cap.',
      'To meet the bet requirement, place an accumulator with at least three selections, each at minimum odds of 1.40. The advertised period is 30 days. Check the start date, excluded markets and final code status in your account before depositing.',
    ],
    ar: [
      'تعرض BTTSPredict الرمز VISION221 كشيفرة شريك لـ LineBet في الأسواق الأفريقية. تظل السنغال سوقاً مستهدفاً، لكن الصفحة موجهة أيضاً إلى المستخدمين في كينيا ونيجيريا وأوغندا وجنوب أفريقيا والأسواق الناطقة بالفرنسية. تحقق من توفر الموقع والعرض في بلدك.',
      'العرض المعلن مع VISION221 هو مكافأة بنسبة 200% بحد أقصى 78,000 XOF في السنغال، مع سقف مرجعي قدره 130 يورو في الأسواق الأخرى. الحد الأدنى المعلن للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية، وفق وسائل الدفع المتاحة.',
      'متطلبات الرهان تساوي خمسة أضعاف المكافأة التي تمت إضافتها فعلياً. مثال: مكافأة 10,000 XOF تتطلب رهانات مؤهلة بقيمة 50,000 XOF. يعتمد الحساب على المكافأة المستلمة وليس على الحد الأقصى.',
      'لاستيفاء شرط الرهان، يجب وضع رهان تجميعي من ثلاثة اختيارات على الأقل، ويجب أن يبلغ معامل كل اختيار 1.40 كحد أدنى. المدة المعلنة 30 يوماً. تحقق من تاريخ البداية والأسواق المستثناة وحالة قبول الرمز في حسابك قبل الإيداع.',
    ],
  },
  melbet: {
    fr: ['Le code partenaire MelBet suivi par BTTSPredict est Bttswin. Il donne accès à un bonus sportif de 200 %, plafonné à 78 000 XOF au Sénégal et à un plafond de référence de 130 € dans les autres marchés.', 'Le dépôt minimum est de 1 € ou son équivalent en devise locale. Le wagering est de cinq fois le bonus crédité.', 'Les paris admissibles sont des combinés d’au moins trois sélections, chacune à une cote minimale de 1,40. Le délai est de 30 jours après activation du bonus.'],
    en: ['The MelBet partner code tracked by BTTSPredict is Bttswin. It provides a 200% sports bonus, capped at XOF 78,000 in Senegal and at a €130 reference cap in other markets.', 'The minimum deposit is €1 or its local-currency equivalent. Wagering is five times the credited bonus.', 'Qualifying bets are accumulators with at least three selections, each at minimum odds of 1.40. The time limit is 30 days after bonus activation.'],
    ar: ['رمز شريك MelBet الذي تتابعه BTTSPredict هو Bttswin. ويتيح مكافأة رياضية بنسبة 200%، بحد أقصى 78,000 XOF في السنغال وسقف مرجعي 130 يورو في الأسواق الأخرى.', 'الحد الأدنى للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية. ومتطلبات الرهان خمسة أضعاف المكافأة المضافة.', 'الرهانات المؤهلة هي رهانات تجميعية تضم ثلاثة اختيارات على الأقل، بمعامل 1.40 كحد أدنى لكل اختيار. والمدة 30 يوماً بعد تفعيل المكافأة.'],
  },
  '1xbet': {
    fr: [
      'Le code partenaire 1xBet suivi par BTTSPredict est vipbtts (minuscules). L’offre sportive communiquée pour cette page correspond à 300 % du premier dépôt éligible. Le bonus est calculé à trois fois le dépôt, dans la limite du plafond attribué au pays du compte.',
      'Le dépôt minimum indiqué est de 1 € ou son équivalent dans la devise locale. Le plafond sénégalais est de 78 000 XOF ; certains autres pays disposent de plafonds distincts. Pour les pays non individualisés dans le tableau, le plafond de référence communiqué est de 130 €. Le montant réellement accordé dépend du dépôt admissible, du plafond local et de l’offre disponible dans le compte.',
      'Les conditions sportives communiquées imposent un wagering de cinq fois le montant du bonus, et non du dépôt plus bonus. Exemple : un dépôt admissible de 10 000 XOF génère un bonus de 30 000 XOF ; le volume de mises à réaliser est donc de 150 000 XOF. Les paris admissibles sont des combinés d’au moins trois événements, avec une cote minimale de 1,40 pour chaque sélection.',
      'Le délai indiqué est de 30 jours après l’activation du bonus. Notez la date et l’heure de départ affichées dans le compte. Cette fiche concerne le bonus de paris sportifs ; les offres de casino, free spins et autres promotions sont distinctes et ne sont pas incluses.',
      'Selon les conditions communiquées par le propriétaire de BTTSPredict, aucune vérification d’identité n’est nécessaire pour activer ce bonus. Cela n’exclut pas des contrôles réglementaires ou liés au compte ultérieurement, notamment avant un retrait. Les règles locales et le récapitulatif affiché dans le compte prévalent.',
      'Saisissez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, puis vérifiez que le compte affiche bien le bonus de 300 %, le dépôt pris en compte, le plafond en devise locale et le délai de 30 jours avant de miser. Si le récapitulatif ne correspond pas, ne déposez pas et contactez le support sans créer de compte supplémentaire.',
      'La disponibilité du bookmaker et de la promotion dépend du pays, de la réglementation locale et des conditions d’accès de l’opérateur. La présence d’un pays dans une liste SEO ou d’un plafond indicatif ne garantit pas l’éligibilité. Les plafonds sont des limites de bonus, pas des gains garantis ; les paris comportent un risque de perte.'
    ],
    en: [
      'The 1xBet partner code tracked by BTTSPredict is vipbtts (lowercase). The sports offer supplied for this guide is 300% of the first eligible deposit. The bonus is calculated at three times the deposit, subject to the cap assigned to the account country.',
      'The stated minimum deposit is €1 or its equivalent in local currency. The Senegal cap is XOF 78,000; some other countries have separate caps. For countries not individually listed in the table, the supplied reference cap is €130. The actual credit depends on the qualifying deposit, local cap and offer available in the account.',
      'The supplied sports conditions require wagering five times the bonus amount, not the deposit plus bonus. Example: an eligible XOF 10,000 deposit generates a XOF 30,000 bonus; the qualifying turnover is therefore XOF 150,000. Qualifying bets are sports accumulators with at least three events and minimum odds of 1.40 for every selection.',
      'The stated time limit is 30 days after bonus activation. Record the start date and time shown in the account. This guide covers the sports bonus; casino offers, free spins and other promotions are separate and are not included.',
      'According to the terms supplied by the BTTSPredict owner, identity verification is not required to activate this bonus. This does not rule out later regulatory or account checks, including before a withdrawal. Local rules and the offer summary displayed in the account take priority.',
      'Enter vipbtts in the partner or promotion field provided during registration, then check that the account shows the 300% bonus, qualifying deposit, local-currency cap and 30-day period before betting. If the summary does not match, do not deposit; contact support instead of opening another account.',
      'Bookmaker and promotion availability depends on the country, local regulation and the operator’s access conditions. A country appearing in an SEO list or indicative cap table is not a guarantee of eligibility. Caps are bonus limits, not promised winnings; betting involves risk of loss.'
    ],
    ar: [
      'رمز الشريك لدى 1xBet الذي تتابعه BTTSPredict هو vipbtts بالأحرف الصغيرة. ووفق الشروط التي زوّدنا بها مالك الموقع، تبلغ المكافأة الرياضية 300% من أول إيداع مؤهل. تُحسب المكافأة بثلاثة أضعاف الإيداع، مع مراعاة السقف المحدد لبلد الحساب.',
      'الحد الأدنى المحدد للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية. يبلغ سقف السنغال 78,000 XOF، وتوجد حدود مختلفة لبعض البلدان الأخرى. أما البلدان غير المدرجة بصورة منفصلة في الجدول، فسقف المرجع المقدم لها هو 130 يورو. ويتوقف المبلغ الفعلي على الإيداع المؤهل والسقف المحلي والعرض المتاح في الحساب.',
      'تشترط قواعد الرهان الرياضية المقدمة المراهنة بخمسة أضعاف مبلغ المكافأة، وليس مجموع الإيداع والمكافأة. مثال: إيداع مؤهل بقيمة 10,000 XOF يمنح مكافأة 30,000 XOF؛ وبالتالي يبلغ إجمالي الرهانات المؤهلة 150,000 XOF. ويجب أن تكون الرهانات تجميعية رياضية تضم ثلاثة أحداث على الأقل، وبمعامل لا يقل عن 1.40 لكل اختيار.',
      'مدة الاستخدام المحددة هي 30 يوماً بعد تفعيل المكافأة. سجّل تاريخ ووقت البداية الظاهرين في الحساب. يشرح هذا الدليل المكافأة الرياضية فقط؛ أما عروض الكازينو واللفات المجانية والعروض الأخرى فهي منفصلة وغير مشمولة.',
      'وفق الشروط التي قدمها مالك BTTSPredict، لا يلزم التحقق من الهوية لتفعيل هذه المكافأة. لكن قد تُطلب لاحقاً فحوصات تنظيمية أو متعلقة بالحساب، خصوصاً قبل السحب. وتكون الأولوية للقواعد المحلية وملخص العرض الظاهر في الحساب.',
      'أدخل vipbtts في خانة الشريك أو الرمز الترويجي التي تظهر أثناء التسجيل، ثم تحقق من أن الحساب يعرض مكافأة 300% والإيداع المؤهل والسقف بالعملة المحلية ومهلة الثلاثين يوماً قبل المراهنة. إذا لم يتطابق الملخص، فلا تودع الأموال وتواصل مع الدعم بدلاً من إنشاء حساب آخر.',
      'يعتمد توفر شركة المراهنات والعرض على البلد والتشريعات المحلية وشروط وصول المشغّل. إدراج بلد في قائمة SEO أو جدول سقوف إرشادي لا يضمن الأهلية. السقوف حدود للمكافأة وليست أرباحاً مضمونة؛ وتنطوي المراهنات على احتمال الخسارة.'
    ],
  },
  '888starz': {
    fr: ['Le code partenaire 888Starz suivi par BTTSPredict est btts221. Il donne accès à un bonus sportif de 300 %, plafonné à 78 000 XOF au Sénégal et à un plafond de référence de 130 € dans les autres marchés.', 'Le dépôt minimum est de 1 € ou son équivalent en devise locale. Le wagering est de cinq fois le bonus crédité.', 'Les paris admissibles sont des combinés d’au moins trois sélections, chacune à une cote minimale de 1,40. Le délai est de 30 jours après activation du bonus.'],
    en: ['The 888Starz partner code tracked by BTTSPredict is btts221. It provides a 300% sports bonus, capped at XOF 78,000 in Senegal and at a €130 reference cap in other markets.', 'The minimum deposit is €1 or its local-currency equivalent. Wagering is five times the credited bonus.', 'Qualifying bets are accumulators with at least three selections, each at minimum odds of 1.40. The time limit is 30 days after bonus activation.'],
    ar: ['رمز شريك 888Starz الذي تتابعه BTTSPredict هو btts221. ويتيح مكافأة رياضية بنسبة 300%، بحد أقصى 78,000 XOF في السنغال وسقف مرجعي 130 يورو في الأسواق الأخرى.', 'الحد الأدنى للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية. ومتطلبات الرهان خمسة أضعاف المكافأة المضافة.', 'الرهانات المؤهلة هي رهانات تجميعية تضم ثلاثة اختيارات على الأقل، بمعامل 1.40 كحد أدنى لكل اختيار. والمدة 30 يوماً بعد تفعيل المكافأة.'],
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
  const baseLabels = LABELS[lang]
  const labels = bookmaker === 'melbet' || bookmaker === '888starz'
    ? ({
        ...baseLabels,
        title: ({ fr: 'Bonus et conditions', en: 'Bonus and terms', ar: 'المكافأة والشروط' } as const)[lang],
        intro: ({
          fr: 'Retrouvez le code partenaire, le bonus sportif et les conditions principales de l’offre : dépôt minimum, mise requise, sélections admissibles et délai.',
          en: 'Find the partner code, sports bonus and main offer terms: minimum deposit, wagering requirement, qualifying selections and time limit.',
          ar: 'تعرّف على رمز الشريك والمكافأة الرياضية والشروط الأساسية للعرض: الحد الأدنى للإيداع ومتطلبات الرهان والاختيارات المؤهلة والمدة.',
        } as const)[lang],
        bonus: ({ fr: 'Bonus sportif', en: 'Sports bonus', ar: 'المكافأة الرياضية' } as const)[lang],
        source: ({
          fr: 'Les conditions présentées correspondent aux informations communiquées pour les codes partenaires BTTSPredict. La disponibilité du bookmaker et de l’offre dépend du pays et de l’éligibilité du compte.',
          en: 'The terms shown are based on the information supplied for BTTSPredict partner codes. Bookmaker and offer availability depends on the country and account eligibility.',
          ar: 'تستند الشروط المعروضة إلى المعلومات المقدمة لرموز شركاء BTTSPredict. يعتمد توفر المشغّل والعرض على البلد وأهلية الحساب.',
        } as const)[lang],
        notice: ({
          fr: 'Les conditions du bonus, du dépôt, des paris admissibles et du délai sont récapitulées dans cette fiche.',
          en: 'The bonus, deposit, qualifying bets and time limit are summarized in this guide.',
          ar: 'يلخص هذا الدليل شروط المكافأة والإيداع والرهانات المؤهلة والمدة.',
        } as const)[lang],
        q: ({
          fr: [
            ['Quel bonus est associé au code partenaire ?', 'Le pourcentage et le plafond du bonus sportif sont indiqués dans le tableau des conditions.'],
            ['Quel dépôt minimum est requis ?', 'Le dépôt minimum indiqué est de 1 € ou son équivalent dans la devise locale.'],
            ['Quels paris sont admissibles ?', 'Un combiné d’au moins trois sélections est requis, avec une cote minimale de 1,40 pour chaque sélection.'],
            ['Quel est le délai du wagering ?', 'Le délai indiqué est de 30 jours après activation du bonus.'],
          ],
          en: [
            ['Which bonus is associated with the partner code?', 'The sports bonus percentage and cap are listed in the terms table.'],
            ['What is the minimum deposit?', 'The stated minimum deposit is €1 or its local-currency equivalent.'],
            ['Which bets qualify?', 'An accumulator with at least three selections is required, with minimum odds of 1.40 for each selection.'],
            ['What is the wagering time limit?', 'The stated time limit is 30 days after bonus activation.'],
          ],
          ar: [
            ['ما المكافأة المرتبطة برمز الشريك؟', 'ترد نسبة المكافأة الرياضية وسقفها في جدول الشروط.'],
            ['ما الحد الأدنى للإيداع؟', 'الحد الأدنى المحدد للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية.'],
            ['ما الرهانات المؤهلة؟', 'يلزم رهان تجميعي من ثلاثة اختيارات على الأقل، بمعامل لا يقل عن 1.40 لكل اختيار.'],
            ['ما المهلة المحددة لمتطلبات الرهان؟', 'المدة المحددة هي 30 يوماً بعد تفعيل المكافأة.'],
          ],
        } as const)[lang],
      })
    : baseLabels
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
