/**
 * FAQ for partner promo pages — owner-confirmed commercial claims (2026-12-10).
 *
 * The site owner has explicitly confirmed, for ALL partner bookmakers
 * (Linebet, 1xBet, Melbet, 888Starz):
 *   - 300 % bonus
 *   - cashback
 *   - weekly bonuses
 *   - free spins every week
 *   - partner codes usable in every country worldwide
 *
 * These four benefits and the worldwide reach are presented as confirmed
 * commercial claims. No other amounts, deposit requirements or conditions
 * are invented: anything beyond this list stays with the operator.
 */
export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }

type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code partenaire Linebet ?', a: 'Le code partenaire présenté par BTTSPredict est VISION221 (casse exacte). Comme tous les codes partenaires du site, il est utilisable dans tous les pays du monde.' },
      { q: 'Quels avantages VISION221 active-t-il ?', a: 'Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine. Ces offres sont confirmées pour tous les partenaires bookmakers de BTTSPredict.' },
      { q: 'Où saisir VISION221 ?', a: 'Saisissez VISION221 dans le champ promotionnel proposé par Linebet lors de l’inscription ou du dépôt. Le code apparaît ensuite avec l’offre dans votre compte.' },
      { q: 'VISION221 fonctionne-t-il au Sénégal ou dans un autre pays ?', a: 'Oui : les codes partenaires présentés par BTTSPredict sont utilisables dans tous les pays du monde, y compris au Sénégal. Les modalités d’activation restent celles affichées par Linebet dans votre compte.' },
    ],
    en: [
      { q: 'What is the Linebet partner code?', a: 'The partner code displayed by BTTSPredict is VISION221 (exact casing). Like every partner code on the site, it is usable in every country worldwide.' },
      { q: 'Which benefits does VISION221 unlock?', a: 'The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week. These offers are confirmed for all BTTSPredict partner bookmakers.' },
      { q: 'Where do I enter VISION221?', a: 'Enter VISION221 in the promo field offered by Linebet during sign-up or deposit. The code then shows up with the offer in your account.' },
      { q: 'Does VISION221 work in Senegal or any other country?', a: 'Yes: partner codes displayed by BTTSPredict are usable in every country worldwide, Senegal included. Activation details remain the ones shown by Linebet in your account.' },
    ],
    ar: [
      { q: 'ما هو رمز Linebet الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو VISION221 بالحالة نفسها. ومثل جميع الرموز الشريكة في الموقع، يصلح للاستخدام في جميع دول العالم.' },
      { q: 'ما المزايا التي يفعّلها VISION221؟', a: 'تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع. هذه العروض مؤكدة لجميع شركاء المراهنات لدى BTTSPredict.' },
      { q: 'أين أُدخل VISION221؟', a: 'أدخل VISION221 في خانة الرمز الترويجي التي توفرها Linebet عند التسجيل أو الإيداع، ثم يظهر الرمز مع العرض في حسابك.' },
      { q: 'هل يعمل VISION221 في السنغال أو أي بلد آخر؟', a: 'نعم: الرموز الشريكة المعروضة من BTTSPredict تصلح للاستخدام في جميع دول العالم، بما فيها السنغال. تبقى تفاصيل التفعيل هي المعروضة من Linebet في حسابك.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code partenaire 1xBet ?', a: 'Le code partenaire présenté par BTTSPredict est vipbtts, en minuscules. Comme tous les codes partenaires du site, il est utilisable dans tous les pays du monde.' },
      { q: 'vipbtts donne-t-il un bonus ou un pari gratuit ?', a: 'Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, confirmés pour tous les partenaires bookmakers de BTTSPredict.' },
      { q: 'Où saisir vipbtts ?', a: 'Saisissez vipbtts dans le champ de code promotionnel proposé par 1xBet lors de l’inscription ou du dépôt ; l’offre apparaît ensuite dans votre compte.' },
      { q: 'Le code est-il valable dans tous les pays ?', a: 'Oui : les codes partenaires présentés par BTTSPredict sont utilisables dans tous les pays du monde. Les modalités d’activation restent celles affichées par 1xBet dans votre compte.' },
    ],
    en: [
      { q: 'What is the 1xBet partner code?', a: 'The partner code displayed by BTTSPredict is vipbtts, in lowercase. Like every partner code on the site, it is usable in every country worldwide.' },
      { q: 'Does vipbtts provide a bonus or a free bet?', a: 'The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, confirmed for all BTTSPredict partner bookmakers.' },
      { q: 'Where do I enter vipbtts?', a: 'Enter vipbtts in the promo-code field offered by 1xBet during sign-up or deposit; the offer then appears in your account.' },
      { q: 'Is the code valid in every country?', a: 'Yes: partner codes displayed by BTTSPredict are usable in every country worldwide. Activation details remain the ones shown by 1xBet in your account.' },
    ],
    ar: [
      { q: 'ما هو رمز 1xBet الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو vipbtts بالأحرف الصغيرة. ومثل جميع الرموز الشريكة في الموقع، يصلح للاستخدام في جميع دول العالم.' },
      { q: 'هل يمنح vipbtts مكافأة أو رهاناً مجانياً؟', a: 'تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مؤكدة لجميع شركاء المراهنات لدى BTTSPredict.' },
      { q: 'أين أُدخل vipbtts؟', a: 'أدخل vipbtts في خانة الرمز الترويجي التي توفرها 1xBet عند التسجيل أو الإيداع، ثم يظهر العرض في حسابك.' },
      { q: 'هل الرمز صالح في كل البلدان؟', a: 'نعم: الرموز الشريكة المعروضة من BTTSPredict تصلح للاستخدام في جميع دول العالم. تبقى تفاصيل التفعيل هي المعروضة من 1xBet في حسابك.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Quel est le code partenaire Melbet ?', a: 'Le code partenaire présenté par BTTSPredict est Bttswin, avec un B majuscule au début. Comme tous les codes partenaires du site, il est utilisable dans tous les pays du monde.' },
      { q: 'Bttswin garantit-il un bonus, du cashback ou un pari gratuit ?', a: 'Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, confirmés pour tous les partenaires bookmakers de BTTSPredict.' },
      { q: 'Comment saisir Bttswin ?', a: 'Saisissez Bttswin dans le champ de code promotionnel proposé par Melbet lors de l’inscription ou du dépôt ; l’offre apparaît ensuite dans votre compte.' },
      { q: 'Le code fonctionne-t-il dans mon pays ?', a: 'Oui : les codes partenaires présentés par BTTSPredict sont utilisables dans tous les pays du monde. Les modalités d’activation restent celles affichées par Melbet dans votre compte.' },
    ],
    en: [
      { q: 'What is the Melbet partner code?', a: 'The partner code displayed by BTTSPredict is Bttswin, with an initial capital B. Like every partner code on the site, it is usable in every country worldwide.' },
      { q: 'Does Bttswin provide a bonus, cashback or free bet?', a: 'The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, confirmed for all BTTSPredict partner bookmakers.' },
      { q: 'How do I enter Bttswin?', a: 'Enter Bttswin in the promo-code field offered by Melbet during sign-up or deposit; the offer then appears in your account.' },
      { q: 'Does the code work in my country?', a: 'Yes: partner codes displayed by BTTSPredict are usable in every country worldwide. Activation details remain the ones shown by Melbet in your account.' },
    ],
    ar: [
      { q: 'ما هو رمز Melbet الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو Bttswin بحرف B كبير في البداية. ومثل جميع الرموز الشريكة في الموقع، يصلح للاستخدام في جميع دول العالم.' },
      { q: 'هل يضمن Bttswin مكافأة أو استرداداً نقدياً أو رهاناً مجانياً؟', a: 'تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مؤكدة لجميع شركاء المراهنات لدى BTTSPredict.' },
      { q: 'كيف أُدخل Bttswin؟', a: 'أدخل Bttswin في خانة الرمز الترويجي التي توفرها Melbet عند التسجيل أو الإيداع، ثم يظهر العرض في حسابك.' },
      { q: 'هل يعمل الرمز في بلدي؟', a: 'نعم: الرموز الشريكة المعروضة من BTTSPredict تصلح للاستخدام في جميع دول العالم. تبقى تفاصيل التفعيل هي المعروضة من Melbet في حسابك.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code partenaire 888Starz ?', a: 'Le code partenaire présenté par BTTSPredict est btts221, en minuscules. Comme tous les codes partenaires du site, il est utilisable dans tous les pays du monde.' },
      { q: 'Le code donne-t-il un bonus de 300 % ou un pari gratuit ?', a: 'Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, confirmés pour tous les partenaires bookmakers de BTTSPredict.' },
      { q: 'Où saisir btts221 ?', a: 'Saisissez btts221 dans le champ de code promotionnel proposé par 888Starz lors de l’inscription ou du dépôt ; le tutoriel dédié détaille chaque écran du parcours.' },
      { q: 'Que faire si le champ de code n’apparaît pas ?', a: 'Ouvrez la page tutoriel btts221 de BTTSPredict qui montre étape par étape où le champ promotionnel se trouve dans le parcours 888Starz.' },
    ],
    en: [
      { q: 'What is the 888Starz partner code?', a: 'The partner code displayed by BTTSPredict is btts221, in lowercase. Like every partner code on the site, it is usable in every country worldwide.' },
      { q: 'Does the code provide a 300% bonus or a free bet?', a: 'The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, confirmed for all BTTSPredict partner bookmakers.' },
      { q: 'Where do I enter btts221?', a: 'Enter btts221 in the promo-code field offered by 888Starz during sign-up or deposit; the dedicated tutorial walks through each screen of the flow.' },
      { q: 'What if the code field does not appear?', a: 'Open the BTTSPredict btts221 tutorial page, which shows step by step where the promo field sits in the 888Starz flow.' },
    ],
    ar: [
      { q: 'ما هو رمز 888Starz الذي تعرضه الصفحة؟', a: 'الرمز الشريك المعروض من BTTSPredict هو btts221 بالأحرف الصغيرة. ومثل جميع الرموز الشريكة في الموقع، يصلح للاستخدام في جميع دول العالم.' },
      { q: 'هل يمنح الرمز مكافأة 300% أو رهاناً مجانياً؟', a: 'تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مؤكدة لجميع شركاء المراهنات لدى BTTSPredict.' },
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
