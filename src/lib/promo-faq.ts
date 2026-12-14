/**
 * FAQ for partner promo pages — partner-announced benefits and operator-dependent eligibility.
 *
 * Partner information supplied for the four bookmakers (Linebet, 1xBet,
 * Melbet and 888Starz) mentions:
 *   - 300 % bonus
 *   - cashback
 *   - weekly bonuses
 *   - free spins every week
 *   - partner codes communicated for international use, subject to local eligibility
 *
 * Benefits are described as announced, not guaranteed. Country/account
 * eligibility and activation conditions must be checked with each operator.
 */
export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }

type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code partenaire Linebet ?', a: 'Le code partenaire présenté par BTTSPredict est VISION221 (casse exacte). Le code est communiqué pour un usage international ; l’éligibilité dépend des règles locales et du compte.' },
      { q: 'Quels avantages VISION221 active-t-il ?', a: 'Les informations partenaires annoncent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Vérifiez les conditions et l’éligibilité auprès de l’opérateur.' },
      { q: 'Où saisir VISION221 ?', a: 'Si Linebet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y VISION221. Vérifiez ensuite si l’offre apparaît dans votre compte et consultez ses conditions.' },
      { q: 'VISION221 fonctionne-t-il au Sénégal ou dans un autre pays ?', a: 'Le code est communiqué pour un usage international, Sénégal inclus. L’éligibilité de l’offre doit être vérifiée dans les conditions Linebet applicables à votre compte.' },
    ],
    en: [
      { q: 'What is the Linebet partner code?', a: 'The partner code displayed by BTTSPredict is VISION221 (exact casing). The code is shared for international use; eligibility depends on local rules and the account.' },
      { q: 'Which benefits does VISION221 unlock?', a: 'Partner information advertises a 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms with the operator.' },
      { q: 'Where do I enter VISION221?', a: 'If Linebet offers a promo field during sign-up or deposit, enter VISION221 there. Then check whether the offer appears in your account and read its terms.' },
      { q: 'Does VISION221 work in Senegal or any other country?', a: 'The code is shared for international use, including Senegal. Check the Linebet terms that apply to your account before relying on the offer.' },
    ],
    ar: [
      { q: 'ما هو رمز Linebet الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو VISION221 بالحالة نفسها. والرمز مخصص للاستخدام الدولي، لكن الأهلية تعتمد على القواعد المحلية والحساب.' },
      { q: 'ما المزايا التي يفعّلها VISION221؟', a: 'تشير معلومات الشريك إلى مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط لدى المشغّل.' },
      { q: 'أين أُدخل VISION221؟', a: 'إذا وفّرت Linebet خانة للرمز الترويجي عند التسجيل أو الإيداع، فأدخل VISION221 فيها. ثم تحقق من ظهور العرض واقرأ شروطه في حسابك.' },
      { q: 'هل يعمل VISION221 في السنغال أو أي بلد آخر؟', a: 'الرمز مخصص للاستخدام الدولي، بما في ذلك السنغال. تحقق من شروط Linebet المطبقة على حسابك قبل الاعتماد على العرض.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code partenaire 1xBet ?', a: 'Le code partenaire présenté par BTTSPredict est vipbtts, en minuscules. Le code est communiqué pour un usage international ; l’éligibilité dépend des règles locales et du compte.' },
      { q: 'vipbtts donne-t-il un bonus ou un pari gratuit ?', a: 'Les informations partenaires annoncent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Vérifiez les conditions et l’éligibilité auprès de l’opérateur.' },
      { q: 'Où saisir vipbtts ?', a: 'Si 1xBet propose un champ de code promotionnel lors de l’inscription ou du dépôt, saisissez-y vipbtts. Vérifiez ensuite l’offre et ses conditions dans votre compte.' },
      { q: 'Le code est-il valable dans tous les pays ?', a: 'Le code est communiqué pour un usage international. Vérifiez les conditions 1xBet applicables à votre pays et à votre compte.' },
    ],
    en: [
      { q: 'What is the 1xBet partner code?', a: 'The partner code displayed by BTTSPredict is vipbtts, in lowercase. The code is shared for international use; eligibility depends on local rules and the account.' },
      { q: 'Does vipbtts provide a bonus or a free bet?', a: 'Partner information advertises a 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms with the operator.' },
      { q: 'Where do I enter vipbtts?', a: 'If 1xBet offers a promo-code field during sign-up or deposit, enter vipbtts there. Then check the offer and its terms in your account.' },
      { q: 'Is the code valid in every country?', a: 'The code is shared for international use. Check the 1xBet terms that apply to your country and account.' },
    ],
    ar: [
      { q: 'ما هو رمز 1xBet الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو vipbtts بالأحرف الصغيرة. والرمز مخصص للاستخدام الدولي، لكن الأهلية تعتمد على القواعد المحلية والحساب.' },
      { q: 'هل يمنح vipbtts مكافأة أو رهاناً مجانياً؟', a: 'تشير معلومات الشريك إلى مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط لدى المشغّل.' },
      { q: 'أين أُدخل vipbtts؟', a: 'إذا وفّرت 1xBet خانة للرمز الترويجي عند التسجيل أو الإيداع، فأدخل vipbtts فيها. ثم تحقق من العرض وشروطه في حسابك.' },
      { q: 'هل الرمز صالح في كل البلدان؟', a: 'الرمز مخصص للاستخدام الدولي. تحقق من شروط 1xBet المطبقة على بلدك وحسابك.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Quel est le code partenaire Melbet ?', a: 'Le code partenaire présenté par BTTSPredict est Bttswin, avec un B majuscule au début. Le code est communiqué pour un usage international ; l’éligibilité dépend des règles locales et du compte.' },
      { q: 'Bttswin garantit-il un bonus, du cashback ou un pari gratuit ?', a: 'Les informations partenaires annoncent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Vérifiez les conditions et l’éligibilité auprès de l’opérateur.' },
      { q: 'Comment saisir Bttswin ?', a: 'Si Melbet propose un champ de code promotionnel lors de l’inscription ou du dépôt, saisissez-y Bttswin. Vérifiez ensuite l’offre et ses conditions dans votre compte.' },
      { q: 'Le code fonctionne-t-il dans mon pays ?', a: 'Le code est communiqué pour un usage international. Vérifiez les conditions Melbet applicables à votre pays et à votre compte.' },
    ],
    en: [
      { q: 'What is the Melbet partner code?', a: 'The partner code displayed by BTTSPredict is Bttswin, with an initial capital B. The code is shared for international use; eligibility depends on local rules and the account.' },
      { q: 'Does Bttswin provide a bonus, cashback or free bet?', a: 'Partner information advertises a 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms with the operator.' },
      { q: 'How do I enter Bttswin?', a: 'If Melbet offers a promo-code field during sign-up or deposit, enter Bttswin there. Then check the offer and its terms in your account.' },
      { q: 'Does the code work in my country?', a: 'The code is shared for international use. Check the Melbet terms that apply to your country and account.' },
    ],
    ar: [
      { q: 'ما هو رمز Melbet الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو Bttswin بحرف B كبير في البداية. والرمز مخصص للاستخدام الدولي، لكن الأهلية تعتمد على القواعد المحلية والحساب.' },
      { q: 'هل يضمن Bttswin مكافأة أو استرداداً نقدياً أو رهاناً مجانياً؟', a: 'تشير معلومات الشريك إلى مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط لدى المشغّل.' },
      { q: 'كيف أُدخل Bttswin؟', a: 'إذا وفّرت Melbet خانة للرمز الترويجي عند التسجيل أو الإيداع، فأدخل Bttswin فيها. ثم تحقق من العرض وشروطه في حسابك.' },
      { q: 'هل يعمل الرمز في بلدي؟', a: 'الرمز مخصص للاستخدام الدولي. تحقق من شروط Melbet المطبقة على بلدك وحسابك.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code partenaire 888Starz ?', a: 'Le code partenaire présenté par BTTSPredict est btts221, en minuscules. Le code est communiqué pour un usage international ; l’éligibilité dépend des règles locales et du compte.' },
      { q: 'Le code donne-t-il un bonus de 300 % ou un pari gratuit ?', a: 'Les informations partenaires annoncent un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Vérifiez les conditions et l’éligibilité auprès de l’opérateur.' },
      { q: 'Où saisir btts221 ?', a: 'Si 888Starz propose un champ de code promotionnel lors de l’inscription ou du dépôt, saisissez-y btts221. Vérifiez ensuite l’offre et ses conditions dans votre compte.' },
      { q: 'Que faire si le champ de code n’apparaît pas ?', a: 'Ouvrez la page tutoriel btts221 de BTTSPredict qui montre étape par étape où le champ promotionnel se trouve dans le parcours 888Starz.' },
    ],
    en: [
      { q: 'What is the 888Starz partner code?', a: 'The partner code displayed by BTTSPredict is btts221, in lowercase. The code is shared for international use; eligibility depends on local rules and the account.' },
      { q: 'Does the code provide a 300% bonus or a free bet?', a: 'Partner information advertises a 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms with the operator.' },
      { q: 'Where do I enter btts221?', a: 'If 888Starz offers a promo-code field during sign-up or deposit, enter btts221 there. Then check the offer and its terms in your account.' },
      { q: 'What if the code field does not appear?', a: 'Open the BTTSPredict btts221 tutorial page, which shows step by step where the promo field sits in the 888Starz flow.' },
    ],
    ar: [
      { q: 'ما هو رمز 888Starz الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو btts221 بالأحرف الصغيرة. والرمز مخصص للاستخدام الدولي، لكن الأهلية تعتمد على القواعد المحلية والحساب.' },
      { q: 'هل يمنح الرمز مكافأة 300% أو رهاناً مجانياً؟', a: 'تشير معلومات الشريك إلى مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط لدى المشغّل.' },
      { q: 'أين أُدخل btts221؟', a: 'أدخل btts221 في خانة الرمز الترويجي التي توفرها 888Starz عند التسجيل أو الإيداع؛ وصفحة الدليل المخصصة تشرح كل خطوة من الخطوات.' },
      { q: 'ماذا أفعل إذا لم تظهر خانة الرمز؟', a: 'افتح صفحة دليل btts221 لدى BTTSPredict التي توضح خطوة بخطوة مكان خانة الرمز الترويجي في مسار 888Starz.' },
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
