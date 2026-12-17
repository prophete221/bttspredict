import { marketCountForBookmaker } from './country-bonus-data'
export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }
type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Le code d’inscription LineBet VISION221 est-il gratuit et valide ?', a: 'Oui, ce promocode est gratuit : copiez VISION221 et saisissez-le dans le champ de code lors de l’inscription pour le bonus de bienvenue de votre pays, de 100 % à 300 % selon le marché.' },
      { q: 'Quel est le code promo LineBet ?', a: 'Le code est VISION221, à copier exactement puis à saisir dans le champ prévu par LineBet lors de l’inscription.' },
      { q: 'Quel bonus VISION221 donne-t-il selon le pays ?', a: 'De 100 % à 300 % selon le marché : 300 % au Ghana, au Nigeria, en Ouganda et en Zambie ; 200 % notamment au Sénégal, au Cameroun, au Mali et au Maroc ; 120 % dans cinq marchés ; 100 % dans les autres marchés du tableau.' },
      { q: 'Quel est le plafond LineBet au Sénégal ?', a: 'Au Sénégal, le bonus est de 200 % avec un plafond de 130 000 XOF, porté à 169 000 XOF avec le code VISION221 saisi à l’inscription.' },
      { q: 'Le dépôt minimum et les conditions de mise sont-ils fixes ?', a: 'Le dépôt minimum, le plafond et les exigences de mise dépendent de l’offre proposée par LineBet pour votre compte.' },
      { q: 'Les offres LineBet ont-elles les mêmes conditions dans tous les pays ?', a: 'Non. La disponibilité du service, les promotions et l’éligibilité varient selon le pays. Consultez les conditions affichées par LineBet dans votre compte avant de déposer.' },
    ],
    en: [
      { q: 'Is the LineBet sign-up bonus code VISION221 free and valid?', a: 'Yes, this promocode is free: copy VISION221 and enter it in the code field at registration for your country welcome bonus, from 100% to 300% by market.' },
      { q: 'What is the LineBet promo code?', a: 'The code is VISION221, so copy it exactly and enter it in the field provided by LineBet during registration.' },
      { q: 'What bonus does VISION221 give by country?', a: 'From 100% to 300% by market: 300% in Ghana, Nigeria, Uganda and Zambia; 200% in Senegal, Cameroon, Mali and Morocco among others; 120% in five markets; 100% in the other markets in the table.' },
      { q: 'What is the LineBet cap in Senegal?', a: 'In Senegal the bonus is 200% with a 130,000 XOF cap, raised to 169,000 XOF with the VISION221 code.' },
      { q: 'Are the minimum deposit and wagering terms fixed?', a: 'The minimum deposit, cap and wagering requirements depend on the offer available to your account.' },
      { q: 'Do LineBet offers have the same terms in every country?', a: 'No. Service availability, promotions and eligibility vary by country. Check the terms shown by LineBet for your account before depositing.' },
    ],
    ar: [
      { q: 'هل كود برومو LineBet VISION221 مجاني وصالح؟', a: 'نعم، هذا الرمز الترويجي مجاني: انسخ VISION221 وأدخله في خانة الرمز عند التسجيل للحصول على مكافأة الترحيب في بلدك، من 100% إلى 300% حسب السوق.' },
      { q: 'ما الرمز الترويجي لدى LineBet؟', a: 'الرمز هو VISION221 انسخه كما هو وأدخله في الخانة التي توفرها LineBet أثناء التسجيل.' },
      { q: 'ما المكافأة التي يعطيها VISION221 حسب البلد؟', a: 'من 100% إلى 300% حسب السوق: 300% في غانا ونيجيريا وأوغندا وزامبيا؛ و200% في السنغال والكاميرون ومالي والمغرب وغيرها؛ و120% في خمسة أسواق؛ و100% في بقية أسواق الجدول.' },
      { q: 'ما سقف LineBet في السنغال؟', a: 'في السنغال المكافأة 200% بسقف 130,000 XOF، يرتفع إلى 169,000 XOF عند إدخال رمز VISION221 أثناء التسجيل.' },
      { q: 'هل الحد الأدنى للإيداع وشروط الرهان ثابتة؟', a: 'يعتمد الحد الأدنى للإيداع وسقف المكافأة ومتطلبات الرهان على العرض المتاح لحسابك.' },
      { q: 'هل شروط عروض LineBet متطابقة في جميع البلدان؟', a: 'لا. يختلف توفر الخدمة والعروض والأهلية حسب البلد. راجع الشروط الظاهرة في حسابك لدى LineBet قبل الإيداع.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code promo 1xBet ?', a: 'Le code promo à saisir chez 1xBet est vipbtts en minuscules.' },
      { q: 'Où saisir le code promo 1xBet vipbtts ?', a: 'Dans le champ du code promotionnel du formulaire d’inscription 1xBet, avant de confirmer la création du compte. Copiez vipbtts en minuscules, sans espace.' },
      { q: 'Quel bonus donne le code vipbtts ?', a: `Le bonus va de 100 % à 300 % selon le pays, avec un plafond propre à chaque marché. Le tableau de cette page donne le pourcentage et le plafond des ${marketCountForBookmaker('1xbet')} marchés. Vérifiez l’offre affichée dans votre compte avant tout dépôt.` },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum est affiché par 1xBet lors de l’inscription, avec les conditions de mise et la durée de validité.' },
      { q: 'Une vérification d’identité peut-elle être demandée ?', a: 'Oui. 1xBet peut demander des justificatifs pour vérifier votre identité ou votre compte, conformément à ses règles et aux exigences locales.' },
      { q: 'Le code fonctionne-t-il dans tous les pays ?', a: 'La disponibilité de 1xBet et l’éligibilité aux promotions dépendent du pays. Consultez le site officiel local et les offres affichées dans votre compte.' },
    ],
    en: [
      { q: 'What is the 1xBet promo code?', a: 'Enter the promo code vipbtts in lowercase in the field provided by 1xBet.' },
      { q: 'Where do I enter the 1xBet promo code vipbtts?', a: 'In the promo-code field on the 1xBet registration form, before confirming your account. Copy vipbtts in lowercase, with no spaces.' },
      { q: 'What bonus does vipbtts provide?', a: `The bonus ranges from 100% to 300% depending on the country, with a cap for each market. The table on this page lists the percentage and cap for ${marketCountForBookmaker('1xbet')} markets. Check the offer shown in your account before depositing.` },
      { q: 'What is the minimum deposit?', a: 'The minimum deposit is shown by 1xBet during registration, together with the wagering requirements and validity period.' },
      { q: 'Can identity verification be required?', a: 'Yes. 1xBet may request documents to verify your identity or account under its rules and local requirements.' },
      { q: 'Does the code work in every country?', a: '1xBet availability and promotion eligibility depend on the country. Check the official local site and the offers shown in your account.' },
    ],
    ar: [
      { q: 'ما الرمز الترويجي لدى 1xBet؟', a: 'رمز 1xBet الترويجي هو vipbtts أدخله بالأحرف الصغيرة في الخانة المخصصة لذلك.' },
      { q: 'أين أُدخل برومو كود 1xBet vipbtts؟', a: 'في خانة الرمز الترويجي بنموذج التسجيل لدى 1xBet، قبل تأكيد إنشاء الحساب. انسخ vipbtts بالأحرف الصغيرة دون مسافات.' },
      { q: 'ما المكافأة التي يمنحها vipbtts؟', a: `تتراوح المكافأة بين 100% و300% حسب البلد، مع سقف خاص بكل سوق. ويعرض جدول هذه الصفحة النسبة والسقف لـ${marketCountForBookmaker('1xbet')} سوقاً. تحقق من العرض الظاهر في حسابك قبل الإيداع.` },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'يظهر الحد الأدنى للإيداع لدى 1xBet أثناء التسجيل، مع متطلبات الرهان ومدة الصلاحية.' },
      { q: 'هل يمكن طلب التحقق من الهوية؟', a: 'نعم. قد تطلب 1xBet مستندات للتحقق من هويتك أو حسابك وفق قواعدها والمتطلبات المحلية.' },
      { q: 'هل يعمل الرمز في جميع البلدان؟', a: 'يعتمد توفر 1xBet وأهلية العروض على البلد. راجع الموقع الرسمي المحلي والعروض الظاهرة في حسابك.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Le code d’inscription MelBet Bttswin est-il gratuit et valide ?', a: 'Oui, ce promocode Melbet est gratuit : saisissez Bttswin à l’inscription pour le bonus de bienvenue de votre pays, de 100 % à 300 % selon le marché, hors Côte d’Ivoire et Royaume-Uni.' },
      { q: 'Le code Bttswin est-il actif ?', a: 'Oui. Bttswin fonctionne dans les pays où MelBet est présent, sous réserve de la disponibilité du service local.' },
      { q: 'Quel est le pourcentage du bonus MelBet selon le pays ?', a: 'De 100 % à 300 % selon le marché : 200 % notamment au Sénégal, en Égypte, au Maroc et en Tunisie ; 300 % au Ghana, au Nigeria, en Ouganda et en Zambie. Le tableau donne le pourcentage et le plafond de chaque marché.' },
      { q: 'Quelles sont les conditions au Sénégal ?', a: 'Au Sénégal, le bonus est de 200 % avec un plafond de 130 000 XOF, porté à 169 000 XOF avec le code Bttswin saisi à l’inscription. Le dépôt minimum est affiché par MelBet à l’inscription.' },
      { q: 'Dans quels pays le service n’est-il pas disponible ?', a: 'Le service MelBet n’est actuellement pas disponible en Côte d’Ivoire ni au Royaume-Uni.' },
      { q: 'Le bonus concerne-t-il uniquement le premier dépôt ?', a: 'Le bonus de bienvenue concerne généralement le premier dépôt. D’autres promotions peuvent être proposées ensuite selon le pays.' },
      { q: 'Les conditions sont-elles identiques dans tous les pays ?', a: 'Non. La devise, le dépôt minimum, les plafonds, les exigences de mise, les cotes, les paris admissibles, la durée, les paiements et les retraits peuvent varier selon le pays.' },
    ],
    en: [
      { q: 'Is the MelBet sign-up bonus code Bttswin free and valid?', a: 'Yes, this Melbet promocode is free: enter Bttswin at registration for your country welcome bonus, from 100% to 300% by market, excluding Côte d’Ivoire and the United Kingdom.' },
      { q: 'Is the Bttswin code active?', a: 'Yes. Bttswin works in countries where MelBet operates, subject to local service availability.' },
      { q: 'What is the MelBet bonus percentage by country?', a: 'From 100% to 300% by market: 200% in Senegal, Egypt, Morocco and Tunisia among others; 300% in Ghana, Nigeria, Uganda and Zambia. The table shows each market percentage and cap.' },
      { q: 'What are the terms in Senegal?', a: 'In Senegal the bonus is 200% with a 130,000 XOF cap, raised to 169,000 XOF with the Bttswin code entered at registration. The minimum deposit is shown by MelBet at registration.' },
      { q: 'Where is the service unavailable?', a: 'The MelBet service is currently unavailable in Côte d’Ivoire and the United Kingdom.' },
      { q: 'Does the bonus apply only to the first deposit?', a: 'The welcome bonus generally applies to the first deposit. Further promotions may be offered depending on the country.' },
      { q: 'Are the terms identical in every country?', a: 'No. Currency, minimum deposit, caps, wagering, odds, eligible bets, validity, payments and withdrawals may vary by country.' },
    ],
    ar: [
      { q: 'هل كود برومو Melbet Bttswin مجاني وصالح؟', a: 'نعم، هذا الرمز الترويجي مجاني: أدخل Bttswin عند التسجيل للحصول على مكافأة الترحيب في بلدك، من 100% إلى 300% حسب السوق، باستثناء ساحل العاج والمملكة المتحدة.' },
      { q: 'ما برومو كود MelBet؟', a: 'الرمز الترويجي لدى MelBet هو Bttswin بحرف B كبير. أدخله في خانة الرمز بنموذج التسجيل.' },
      { q: 'هل توجد مكافأة رهان مجاني مع Bttswin؟', a: 'العرض الموضح في هذه الصفحة هو مكافأة الترحيب من 100% إلى 300% حسب البلد. لا نعد برهان مجاني منفصل؛ تحقق من العرض الظاهر في حسابك.' },
      { q: 'هل رمز Bttswin نشط؟', a: 'نعم. يعمل Bttswin في البلدان التي تتوفر فيها MelBet، وفق توفر الخدمة محلياً.' },
      { q: 'ما نسبة مكافأة MelBet حسب البلد؟', a: 'من 100% إلى 300% حسب السوق: 200% في مصر والمغرب وتونس والسنغال وغيرها؛ و300% في غانا ونيجيريا وأوغندا وزامبيا. ويعرض الجدول نسبة كل سوق وسقفه.' },
      { q: 'ما سقف المكافأة في مصر والمغرب؟', a: 'في مصر المكافأة 200% بسقف 6,200 EGP يرتفع إلى 8,060 EGP عند إدخال Bttswin أثناء التسجيل. وفي المغرب 200% بسقف 2,000 MAD يرتفع إلى 2,600 MAD مع الرمز.' },
      { q: 'ما الشروط في السنغال؟', a: 'في السنغال المكافأة 200% بسقف 130,000 XOF يرتفع إلى 169,000 XOF عند إدخال Bttswin أثناء التسجيل. ويظهر الحد الأدنى للإيداع لدى MelBet عند التسجيل.' },
      { q: 'أين لا تتوفر الخدمة؟', a: 'لا تقبل MelBet حالياً الزيارات القادمة من ساحل العاج ولا تعمل في المملكة المتحدة.' },
      { q: 'هل تقتصر المكافأة على الإيداع الأول؟', a: 'تتعلق مكافأة الترحيب عادةً بالإيداع الأول، وقد تتوفر عروض أخرى لاحقاً حسب البلد.' },
      { q: 'هل الشروط متطابقة في جميع البلدان؟', a: 'لا. قد تختلف العملة والحد الأدنى للإيداع والسقوف ومتطلبات الرهان والمعاملات والرهانات المؤهلة والمدة ووسائل الدفع والسحب حسب البلد.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Le code d’inscription 888Starz btts221 est-il gratuit ?', a: 'Oui, ce promocode est gratuit et se saisit à l’inscription : il détermine le niveau du bonus de bienvenue, de 100 % à 300 % selon le pays, sur le premier dépôt.' },
      { q: 'Quel est le code promo 888Starz ?', a: 'Le code est btts221, entièrement en minuscules.' },
      { q: 'Quel bonus donne le code btts221 ?', a: 'Le bonus de bienvenue compte quatre niveaux selon le pays : 300 % dans quatre marchés, 200 % dans vingt-sept, 120 % dans cinq et 100 % dans soixante-trois. Le tableau indique le niveau et le plafond de chaque marché.' },
      { q: 'Que signifie le plafond avec btts221 ?', a: 'C’est le montant maximal du bonus lorsque le code est saisi à l’inscription ; il est supérieur au plafond de base indiqué dans la dernière colonne du tableau.' },
      { q: 'Comment utiliser btts221 ?', a: 'Saisissez btts221 dans le champ promotionnel proposé pendant l’inscription. Vérifiez que le code et l’offre apparaissent dans votre compte avant de déposer.' },
      { q: 'Le code est-il disponible dans tous les pays ?', a: 'La disponibilité de 888Starz et l’éligibilité à l’offre dépendent du pays. Consultez les conditions locales avant toute inscription.' },
    ],
    en: [
      { q: 'Is the 888Starz sign-up bonus code btts221 free?', a: 'Yes, this promocode is free and entered at registration: it sets the welcome bonus level, from 100% to 300% by country, on the first deposit.' },
      { q: 'What is the 888Starz promo code?', a: 'The code is btts221, all lowercase.' },
      { q: 'What bonus does btts221 provide?', a: 'The welcome bonus has four levels by country: 300% in four markets, 200% in twenty-seven, 120% in five and 100% in sixty-three. The table shows each market level and cap.' },
      { q: 'What does the cap with btts221 mean?', a: 'It is the maximum bonus amount when the code is entered at registration; it is higher than the base cap in the last table column.' },
      { q: 'How do I use btts221?', a: 'Enter btts221 in the promotional field provided during registration. Check that the code and offer appear in your account before depositing.' },
      { q: 'Is the code available in every country?', a: '888Starz availability and offer eligibility depend on the country. Check the local terms before registering.' },
    ],
    ar: [
      { q: 'هل كود برومو 888Starz btts221 مجاني؟', a: 'نعم، هذا الرمز الترويجي مجاني ويُدخل عند التسجيل: يحدد مستوى مكافأة الترحيب من 100% إلى 300% حسب البلد على الإيداع الأول.' },
      { q: 'ما الرمز الترويجي لدى 888Starz؟', a: 'الرمز هو btts221 وجميع أحرفه صغيرة.' },
      { q: 'ما المكافأة التي يمنحها btts221؟', a: 'لمكافأة الترحيب أربعة مستويات حسب البلد: 300% في أربعة أسواق، و200% في سبعة وعشرين، و120% في خمسة، و100% في ثلاثة وستين. ويعرض الجدول مستوى كل سوق وسقفه.' },
      { q: 'ماذا يعني السقف مع btts221؟', a: 'هو الحد الأقصى لمبلغ المكافأة عند إدخال الرمز أثناء التسجيل، وهو أعلى من السقف الأساسي في العمود الأخير من الجدول.' },
      { q: 'كيف أستخدم btts221؟', a: 'أدخل btts221 في خانة الرمز الترويجي التي تظهر أثناء التسجيل. تحقق من ظهور الرمز والعرض في حسابك قبل الإيداع.' },
      { q: 'هل الرمز متاح في جميع البلدان؟', a: 'يعتمد توفر 888Starz وأهلية العرض على البلد. راجع الشروط المحلية قبل التسجيل.' },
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
