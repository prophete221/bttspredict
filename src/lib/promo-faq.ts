export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }
type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code partenaire LineBet ?', a: 'Le code suivi par BTTSPredict est VISION221. Le partenariat est international et n’est pas réservé au Sénégal.' },
      { q: 'Quel bonus est annoncé avec VISION221 ?', a: 'Un bonus de 200 % a été annoncé dans les informations précédentes. Le plafond et son attribution exacte au code restent à confirmer par LineBet.' },
      { q: 'Les conditions sont-elles identiques dans tous les pays ?', a: 'Non. Le partenariat est international, mais l’accès, les devises, les offres et les règles peuvent varier selon le pays et le compte.' },
      { q: 'Où vérifier les conditions définitives ?', a: 'Consultez le récapitulatif VISION221 et le règlement affichés dans votre compte LineBet avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the LineBet partner code?', a: 'The code tracked by BTTSPredict is VISION221. The partnership is international and is not limited to Senegal.' },
      { q: 'What bonus is advertised with VISION221?', a: 'A 200% bonus appeared in earlier information. Its cap and exact attribution to the code remain to be confirmed by LineBet.' },
      { q: 'Are the terms identical in every country?', a: 'No. The partnership is international, but access, currencies, offers and rules may vary by country and account.' },
      { q: 'Where can I check the final terms?', a: 'Review the VISION221 offer summary and rules shown in your LineBet account before depositing.' },
    ],
    ar: [
      { q: 'ما رمز الشريك لدى LineBet؟', a: 'الرمز الذي تتابعه BTTSPredict هو VISION221. الشراكة دولية وليست مقتصرة على السنغال.' },
      { q: 'ما المكافأة المعلنة مع VISION221؟', a: 'وردت مكافأة بنسبة 200% في المعلومات السابقة. ولا يزال السقف وربطها الدقيق بالرمز بحاجة إلى تأكيد LineBet.' },
      { q: 'هل الشروط متطابقة في جميع البلدان؟', a: 'لا. الشراكة دولية، لكن الوصول والعملات والعروض والقواعد قد تختلف بحسب البلد والحساب.' },
      { q: 'أين يمكن التحقق من الشروط النهائية؟', a: 'راجع ملخص عرض VISION221 والقواعد الظاهرة في حساب LineBet قبل الإيداع.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code partenaire 1xBet Global ?', a: 'Le code communiqué à BTTSPredict est vipbtts, à saisir en minuscules.' },
      { q: 'Avec quel programme BTTSPredict est-il affilié ?', a: 'Le partenariat concerne 1xBet Global et son programme international, pas une affiliation distincte à 1xBet Sénégal.' },
      { q: 'Quel bonus est associé au code ?', a: 'L’offre sportive communiquée est de 300 % du premier dépôt éligible. Les plafonds et les conditions détaillées dépendent du marché et du compte.' },
      { q: 'Le code est-il accessible partout ?', a: 'Le partenariat est international, mais cela ne signifie pas que le service ou l’offre est autorisé dans chaque juridiction. Vérifiez l’accès et les conditions applicables à votre compte.' },
      { q: 'Quel site officiel consulter ?', a: 'Utilisez le site international 1xbet.com et vérifiez le récapitulatif de l’offre Global avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the 1xBet Global partner code?', a: 'The code supplied to BTTSPredict is vipbtts, entered in lowercase.' },
      { q: 'Which programme is BTTSPredict affiliated with?', a: 'The partnership is with 1xBet Global and its international programme, not a separate 1xBet Senegal affiliation.' },
      { q: 'What bonus is associated with the code?', a: 'The sports offer communicated is 300% of the first eligible deposit. Caps and detailed terms depend on the market and account.' },
      { q: 'Is the code available everywhere?', a: 'The partnership is international, but that does not mean the service or offer is permitted in every jurisdiction. Check access and the terms applicable to your account.' },
      { q: 'Which official website should I use?', a: 'Use the international 1xbet.com website and check the Global offer summary before depositing.' },
    ],
    ar: [
      { q: 'ما رمز الشريك لدى 1xBet Global؟', a: 'الرمز المقدم إلى BTTSPredict هو vipbtts ويُكتب بالأحرف الصغيرة.' },
      { q: 'مع أي برنامج ترتبط BTTSPredict؟', a: 'الشراكة مع 1xBet Global وبرنامجها الدولي، وليست مع شراكة منفصلة خاصة بـ 1xBet السنغال.' },
      { q: 'ما المكافأة المرتبطة بالرمز؟', a: 'العرض الرياضي الذي تم إبلاغ BTTSPredict به هو 300% من أول إيداع مؤهل. وتعتمد السقوف والشروط التفصيلية على السوق والحساب.' },
      { q: 'هل الرمز متاح في كل مكان؟', a: 'الشراكة دولية، لكن ذلك لا يعني أن الخدمة أو العرض مسموح به في كل ولاية قضائية. تحقق من الوصول والشروط المطبقة على حسابك.' },
      { q: 'ما الموقع الرسمي الذي ينبغي استخدامه؟', a: 'استخدم الموقع الدولي 1xbet.com وتحقق من ملخص عرض Global قبل الإيداع.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Quel est le code partenaire MelBet ?', a: 'Le code suivi par BTTSPredict est Bttswin, avec un B majuscule. Le partenariat est international et non limité au Sénégal.' },
      { q: 'Quel bonus Bttswin déclenche-t-il ?', a: 'Le bonus exact associé à Bttswin attend une confirmation de MelBet. Une offre observée sur un site national ne prouve pas les conditions du programme international.' },
      { q: 'Les conditions sont-elles mondiales ?', a: 'Le partenariat est international, mais l’accès et les conditions peuvent varier selon le pays, la réglementation et le compte.' },
      { q: 'Où vérifier l’offre ?', a: 'Consultez le récapitulatif de l’offre affiché dans votre compte MelBet et demandez une confirmation écrite si le code n’y apparaît pas.' },
    ],
    en: [
      { q: 'What is the MelBet partner code?', a: 'The code tracked by BTTSPredict is Bttswin, with a capital B. The partnership is international and not limited to Senegal.' },
      { q: 'Which bonus does Bttswin trigger?', a: 'The exact bonus linked to Bttswin is awaiting confirmation from MelBet. An offer observed on a national site does not prove the terms of the international programme.' },
      { q: 'Do the terms apply worldwide?', a: 'The partnership is international, but access and terms may vary by country, regulation and account.' },
      { q: 'Where can I verify the offer?', a: 'Check the offer summary in your MelBet account and request written confirmation if the code is not shown.' },
    ],
    ar: [
      { q: 'ما رمز الشريك لدى MelBet؟', a: 'الرمز الذي تتابعه BTTSPredict هو Bttswin بحرف B كبير. الشراكة دولية وليست مقتصرة على السنغال.' },
      { q: 'ما المكافأة التي يفعّلها Bttswin؟', a: 'المكافأة الدقيقة المرتبطة بـ Bttswin بانتظار تأكيد MelBet. ولا يثبت العرض المنشور على موقع وطني شروط البرنامج الدولي.' },
      { q: 'هل تنطبق الشروط عالمياً؟', a: 'الشراكة دولية، لكن الوصول والشروط قد تختلف بحسب البلد والتنظيم والحساب.' },
      { q: 'أين يمكن التحقق من العرض؟', a: 'تحقق من ملخص العرض في حساب MelBet واطلب تأكيداً كتابياً إذا لم يظهر الرمز.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code partenaire 888Starz ?', a: 'Le code suivi par BTTSPredict est btts221, entièrement en minuscules. Le partenariat est international.' },
      { q: 'Quel bonus est associé à btts221 ?', a: 'Les conditions exactes de l’offre associée à btts221 attendent une confirmation de 888Starz. Une bannière générale ne suffit pas à confirmer le bonus du code.' },
      { q: 'Les conditions sont-elles identiques partout ?', a: 'Non nécessairement. Les restrictions d’accès et les conditions commerciales peuvent dépendre du pays et du compte.' },
      { q: 'Comment confirmer l’offre ?', a: 'Vérifiez le récapitulatif affiché dans votre compte 888Starz et conservez la confirmation écrite de l’opérateur.' },
    ],
    en: [
      { q: 'What is the 888Starz partner code?', a: 'The code tracked by BTTSPredict is btts221, all lowercase. The partnership is international.' },
      { q: 'Which bonus is linked to btts221?', a: 'The exact offer terms linked to btts221 are awaiting confirmation from 888Starz. A general banner is not enough to confirm the code-specific bonus.' },
      { q: 'Are the terms identical everywhere?', a: 'Not necessarily. Access restrictions and commercial terms may depend on country and account.' },
      { q: 'How can I confirm the offer?', a: 'Check the offer summary in your 888Starz account and keep the operator’s written confirmation.' },
    ],
    ar: [
      { q: 'ما رمز الشريك لدى 888Starz؟', a: 'الرمز الذي تتابعه BTTSPredict هو btts221 وجميع أحرفه صغيرة. الشراكة دولية.' },
      { q: 'ما المكافأة المرتبطة بـ btts221؟', a: 'شروط العرض الدقيقة المرتبطة بـ btts221 بانتظار تأكيد 888Starz. ولا تكفي اللافتة العامة لتأكيد مكافأة خاصة بالرمز.' },
      { q: 'هل الشروط متطابقة في كل مكان؟', a: 'ليس بالضرورة. فقد تعتمد قيود الوصول والشروط التجارية على البلد والحساب.' },
      { q: 'كيف يمكن تأكيد العرض؟', a: 'تحقق من ملخص العرض في حساب 888Starz واحتفظ بالتأكيد الكتابي من المشغل.' },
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
