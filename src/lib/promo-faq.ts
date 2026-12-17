export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }
type FAQSet = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, FAQSet> = {
  linebet: {
    fr: [
      { q: 'Quel est le code promo LineBet ?', a: 'Le code est VISION221, à copier exactement puis à saisir dans le champ prévu par LineBet lors de l’inscription.' },
      { q: 'Quelle offre est associée à VISION221 ?', a: 'Consultez les promotions LineBet disponibles dans votre pays et les conditions affichées dans votre compte avant de déposer.' },
      { q: 'Le dépôt minimum et les conditions de mise sont-ils fixes ?', a: 'Le dépôt minimum, le plafond et les exigences de mise dépendent de l’offre proposée par LineBet pour votre compte.' },
      { q: 'Les offres LineBet ont-elles les mêmes conditions dans tous les pays ?', a: 'Non. La disponibilité du service, les promotions et l’éligibilité varient selon le pays. Consultez les conditions affichées par LineBet dans votre compte avant de déposer.' },
    ],
    en: [
      { q: 'What is the LineBet promo code?', a: 'The code is VISION221, so copy it exactly and enter it in the field provided by LineBet during registration.' },
      { q: 'Which offer is linked to VISION221?', a: 'Check the LineBet promotions available in your country and the terms displayed in your account before depositing.' },
      { q: 'Are the minimum deposit and wagering terms fixed?', a: 'The minimum deposit, cap and wagering requirements depend on the offer available to your account.' },
      { q: 'Do LineBet offers have the same terms in every country?', a: 'No. Service availability, promotions and eligibility vary by country. Check the terms shown by LineBet for your account before depositing.' },
    ],
    ar: [
      { q: 'ما الرمز الترويجي لدى LineBet؟', a: 'الرمز هو VISION221 انسخه كما هو وأدخله في الخانة التي توفرها LineBet أثناء التسجيل.' },
      { q: 'ما العرض المرتبط بالرمز VISION221؟', a: 'اطّلع على عروض LineBet المتاحة في بلدك والشروط الظاهرة في حسابك قبل الإيداع.' },
      { q: 'هل الحد الأدنى للإيداع وشروط الرهان ثابتة؟', a: 'يعتمد الحد الأدنى للإيداع وسقف المكافأة ومتطلبات الرهان على العرض المتاح لحسابك.' },
      { q: 'هل شروط عروض LineBet متطابقة في جميع البلدان؟', a: 'لا. يختلف توفر الخدمة والعروض والأهلية حسب البلد. راجع الشروط الظاهرة في حسابك لدى LineBet قبل الإيداع.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code promo 1xBet ?', a: 'Le code promo à saisir chez 1xBet est vipbtts en minuscules.' },
      { q: 'Où saisir le code promo 1xBet vipbtts ?', a: 'Dans le champ du code promotionnel du formulaire d’inscription 1xBet, avant de confirmer la création du compte. Copiez vipbtts en minuscules, sans espace.' },
      { q: 'Quel bonus donne le code vipbtts ?', a: 'Le bonus va de 100 % à 300 % selon le pays, avec un plafond propre à chaque marché. Le tableau de cette page donne le pourcentage et le plafond des 99 marchés. Vérifiez l’offre affichée dans votre compte avant tout dépôt.' },
      { q: 'Quel est le dépôt minimum ?', a: 'Le dépôt minimum est affiché par 1xBet lors de l’inscription, avec les conditions de mise et la durée de validité.' },
      { q: 'Une vérification d’identité peut-elle être demandée ?', a: 'Oui. 1xBet peut demander des justificatifs pour vérifier votre identité ou votre compte, conformément à ses règles et aux exigences locales.' },
      { q: 'Le code fonctionne-t-il dans tous les pays ?', a: 'La disponibilité de 1xBet et l’éligibilité aux promotions dépendent du pays. Consultez le site officiel local et les offres affichées dans votre compte.' },
    ],
    en: [
      { q: 'What is the 1xBet promo code?', a: 'Enter the promo code vipbtts in lowercase in the field provided by 1xBet.' },
      { q: 'Where do I enter the 1xBet promo code vipbtts?', a: 'In the promo-code field on the 1xBet registration form, before confirming your account. Copy vipbtts in lowercase, with no spaces.' },
      { q: 'What bonus does vipbtts provide?', a: 'The bonus ranges from 100% to 300% depending on the country, with a cap for each market. The table on this page lists the percentage and cap for 99 markets. Check the offer shown in your account before depositing.' },
      { q: 'What is the minimum deposit?', a: 'The minimum deposit is shown by 1xBet during registration, together with the wagering requirements and validity period.' },
      { q: 'Can identity verification be required?', a: 'Yes. 1xBet may request documents to verify your identity or account under its rules and local requirements.' },
      { q: 'Does the code work in every country?', a: '1xBet availability and promotion eligibility depend on the country. Check the official local site and the offers shown in your account.' },
    ],
    ar: [
      { q: 'ما الرمز الترويجي لدى 1xBet؟', a: 'رمز 1xBet الترويجي هو vipbtts أدخله بالأحرف الصغيرة في الخانة المخصصة لذلك.' },
      { q: 'أين أُدخل برومو كود 1xBet vipbtts؟', a: 'في خانة الرمز الترويجي بنموذج التسجيل لدى 1xBet، قبل تأكيد إنشاء الحساب. انسخ vipbtts بالأحرف الصغيرة دون مسافات.' },
      { q: 'ما المكافأة التي يمنحها vipbtts؟', a: 'تتراوح المكافأة بين 100% و300% حسب البلد، مع سقف خاص بكل سوق. ويعرض جدول هذه الصفحة النسبة والسقف لـ99 سوقاً. تحقق من العرض الظاهر في حسابك قبل الإيداع.' },
      { q: 'ما الحد الأدنى للإيداع؟', a: 'يظهر الحد الأدنى للإيداع لدى 1xBet أثناء التسجيل، مع متطلبات الرهان ومدة الصلاحية.' },
      { q: 'هل يمكن طلب التحقق من الهوية؟', a: 'نعم. قد تطلب 1xBet مستندات للتحقق من هويتك أو حسابك وفق قواعدها والمتطلبات المحلية.' },
      { q: 'هل يعمل الرمز في جميع البلدان؟', a: 'يعتمد توفر 1xBet وأهلية العروض على البلد. راجع الموقع الرسمي المحلي والعروض الظاهرة في حسابك.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Le code Bttswin est-il actif ?', a: 'Oui. Bttswin fonctionne dans les pays où MelBet est présent, sous réserve de la disponibilité du service local.' },
      { q: 'Quel est le pourcentage du bonus ?', a: 'Le bonus de bienvenue est de 200 % dans les douze pays présentés dans le tableau. Le dépôt minimum et les plafonds varient selon le pays.' },
      { q: 'Quelles sont les conditions au Sénégal ?', a: 'Bttswin fonctionne au Sénégal. Le dépôt minimum et les plafonds applicables au Sénégal doivent être consultés dans l’offre affichée par MelBet.' },
      { q: 'Dans quels pays le service n’est-il pas disponible ?', a: 'MelBet n’accepte actuellement pas le trafic provenant de Côte d’Ivoire et ne travaille pas avec le Royaume-Uni.' },
      { q: 'Le bonus concerne-t-il uniquement le premier dépôt ?', a: 'Le bonus de bienvenue concerne généralement le premier dépôt. D’autres promotions peuvent être proposées ensuite selon le pays.' },
      { q: 'Les conditions sont-elles identiques dans tous les pays ?', a: 'Non. La devise, le dépôt minimum, les plafonds, les exigences de mise, les cotes, les paris admissibles, la durée, les paiements et les retraits peuvent varier selon le pays.' },
    ],
    en: [
      { q: 'Is the Bttswin code active?', a: 'Yes. Bttswin works in countries where MelBet operates, subject to local service availability.' },
      { q: 'What is the bonus percentage?', a: 'The welcome bonus is 200% in the twelve countries listed in the table. Minimum deposits and bonus caps vary by country.' },
      { q: 'What are the terms in Senegal?', a: 'Bttswin works in Senegal. Check the MelBet offer displayed for your account for the applicable minimum deposit and bonus caps.' },
      { q: 'Where is the service unavailable?', a: 'MelBet currently does not accept traffic from Côte d’Ivoire and does not work with the United Kingdom.' },
      { q: 'Does the bonus apply only to the first deposit?', a: 'The welcome bonus generally applies to the first deposit. Further promotions may be offered depending on the country.' },
      { q: 'Are the terms identical in every country?', a: 'No. Currency, minimum deposit, caps, wagering, odds, eligible bets, validity, payments and withdrawals may vary by country.' },
    ],
    ar: [
      { q: 'ما برومو كود MelBet؟', a: 'الرمز الترويجي لدى MelBet هو Bttswin بحرف B كبير. أدخله في خانة الرمز بنموذج التسجيل.' },
      { q: 'هل توجد مكافأة رهان مجاني مع Bttswin؟', a: 'العرض الموضح في هذه الصفحة هو مكافأة الترحيب 200% في البلدان الاثني عشر المدرجة في الجدول. لا نعد برهان مجاني منفصل؛ تحقق من العرض الظاهر في حسابك.' },
      { q: 'هل رمز Bttswin نشط؟', a: 'نعم. يعمل Bttswin في البلدان التي تتوفر فيها MelBet، وفق توفر الخدمة محلياً.' },
      { q: 'ما نسبة المكافأة؟', a: 'تبلغ مكافأة الترحيب 200% في البلدان الاثني عشر المدرجة في الجدول. ويختلف الحد الأدنى للإيداع وسقف المكافأة حسب البلد.' },
      { q: 'ما الشروط في السنغال؟', a: 'يعمل Bttswin في السنغال. راجع العرض الظاهر في حسابك لدى MelBet لمعرفة الحد الأدنى للإيداع وسقوف المكافأة المطبقة.' },
      { q: 'أين لا تتوفر الخدمة؟', a: 'لا تقبل MelBet حالياً الزيارات القادمة من ساحل العاج ولا تعمل في المملكة المتحدة.' },
      { q: 'هل تقتصر المكافأة على الإيداع الأول؟', a: 'تتعلق مكافأة الترحيب عادةً بالإيداع الأول، وقد تتوفر عروض أخرى لاحقاً حسب البلد.' },
      { q: 'هل الشروط متطابقة في جميع البلدان؟', a: 'لا. قد تختلف العملة والحد الأدنى للإيداع والسقوف ومتطلبات الرهان والمعاملات والرهانات المؤهلة والمدة ووسائل الدفع والسحب حسب البلد.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code promo 888Starz ?', a: 'Le code est btts221, entièrement en minuscules.' },
      { q: 'Quel bonus donne le code btts221 ?', a: 'Le bonus de bienvenue est de 200 %. Le plafond, le dépôt minimum et les conditions sont affichés par 888Starz dans votre compte avant tout dépôt.' },
      { q: 'Comment utiliser btts221 ?', a: 'Saisissez btts221 dans le champ promotionnel proposé pendant l’inscription. Vérifiez que le code et l’offre apparaissent dans votre compte avant de déposer.' },
      { q: 'Le code est-il disponible dans tous les pays ?', a: 'La disponibilité de 888Starz et l’éligibilité à l’offre dépendent du pays. Consultez les conditions locales avant toute inscription.' },
    ],
    en: [
      { q: 'What is the 888Starz promo code?', a: 'The code is btts221, all lowercase.' },
      { q: 'What bonus does btts221 provide?', a: 'The welcome bonus is 200%. The cap, minimum deposit and terms are shown by 888Starz in your account before depositing.' },
      { q: 'How do I use btts221?', a: 'Enter btts221 in the promotional field provided during registration. Check that the code and offer appear in your account before depositing.' },
      { q: 'Is the code available in every country?', a: '888Starz availability and offer eligibility depend on the country. Check the local terms before registering.' },
    ],
    ar: [
      { q: 'ما الرمز الترويجي لدى 888Starz؟', a: 'الرمز هو btts221 وجميع أحرفه صغيرة.' },
      { q: 'ما المكافأة التي يمنحها btts221؟', a: 'مكافأة الترحيب 200%. ويظهر السقف والحد الأدنى للإيداع والشروط لدى 888Starz في حسابك قبل الإيداع.' },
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
