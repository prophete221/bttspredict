export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }
type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code promo LineBet BTTSPredict ?', a: 'Le code partenaire est VISION221 : saisissez-le dans le champ prévu pendant l’inscription et vérifiez qu’il est accepté avant le premier dépôt.' },
      { q: 'Quel bonus LineBet est annoncé avec VISION221 ?', a: 'BTTSPredict annonce un bonus LineBet de 200 %, plafonné à 130 000 XOF dans tous les pays. Le dépôt minimum annoncé est de 1 €, le wagering x5, le combiné doit compter au moins 3 sélections à 1,40 minimum chacune, et le délai annoncé est de 30 jours. Vérifiez l’acceptation du code et l’échéance exacte dans votre compte.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum annoncé pour cette offre est de 1 € ou son équivalent dans la devise locale, selon les moyens de paiement proposés.' },
      { q: 'Comment fonctionne le wagering x5 ?', a: 'Les exigences de mise dépendent du bonus associé au code. Consultez les conditions affichées dans votre compte. Par exemple, un bonus de 10 000 XOF implique 50 000 XOF de mises admissibles.' },
      { q: 'Quels paris sont admissibles ?', a: 'Les types de paris et les cotes admissibles dépendent de l’offre. Vérifiez les règles propres au code dans votre compte.' },
      { q: 'Combien de temps ai-je pour remplir les conditions ?', a: 'Le délai annoncé est de 30 jours. Vérifiez la date de départ et l’échéance exactes dans le récapitulatif LineBet.' },
      { q: 'VISION221 est-il réservé au Sénégal ?', a: 'Non. BTTSPredict cible les marchés africains, dont le Sénégal, le Kenya, le Nigeria, l’Ouganda, l’Afrique du Sud et les marchés francophones. L’inscription et l’offre restent soumises à la disponibilité locale de LineBet.' },
    ],
    en: [
      { q: 'What is BTTSPredict’s LineBet promo code?', a: 'The partner code is VISION221, then enter it in the designated field during registration and make sure it is accepted before your first deposit.' },
      { q: 'What LineBet bonus is advertised with VISION221?', a: 'BTTSPredict advertises a 200% LineBet bonus capped at XOF 130,000 in every country. The stated minimum deposit is €1, wagering is x5, the accumulator must contain at least 3 selections at minimum odds of 1.40 each, and the stated period is 30 days. Check code acceptance and the exact expiry in your account.' },
      { q: 'What is the minimum deposit?', a: 'The advertised minimum deposit is €1 or its local-currency equivalent, subject to the payment methods offered.' },
      { q: 'How does x5 wagering work?', a: 'Wagering requirements depend on the bonus linked to the code. Check the terms shown in your account. For example, a XOF 10,000 bonus requires XOF 50,000 in qualifying stakes.' },
      { q: 'Which bets qualify?', a: 'Qualifying bet types and odds depend on the promotion. Check the code-specific rules in your account.' },
      { q: 'How long do I have to complete the requirements?', a: 'The advertised period is 30 days. Check the exact start and expiry dates in the LineBet offer summary.' },
      { q: 'Is VISION221 only for Senegal?', a: 'No. BTTSPredict targets African markets, including Senegal, Kenya, Nigeria, Uganda, South Africa and Francophone markets. Registration and the offer remain subject to local LineBet availability.' },
    ],
    ar: [
      { q: 'ما رمز LineBet الترويجي لدى BTTSPredict؟', a: 'رمز الشريك هو VISION221 ثم أدخله في الخانة المخصصة أثناء التسجيل وتأكد من قبوله قبل أول إيداع.' },
      { q: 'ما مكافأة LineBet المعلنة مع VISION221؟', a: 'تعلن BTTSPredict عن مكافأة LineBet بنسبة 200% بحد أقصى 130,000 XOF في جميع البلدان. الحد الأدنى المعلن للإيداع هو 1 يورو، ومتطلبات الرهان x5، ويجب أن يضم الرهان التجميعي 3 اختيارات على الأقل بمعامل 1.40 كحد أدنى لكل اختيار، والمدة المعلنة 30 يوماً. تحقق من قبول الرمز وتاريخ الانتهاء الدقيق في حسابك.' },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'الحد الأدنى المعلن للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية، وفق وسائل الدفع المتاحة.' },
      { q: 'كيف تعمل متطلبات الرهان x5؟', a: 'تعتمد متطلبات الرهان على المكافأة المرتبطة بالرمز. راجع الشروط المعروضة في حسابك. فمثلاً، مكافأة 10,000 XOF تتطلب رهانات مؤهلة بقيمة 50,000 XOF.' },
      { q: 'ما الرهانات المؤهلة؟', a: 'تعتمد أنواع الرهانات والمعاملات المؤهلة على العرض. تحقق من القواعد الخاصة بالرمز في حسابك.' },
      { q: 'ما المهلة لاستكمال الشروط؟', a: 'المدة المعلنة 30 يوماً. تحقق من تاريخ البداية والانتهاء الدقيقين في ملخص عرض LineBet.' },
      { q: 'هل يقتصر VISION221 على السنغال؟', a: 'لا. تستهدف BTTSPredict الأسواق الأفريقية، ومنها السنغال وكينيا ونيجيريا وأوغندا وجنوب أفريقيا والأسواق الناطقة بالفرنسية. يظل التسجيل والعرض خاضعين لتوفر LineBet محلياً.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code promo 1xBet de BTTSPredict ?', a: 'Le code partenaire est vipbtts, à saisir en minuscules dans le champ prévu par 1xBet.' },
      { q: 'Quel bonus donne le code vipbtts ?', a: 'L’offre sportive communiquée pour BTTSPredict est de 300 % du premier dépôt éligible, dans la limite du plafond applicable au pays du compte.' },
      { q: 'Quel est le plafond du bonus 1xBet au Sénégal ?', a: 'Le plafond indiqué pour le Sénégal est de 78 000 XOF. Les plafonds diffèrent selon les pays ; pour les pays non individualisés dans le tableau, le plafond de référence communiqué est de 130 €.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum indiqué est de 1 € ou son équivalent dans la devise locale, sous réserve des moyens de paiement proposés.' },
      { q: 'Comment fonctionne le wagering x5 ?', a: 'Les exigences de mise dépendent du bonus associé au code. Consultez les conditions affichées dans votre compte. Avec un bonus de 30 000 XOF, le volume requis est de 150 000 XOF.' },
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
      { q: 'How does the x5 wagering work?', a: 'Wagering requirements depend on the bonus linked to the code. Check the terms shown in your account. A XOF 30,000 bonus therefore requires XOF 150,000 in qualifying stakes.' },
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
      { q: 'Quel est le code promo MelBet Bttswin ?', a: 'Le code partenaire BTTSPredict est Bttswin, avec un B majuscule initial.' },
      { q: 'Quel bonus donne le code Bttswin ?', a: 'Le code Bttswin donne accès à un bonus sportif de 200 %, plafonné à 78 000 XOF au Sénégal. Le plafond de référence dans les autres marchés est de 130 €.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum dépend de l’offre. Vérifiez le montant exact dans le compte 888Starz avant de déposer.' },
      { q: 'Comment fonctionne le wagering ?', a: 'Les exigences de mise dépendent du bonus associé au code. Consultez les conditions affichées dans votre compte.' },
      { q: 'Quels paris sont admissibles ?', a: 'Les types de paris et les cotes admissibles dépendent de l’offre. Vérifiez les règles propres au code dans votre compte.' },
      { q: 'Combien de temps ai-je pour remplir les conditions ?', a: 'La durée de validité dépend de l’offre. Le règlement général évoque une durée moyenne de 30 jours à compter du crédit, mais vérifiez la date propre au code btts221 dans votre compte.' },
      { q: 'Le bonus concerne-t-il le casino ?', a: 'Ne supposez pas que le code concerne uniquement le sport ou le casino : vérifiez le type d’offre affiché pour btts221.' },
    ],
    en: [
      { q: 'What is the MelBet Bttswin promo code?', a: 'The BTTSPredict partner code is Bttswin, with an initial capital B.' },
      { q: 'What bonus does Bttswin provide?', a: 'Bttswin provides a 200% sports bonus, capped at XOF 78,000 in Senegal. The reference cap in other markets is €130.' },
      { q: 'What is the minimum deposit?', a: 'The minimum deposit depends on the promotion. Check the exact amount in your 888Starz account before depositing.' },
      { q: 'How does wagering work?', a: 'Wagering requirements depend on the bonus linked to the code. Check the terms shown in your account.' },
      { q: 'Which bets qualify?', a: 'Qualifying bet types and odds depend on the promotion. Check the code-specific rules in your account.' },
      { q: 'How long do I have to complete the requirements?', a: 'Validity depends on the promotion. The general rules mention an average 30-day period from crediting, but check the date for code btts221 in your account.' },
      { q: 'Does the bonus cover casino games?', a: 'Do not assume the code applies only to sports or casino; check the offer type shown for btts221.' },
    ],
    ar: [
      { q: 'ما رمز MelBet الترويجي Bttswin؟', a: 'رمز الشريك لدى BTTSPredict هو Bttswin ويبدأ ويبدأ بحرف B كبير.' },
      { q: 'ما المكافأة التي يمنحها Bttswin؟', a: 'يتيح Bttswin مكافأة رياضية بنسبة 200%، بحد أقصى 78,000 XOF في السنغال. والسقف المرجعي في الأسواق الأخرى هو 130 يورو.' },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'يعتمد الحد الأدنى للإيداع على العرض. تحقق من المبلغ المحدد في حساب 888Starz قبل الإيداع.' },
      { q: 'كيف تعمل متطلبات الرهان؟', a: 'تعتمد متطلبات الرهان على المكافأة المرتبطة بالرمز. راجع الشروط المعروضة في حسابك.' },
      { q: 'ما الرهانات المؤهلة؟', a: 'تعتمد أنواع الرهانات والمعاملات المؤهلة على العرض. تحقق من القواعد الخاصة بالرمز في حسابك.' },
      { q: 'ما المهلة لاستكمال الشروط؟', a: 'تعتمد مدة الصلاحية على العرض. تشير القواعد العامة إلى متوسط 30 يوماً من تاريخ الإيداع في رصيد المكافأة، لكن تحقق من التاريخ الخاص بالرمز btts221 في حسابك.' },
      { q: 'هل تشمل المكافأة ألعاب الكازينو؟', a: 'لا تفترض أن الرمز يخص الرياضة أو الكازينو فقط؛ تحقق من نوع العرض المعروض للرمز btts221.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code promo 888Starz ?', a: 'Le code partenaire BTTSPredict est btts221, entièrement en minuscules.' },
      { q: 'Quel bonus donne le code btts221 ?', a: 'BTTSPredict affiche btts221 comme code partenaire 888Starz. Les sources publiques consultées ne confirment pas l’offre précise associée à ce code ; vérifiez le bonus, le plafond et l’éligibilité dans votre compte avant tout dépôt.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum dépend de l’offre. Vérifiez le montant exact dans le compte 888Starz avant de déposer.' },
      { q: 'Comment fonctionne le wagering ?', a: 'Les exigences de mise dépendent du bonus associé au code. Consultez les conditions affichées dans votre compte.' },
      { q: 'Quels paris sont admissibles ?', a: 'Les types de paris et les cotes admissibles dépendent de l’offre. Vérifiez les règles propres au code dans votre compte.' },
      { q: 'Combien de temps ai-je pour remplir les conditions ?', a: 'La durée de validité dépend de l’offre. Le règlement général évoque une durée moyenne de 30 jours à compter du crédit, mais vérifiez la date propre au code btts221 dans votre compte.' },
      { q: 'Le bonus concerne-t-il le casino ?', a: 'Ne supposez pas que le code concerne uniquement le sport ou le casino : vérifiez le type d’offre affiché pour btts221.' },
    ],
    en: [
      { q: 'What is the 888Starz promo code?', a: 'The BTTSPredict partner code is btts221, all lowercase.' },
      { q: 'What bonus does btts221 provide?', a: 'BTTSPredict lists btts221 as its 888Starz partner code. The public sources reviewed do not confirm the specific offer linked to this code; check the bonus, cap and eligibility in your account before depositing.' },
      { q: 'What is the minimum deposit?', a: 'The minimum deposit depends on the promotion. Check the exact amount in your 888Starz account before depositing.' },
      { q: 'How does wagering work?', a: 'Wagering requirements depend on the bonus linked to the code. Check the terms shown in your account.' },
      { q: 'Which bets qualify?', a: 'Qualifying bet types and odds depend on the promotion. Check the code-specific rules in your account.' },
      { q: 'How long do I have to complete the requirements?', a: 'Validity depends on the promotion. The general rules mention an average 30-day period from crediting, but check the date for code btts221 in your account.' },
      { q: 'Does the bonus cover casino games?', a: 'Do not assume the code applies only to sports or casino; check the offer type shown for btts221.' },
    ],
    ar: [
      { q: 'ما رمز 888Starz الترويجي؟', a: 'رمز الشريك لدى BTTSPredict هو btts221 وجميع أحرفه صغيرة.' },
      { q: 'ما المكافأة التي يمنحها btts221؟', a: 'تعرض BTTSPredict الرمز btts221 بوصفه رمز شريك 888Starz. لم تؤكد المصادر العامة التي تمت مراجعتها العرض المحدد المرتبط بهذا الرمز؛ تحقق من المكافأة والسقف والأهلية في حسابك قبل الإيداع.' },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'يعتمد الحد الأدنى للإيداع على العرض. تحقق من المبلغ المحدد في حساب 888Starz قبل الإيداع.' },
      { q: 'كيف تعمل متطلبات الرهان؟', a: 'تعتمد متطلبات الرهان على المكافأة المرتبطة بالرمز. راجع الشروط المعروضة في حسابك.' },
      { q: 'ما الرهانات المؤهلة؟', a: 'تعتمد أنواع الرهانات والمعاملات المؤهلة على العرض. تحقق من القواعد الخاصة بالرمز في حسابك.' },
      { q: 'ما المهلة لاستكمال الشروط؟', a: 'تعتمد مدة الصلاحية على العرض. تشير القواعد العامة إلى متوسط 30 يوماً من تاريخ الإيداع في رصيد المكافأة، لكن تحقق من التاريخ الخاص بالرمز btts221 في حسابك.' },
      { q: 'هل تشمل المكافأة ألعاب الكازينو؟', a: 'لا تفترض أن الرمز يخص الرياضة أو الكازينو فقط؛ تحقق من نوع العرض المعروض للرمز btts221.' },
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
