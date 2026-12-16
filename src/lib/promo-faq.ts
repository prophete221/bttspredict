export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }
type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code partenaire LineBet ?', a: 'BTTSPredict affiche VISION221, avec des lettres majuscules. Le formulaire public consulté comporte un champ promotionnel, mais l’acceptation du code n’a pas été testée dans un compte.' },
      { q: 'Quel bonus public est affiché au Sénégal ?', a: 'La page officielle consultée affiche 100 % jusqu’à 65 597,74 XOF. Ce bonus public ne prouve pas que VISION221 le déclenche.' },
      { q: 'Quelles sont les conditions de mise ?', a: 'Les règles consultées indiquent 5 fois le bonus, des combinés d’au moins trois événements et une cote minimale indiquée de 1,40. Le dépôt minimum n’était pas lisible.' },
      { q: 'Quelle est la durée de l’offre ?', a: 'La durée affichée est de 30 jours. Vérifiez la date de départ et l’échéance exacte dans votre compte.' },
      { q: 'VISION221 fonctionne-t-il partout ?', a: 'La disponibilité mondiale du code n’est pas confirmée par les pages officielles consultées. Vérifiez l’éligibilité du Sénégal et l’acceptation du code avant de déposer.' },
      { q: 'Faut-il activer le bonus avant le dépôt ?', a: 'Oui. Les règles consultées indiquent un opt-in via les paramètres du compte ou la page de dépôt avant le premier dépôt. L’offre ne se cumule pas avec une autre promotion.' },
    ],
    en: [
      { q: 'What is the LineBet partner code?', a: 'BTTSPredict displays VISION221 in capital letters. The public form inspected contains a promo field, but code acceptance was not tested inside an account.' },
      { q: 'What public bonus is shown in Senegal?', a: 'The official page inspected displays 100% up to XOF 65,597.74. This public bonus does not prove that VISION221 triggers it.' },
      { q: 'What are the wagering conditions?', a: 'The rules inspected state 5 times the bonus, accumulators with at least three events and a stated minimum odds threshold of 1.40. The minimum deposit was not readable.' },
      { q: 'How long does the offer last?', a: 'The displayed period is 30 days. Check the exact start and expiry dates in your account.' },
      { q: 'Does VISION221 work worldwide?', a: 'Worldwide availability is not confirmed by the official pages reviewed. Check Senegal eligibility and code acceptance before depositing.' },
      { q: 'Must I opt in before depositing?', a: 'Yes. The inspected rules require opting in through Account Settings or the Deposit page before the first deposit. The offer cannot be combined with another promotion.' },
    ],
    ar: [
      { q: 'ما رمز شريك LineBet؟', a: 'تعرض BTTSPredict الرمز VISION221 بأحرف كبيرة. يحتوي النموذج العام الذي تمت معاينته على خانة ترويجية، لكن لم يتم اختبار قبول الرمز داخل حساب.' },
      { q: 'ما المكافأة العامة الظاهرة في السنغال؟', a: 'تعرض الصفحة الرسمية التي تمت معاينتها 100% حتى 65,597.74 XOF. ولا يثبت هذا العرض العام أن VISION221 يفعّله.' },
      { q: 'ما شروط الرهان؟', a: 'تشير القواعد التي تمت معاينتها إلى خمسة أضعاف المكافأة ورهانات تجميعية من ثلاثة أحداث على الأقل وعتبة معامل أدنى معلنة 1.40. لم يكن الحد الأدنى للإيداع مقروءاً.' },
      { q: 'ما مدة العرض؟', a: 'المدة المعروضة 30 يوماً. تحقق من تاريخ البداية والانتهاء الدقيق في حسابك.' },
      { q: 'هل يعمل VISION221 في جميع الدول؟', a: 'لم تؤكد الصفحات الرسمية التي تمت مراجعتها التوفر العالمي. تحقق من أهلية السنغال وقبول الرمز قبل الإيداع.' },
      { q: 'هل يجب تفعيل المكافأة قبل الإيداع؟', a: 'نعم. تشترط القواعد التي تمت معاينتها تفعيل الاشتراك عبر إعدادات الحساب أو صفحة الإيداع قبل أول إيداع. ولا يمكن جمع العرض مع عرض آخر.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code partenaire 1xBet ?', a: 'BTTSPredict affiche vipbtts, en minuscules. Son acceptation n’a pas été testée dans un compte.' },
      { q: 'Quel bonus vipbtts donne-t-il au Sénégal ?', a: 'Les pages officielles consultées ne confirment pas de montant ni de pourcentage propre à vipbtts au Sénégal. Consultez le récapitulatif affiché dans votre compte.' },
      { q: 'Quel est le dépôt minimum et le wagering ?', a: 'Ces paramètres dépendent de l’offre réellement proposée. Ils ne sont pas confirmés pour vipbtts dans les sources officielles consultées.' },
      { q: 'Quand saisir le code ?', a: 'Saisissez-le uniquement dans un champ proposé par 1xBet et avant l’étape de confirmation du formulaire. Demandez au support si aucun champ n’apparaît.' },
    ],
    en: [
      { q: 'What is the 1xBet partner code?', a: 'BTTSPredict displays vipbtts in lowercase. Its acceptance has not been tested inside an account.' },
      { q: 'What bonus does vipbtts provide in Senegal?', a: 'The official pages reviewed do not confirm an amount or percentage specifically for vipbtts in Senegal. Check the offer summary in your account.' },
      { q: 'What are the minimum deposit and wagering?', a: 'These depend on the actual offer presented. They have not been confirmed for vipbtts in the official sources reviewed.' },
      { q: 'When should I enter the code?', a: 'Enter it only in a field provided by 1xBet and before the form confirmation step. Ask support if no field appears.' },
    ],
    ar: [
      { q: 'ما رمز شريك 1xBet؟', a: 'تعرض BTTSPredict الرمز vipbtts بالأحرف الصغيرة. ولم يتم اختبار قبوله داخل حساب.' },
      { q: 'ما المكافأة التي يمنحها vipbtts في السنغال؟', a: 'لا تؤكد الصفحات الرسمية التي تمت مراجعتها مبلغاً أو نسبة خاصة بالرمز vipbtts في السنغال. راجع ملخص العرض في حسابك.' },
      { q: 'ما الحد الأدنى للإيداع ومتطلبات الرهان؟', a: 'يعتمد ذلك على العرض الفعلي المقدم. ولم يتم تأكيد هذه الشروط للرمز vipbtts في المصادر الرسمية التي تمت مراجعتها.' },
      { q: 'متى يجب إدخال الرمز؟', a: 'أدخله فقط في خانة توفرها 1xBet وقبل خطوة تأكيد النموذج. اسأل الدعم إذا لم تظهر خانة.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Quel est le code partenaire MelBet ?', a: 'BTTSPredict affiche Bttswin, avec un B majuscule initial. Son rattachement à l’offre publique consultée n’a pas été confirmé par MelBet.' },
      { q: 'Quel bonus public est affiché au Sénégal ?', a: 'La page officielle consultée indique 200 % jusqu’à 130 000 XOF et un dépôt minimum de 600 XOF. Cette offre publique ne prouve pas que Bttswin l’active.' },
      { q: 'Quel est le wagering ?', a: 'Les règles publiques consultées indiquent 8 fois le bonus et des combinés d’au moins trois événements avec le seuil de cote indiqué à 2,10.' },
      { q: 'Quelle est la durée de l’offre ?', a: 'La durée affichée est de 30 jours. Vérifiez la date de départ et l’échéance exacte dans votre compte.' },
      { q: 'Bttswin donne-t-il 300 % ?', a: 'Les pages officielles consultées ne confirment pas que Bttswin déclenche 300 %. Fiez-vous uniquement à l’offre affichée dans votre compte ou confirmée par écrit par MelBet.' },
      { q: 'Quand puis-je retirer les fonds ?', a: 'Les retraits sont généralement bloqués avant la fin des conditions. MelBet prévoit des exceptions précises selon le solde restant et les paris non réglés ; consultez le règlement complet avant d’accepter.' },
    ],
    en: [
      { q: 'What is the MelBet partner code?', a: 'BTTSPredict displays Bttswin, with an initial capital B. MelBet has not confirmed that it is linked to the public offer inspected.' },
      { q: 'What public bonus is shown in Senegal?', a: 'The official page inspected states 200% up to XOF 130,000 and a XOF 600 minimum deposit. This public offer does not prove that Bttswin activates it.' },
      { q: 'What is the wagering requirement?', a: 'The public rules inspected state 8 times the bonus and accumulators with at least three events meeting the stated 2.10 odds threshold.' },
      { q: 'How long does the offer last?', a: 'The displayed period is 30 days. Check the exact start and expiry dates in your account.' },
      { q: 'Does Bttswin grant 300%?', a: 'The official pages reviewed do not confirm that Bttswin triggers 300%. Rely only on the offer shown in your account or confirmed in writing by MelBet.' },
      { q: 'When can I withdraw funds?', a: 'Withdrawals are generally blocked until the offer conditions are met. MelBet lists specific exceptions based on the remaining balance and unsettled bets; read the full rules before accepting.' },
    ],
    ar: [
      { q: 'ما رمز شريك MelBet؟', a: 'تعرض BTTSPredict الرمز Bttswin بحرف B كبير في البداية. ولم تؤكد MelBet ارتباطه بالعرض العام الذي تمت معاينته.' },
      { q: 'ما المكافأة العامة الظاهرة في السنغال؟', a: 'تذكر الصفحة الرسمية التي تمت معاينتها 200% حتى 130,000 XOF وحداً أدنى للإيداع قدره 600 XOF. ولا يثبت ذلك أن Bttswin يفعّل العرض.' },
      { q: 'ما متطلبات الرهان؟', a: 'تشير القواعد العامة التي تمت معاينتها إلى ثمانية أضعاف المكافأة ورهانات تجميعية من ثلاثة أحداث على الأقل تحقق عتبة معامل 2.10.' },
      { q: 'ما مدة العرض؟', a: 'المدة المعروضة 30 يوماً. تحقق من تاريخ البداية والانتهاء الدقيق في حسابك.' },
      { q: 'هل يمنح Bttswin مكافأة 300%؟', a: 'لا تؤكد الصفحات الرسمية التي تمت مراجعتها أن Bttswin يفعّل 300%. اعتمد فقط على العرض الظاهر في حسابك أو المؤكد كتابةً من MelBet.' },
      { q: 'متى يمكنني سحب الأموال؟', a: 'تُقيّد عمليات السحب عادةً حتى استيفاء شروط العرض. وتذكر MelBet استثناءات محددة حسب الرصيد المتبقي والرهانات غير المسوّاة؛ اقرأ القواعد الكاملة قبل القبول.' },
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
