export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }
type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code promo LineBet BTTSPredict ?', a: 'Le code partenaire est VISION221 : saisissez-le dans le champ prévu pendant l’inscription et vérifiez qu’il est accepté avant le premier dépôt.' },
      { q: 'Quel bonus LineBet est annoncé avec VISION221 ?', a: 'BTTSPredict annonce une offre de 200 %. Le plafond exact, l’inscription et l’accès à l’offre restent soumis aux conditions LineBet applicables au pays du compte et à l’éligibilité.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum annoncé pour cette offre est de 1 € ou son équivalent dans la devise locale, selon les moyens de paiement proposés.' },
      { q: 'Comment fonctionne le wagering x5 ?', a: 'Le volume de mises admissibles doit atteindre cinq fois le bonus crédité. Par exemple, un bonus de 10 000 XOF implique 50 000 XOF de mises admissibles.' },
      { q: 'Quels paris sont admissibles ?', a: 'Un combiné d’au moins trois sélections est requis. Chaque sélection doit atteindre une cote minimale de 1,40.' },
      { q: 'Combien de temps ai-je pour remplir les conditions ?', a: 'Le délai annoncé est de 30 jours. Vérifiez la date de départ et l’échéance exactes dans le récapitulatif LineBet.' },
      { q: 'VISION221 est-il réservé au Sénégal ?', a: 'Non. VISION221 relève d’un partenariat international entre BTTSPredict et LineBet, et non d’un partenariat réservé au Sénégal ou à l’Afrique. L’accès au service et l’éligibilité à chaque offre restent soumis aux règles applicables dans le pays du compte.' },
    ],
    en: [
      { q: 'What is BTTSPredict’s LineBet promo code?', a: 'The partner code is VISION221, then enter it in the designated field during registration and make sure it is accepted before your first deposit.' },
      { q: 'What LineBet bonus is advertised with VISION221?', a: 'BTTSPredict advertises a 200% offer. The exact cap, registration and access remain subject to Linebet terms applicable to the account country and eligibility.' },
      { q: 'What is the minimum deposit?', a: 'The advertised minimum deposit is €1 or its local-currency equivalent, subject to the payment methods offered.' },
      { q: 'How does x5 wagering work?', a: 'Qualifying turnover must reach five times the credited bonus. For example, a XOF 10,000 bonus requires XOF 50,000 in qualifying stakes.' },
      { q: 'Which bets qualify?', a: 'An accumulator with at least three selections is required. Each selection must have minimum odds of 1.40.' },
      { q: 'How long do I have to complete the requirements?', a: 'The advertised period is 30 days. Check the exact start and expiry dates in the LineBet offer summary.' },
      { q: 'Is VISION221 only for Senegal?', a: 'No. VISION221 belongs to BTTSPredict\'s international partnership with LineBet; it is not a Senegal-only or Africa-only partnership. Service access and offer eligibility remain subject to the rules applicable in the account country.' },
    ],
    ar: [
      { q: 'ما رمز LineBet الترويجي لدى BTTSPredict؟', a: 'رمز الشريك هو VISION221 ثم أدخله في الخانة المخصصة أثناء التسجيل وتأكد من قبوله قبل أول إيداع.' },
      { q: 'ما مكافأة LineBet المعلنة مع VISION221؟', a: 'تعلن BTTSPredict عن عرض بنسبة 200%. ويظل الحد الأقصى الدقيق والتسجيل والوصول إلى العرض خاضعة لشروط LineBet المعمول بها في بلد الحساب والأهلية.' },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'الحد الأدنى المعلن للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية، وفق وسائل الدفع المتاحة.' },
      { q: 'كيف تعمل متطلبات الرهان x5؟', a: 'يجب أن يبلغ حجم الرهانات المؤهلة خمسة أضعاف المكافأة المضافة. فمثلاً، مكافأة 10,000 XOF تتطلب رهانات مؤهلة بقيمة 50,000 XOF.' },
      { q: 'ما الرهانات المؤهلة؟', a: 'يلزم رهان تجميعي يضم ثلاثة اختيارات على الأقل، ويجب أن يبلغ معامل كل اختيار 1.40 كحد أدنى.' },
      { q: 'ما المهلة لاستكمال الشروط؟', a: 'المدة المعلنة 30 يوماً. تحقق من تاريخ البداية والانتهاء الدقيقين في ملخص عرض LineBet.' },
      { q: 'هل يقتصر VISION221 على السنغال؟', a: 'لا. يندرج VISION221 ضمن شراكة BTTSPredict الدولية مع LineBet، وليس ضمن شراكة مقتصرة على السنغال أو أفريقيا. ويظل الوصول إلى الخدمة وأهلية كل عرض خاضعين للقواعد المعمول بها في بلد الحساب.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code promo 1xBet de BTTSPredict ?', a: 'Le code partenaire est vipbtts, à saisir en minuscules dans le champ prévu par 1xBet.' },
      { q: 'Quel bonus donne le code vipbtts ?', a: 'L’offre sportive communiquée pour BTTSPredict est de 300 % du premier dépôt éligible, dans la limite du plafond applicable au pays du compte.' },
      { q: 'Quel est le plafond du bonus 1xBet au Sénégal ?', a: 'Le plafond indiqué pour le Sénégal est de 78 000 XOF. Les plafonds diffèrent selon les pays ; pour les pays non individualisés dans le tableau, le plafond de référence communiqué est de 130 €.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum indiqué est de 1 € ou son équivalent dans la devise locale, sous réserve des moyens de paiement proposés.' },
      { q: 'Comment fonctionne le wagering x5 ?', a: 'Le volume de mises admissibles doit atteindre cinq fois le bonus crédité. Avec un bonus de 30 000 XOF, le volume requis est de 150 000 XOF.' },
      { q: 'Quels paris sont admissibles ?', a: 'Des paris sportifs combinés d’au moins trois événements, avec une cote minimale de 1,40 pour chaque sélection.' },
      { q: 'Combien de temps ai-je pour miser ?', a: 'Le délai communiqué est de 30 jours après activation du bonus. Vérifiez l’heure de départ affichée dans le compte.' },
      { q: 'Une vérification d’identité est-elle nécessaire pour activer le bonus ?', a: 'Selon les conditions communiquées à BTTSPredict, aucune vérification d’identité n’est nécessaire pour activer ce bonus. Des contrôles réglementaires ou de retrait peuvent toutefois être demandés ultérieurement.' },
      { q: 'Le code vipbtts fonctionne-t-il dans tous les pays ?', a: 'Les plafonds de référence couvrent plusieurs marchés, mais la présence d’un pays dans cette page ne garantit pas que 1xBet y accepte les inscriptions ou cette promotion. Vérifiez la disponibilité locale et les règles applicables.' },
      { q: 'Le bonus concerne-t-il aussi le casino ?', a: 'Non. Cette fiche décrit le bonus de bienvenue pour les paris sportifs. Les offres de casino et les tours gratuits sont distincts.' },
    ],
    en: [
      { q: 'What is BTTSPredict’s 1xBet promo code?', a: 'The partner code is vipbtts and it should be entered in lowercase in the field provided by 1xBet.' },
      { q: 'What bonus does the vipbtts code provide?', a: 'The sports offer supplied for BTTSPredict is 300% of the first eligible deposit, subject to the cap for the account country.' },
      { q: 'What is the 1xBet bonus cap in Senegal?', a: 'The stated Senegal cap is XOF 78,000. Caps vary by country; for countries not individually listed in the table, the supplied reference cap is €130.' },
      { q: 'What is the minimum deposit?', a: 'The stated minimum deposit is €1 or its local-currency equivalent, subject to the payment methods offered.' },
      { q: 'How does the x5 wagering work?', a: 'Qualifying turnover must reach five times the credited bonus. A XOF 30,000 bonus therefore requires XOF 150,000 in qualifying stakes.' },
      { q: 'Which bets qualify?', a: 'Sports accumulators with at least three events and minimum odds of 1.40 for each selection.' },
      { q: 'How long do I have to complete wagering?', a: 'The supplied period is 30 days after bonus activation. Check the exact start time shown in the account.' },
      { q: 'Is identity verification required to activate the bonus?', a: 'According to the terms supplied to BTTSPredict, identity verification is not required to activate this bonus. Regulatory or withdrawal checks may still be requested later.' },
      { q: 'Does vipbtts work in every country?', a: 'The reference caps cover several markets, but a country appearing on this page does not guarantee that 1xBet accepts registrations or this promotion there. Check local availability and applicable rules.' },
      { q: 'Does this bonus also cover the casino?', a: 'No. This guide describes the sports welcome bonus. Casino offers and free spins are separate promotions.' },
    ],
    ar: [
      { q: 'ما رمز 1xBet الترويجي لدى BTTSPredict؟', a: 'رمز الشريك هو vipbtts ويجب إدخاله بالأحرف الصغيرة في الخانة التي توفرها 1xBet.' },
      { q: 'ما المكافأة التي يمنحها رمز vipbtts؟', a: 'العرض الرياضي المقدم لـ BTTSPredict هو 300% من أول إيداع مؤهل، مع تطبيق السقف المحدد لبلد الحساب.' },
      { q: 'ما سقف مكافأة 1xBet في السنغال؟', a: 'السقف المحدد للسنغال هو 78,000 XOF. تختلف السقوف حسب البلد؛ وبالنسبة إلى البلدان غير المدرجة بصورة منفصلة في الجدول، فسقف المرجع المقدم هو 130 يورو.' },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'الحد الأدنى المحدد هو 1 يورو أو ما يعادله بالعملة المحلية، وفق وسائل الدفع المتاحة.' },
      { q: 'كيف تعمل متطلبات الرهان x5؟', a: 'يجب أن يبلغ إجمالي الرهانات المؤهلة خمسة أضعاف المكافأة المضافة. فإذا كانت المكافأة 30,000 XOF، فيلزم رهان مؤهل بقيمة 150,000 XOF.' },
      { q: 'ما أنواع الرهانات المؤهلة؟', a: 'رهانات رياضية تجميعية تضم ثلاثة أحداث على الأقل، وبمعامل لا يقل عن 1.40 لكل اختيار.' },
      { q: 'كم من الوقت لدي لاستكمال متطلبات الرهان؟', a: 'المدة المقدمة هي 30 يوماً بعد تفعيل المكافأة. تحقق من وقت البداية المحدد في الحساب.' },
      { q: 'هل يلزم التحقق من الهوية لتفعيل المكافأة؟', a: 'وفق الشروط المقدمة إلى BTTSPredict، لا يلزم التحقق من الهوية لتفعيل هذه المكافأة. ومع ذلك قد تُطلب لاحقاً فحوصات تنظيمية أو فحوصات قبل السحب.' },
      { q: 'هل يعمل vipbtts في جميع البلدان؟', a: 'تغطي السقوف المرجعية عدة أسواق، لكن إدراج بلد في هذه الصفحة لا يضمن قبول 1xBet للتسجيل أو العرض فيه. تحقق من التوفر المحلي والقواعد المعمول بها.' },
      { q: 'هل تشمل المكافأة الكازينو أيضاً؟', a: 'لا. يشرح هذا الدليل مكافأة الترحيب الخاصة بالمراهنات الرياضية. عروض الكازينو واللفات المجانية عروض منفصلة.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Le code partenaire Bttswin est-il actif ?', a: 'Oui. Le responsable partenaire MelBet confirme que Bttswin est actif et fonctionne dans les pays où MelBet est présent, sous réserve de la disponibilité du service et des restrictions locales.' },
      { q: 'Le code Bttswin donne-t-il droit à un pari gratuit ?', a: 'Le responsable partenaire n’a pas confirmé de pari gratuit associé à Bttswin, Les autres promotions dépendent du pays et doivent être vérifiées dans les offres officielles de votre compte.' },
      { q: 'Quel est le pourcentage du bonus ?', a: 'Le responsable communique un bonus de 200 % pour les douze pays détaillés sur cette page. Le dépôt minimum et les plafonds standard et avec code varient selon le pays.' },
      { q: 'Quelles sont les conditions au Sénégal ?', a: 'Le responsable confirme que Bttswin fonctionne au Sénégal, mais le dépôt minimum et les plafonds du bonus au Sénégal restent à confirmer. Consultez le récapitulatif de votre compte avant tout dépôt.' },
      { q: 'Dans quels pays MelBet n’accepte-t-il pas actuellement le trafic ?', a: 'Selon le responsable partenaire, MelBet n’accepte actuellement pas le trafic provenant de Côte d’Ivoire et ne travaille pas avec le Royaume-Uni.' },
      { q: 'Le bonus concerne-t-il uniquement le premier dépôt ?', a: 'Le bonus de bienvenue concerne généralement le premier dépôt. D’autres promotions peuvent exister ensuite selon le pays et les conditions applicables.' },
      { q: 'Les conditions sont-elles identiques dans tous les pays ?', a: 'Non. Devise, dépôt minimum, plafonds, exigences de mise, cotes, paris admissibles, durée, retraits, paiements, commissions et vérification peuvent varier selon le pays.' },
    ],
    en: [
      { q: 'Is the Bttswin partner code active?', a: 'Yes. MelBet’s partner manager confirms that Bttswin is active and works in countries where MelBet operates, subject to service availability and local restrictions.' },
      { q: 'Does Bttswin include a free bet?', a: 'The partner manager has not confirmed a free bet linked to Bttswin, Other promotions depend on the country and should be checked in your official account offers.' },
      { q: 'What is the bonus percentage?', a: 'The manager reports a 200% bonus for the twelve countries detailed on this page. Minimum deposits and standard and code-linked caps vary by country.' },
      { q: 'What are the terms in Senegal?', a: 'The manager confirms that Bttswin works in Senegal, but the minimum deposit and bonus caps for Senegal are still pending confirmation. Check your account summary before depositing.' },
      { q: 'Where does MelBet currently reject traffic?', a: 'According to the partner manager, MelBet currently does not accept traffic from Côte d’Ivoire and does not operate in the United Kingdom.' },
      { q: 'Does the bonus apply only to the first deposit?', a: 'The welcome bonus generally applies to the first deposit. Further promotions may be available later depending on the country and applicable terms.' },
      { q: 'Are the terms identical in every country?', a: 'No. Currency, minimum deposit, caps, wagering, odds, eligible bets, validity, withdrawals, payments, fees and account verification may vary by country.' },
    ],
    ar: [
      { q: 'هل يمنح الرمز Bttswin رهاناً مجانياً؟', a: 'لم يؤكد مدير الشراكة وجود رهان مجاني مرتبط بالرمز Bttswin, وتعتمد العروض الأخرى على البلد، لذا يجب التحقق منها ضمن العروض الرسمية في حسابك.' },
      { q: 'كيف أتحقق من الرمز الترويجي MelBet؟', a: 'استخدم الرمز Bttswin في خانة الرمز الترويجي إذا كانت متاحة في بلدك، ثم تحقق من ظهور العرض وشروطه في حسابك قبل إتمام الإيداع.' },
      { q: 'هل رمز الشريك Bttswin نشط؟', a: 'نعم. يؤكد مدير الشراكة في MelBet أن Bttswin نشط ويعمل في البلدان التي تتوفر فيها MelBet، مع مراعاة توفر الخدمة والقيود المحلية.' },
      { q: 'ما نسبة المكافأة؟', a: 'أفاد المدير بأن المكافأة تبلغ 200% في البلدان الاثني عشر المفصلة في هذه الصفحة. ويختلف الحد الأدنى للإيداع وسقف المكافأة العادية وسقفها مع الرمز حسب البلد.' },
      { q: 'ما الشروط في السنغال؟', a: 'يؤكد المدير أن Bttswin يعمل في السنغال، لكن الحد الأدنى للإيداع وسقوف المكافأة في السنغال ما زالت قيد التأكيد. تحقق من ملخص حسابك قبل الإيداع.' },
      { q: 'في أي البلدان لا تقبل MelBet الزيارات حالياً؟', a: 'وفقاً لمدير الشراكة، لا تقبل MelBet حالياً الزيارات القادمة من ساحل العاج ولا تعمل في المملكة المتحدة.' },
      { q: 'هل تقتصر المكافأة على الإيداع الأول؟', a: 'تتعلق مكافأة الترحيب عادةً بالإيداع الأول. وقد تتوفر عروض أخرى لاحقاً حسب البلد والشروط المعمول بها.' },
      { q: 'هل الشروط متطابقة في جميع البلدان؟', a: 'لا. قد تختلف العملة والحد الأدنى للإيداع والسقوف ومتطلبات الرهان والمعاملات والرهانات المؤهلة والمدة والسحب ووسائل الدفع والرسوم والتحقق من الحساب حسب البلد.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code partenaire 888Starz ?', a: 'BTTSPredict affiche btts221, entièrement en minuscules. Son acceptation n’a pas été testée dans un compte.' },
      { q: 'Quel bonus btts221 donne-t-il au Sénégal ?', a: 'Les pages officielles consultées ne confirment pas de bonus spécifique au Sénégal associé au code btts221 (en minuscules). Vérifiez l’offre dans votre compte.' },
      { q: 'Quel est le dépôt minimum et le wagering ?', a: 'Aucun minimum ni multiplicateur propre à btts221 n’a été confirmé. Le règlement de l’offre réellement proposée doit faire foi.' },
      { q: 'Le code peut-il être ajouté après inscription ?', a: 'Cela dépend du processus 888Starz. Demandez au support avant de créer un autre compte ou de déposer.' },
    ],
    en: [
      { q: 'What is the 888Starz partner code?', a: 'BTTSPredict displays btts221, all lowercase. Its acceptance has not been tested inside an account.' },
      { q: 'What bonus does btts221 provide in Senegal?', a: 'The official pages reviewed do not confirm a Senegal-specific bonus linked to the code btts221 (lowercase). Check the offer in your account.' },
      { q: 'What are the minimum deposit and wagering?', a: 'No minimum or wagering multiplier specific to btts221 has been confirmed. The terms of the actual offer shown to you take priority.' },
      { q: 'Can the code be added after registration?', a: 'That depends on the 888Starz process. Ask support before creating another account or depositing.' },
    ],
    ar: [
      { q: 'ما رمز شريك 888Starz؟', a: 'تعرض BTTSPredict الرمز btts221 وجميع أحرفه صغيرة. ولم يتم اختبار قبوله داخل حساب.' },
      { q: 'ما المكافأة التي يمنحها btts221 في السنغال؟', a: 'لا تؤكد الصفحات الرسمية التي تمت مراجعتها وجود مكافأة خاصة بالسنغال مرتبطة بالرمز btts221 (بالأحرف الصغيرة). تحقق من العرض داخل حسابك.' },
      { q: 'ما الحد الأدنى للإيداع ومتطلبات الرهان؟', a: 'لم يتم تأكيد حد أدنى أو مضاعف رهان خاص بالرمز btts221 (بالأحرف الصغيرة). شروط العرض الفعلي الظاهر لك هي المرجع.' },
      { q: 'هل يمكن إضافة الرمز بعد التسجيل؟', a: 'يعتمد ذلك على إجراءات 888Starz. اسأل الدعم قبل إنشاء حساب آخر أو الإيداع.' },
    ],
  },
}

export function getPromoFaq(bookmaker: PromoBookmakerId, lang: PromoLang): PromoFaqItem[] {
  return FAQ[bookmaker][lang]
}

export function buildPromoFaqJsonLd(bookmaker: PromoBookmakerId, lang: PromoLang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: getPromoFaq(bookmaker, lang).map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}
