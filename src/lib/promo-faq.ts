/**
 * Short, evidence-safe FAQ for partner promo pages.
 * Answers describe the code shown by BTTSPredict, not an operator-confirmed bonus.
 */
export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }

type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code partenaire Linebet ?', a: 'Le code présenté par BTTSPredict est VISION221 ; son acceptation par Linebet n’a pas été testée indépendamment.' },
      { q: 'Comment utiliser VISION221 ?', a: 'Saisissez le code uniquement si Linebet affiche un champ prévu à cet effet. Vérifiez que le code est accepté et que les conditions de l’offre apparaissent dans votre compte.' },
      { q: 'VISION221 fonctionne-t-il au Sénégal ou dans un autre pays ?', a: 'La disponibilité dépend du pays et du compte. Cette page ne confirme pas l’éligibilité de VISION221 au Sénégal ni dans un autre marché. Demandez confirmation à Linebet avant tout dépôt.' },
      { q: 'Que faire si le code est refusé ?', a: 'Vérifiez l’orthographe, puis contactez l’assistance Linebet pour connaître les règles applicables à votre pays et à votre compte. Ne déposez pas dans l’espoir d’activer un code non reconnu.' },
    ],
    en: [
      { q: 'What is the Linebet partner code?', a: 'BTTSPredict displays VISION221; its acceptance by Linebet has not been independently tested.' },
      { q: 'How do I use VISION221?', a: 'Enter the code only if Linebet displays a field for it. Check that the code is accepted and that the offer terms appear in your account.' },
      { q: 'Does VISION221 work in my country?', a: 'Availability depends on your country and account. This page does not confirm eligibility in any specific market. Ask Linebet before depositing.' },
      { q: 'What if Linebet rejects the code?', a: 'Check the spelling, then contact Linebet support about the rules for your country and account. Do not deposit in the hope of activating an unrecognised code.' },
    ],
    ar: [
      { q: 'ما هو رمز Linebet الذي تعرضه الصفحة؟', a: 'تعرض BTTSPredict الرمز VISION221؛ ولم نختبر قبوله لدى Linebet بشكل مستقل.' },
      { q: 'كيف أستخدم VISION221؟', a: 'أدخل الرمز فقط إذا عرضت Linebet خانة مخصصة له. تحقق من قبول الرمز وظهور شروط العرض في حسابك.' },
      { q: 'هل يعمل VISION221 في بلدي؟', a: 'يعتمد التوفر على البلد والحساب. لا تؤكد هذه الصفحة أهلية الرمز في سوق محدد. اطلب التأكيد من Linebet قبل الإيداع.' },
      { q: 'ماذا أفعل إذا رفضت Linebet الرمز؟', a: 'تحقق من كتابة الرمز، ثم تواصل مع دعم Linebet لمعرفة القواعد الخاصة ببلدك وحسابك. لا تودع المال على أمل تفعيل رمز غير مقبول.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code partenaire 1xBet ?', a: 'Le code présenté par BTTSPredict est vipbtts, en minuscules. Son activation n’a pas été confirmée indépendamment.' },
      { q: 'Où saisir vipbtts ?', a: 'Saisissez vipbtts uniquement si 1xBet affiche un champ de code promotionnel. Vérifiez l’acceptation du code et les conditions visibles dans votre compte.' },
      { q: 'Le code donne-t-il un bonus ou un pari gratuit ?', a: 'Aucun montant de bonus, cashback, bonus hebdomadaire ou pari gratuit lié à vipbtts n’est confirmé dans cette vérification. Consultez les promotions et conditions officielles de 1xBet.' },
      { q: 'Le code est-il valable dans tous les pays ?', a: 'Non confirmé. L’éligibilité dépend du pays, du compte et de l’offre active. Vérifiez auprès de 1xBet avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the 1xBet partner code?', a: 'BTTSPredict displays vipbtts in lowercase. Its activation has not been independently confirmed.' },
      { q: 'Where do I enter vipbtts?', a: 'Enter vipbtts only if 1xBet displays a promo-code field. Check that the code is accepted and the terms appear in your account.' },
      { q: 'Does the code provide a bonus or free bet?', a: 'No bonus amount, cashback, weekly bonus or free bet linked to vipbtts has been confirmed in this review. Check 1xBet’s official promotions and terms.' },
      { q: 'Is the code valid in every country?', a: 'This has not been confirmed. Eligibility depends on country, account and active offer. Check with 1xBet before depositing.' },
    ],
    ar: [
      { q: 'ما هو رمز 1xBet الذي تعرضه الصفحة؟', a: 'تعرض BTTSPredict الرمز vipbtts بالأحرف الصغيرة. ولم يتم تأكيد تفعيله بشكل مستقل.' },
      { q: 'أين أدخل vipbtts؟', a: 'أدخل vipbtts فقط إذا عرضت 1xBet خانة للرمز الترويجي. تحقق من قبول الرمز وظهور الشروط في حسابك.' },
      { q: 'هل يمنح الرمز مكافأة أو رهاناً مجانياً؟', a: 'لم يتم تأكيد أي مبلغ مكافأة أو استرداد نقدي أو مكافأة أسبوعية أو رهان مجاني مرتبط بـ vipbtts في هذه المراجعة. راجع عروض وشروط 1xBet الرسمية.' },
      { q: 'هل الرمز صالح في كل البلدان؟', a: 'لم يتم تأكيد ذلك. تعتمد الأهلية على البلد والحساب والعرض النشط. تحقق لدى 1xBet قبل الإيداع.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Quel est le code partenaire Melbet ?', a: 'Le code présenté par BTTSPredict est Bttswin, avec un B majuscule au début. Son activation n’a pas été testée indépendamment.' },
      { q: 'Comment saisir Bttswin ?', a: 'Saisissez Bttswin uniquement si Melbet affiche un champ de code promotionnel. Vérifiez que le code est accepté et que les conditions apparaissent dans votre compte.' },
      { q: 'Bttswin garantit-il un bonus, du cashback ou un pari gratuit ?', a: 'Aucun montant ni avantage précis lié à Bttswin n’est confirmé ici. Consultez les conditions de la promotion réellement affichée par Melbet.' },
      { q: 'Le code fonctionne-t-il dans mon pays ?', a: 'L’éligibilité dépend du pays, du compte et de l’offre active. Cette page ne garantit pas la disponibilité de Bttswin dans tous les marchés.' },
    ],
    en: [
      { q: 'What is the Melbet partner code?', a: 'BTTSPredict displays Bttswin, with an initial capital B. Its activation has not been independently tested.' },
      { q: 'How do I enter Bttswin?', a: 'Enter Bttswin only if Melbet displays a promo-code field. Check that it is accepted and the terms appear in your account.' },
      { q: 'Does Bttswin guarantee a bonus, cashback or free bet?', a: 'No specific amount or benefit linked to Bttswin is confirmed here. Review the terms of the promotion actually shown by Melbet.' },
      { q: 'Does the code work in my country?', a: 'Eligibility depends on country, account and active offer. This page does not guarantee Bttswin is available in every market.' },
    ],
    ar: [
      { q: 'ما هو رمز Melbet الذي تعرضه الصفحة؟', a: 'تعرض BTTSPredict الرمز Bttswin بحرف B كبير في البداية. ولم يتم اختبار تفعيله بشكل مستقل.' },
      { q: 'كيف أدخل Bttswin؟', a: 'أدخل Bttswin فقط إذا عرضت Melbet خانة للرمز الترويجي. تحقق من قبول الرمز وظهور الشروط في حسابك.' },
      { q: 'هل يضمن Bttswin مكافأة أو استرداداً نقدياً أو رهاناً مجانياً؟', a: 'لم يتم تأكيد مبلغ أو ميزة محددة مرتبطة بـ Bttswin هنا. راجع شروط العرض الذي يظهر فعلياً لدى Melbet.' },
      { q: 'هل يعمل الرمز في بلدي؟', a: 'تعتمد الأهلية على البلد والحساب والعرض النشط. لا تضمن هذه الصفحة توفر Bttswin في جميع الأسواق.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code partenaire 888Starz ?', a: 'Le code présenté par BTTSPredict est btts221, en minuscules. Son activation n’a pas été confirmée indépendamment.' },
      { q: 'Où saisir btts221 ?', a: 'Saisissez btts221 uniquement si 888Starz affiche un champ de code promotionnel. Vérifiez que le code est accepté et que les conditions apparaissent dans votre compte.' },
      { q: 'Le code garantit-il un bonus de 300 % ou un pari gratuit ?', a: 'Aucun bonus de 300 %, avantage mondial, cashback, bonus hebdomadaire ou pari gratuit lié à btts221 n’est confirmé ici. Consultez les conditions officielles de l’offre active.' },
      { q: 'Que faire si le code n’apparaît pas ?', a: 'Ne supposez pas qu’un lien affilié ou un téléchargement applique le code. Demandez à l’assistance 888Starz où le code peut être saisi et s’il est disponible pour votre compte.' },
    ],
    en: [
      { q: 'What is the 888Starz partner code?', a: 'BTTSPredict displays btts221 in lowercase. Its activation has not been independently confirmed.' },
      { q: 'Where do I enter btts221?', a: 'Enter btts221 only if 888Starz displays a promo-code field. Check that it is accepted and the terms appear in your account.' },
      { q: 'Does the code guarantee a 300% bonus or free bet?', a: 'No 300% bonus, worldwide offer, cashback, weekly bonus or free bet linked to btts221 is confirmed here. Check the official terms of the active offer.' },
      { q: 'What if the code field does not appear?', a: 'Do not assume an affiliate link or app download applies the code. Ask 888Starz support where the code can be entered and whether it is available for your account.' },
    ],
    ar: [
      { q: 'ما هو رمز 888Starz الذي تعرضه الصفحة؟', a: 'تعرض BTTSPredict الرمز btts221 بالأحرف الصغيرة. ولم يتم تأكيد تفعيله بشكل مستقل.' },
      { q: 'أين أدخل btts221؟', a: 'أدخل btts221 فقط إذا عرضت 888Starz خانة للرمز الترويجي. تحقق من قبول الرمز وظهور الشروط في حسابك.' },
      { q: 'هل يضمن الرمز مكافأة 300% أو رهاناً مجانياً؟', a: 'لم يتم تأكيد مكافأة 300% أو عرض عالمي أو استرداد نقدي أو مكافأة أسبوعية أو رهان مجاني مرتبط بـ btts221 هنا. راجع الشروط الرسمية للعرض النشط.' },
      { q: 'ماذا أفعل إذا لم تظهر خانة الرمز؟', a: 'لا تفترض أن رابط الإحالة أو تنزيل التطبيق يطبّق الرمز. اسأل دعم 888Starz عن مكان إدخال الرمز ومدى توفره لحسابك.' },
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
