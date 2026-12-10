// Promotional copy intentionally avoids operator-specific steps that have not been verified.
// Guardrails: no mandatory-activation claims, no country-eligibility promises, no invented
// financial terms, no payment-method lists. Everything points back to on-account verification.
import Link from 'next/link'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const PARTNERS: Record<Bookmaker, { name: string; code: string; href: string }> = {
  linebet: { name: 'Linebet', code: 'VISION221', href: '/code-promo-linebet' },
  '1xbet': { name: '1xBet', code: 'vipbtts', href: '/code-promo-1xbet' },
  melbet: { name: 'Melbet', code: 'Bttswin', href: '/code-promo-melbet' },
  '888starz': { name: '888Starz', code: 'btts221', href: '/bonus-888starz' },
}

const COPY = {
  fr: {
    title: 'Code promo et conditions de l’offre',
    intro: 'Ce guide récapitule le code communiqué par BTTSPredict et les vérifications utiles avant toute inscription ou tout dépôt. Les offres, leur disponibilité et leurs conditions peuvent varier selon le pays, le compte et la période.',
    code: 'Code présenté',
    stepsTitle: 'Comment vérifier le code promo',
    steps: [
      'Ouvrez le site officiel de l’opérateur depuis le lien de cette page et vérifiez que le service est accessible dans votre pays.',
      'Saisissez le code dans le champ promotionnel uniquement s’il est proposé dans votre parcours.',
      'Avant tout dépôt, vérifiez que le code est accepté et que le détail de l’offre apparaît clairement sur votre compte.',
      'Lisez les conditions affichées par l’opérateur : éligibilité, montant minimum, plafond, durée, mise exigée et règles de retrait.',
    ],
    warning: 'BTTSPredict ne peut pas confirmer l’éligibilité d’un compte ni les conditions propres à une offre. Si le code ou ses conditions ne sont pas affichés clairement, contactez le support officiel et ne déposez pas dans l’espoir d’obtenir le bonus.',
    links: 'Autres codes promo',
    responsible: '18+ · Les paris comportent un risque de perte. Aucun bonus ni pronostic ne garantit un gain. Jouez de manière responsable.',
  },
  en: {
    title: 'Promo code and offer terms',
    intro: 'This guide summarises the code published by BTTSPredict and the checks to make before registering or depositing. Offers, availability and terms may vary by country, account and date.',
    code: 'Published code',
    stepsTitle: 'How to check the promo code',
    steps: [
      'Open the operator’s official website using the link on this page and check that its service is available in your country.',
      'Enter the code in a promotional field only if one is provided in your registration or account flow.',
      'Before depositing, confirm that the code is accepted and that the offer details are clearly displayed in your account.',
      'Read the operator’s terms: eligibility, minimum deposit, maximum bonus, validity, wagering and withdrawal rules.',
    ],
    warning: 'BTTSPredict cannot confirm account eligibility or account-specific offer terms. If the code or its terms are not clearly displayed, contact the operator’s official support and do not deposit in the hope of receiving a bonus.',
    links: 'Other promo codes',
    responsible: '18+ · Betting involves a risk of loss. No bonus or prediction guarantees a win. Please play responsibly.',
  },
  ar: {
    title: 'الرمز الترويجي وشروط العرض',
    intro: 'يلخّص هذا الدليل الرمز المنشور من BTTSPredict والخطوات التي ينبغي التحقق منها قبل التسجيل أو الإيداع. قد يختلف توفر العروض وشروطها حسب البلد والحساب والتاريخ.',
    code: 'الرمز المنشور',
    stepsTitle: 'كيفية التحقق من الرمز الترويجي',
    steps: [
      'افتح الموقع الرسمي للمشغّل عبر الرابط في هذه الصفحة وتحقق من توفر الخدمة في بلدك.',
      'أدخل الرمز في خانة ترويجية فقط إذا ظهرت ضمن خطوات التسجيل أو الحساب.',
      'قبل الإيداع، تأكد من قبول الرمز وظهور تفاصيل العرض بوضوح في حسابك.',
      'اقرأ شروط المشغّل: الأهلية والحد الأدنى للإيداع والحد الأقصى ومدة العرض ومتطلبات الرهان والسحب.',
    ],
    warning: 'لا تستطيع BTTSPredict تأكيد أهلية حسابك أو شروط العرض الخاصة به. إذا لم يظهر الرمز أو شروطه بوضوح، فاتصل بالدعم الرسمي للمشغّل ولا تودع الأموال على أمل الحصول على مكافأة.',
    links: 'رموز ترويجية أخرى',
    responsible: '+18 · تنطوي المراهنات على مخاطر الخسارة. لا تضمن أي مكافأة أو توقع الفوز. العب بمسؤولية.',
  },
} as const

// Ordre historique des ancres SEO conservé :
// 'le-code-aujourdhui', 'les-bonus', 'activation', 'pays', 'liste-codes', 'bonus-mensuel', 'depot', 'inscription', 'application-apk', 'verifier-coupon', 'code-refuse', 'verdict'
// 'the-code-today', 'the-bonuses', 'activation', 'countries', 'code-list', 'monthly-bonus', 'deposit', 'sign-up', 'mobile-app', 'coupon-check', 'code-rejected', 'verdict'

const GUIDE_SECTIONS: Record<Lang, Array<{ id: string; title: string; body: string }>> = {
  fr: [
    { id: 'le-code-aujourdhui', title: 'Le code affiché aujourd’hui', body: 'Le code affiché sur cette page est celui communiqué par BTTSPredict et la page est régénérée à chaque déploiement, avec la date du jour visible près du code. Les codes de cette famille se recopient tels quels, en respectant les majuscules et les minuscules, sans espace avant ni après. La seule vérification qui vaut reste le parcours officiel de l’opérateur : ouvrez le site, regardez si un champ promotionnel est proposé et contrôlez que le code y est accepté pour votre compte.' },
    { id: 'les-bonus', title: 'Offres et bonus', body: 'L’offre associée aux codes présentés ici annonce un bonus de dépôt jusqu’à 300 %, du cashback et des bonus hebdomadaires. Ces montants sont des annonces : le plafond réel, le dépôt éligible, les exigences de mise et les exclusions sont fixés par l’opérateur et peuvent différer selon le pays et le compte. La page « Ce que l’offre annonce — et ce qu’il reste à vérifier » plus bas détaille, ligne par ligne, les points à contrôler avant de déposer.' },
    { id: 'activation', title: 'Activation du code', body: 'Chez la plupart des opérateurs, le code se saisit pendant l’inscription dans un champ « Code promo » ou « Code promotionnel », si ce champ est proposé pour votre pays ; certains parcours permettent aussi de l’ajouter plus tard depuis les paramètres du compte. Si aucun champ n’apparaît, n’essayez pas de le forcer : l’offre liée au code n’est simplement pas proposée sur ce parcours. Après la saisie, l’acceptation du code et le détail de l’offre doivent s’afficher dans votre compte avant tout dépôt — sans cet affichage, ne déposez pas.' },
    { id: 'pays', title: 'Disponibilité selon le pays', body: 'Les codes présentés par BTTSPredict le sont avec une portée internationale annoncée, mais l’acceptation effective dépend du pays d’inscription, de la devise du compte et de la réglementation locale. Un même opérateur peut proposer des offres différentes, voire aucun code, selon la version du site qui vous est servie. La première vérification consiste donc à ouvrir le site officiel depuis votre pays, confirmer que le service y est accessible, puis lire les conditions affichées pour votre compte avant de déposer.' },
    { id: 'liste-codes', title: 'Liste des codes promo', body: 'BTTSPredict présente un code exact par opérateur partenaire : le code Linebet, le code 1xBet, le code Melbet et le code 888Starz, tous rappelés dans le comparatif des quatre codes plus bas. Aucun code différent par pays, par mois ou par type de pari n’est inventé lorsque l’opérateur ne le confirme pas : si vous rencontrez un autre code ailleurs, contrôlez-le dans le parcours officiel avant de l’utiliser. La comparaison entre opérateurs se fait sur les conditions affichées, pas sur la promesse la plus haute.' },
    { id: 'bonus-mensuel', title: 'Offres mensuelles', body: 'Les opérateurs renouvellent régulièrement leurs pages de promotion : offres du mois, tournois, cashbacks hebdomadaires ou événements saisonniers. Cette page ne garantit aucun calendrier mensuel ni aucun bonus récurrent ; elle indique seulement ce qui est annoncé avec le code au moment de sa publication. Pour connaître les offres réellement actives aujourd’hui, ouvrez la section promotions de votre compte et comparez-la avec les conditions datées affichées ici.' },
    { id: 'depot', title: 'Avant un dépôt', body: 'Un dépôt ne se fait qu’après trois vérifications : le code est accepté, l’offre liée s’affiche dans votre compte et ses conditions sont lisibles — éligibilité, montant minimum, plafond, durée de validité, mise exigée et règles de retrait. Si l’une de ces informations manque ou est floue, contactez le support officiel et attendez sa réponse écrite. Ne déposez jamais dans l’espoir qu’une offre non affichée s’applique rétroactivement : les opérateurs ne réattribuent pas un bonus absent au moment du dépôt.' },
    { id: 'inscription', title: 'Inscription', body: 'Le parcours d’inscription affiché par l’opérateur reste la référence : il demande généralement un pays, un contact (téléphone ou e-mail), une devise et un mot de passe, et il peut inclure un champ de code promotionnel optionnel. Suivez uniquement les options réellement proposées pour votre pays — ni le libellé ni la liste des cases à cocher ne sont identiques d’un pays à l’autre. Terminez l’inscription, ouvrez votre compte et vérifiez que le code et l’offre associée apparaissent bien avant le premier versement.' },
    { id: 'application-apk', title: 'Application mobile', body: 'Les boutons de téléchargement de cette page pointent vers les fichiers ou boutiques publiés par l’opérateur lui-même : installez uniquement depuis ces sources et autorisez l’installation si votre navigateur le demande. L’application reprend le même compte et le même champ de code promotionnel que le site : un code saisi sur le site reste associé à votre compte dans l’application. Avant de déposer depuis l’application, revérifiez que l’offre liée au code s’y affiche, car les promotions affichées peuvent varier selon la version de l’application.' },
    { id: 'verifier-coupon', title: 'Vérifier le coupon', body: 'Un « coupon » désigne le ticket de pari : la liste de sélections que vous cochez avant de valider un pari — il est différent du code promo, qui s’utilise à l’inscription ou dans le compte. Pour retrouver un ticket et son statut, ouvrez l’historique des paris de votre compte : chaque coupon y apparaît avec ses sélections, sa mise et son résultat. Pour vérifier un code promo, le contrôle se fait avant le dépôt : le code accepté et l’offre correspondante doivent s’afficher dans votre compte, sinon contactez le support.' },
    { id: 'code-refuse', title: 'Si le code est refusé', body: 'Six vérifications résolvent la plupart des refus : l’orthographe exacte du code, les majuscules et minuscules, l’absence d’espace avant ou après, la disponibilité de l’offre dans votre pays, l’éligibilité de votre compte (un compte déjà créé sans le code ne récupère pas toujours l’offre) et les conditions actuelles de l’offre, qui peuvent avoir changé. Si le code reste refusé alors que tout est correct, contactez le support officiel et conservez sa réponse écrite. N’utilisez pas un second code trouvé ailleurs sans l’avoir vérifié : empiler des codes non confirmés ne crée aucun droit.' },
    { id: 'verdict', title: 'À retenir', body: 'Les points forts de ces pages : des codes exacts recopiables en un clic, un récapitulatif honnête de ce qui est annoncé et de ce qui reste à vérifier, et des guides de vérification avant dépôt. Les limites : aucune acceptation ni condition n’est garantie d’avance, et les offres évoluent sans préavis. Vérifiez toujours les conditions affichées dans votre compte, ne misez que ce que vous pouvez perdre et jouez uniquement si vous avez 18 ans ou plus.' },
  ],
  en: [
    { id: 'the-code-today', title: 'The code shown today', body: 'The code displayed on this page is the one published by BTTSPredict, and the page is regenerated on every deployment with the current date shown next to the code. Codes in this family are entered exactly as written, respecting upper and lower case, with no spaces before or after. The only verification that counts is the operator’s official flow: open the site, check whether a promo-code field is offered, and confirm the code is accepted for your account.' },
    { id: 'the-bonuses', title: 'Offers and bonuses', body: 'The offer attached to the codes presented here advertises a deposit bonus of up to 300%, cashback and weekly bonuses. These figures are advertisements: the real cap, the qualifying deposit, the wagering requirements and the exclusions are set by the operator and may differ by country and account. The “What the offer announces — and what remains to verify” section below details, line by line, the checks to make before depositing.' },
    { id: 'activation', title: 'Code activation', body: 'With most operators the code is entered during registration in a “Promo code” field, when that field is offered for your country; some flows also allow adding it later from the account settings. If no field appears, do not force it: the offer attached to the code is simply not proposed on that flow. After entry, the accepted code and the offer details must be displayed in your account before any deposit — without that display, do not deposit.' },
    { id: 'countries', title: 'Country availability', body: 'The codes presented by BTTSPredict are advertised as international, but actual acceptance depends on the country of registration, the account currency and local regulation. The same operator may run different offers — or no code at all — depending on which version of its site you are served. The first check is therefore to open the official site from your country, confirm the service is accessible there, then read the terms displayed for your account before depositing.' },
    { id: 'code-list', title: 'Promo code list', body: 'BTTSPredict presents one exact code per partner operator: the Linebet code, the 1xBet code, the Melbet code and the 888Starz code, all repeated in the four-code comparison below. No separate country, monthly or bet-type codes are invented when the operator has not confirmed them: if you meet another code elsewhere, check it in the official flow before using it. Compare operators on the terms they display, not on the highest promise.' },
    { id: 'monthly-bonus', title: 'Monthly offers', body: 'Operators refresh their promotion pages regularly: offers of the month, tournaments, weekly cashbacks or seasonal events. This page guarantees no monthly schedule and no recurring bonus; it only states what is advertised with the code at the time of publication. To see which offers are actually active today, open the promotions section of your account and compare it with the dated terms shown here.' },
    { id: 'deposit', title: 'Before depositing', body: 'A deposit only happens after three checks: the code is accepted, the linked offer is displayed in your account, and its terms are readable — eligibility, minimum amount, cap, validity period, wagering requirement and withdrawal rules. If any of this is missing or unclear, contact official support and wait for a written answer. Never deposit hoping that an unshown offer will apply retroactively: operators do not re-credit a bonus that was absent at the time of the deposit.' },
    { id: 'sign-up', title: 'Sign-up', body: 'The registration flow displayed by the operator remains the reference: it usually asks for a country, a contact (phone or email), a currency and a password, and it may include an optional promo-code field. Follow only the options actually offered for your country — neither the labels nor the checkbox list are identical from one country to the next. Finish the sign-up, open your account and check that the code and its offer appear before the opening deposit.' },
    { id: 'mobile-app', title: 'Mobile app', body: 'The download buttons on this page point to files or stores published by the operator itself: install only from those sources and allow the installation if your browser asks. The app reuses the same account and the same promo-code field as the website: a code entered on the site stays attached to your account in the app. Before depositing from the app, re-check that the offer linked to the code is displayed there, since displayed promotions can vary with the app version.' },
    { id: 'coupon-check', title: 'Check the coupon', body: 'A “coupon” is the bet ticket: the list of selections you build before placing a bet — it is different from the promo code, which is used at registration or in the account. To find a ticket and its status, open your account’s bet history: every coupon appears there with its selections, stake and result. To verify a promo code, the check happens before depositing: the accepted code and the matching offer must be displayed in your account, otherwise contact support.' },
    { id: 'code-rejected', title: 'If the code is rejected', body: 'Six checks resolve most rejections: the exact spelling of the code, upper and lower case, no spaces before or after, the offer’s availability in your country, your account’s eligibility (an account created without the code does not always get the offer), and the offer’s current terms, which may have changed. If the code is still rejected while everything is correct, contact official support and keep the written answer. Do not use a second code found elsewhere without verifying it: stacking unconfirmed codes grants no entitlement.' },
    { id: 'verdict', title: 'Bottom line', body: 'The strengths of these pages: exact one-click copyable codes, an honest summary of what is advertised versus what remains to verify, and check-before-deposit guides. The limits: no acceptance or terms are guaranteed in advance, and offers change without notice. Always check the terms displayed in your account, stake only what you can afford to lose, and play only if you are 18 or older.' },
  ],
  ar: [
    { id: 'رمز-اليوم', title: 'الرمز المعروض اليوم', body: 'الرمز المعروض في هذه الصفحة هو الذي نشرته BTTSPredict، وتُعاد توليد الصفحة عند كل نشر مع ظهور تاريخ اليوم بجانب الرمز. تُكتب رموز هذه العائلة كما هي حرفياً، مع مراعاة الأحرف الكبيرة والصغيرة ودون أي مسافة قبلها أو بعدها. والتحقق الوحيد المعتبر هو المسار الرسمي للمشغّل: افتح الموقع، وتفقد إن كانت هناك خانة للرمز الترويجي، ثم تأكد من قبول الرمز لحسابك.' },
    { id: 'العروض', title: 'العروض والمكافآت', body: 'العرض المرتبط بالرموز المعروضة هنا يُعلن عن مكافأة إيداع تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. هذه الأرقام إعلانية: السقف الفعلي والإيداع المؤهل ومتطلبات الرهان والاستثناءات يحددها المشغّل وقد تختلف حسب البلد والحساب. القسم «ما يعلنه العرض — وما يبقى للتحقق» في الأسفل يشرح، سطراً بسطر، النقاط التي يجب فحصها قبل الإيداع.' },
    { id: 'التفعيل', title: 'تفعيل الرمز', body: 'لدى معظم المشغّلين يُدخل الرمز أثناء التسجيل في خانة «رمز ترويجي» إذا كانت متاحة لبلدك؛ وبعض المسارات تسمح بإضافته لاحقاً من إعدادات الحساب. إذا لم تظهر أي خانة فلا تحاول فرضه: العرض المرتبط بالرمز غير متاح في هذا المسار ببساطة. بعد الإدخال يجب أن يظهر قبول الرمز وتفاصيل العرض في حسابك قبل أي إيداع — بدون ذلك العرض لا تودع أموالك.' },
    { id: 'البلدان', title: 'التوفر حسب البلد', body: 'الرموز المعروضة من BTTSPredict تُقدَّم بنطاق عالمي معلن، لكن القبول الفعلي يعتمد على بلد التسجيل وعملة الحساب والتنظيم المحلي. وقد يقدّم المشغّل نفسه عروضاً مختلفة — أو بلا رمز أصلاً — حسب نسخة الموقع التي تُعرض لك. لذلك فالخطوة الأولى هي فتح الموقع الرسمي من بلدك والتأكد من توفر الخدمة هناك، ثم قراءة الشروط المعروضة لحسابك قبل الإيداع.' },
    { id: 'قائمة-الرموز', title: 'قائمة الرموز الترويجية', body: 'تعرض BTTSPredict رمزاً واحداً دقيقاً لكل مشغّل شريك: رمز Linebet ورمز 1xBet ورمز Melbet ورمز 888Starz، وكلها مذكورة في مقارنة الرموز الأربعة أدناه. لا نخترع رموزاً مختلفة لكل بلد أو شهر أو نوع رهان عندما لا يؤكدها المشغّل: إن صادفت رمزاً آخر في مكان آخر فتحقق منه في المسار الرسمي قبل استخدامه. والمقارنة بين المشغّلين تكون على الشروط المعروضة لا على أعلى وعد.' },
    { id: 'المكافأة-الشهرية', title: 'العروض الشهرية', body: 'يحدّث المشغّلون صفحات العروض بانتظام: عروض الشهر والمسابقات والاسترداد النقدي الأسبوعي والفعاليات الموسمية. لا تضمن هذه الصفحة جدولاً شهرياً ولا مكافأة متكررة؛ هي فقط تذكر ما يُعلن مع الرمز وقت النشر. لمعرفة العروض الفعالة اليوم، افتح قسم العروض في حسابك وقارنه بالشروط المؤرخة المعروضة هنا.' },
    { id: 'الإيداع', title: 'قبل الإيداع', body: 'لا يتم الإيداع إلا بعد ثلاثة تحققات: قبول الرمز، وظهور العرض المرتبط به في حسابك، وقابلية قراءة شروطه — الأهلية والحد الأدنى والسقف ومدة الصلاحية ومتطلبات الرهان وقواعد السحب. إن نقص أي من هذه المعلومات أو كانت غير واضحة فاتصل بالدعم الرسمي وانتظر رداً مكتوباً. لا تودع أبداً أملاً في أن يُطبق عرض غير معروض بأثر رجعي: فالمشغّلون لا يعيدون إسناد مكافأة غابت وقت الإيداع.' },
    { id: 'التسجيل', title: 'التسجيل', body: 'مسار التسجيل الذي يعرضه المشغّل هو المرجع: يطلب عادةً بلداً وجهة اتصال (هاتف أو بريد إلكتروني) وعملة وكلمة مرور، وقد يتضمن خانة اختيارية للرمز الترويجي. اتبع فقط الخيارات المعروضة فعلاً لبلدك — فالمسميات وقوائم الخانات ليست متطابقة بين بلد وآخر. أكمل التسجيل ثم افتح حسابك وتأكد من ظهور الرمز والعرض المرتبط به قبل أول إيداع.' },
    { id: 'التطبيق', title: 'تطبيق الهاتف', body: 'أزرار التحميل في هذه الصفحة تشير إلى ملفات أو متاجر ينشرها المشغّل نفسه: لا تثبّت إلا من هذه المصادر، واسمح بالتثبيت إذا طلبها المتصفح. يستخدم التطبيق الحساب نفسه وخانة الرمز الترويجي نفسها مثل الموقع: الرمز الذي تدخله على الموقع يبقى مرتبطاً بحسابك داخل التطبيق. وقبل الإيداع من التطبيق تحقق مجدداً من ظهور العرض المرتبط بالرمز، إذ قد تختلف العروض المعروضة حسب إصدار التطبيق.' },
    { id: 'فحص-القسيمة', title: 'التحقق من القسيمة', body: 'ال«قسيمة» هي تذكرة الرهان: قائمة الاختيارات التي تبنيها قبل تأكيد الرهان — وهي مختلفة عن الرمز الترويجي الذي يُستخدم عند التسجيل أو في الحساب. للعثور على تذكرة وحالتها افتح سجل الرهانات في حسابك: كل قسيمة تظهر فيها باختياراتها ومبلغها ونتيجتها. أما التحقق من رمز ترويجي فيتم قبل الإيداع: يجب أن يظهر الرمز المقبول والعرض المطابق في حسابك، وإلا فاتصل بالدعم.' },
    { id: 'رفض-الرمز', title: 'إذا رُفض الرمز', body: 'ستة تحققات تحل معظم حالات الرفض: كتابة الرمز بدقة، والأحرف الكبيرة والصغيرة، وعدم وجود مسافات قبله أو بعده، وتوفر العرض في بلدك، وأهلية حسابك (الحساب المُنشأ دون الرمز لا يحصل دائماً على العرض)، والشروط الحالية للعرض التي قد تكون تغيّرت. إذا بقي الرمز مرفوضاً رغم صحته كلها فاتصل بالدعم الرسمي واحتفظ بالرد المكتوب. ولا تستخدم رمزاً ثانياً من مصدر آخر دون التحقق منه: فتراكم رموز غير مؤكدة لا يمنحك أي حق.' },
    { id: 'الخلاصة', title: 'الخلاصة', body: 'نقاط القوة في هذه الصفحات: رموز دقيقة قابلة للنسخ بنقرة واحدة، وملخص صريح لما يُعلن مقابل ما يبقى للتحقق، وأدلة تحقق قبل الإيداع. ومن حدودها: لا ضمان مسبقاً لأي قبول أو شروط، والعروض تتغير دون إشعار. تحقق دائماً من الشروط المعروضة في حسابك، ولا راهن إلا بما يمكنك تحمل خسارته، ولا تشارك إلا إذا كان عمرك 18 عاماً أو أكثر.' },
  ],
}

export default function PromoGuideContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const partner = PARTNERS[bookmaker]
  const copy = COPY[lang]
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const others = (Object.keys(PARTNERS) as Bookmaker[]).filter((item) => item !== bookmaker)
  const guideSections = GUIDE_SECTIONS[lang]
  const toc = guideSections.map((item) => ({ id: item.id, title: item.title }))

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-guide={`${bookmaker}-${lang}`} aria-labelledby={`promo-guide-${bookmaker}-${lang}`} className="relative z-10 mx-auto w-full min-w-0 max-w-4xl overflow-x-clip px-4 py-6 sm:px-6">
      <div className="w-full min-w-0 max-w-full rounded-xl border border-white/10 bg-[#141414] p-4 sm:p-6">
        <h2 id={`promo-guide-${bookmaker}-${lang}`} className="text-lg font-bold text-white sm:text-xl">{partner.name} — {copy.title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.intro}</p>
        <nav aria-label={copy.links} className="mb-4 flex flex-wrap gap-3 text-xs">
          <Link href={`${publicPrefix}/resultats-verifies`} className="text-[#9DB9E0] underline underline-offset-4">{lang === 'en' ? 'Verified results history' : lang === 'ar' ? 'سجل النتائج الموثقة' : 'Historique des résultats vérifiés'}</Link>
          <Link href={`${publicPrefix}/methodologie`} className="text-[#9DB9E0] underline underline-offset-4">{lang === 'en' ? 'Methodology' : lang === 'ar' ? 'المنهجية' : 'Méthodologie'}</Link>
        </nav>
        <nav aria-label={copy.links} className="mt-4 flex flex-wrap gap-2 text-[11px]">
          {toc.map((item) => <a key={item.id} href={'#' + item.id} className="rounded-md border border-white/10 px-2 py-1 text-[#C9CDD2] hover:border-[#63D471]/40">{item.title}</a>)}
        </nav>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-[#191919] p-3">
          <span className="text-xs text-[#A4A4A4]">{copy.code}</span>
          <bdi dir="ltr" className="select-all text-base font-bold text-white">{partner.code}</bdi>
        </div>
        <h3 className="mt-6 text-base font-bold text-white">{copy.stepsTitle}</h3>
        <ol className="mt-3 grid gap-2 text-sm leading-6 text-[#C9CDD2]">
          {copy.steps.map((step, index) => <li key={step} className="flex gap-3"><span className="shrink-0 font-bold text-[#63D471]">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}
        </ol>
        <p className="mt-4 rounded-lg border-s-2 border-[#D7B75A] bg-[#191919] p-3 text-xs leading-5 text-[#C9CDD2]">{copy.warning}</p>
        <nav aria-label={copy.links} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <span className="w-full font-semibold text-white">{copy.links}</span>
          {others.map((item) => <Link key={item} href={`${publicPrefix}${PARTNERS[item].href}`} className="text-[#63D471] underline underline-offset-4">{PARTNERS[item].name} · {PARTNERS[item].code}</Link>)}
        </nav>
        <div className="mt-6 space-y-3">
          {guideSections.map((item) => (
            <section key={item.id} id={item.id} className="scroll-mt-24 border-t border-white/[0.07] pt-3">
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-[#AEB8C4]">{item.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-5 text-xs leading-5 text-[#7A8590]">{copy.responsible}</p>
      </div>
    </section>
  )
}
