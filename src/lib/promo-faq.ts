/**
 * Source unique des FAQ visibles et JSON-LD des pages promotionnelles.
 * Les réponses distinguent les avantages communiqués des conditions propres
 * au compte et au pays, qui doivent être confirmées par chaque opérateur.
 * Aucun minimum de dépôt, plafond, délai ou exigence de mise n'est inventé.
 */
export type PromoBookmakerId = 'linebet' | '1xbet' | 'melbet' | '888starz'
export type PromoLang = 'fr' | 'en' | 'ar'
export type PromoFaqItem = { q: string; a: string }

type PromoFaqByLang = Record<PromoLang, PromoFaqItem[]>

const FAQ: Record<PromoBookmakerId, PromoFaqByLang> = {
  linebet: {
    fr: [
      { q: 'Quel est le code promo Linebet ?', a: 'Le code exact présenté par BTTSPredict est VISION221 (respectez les majuscules).' },
      { q: 'Vous cherchez le code promo Linebet Sénégal ?', a: 'Le code présenté est VISION221 ; la page conserve son URL historique liée au Sénégal, mais la disponibilité réelle du code dépend du pays et du compte ; confirmez son acceptation directement auprès de Linebet avant tout dépôt.' },
      { q: 'Quels avantages sont associés à VISION221 ?', a: 'L’annonce associée à VISION221 comprend un bonus de dépôt jusqu’à 300 % pour l’ouverture du compte, du cashback et des bonus hebdomadaires reconduits chaque semaine. Pour l’activer : cochez « Participer aux offres bonus » à l’inscription, puis vérifiez la fiche exacte affichée par Linebet avant de déposer.' },
      { q: 'Le code VISION221 est-il réservé au Sénégal ?', a: 'Le code est communiqué comme international, mais sa disponibilité dépend du pays et du compte. Vérifiez sa reconnaissance directement auprès de Linebet avant tout dépôt.' },
      { q: 'Comment utiliser le code VISION221 ?', a: 'Copiez VISION221 exactement, tapez-le dans le champ « Code promotionnel » du formulaire d’inscription et cochez « Participer aux offres bonus » : sans cette case, le bonus ne s’active pas. Vérifiez ensuite que l’offre s’affiche sur votre compte avant de déposer.' },
      { q: 'Que faire si Linebet refuse le code ?', a: 'Vérifiez l’orthographe et les majuscules, puis contrôlez l’éligibilité de votre pays et de votre compte auprès de Linebet. Si l’offre reste incertaine, contactez son assistance avant de déposer.' },
      { q: 'Le code VISION221 fonctionne-t-il en Côte d’Ivoire, au Cameroun ou ailleurs ?', a: 'Le code est présenté comme international, dans les pays où Linebet l’accepte. L’éligibilité réelle dépend de votre pays et de votre compte : demandez confirmation à l’assistance Linebet avant de déposer.' },
      { q: 'Le code promo Linebet VISION221 expire-t-il ?', a: 'Aucune date d’expiration n’est confirmée ici. Les offres peuvent évoluer : contrôlez la validité du code et les conditions directement chez Linebet avant tout dépôt.' },
      { q: 'Puis-je utiliser VISION221 sur l’application Linebet ?', a: 'Le site et l’APK sont deux accès distincts au même opérateur. Saisissez VISION221 là où Linebet demande un code promo, puis vérifiez que l’offre correspondante s’affiche avant de déposer.' },
      { q: 'Comment s’inscrire chez Linebet avec le code VISION221 ?', a: 'Ouvrez le formulaire d’inscription depuis le lien officiel Linebet, choisissez votre pays et votre devise, tapez VISION221 dans le champ « Code promotionnel », cochez « Participer aux offres bonus », validez puis confirmez le compte par SMS ou e-mail. Le bonus s’active au dépôt d’ouverture.' },
      { q: 'Comment télécharger l’application Linebet (APK Android) ?', a: 'Le bouton « Télécharger l’APK » de cette page pointe vers le fichier publié par Linebet pour Android. Autorisez l’installation depuis le navigateur, ouvrez l’application puis créez votre compte : le champ « Code promotionnel » y est identique à celui du site.' },
      { q: 'Comment vérifier un coupon Linebet ?', a: 'Connectez-vous à votre compte, ouvrez « Mon compte » puis « Vérifier coupon » (ou l’historique des paris selon la version), et entrez le numéro du coupon pour afficher son statut. La vérification définitive se fait toujours dans votre espace client Linebet.' },
      { q: 'Existe-t-il une liste de codes promo Linebet différents par pays ?', a: 'Non : un seul code est présenté par BTTSPredict, VISION221, communiqué comme international. Seul le plafond du bonus varie selon la devise de votre pays ; l’éligibilité reste à confirmer chez Linebet avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the Linebet promo code?', a: 'The exact code presented by BTTSPredict is VISION221 (case-sensitive). VISION221 is described as an international code, but availability depends on the country and account. Confirm recognition directly with Linebet before depositing.' },
      { q: 'What benefits are associated with VISION221?', a: 'The offer attached to VISION221 advertises a deposit bonus of up to 300% for the account opening, cashback and recurring weekly bonuses. To activate it: tick “Participate in bonus offers” at sign-up, then check the exact page displayed by Linebet before depositing.' },
      { q: 'Is VISION221 only for Senegal?', a: 'The code is described as international, but availability depends on the country and account. Confirm recognition directly with Linebet before depositing.' },
      { q: 'How do I use the VISION221 code?', a: 'Copy VISION221 exactly, review the offer on Linebet and make sure the code and terms are recognised before depositing. BTTSPredict cannot apply a code to your account.' },
      { q: 'What if Linebet rejects the code?', a: 'Check the spelling and capital letters, then confirm your country and account eligibility with Linebet. If the offer is unclear, contact its support before depositing.' },
      { q: 'Does VISION221 work in Côte d’Ivoire, Cameroon or other countries?', a: 'The code is described as international, in countries where Linebet accepts it. Actual eligibility depends on your country and account: ask Linebet support for confirmation before depositing.' },
      { q: 'Does the Linebet promo code VISION221 expire?', a: 'No expiry date is confirmed here. Offers can change: check the code validity and terms directly with Linebet before depositing.' },
      { q: 'Can I use VISION221 in the Linebet app?', a: 'The website and the APK are two separate access routes. Enter VISION221 where Linebet asks for a promo code, then check that the matching offer is displayed before depositing.' },
      { q: 'How do I sign up at Linebet with the VISION221 code?', a: 'Open the sign-up form from the official Linebet link, choose your country and currency, enter VISION221 in the “Promo code” field, tick “Participate in bonus offers”, submit and confirm the account by SMS or email. The bonus activates at the opening deposit.' },
      { q: 'How do I download the Linebet app (Android APK)?', a: 'The “Download the APK” button on this page points to the file published by Linebet for Android. Allow installation from the browser, open the app, then create your account: the “Promo code” field is the same as on the website.' },
      { q: 'How do I check a Linebet coupon?', a: 'Log in to your account, open “My account” then “Check coupon” (or the bet history depending on the version), and enter the coupon number to display its status. The final check always happens in your Linebet account.' },
      { q: 'Is there a list of different Linebet promo codes by country?', a: 'No: a single code is presented by BTTSPredict, VISION221, described as international. Only the bonus cap varies with your country’s currency; eligibility remains to be confirmed with Linebet before depositing.' },
    ],
    ar: [
      { q: 'ما هو رمز Linebet الترويجي؟', a: 'الرمز الدقيق الذي تعرضه BTTSPredict هو VISION221 (مع مراعاة الأحرف الكبيرة).' },
      { q: 'ما المزايا المرتبطة بالرمز VISION221؟', a: 'يُعلن مع الرمز VISION221 مكافأة إيداع تصل إلى 300% عند فتح الحساب مع استرداد نقدي ومكافآت أسبوعية متجددة. للتفعيل: ضع علامة في خانة « المشاركة في عروض المكافآت » عند التسجيل، ثم تحقق من الصفحة الدقيقة المعروضة لدى Linebet قبل الإيداع.' },
      { q: 'هل يقتصر الرمز VISION221 على السنغال؟', a: 'لا. يُعرض VISION221 بوصفه عرضًا دوليًا، لكن Linebet هي التي تحدد التوافر والأهلية لكل بلد وحساب.' },
      { q: 'كيف أستخدم الرمز VISION221؟', a: 'انسخ VISION221 كما هو، وراجع العرض لدى Linebet، وتأكد من قبول الرمز وظهور الشروط قبل أي إيداع. لا تستطيع BTTSPredict تطبيق الرمز على حسابك.' },
      { q: 'ماذا أفعل إذا رفضت Linebet الرمز؟', a: 'تحقق من كتابة الرمز والأحرف الكبيرة، ثم اسأل Linebet عن أهلية بلدك وحسابك. إذا لم تكن الشروط واضحة، فتواصل مع الدعم قبل الإيداع.' },
      { q: 'هل يعمل الرمز VISION221 في كوت ديفوار أو الكاميرون أو بلدان أخرى؟', a: 'يُقدَّم الرمز كعرض دولي في البلدان التي تقبله Linebet. تعتمد الأهلية الفعلية على بلدك وحسابك؛ اطلب التأكيد من دعم Linebet قبل الإيداع.' },
      { q: 'هل تنتهي صلاحية برومو كود Linebet VISION221؟', a: 'لا يوجد تاريخ انتهاء مؤكد هنا. قد تتغير العروض: تحقق من صلاحية الرمز والشروط لدى Linebet مباشرة قبل الإيداع.' },
      { q: 'هل أستخدم VISION221 في تطبيق Linebet؟', a: 'الموقع وملف APK مدخلان منفصلان لنفس المشغّل. أدخل VISION221 حيث تطلب Linebet رمزًا ترويجيًا، ثم تحقق من ظهور العرض المطابق قبل الإيداع.' },
      { q: 'كيف أسجّل في Linebet مع الرمز VISION221؟', a: 'افتح نموذج التسجيل من رابط Linebet الرسمي، واختر بلدك وعملتك، واكتب VISION221 في خانة « الرمز الترويجي »، وضع علامة « المشاركة في عروض المكافآت »، ثم أكّد الحساب بالرسالة القصيرة أو البريد. تُفعّل المكافأة عند إيداع الافتتاح.' },
      { q: 'كيف أنزّل تطبيق Linebet (ملف APK لأندرويد)؟', a: 'زر « تنزيل الـ APK » في هذه الصفحة يشير إلى الملف المنشور من Linebet لأندرويد. اسمح بالتثبيت من المتصفح، وافتح التطبيق، ثم أنشئ حسابك: خانة « الرمز الترويجي » هي نفسها في الموقع.' },
      { q: 'كيف أتحقق من قسيمة Linebet؟', a: 'سجّل الدخول إلى حسابك، وافتح « حسابي » ثم « فحص القسيمة » (أو سجل الرهانات حسب النسخة)، وأدخل رقم القسيمة لعرض حالتها. التحقق النهائي يتم دائمًا داخل حسابك لدى Linebet.' },
      { q: 'هل توجد قائمة برومو كود Linebet مختلفة لكل بلد؟', a: 'لا: رمز واحد فقط يعرضه BTTSPredict وهو VISION221 ويُقدَّم كرمز دولي. السقف فقط يتغير بعملة بلدك؛ تبقى الأهلية للتأكيد لدى Linebet قبل أي إيداع.' },
    ],
  },
  '1xbet': {
    fr: [
      { q: 'Quel est le code promo 1xBet ?', a: 'Le code exact présenté pour 1xBet est vipbtts, en minuscules.' },
      { q: 'Quels avantages comprend l’offre 1xBet ?', a: 'L’annonce associée à vipbtts comprend un bonus de dépôt jusqu’à 300 % pour l’ouverture du compte, du cashback et des bonus hebdomadaires reconduits. Cochez « Participer aux offres bonus » à l’inscription, puis contrôlez les modalités exactes affichées par 1xBet avant de déposer.' },
      { q: 'Le code vipbtts donne-t-il un pari gratuit sans dépôt ?', a: 'Non. Les informations disponibles décrivent un bonus de dépôt, du cashback et des bonus hebdomadaires ; elles ne confirment pas un pari gratuit distinct ou une offre sans dépôt.' },
      { q: 'Comment utiliser vipbtts ?', a: 'Copiez vipbtts en minuscules, collez-le dans le champ « Code promotionnel » à l’inscription et cochez « Participer aux offres bonus ». Le champ peut apparaître à l’inscription ou au dépôt selon le parcours choisi : vérifiez que l’offre correspondante s’affiche avant de déposer.' },
      { q: 'Pourquoi le code 1xBet peut-il être refusé ?', a: 'Une erreur de saisie, l’éligibilité du compte ou les conditions locales peuvent empêcher son application. Vérifiez ces points auprès de 1xBet avant tout dépôt.' },
      { q: 'Le code vipbtts est-il valable dans tous les pays ?', a: 'La disponibilité dépend du pays et du compte. Demandez à 1xBet si le code et l’offre annoncée s’appliquent à votre situation avant de déposer.' },
      { q: 'Le code promo 1xBet expire-t-il ?', a: 'Aucune date d’expiration n’est confirmée ici. Contrôlez la validité de vipbtts et les conditions en vigueur sur 1xBet avant tout dépôt.' },
      { q: 'Où saisir vipbtts lors de l’inscription ?', a: 'Le champ de code promo apparaît selon le parcours affiché par 1xBet, à l’inscription ou au dépôt. Recopiez vipbtts en minuscules, puis vérifiez que l’offre correspondante s’affiche.' },
      { q: 'Comment créer un compte 1xBet avec le code vipbtts ?', a: 'Ouvrez le formulaire d’inscription 1xBet depuis le lien officiel, choisissez le mode « Un clic », « Par téléphone » ou « Par e-mail », sélectionnez pays et devise, tapez vipbtts dans « Code promotionnel », cochez « Participer aux offres bonus », validez puis confirmez le compte par SMS ou e-mail.' },
      { q: 'Comment télécharger l’application 1xBet (APK) ?', a: 'Le bouton « Télécharger l’APK » de cette page renvoie vers le fichier publié par 1xBet pour Android. Autorisez l’installation depuis le navigateur, ouvrez l’application puis créez votre compte : le champ promo y est identique à celui du site.' },
      { q: 'Comment vérifier un coupon 1xBet ?', a: 'Connectez-vous, ouvrez « Mon compte » puis « Vérifier coupon » (ou l’historique des paris selon la version) et entrez le numéro du coupon pour voir son statut et ses sélections. La vérification définitive se fait dans votre espace client 1xBet.' },
      { q: 'Existe-t-il une liste de codes promo 1xBet différents par pays ?', a: 'Non : un seul code est présenté par BTTSPredict pour 1xBet, vipbtts, communiqué comme international. Seul le plafond varie selon la devise du pays ; l’éligibilité réelle se confirme chez 1xBet avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the 1xBet promo code?', a: 'The exact code presented for 1xBet is vipbtts, in lowercase.' },
      { q: 'What does the 1xBet offer include?', a: 'The offer attached to vipbtts advertises a deposit bonus of up to 300% for the account opening, cashback and recurring weekly bonuses. Tick “Participate in bonus offers” at sign-up, then check the exact terms displayed by 1xBet before depositing.' },
      { q: 'Does vipbtts provide a no-deposit free bet?', a: 'No. The available information describes a deposit bonus, cashback and weekly bonuses; it does not confirm a separate free bet or no-deposit offer.' },
      { q: 'How do I use vipbtts?', a: 'Copy vipbtts in lowercase, open 1xBet and follow the instructions shown for the code. Check that the matching offer appears and read its terms before depositing.' },
      { q: 'Why might 1xBet reject the code?', a: 'A typing error, account eligibility or local terms may prevent the code from being applied. Check these points with 1xBet before depositing.' },
      { q: 'Is vipbtts valid in every country?', a: 'Availability depends on the country and account. Ask 1xBet whether the code and the advertised offer apply to your situation before depositing.' },
      { q: 'Does the 1xBet promo code expire?', a: 'No expiry date is confirmed here. Check the validity of vipbtts and the current terms on 1xBet before depositing.' },
      { q: 'Where do I enter vipbtts at sign-up?', a: 'The promo-code field appears where 1xBet displays it, at registration or deposit. Copy vipbtts in lowercase, then check that the matching offer is shown.' },
      { q: 'How do I create a 1xBet account with the vipbtts code?', a: 'Open the 1xBet sign-up form from the official link, choose “One click”, “By phone” or “By email”, pick country and currency, enter vipbtts in “Promo code”, tick “Participate in bonus offers”, submit and confirm the account by SMS or email.' },
      { q: 'How do I download the 1xBet app (APK)?', a: 'The “Download the APK” button on this page points to the file published by 1xBet for Android. Allow installation from the browser, open the app, then create your account: the promo field is the same as on the website.' },
      { q: 'How do I check a 1xBet coupon?', a: 'Log in, open “My account” then “Check coupon” (or the bet history depending on the version) and enter the coupon number to see its status and selections. The final check happens in your 1xBet account.' },
      { q: 'Is there a list of different 1xBet promo codes by country?', a: 'No: a single code is presented by BTTSPredict for 1xBet, vipbtts, described as international. Only the cap varies with the country’s currency; real eligibility is confirmed with 1xBet before depositing.' },
    ],
    ar: [
      { q: 'ما هو رمز 1xBet الترويجي؟', a: 'الرمز الدقيق المعروض لـ 1xBet هو vipbtts بالأحرف الصغيرة.' },
      { q: 'ما الذي يتضمنه عرض 1xBet؟', a: 'يُعلن مع الرمز vipbtts مكافأة إيداع تصل إلى 300% عند فتح الحساب مع استرداد نقدي ومكافآت أسبوعية متجددة. ضع علامة في خانة « المشاركة في عروض المكافآت » عند التسجيل، ثم تحقق من الشروط الدقيقة المعروضة لدى 1xBet قبل الإيداع.' },
      { q: 'هل يمنح الرمز vipbtts رهانًا مجانيًا دون إيداع؟', a: 'لا. المعلومات المتاحة تصف مكافأة إيداع واستردادًا نقديًا ومكافآت أسبوعية؛ ولا تؤكد رهانًا مجانيًا منفصلًا أو عرضًا دون إيداع.' },
      { q: 'كيف أستخدم الرمز vipbtts؟', a: 'انسخ vipbtts بالأحرف الصغيرة، وافتح 1xBet، واتبع التعليمات الظاهرة للرمز. تأكد من ظهور العرض المطابق واقرأ شروطه قبل الإيداع.' },
      { q: 'لماذا قد ترفض 1xBet الرمز؟', a: 'قد يمنع خطأ الكتابة أو أهلية الحساب أو الشروط المحلية تطبيق الرمز. تحقق من هذه الأمور لدى 1xBet قبل الإيداع.' },
      { q: 'هل الرمز vipbtts صالح في كل البلدان؟', a: 'يعتمد التوفر على البلد والحساب. اسأل 1xBet عما إذا كان الرمز والعرض المعلن ينطبقان على وضعك قبل الإيداع.' },
      { q: 'هل تنتهي صلاحية برومو كود 1xBet؟', a: 'لا يوجد تاريخ انتهاء مؤكد هنا. تحقق من صلاحية vipbtts والشروط السارية لدى 1xBet قبل الإيداع.' },
      { q: 'أين أُدخل vipbtts عند التسجيل؟', a: 'يظهر حقل الرمز الترويجي حيث تعرضه 1xBet، عند التسجيل أو الإيداع. انسخ vipbtts بالأحرف الصغيرة، ثم تحقق من ظهور العرض المطابق.' },
      { q: 'كيف أنشئ حساب 1xBet مع الرمز vipbtts؟', a: 'افتح نموذج تسجيل 1xBet من الرابط الرسمي، واختر « بنقرة واحدة » أو « برقم الهاتف » أو « بالبريد الإلكتروني »، ثم البلد والعملة، واكتب vipbtts في « الرمز الترويجي »، وضع علامة « المشاركة في عروض المكافآت »، وأكّد الحساب بالرسالة القصيرة أو البريد.' },
      { q: 'كيف أنزّل تطبيق 1xBet (ملف APK)؟', a: 'زر « تنزيل الـ APK » في هذه الصفحة يشير إلى الملف المنشور من 1xBet لأندرويد. اسمح بالتثبيت من المتصفح، وافتح التطبيق، ثم أنشئ حسابك: خانة الرمز هي نفسها في الموقع.' },
      { q: 'كيف أتحقق من قسيمة 1xBet؟', a: 'سجّل الدخول، وافتح « حسابي » ثم « فحص القسيمة » (أو سجل الرهانات حسب النسخة) وأدخل رقم القسيمة لرؤية حالتها واختياراتها. التحقق النهائي يتم داخل حسابك لدى 1xBet.' },
      { q: 'هل توجد قائمة برومو كود 1xBet مختلفة لكل بلد؟', a: 'لا: رمز واحد فقط يعرضه BTTSPredict لـ 1xBet وهو vipbtts ويُقدَّم كرمز دولي. السقف فقط يتغير بعملة البلد؛ تُؤكَّد الأهلية الفعلية لدى 1xBet قبل أي إيداع.' },
    ],
  },
  melbet: {
    fr: [
      { q: 'Quel est le code promo Melbet ?', a: 'Le code exact présenté pour Melbet est Bttswin, avec un B majuscule.' },
      { q: 'Quels avantages comprend l’offre Bttswin ?', a: 'L’annonce associée à Bttswin comprend un bonus de dépôt jusqu’à 300 % pour l’ouverture du compte, du cashback et des bonus hebdomadaires reconduits. Cochez « Participer aux offres bonus » à l’inscription, puis contrôlez les modalités exactes affichées par Melbet avant de déposer.' },
      { q: 'Bttswin inclut-il un pari gratuit distinct ?', a: 'Aucun pari gratuit distinct ni bonus sans dépôt n’est confirmé ici. Les avantages présentés sont un bonus de dépôt, du cashback et des bonus hebdomadaires.' },
      { q: 'Comment utiliser le code Bttswin ?', a: 'Copiez Bttswin avec son B majuscule, collez-le dans le champ « Code promotionnel » et cochez « Participer aux offres bonus » à l’inscription. Contrôlez que le bonus jusqu’à 300 % s’affiche sur votre solde bonus après le dépôt d’ouverture.' },
      { q: 'Que faire si Bttswin ne fonctionne pas ?', a: 'Vérifiez le B majuscule et l’absence d’espace, puis demandez à Melbet de confirmer l’éligibilité de votre compte et les conditions applicables.' },
      { q: 'Bttswin fonctionne-t-il sur l’application Melbet ?', a: 'Le site et l’application sont deux parcours distincts. Saisissez Bttswin avec son B majuscule là où Melbet demande un code promo, puis vérifiez que l’offre correspondante s’affiche.' },
      { q: 'Le code promo Melbet expire-t-il ?', a: 'Aucune date d’expiration n’est confirmée ici. Vérifiez la validité de Bttswin et les conditions applicables à votre pays et votre compte auprès de Melbet.' },
      { q: 'Puis-je cumuler Bttswin avec le cashback ou les bonus hebdomadaires ?', a: 'Le cumul n’est pas confirmé ici. Avant de déposer, demandez à Melbet si le bonus s’ajoute au cashback et aux bonus hebdomadaires ou s’il les remplace.' },
      { q: 'Comment créer un compte Melbet avec le code Bttswin ?', a: 'Ouvrez le formulaire d’inscription Melbet depuis le lien officiel, choisissez pays et devise, tapez Bttswin (B majuscule) dans « Code promotionnel », cochez « Participer aux offres bonus », validez puis confirmez le compte par SMS ou e-mail. Le bonus annoncé jusqu’à 300 % s’active au dépôt d’ouverture.' },
      { q: 'Comment télécharger l’application Melbet ?', a: 'Le bouton « Télécharger l’APK » de cette page pointe vers le fichier Android publié par Melbet. Autorisez l’installation depuis le navigateur, ouvrez l’application et créez votre compte : saisissez Bttswin avec son B majuscule dans le champ promo, identique à celui du site.' },
      { q: 'Comment vérifier un coupon Melbet ?', a: 'Connectez-vous à votre compte Melbet, ouvrez « Mon compte » puis « Vérifier coupon » (ou l’historique des paris selon la version) et entrez le numéro du coupon pour afficher son statut en temps réel. La vérification finale se fait toujours dans votre espace client.' },
      { q: 'Existe-t-il une liste de codes promo Melbet différents par pays ?', a: 'Non : un seul code est présenté par BTTSPredict, Bttswin, communiqué comme international. Seul le plafond du bonus varie selon la devise locale ; l’éligibilité se confirme chez Melbet avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the Melbet promo code?', a: 'The exact code presented for Melbet is Bttswin, with an initial capital B.' },
      { q: 'What does the Bttswin offer include?', a: 'The offer attached to Bttswin advertises a deposit bonus of up to 300% for the account opening, cashback and recurring weekly bonuses. Tick “Participate in bonus offers” at sign-up, then check the exact terms displayed by Melbet before depositing.' },
      { q: 'Does Bttswin include a separate free bet?', a: 'No separate free bet or no-deposit bonus is confirmed here. The benefits presented are a deposit bonus, cashback and weekly bonuses.' },
      { q: 'How do I use the Bttswin code?', a: 'Copy Bttswin with its initial capital B, review the offer on Melbet and confirm that the code is recognised and the terms suit you before depositing.' },
      { q: 'What if Bttswin does not work?', a: 'Check the capital B and remove any extra spaces, then ask Melbet to confirm your account eligibility and the applicable terms.' },
      { q: 'Does Bttswin work in the Melbet app?', a: 'The website and the app are two separate routes. Enter Bttswin with its capital B where Melbet asks for a promo code, then check that the matching offer is displayed.' },
      { q: 'Does the Melbet promo code expire?', a: 'No expiry date is confirmed here. Check the validity of Bttswin and the terms that apply to your country and account with Melbet.' },
      { q: 'Can I combine Bttswin with cashback or weekly bonuses?', a: 'Stacking is not confirmed here. Before depositing, ask Melbet whether the bonus adds to the cashback and weekly bonuses or replaces them.' },
      { q: 'How do I create a Melbet account with the Bttswin code?', a: 'Open the Melbet sign-up form from the official link, choose country and currency, enter Bttswin (capital B) in “Promo code”, tick “Participate in bonus offers”, submit and confirm the account by SMS or email. The advertised bonus of up to 300% activates at the opening deposit.' },
      { q: 'How do I download the Melbet app?', a: 'The “Download the APK” button on this page points to the Android file published by Melbet. Allow installation from the browser, open the app and create your account: enter Bttswin with its capital B in the promo field, identical to the website’s.' },
      { q: 'How do I check a Melbet coupon?', a: 'Log in to your Melbet account, open “My account” then “Check coupon” (or the bet history depending on the version) and enter the coupon number to display its status in real time. The final check always happens in your player account.' },
      { q: 'Is there a list of different Melbet promo codes by country?', a: 'No: a single code is presented by BTTSPredict, Bttswin, described as international. Only the bonus cap varies with the local currency; eligibility is confirmed with Melbet before depositing.' },
    ],
    ar: [
      { q: 'ما هو رمز Melbet الترويجي؟', a: 'الرمز الدقيق المعروض لـ Melbet هو Bttswin ويبدأ بحرف B كبير.' },
      { q: 'هل يوفر برومو كود MelBet رهانًا مجانيًا؟', a: 'لا يوجد تأكيد على أن برومو كود MelBet Bttswin يمنح رهانًا مجانيًا أو مكافأة دون إيداع. المزايا المعلنة هي مكافأة إيداع بنسبة 300% واسترداد نقدي ومكافآت أسبوعية؛ تحقق من الشروط لدى MelBet قبل الإيداع.' },
      { q: 'ما الذي يتضمنه عرض Bttswin؟', a: 'يُعلن مع الرمز Bttswin مكافأة إيداع تصل إلى 300% عند فتح الحساب مع استرداد نقدي ومكافآت أسبوعية متجددة. ضع علامة في خانة « المشاركة في عروض المكافآت » عند التسجيل، ثم تحقق من الشروط الدقيقة المعروضة لدى Melbet قبل الإيداع.' },
      { q: 'هل يتضمن Bttswin رهانًا مجانيًا منفصلًا؟', a: 'لا يوجد هنا تأكيد لرهان مجاني منفصل أو مكافأة دون إيداع. المزايا المعروضة هي مكافأة إيداع واسترداد نقدي ومكافآت أسبوعية.' },
      { q: 'كيف أستخدم رمز Bttswin؟', a: 'انسخ Bttswin مع كتابة الحرف الأول B كبيرًا، وراجع العرض لدى Melbet، وتأكد من قبول الرمز وملاءمة الشروط لك قبل الإيداع.' },
      { q: 'ماذا أفعل إذا لم يعمل Bttswin؟', a: 'تحقق من الحرف B الكبير واحذف أي مسافات إضافية، ثم اطلب من Melbet تأكيد أهلية حسابك والشروط المطبقة.' },
      { q: 'هل يعمل Bttswin في تطبيق Melbet؟', a: 'الموقع والتطبيق مساران منفصلان. أدخل Bttswin بحرف B كبير حيث تطلب Melbet رمزًا ترويجيًا، ثم تحقق من ظهور العرض المطابق.' },
      { q: 'هل تنتهي صلاحية برومو كود Melbet؟', a: 'لا يوجد تاريخ انتهاء مؤكد هنا. تحقق من صلاحية Bttswin والشروط المنطبقة على بلدك وحسابك لدى Melbet.' },
      { q: 'هل أجمع Bttswin مع الاسترداد النقدي أو المكافآت الأسبوعية؟', a: 'لا يوجد تأكيد للجمع هنا. قبل الإيداع، اسأل Melbet عما إذا كانت المكافأة تُضاف إلى الاسترداد النقدي والمكافآت الأسبوعية أم تحل محلها.' },
      { q: 'كيف أنشئ حساب Melbet مع برومو كود Bttswin؟', a: 'افتح نموذج تسجيل Melbet من الرابط الرسمي، واختر البلد والعملة، واكتب Bttswin (بحرف B كبير) في « الرمز الترويجي »، وضع علامة « المشاركة في عروض المكافآت »، ثم أكّد الحساب بالرسالة القصيرة أو البريد. تُفعّل المكافأة المعلنة حتى 300% عند إيداع الافتتاح.' },
      { q: 'كيف أنزّل تطبيق Melbet؟', a: 'زر « تنزيل الـ APK » في هذه الصفحة يشير إلى ملف أندرويد المنشور من Melbet. اسمح بالتثبيت من المتصفح، وافتح التطبيق وأنشئ حسابك: أدخل Bttswin بحرف B كبير في خانة الرمز، وهي نفسها في الموقع.' },
      { q: 'كيف أتحقق من قسيمة Melbet؟', a: 'سجّل الدخول إلى حساب Melbet، وافتح « حسابي » ثم « فحص القسيمة » (أو سجل الرهانات حسب النسخة) وأدخل رقم القسيمة لعرض حالتها مباشرة. التحقق النهائي يتم دائمًا داخل مساحة عميلك.' },
      { q: 'هل توجد قائمة برومو كود Melbet مختلفة لكل بلد؟', a: 'لا: رمز واحد فقط يعرضه BTTSPredict وهو Bttswin ويُقدَّم كرمز دولي. السقف فقط يتغير بعملة بلدك؛ تُؤكَّد الأهلية لدى Melbet قبل أي إيداع.' },
    ],
  },
  '888starz': {
    fr: [
      { q: 'Quel est le code promo 888Starz ?', a: 'Le code exact présenté pour 888Starz est btts221, en minuscules.' },
      { q: 'Quel bonus 888Starz est associé au code btts221 ?', a: 'L’offre communiquée annonce un bonus de dépôt de 300 %, du cashback et des bonus hebdomadaires. Ces avantages doivent être confirmés dans les conditions affichées par 888Starz pour votre pays et votre compte.' },
      { q: 'Quels avantages comprend l’offre 888Starz ?', a: 'L’annonce associée à btts221 comprend un bonus de dépôt jusqu’à 300 % pour l’ouverture du compte, du cashback et des bonus hebdomadaires reconduits. Cochez « Participer aux offres bonus » à l’inscription, puis contrôlez les modalités exactes affichées par 888Starz avant de déposer.' },
      { q: 'Le code btts221 garantit-il un pari gratuit ?', a: 'Aucun pari gratuit distinct ni bonus sans dépôt n’est confirmé ici. Le pourcentage du bonus ne précise pas à lui seul les plafonds ou les conditions de retrait.' },
      { q: 'Comment vérifier que btts221 est appliqué ?', a: 'Copiez btts221, tapez-le dans le champ « Code promotionnel » et cochez « Participer aux offres bonus » à l’inscription : un clic sur un lien ou un téléchargement ne prouve pas l’activation. Le bonus annoncé jusqu’à 300 % doit apparaître sur votre solde bonus après le dépôt.' },
      { q: 'Que faire si 888Starz ne reconnaît pas btts221 ?', a: 'Vérifiez la saisie exacte et demandez à l’assistance officielle si le code est disponible pour votre pays et votre compte. Ne déposez pas uniquement dans l’espoir de l’activer.' },
      { q: 'Le code btts221 est-il réservé aux nouveaux inscrits ?', a: 'Les informations disponibles ne précisent pas l’éligibilité. Demandez à 888Starz si btts221 s’applique à votre situation avant tout dépôt.' },
      { q: 'Le code promo 888Starz expire-t-il ?', a: 'Aucune date d’expiration n’est confirmée ici. Contrôlez la validité de btts221 et les conditions en vigueur directement chez 888Starz.' },
      { q: 'btts221 fonctionne-t-il sur mobile ?', a: 'Le code s’applique là où 888Starz propose un champ promo, sur site ou sur application. Saisissez btts221 en minuscules et vérifiez que l’offre correspondante s’affiche.' },
      { q: 'Comment créer un compte 888Starz avec le code btts221 ?', a: 'Ouvrez le formulaire d’inscription 888Starz depuis le lien officiel, choisissez pays et devise, tapez btts221 en minuscules dans « Code promotionnel », cochez « Participer aux offres bonus », validez puis confirmez le compte par SMS ou e-mail. Le bonus annoncé de 300 % s’active au dépôt d’ouverture.' },
      { q: 'Comment télécharger l’application 888Starz ?', a: 'Le bouton « Télécharger l’APK » de cette page renvoie vers le fichier Android publié par 888Starz. Autorisez l’installation depuis le navigateur, ouvrez l’application puis créez votre compte : le champ promo y est identique à celui du site.' },
      { q: 'Comment vérifier un coupon 888Starz ?', a: '888Starz propose une section « Vérifier coupon » sur son site officiel, et l’historique des paris dans votre compte. Entrez le numéro du coupon pour afficher son statut et ses sélections ; la vérification définitive se fait dans votre espace client.' },
      { q: 'Existe-t-il une liste de codes promo 888Starz différents par pays ?', a: 'Non : un seul code est présenté par BTTSPredict, btts221, communiqué comme international. Seul le plafond varie selon la devise du pays ; l’éligibilité se confirme chez 888Starz avant tout dépôt.' },
    ],
    en: [
      { q: 'What is the 888Starz promo code?', a: 'The exact code presented for 888Starz is btts221, in lowercase.' },
      { q: 'What is the 888Starz bonus code?', a: 'The code presented for the advertised 888Starz bonus is btts221, and the offer is described as a 300% deposit bonus, cashback and weekly bonuses; check the current terms and account eligibility with 888Starz.' },
      { q: 'What does the 888Starz offer include?', a: 'The offer attached to btts221 advertises a deposit bonus of up to 300% for the account opening, cashback and recurring weekly bonuses. Tick “Participate in bonus offers” at sign-up, then check the exact terms displayed by 888Starz before depositing.' },
      { q: 'Does btts221 guarantee a free bet?', a: 'No separate free bet or no-deposit bonus is confirmed here. The bonus percentage alone does not specify caps or withdrawal terms.' },
      { q: 'How can I check whether btts221 was applied?', a: 'Copy btts221, open the official 888Starz interface and check whether a promo-code field or matching offer is displayed. Clicking a link or downloading an app does not prove activation.' },
      { q: 'What if 888Starz does not recognise btts221?', a: 'Check the exact spelling and ask official support whether the code is available for your country and account. Do not deposit solely in the hope of activating it.' },
      { q: 'Is btts221 reserved for new customers?', a: 'The available information does not state eligibility. Ask 888Starz whether btts221 applies to your situation before depositing.' },
      { q: 'Does the 888Starz promo code expire?', a: 'No expiry date is confirmed here. Check the validity of btts221 and the current terms directly with 888Starz.' },
      { q: 'Does btts221 work on mobile?', a: 'The code applies wherever 888Starz shows a promo field, on site or app. Enter btts221 in lowercase and check that the matching offer is displayed.' },
      { q: 'How do I create a 888Starz account with the btts221 code?', a: 'Open the 888Starz sign-up form from the official link, choose country and currency, enter btts221 in lowercase in “Promo code”, tick “Participate in bonus offers”, submit and confirm the account by SMS or email. The advertised 300% bonus activates at the opening deposit.' },
      { q: 'How do I download the 888Starz app?', a: 'The “Download the APK” button on this page points to the Android file published by 888Starz. Allow installation from the browser, open the app, then create your account: the promo field is the same as on the website.' },
      { q: 'How do I check a 888Starz coupon?', a: '888Starz provides a “Check coupon” section on its official site, plus the bet history in your account. Enter the coupon number to display its status and selections; the final check happens in your player account.' },
      { q: 'Is there a list of different 888Starz promo codes by country?', a: 'No: a single code is presented by BTTSPredict, btts221, described as international. Only the cap varies with the country’s currency; eligibility is confirmed with 888Starz before depositing.' },
    ],
    ar: [
      { q: 'ما هو الرمز الترويجي لـ 888Starz؟', a: 'الرمز الدقيق المعروض لـ 888Starz هو btts221 بالأحرف الصغيرة.' },
      { q: 'ما المزايا التي يتضمنها عرض 888Starz؟', a: 'يُعلن مع الرمز btts221 مكافأة إيداع تصل إلى 300% عند فتح الحساب مع استرداد نقدي ومكافآت أسبوعية متجددة. ضع علامة في خانة « المشاركة في عروض المكافآت » عند التسجيل، ثم تحقق من الشروط الدقيقة المعروضة لدى 888Starz قبل الإيداع.' },
      { q: 'هل يضمن الرمز btts221 رهانًا مجانيًا؟', a: 'لا يوجد هنا تأكيد لرهان مجاني منفصل أو مكافأة دون إيداع. نسبة المكافأة وحدها لا تحدد السقف أو شروط السحب.' },
      { q: 'كيف أتحقق من تطبيق الرمز btts221؟', a: 'انسخ btts221 وافتح واجهة 888Starz الرسمية، ثم تحقق من ظهور حقل للرمز أو عرض مطابق. فتح الرابط أو تنزيل التطبيق لا يثبت تفعيل الرمز.' },
      { q: 'ماذا أفعل إذا لم يتعرف 888Starz على btts221؟', a: 'تحقق من كتابة الرمز بدقة، واسأل الدعم الرسمي عما إذا كان متاحًا لبلدك وحسابك. لا تودع المال لمجرد الأمل في تفعيله.' },
      { q: 'هل الرمز btts221 مخصص للعملاء الجدد فقط؟', a: 'المعلومات المتاحة لا تحدد الأهلية. اسأل 888Starz عما إذا كان btts221 ينطبق على وضعك قبل الإيداع.' },
      { q: 'هل تنتهي صلاحية برومو كود 888Starz؟', a: 'لا يوجد تاريخ انتهاء مؤكد هنا. تحقق من صلاحية btts221 والشروط السارية لدى 888Starz مباشرة.' },
      { q: 'هل يعمل btts221 على الهاتف؟', a: 'ينطبق الرمز حيث تعرض 888Starz خانة للرمز، على الموقع أو التطبيق. أدخل btts221 بالأحرف الصغيرة وتحقق من ظهور العرض المطابق.' },
      { q: 'كيف أنشئ حساب 888Starz مع الرمز btts221؟', a: 'افتح نموذج تسجيل 888Starz من الرابط الرسمي، واختر البلد والعملة، واكتب btts221 بالأحرف الصغيرة في « الرمز الترويجي »، وضع علامة « المشاركة في عروض المكافآت »، ثم أكّد الحساب بالرسالة القصيرة أو البريد. تُفعّل المكافأة المعلنة 300% عند إيداع الافتتاح.' },
      { q: 'كيف أنزّل تطبيق 888Starz؟', a: 'زر « تنزيل الـ APK » في هذه الصفحة يشير إلى ملف أندرويد المنشور من 888Starz. اسمح بالتثبيت من المتصفح، وافتح التطبيق، ثم أنشئ حسابك: خانة الرمز هي نفسها في الموقع.' },
      { q: 'كيف أتحقق من قسيمة 888Starz؟', a: 'يوفر 888Starz قسم « فحص القسيمة » على موقعه الرسمي، وسجل الرهانات داخل حسابك. أدخل رقم القسيمة لعرض حالتها واختياراتها؛ التحقق النهائي يتم في مساحة عميلك.' },
      { q: 'هل توجد قائمة برومو كود 888Starz مختلفة لكل بلد؟', a: 'لا: رمز واحد فقط يعرضه BTTSPredict وهو btts221 ويُقدَّم كرمز دولي. السقف فقط يتغير بعملة البلد؛ تُؤكَّد الأهلية لدى 888Starz قبل أي إيداع.' },
    ],
  },
}

export function getPromoFaq(bookmaker: PromoBookmakerId, lang: PromoLang): PromoFaqItem[] {
  return FAQ[bookmaker][lang]
}

/** JSON-LD FAQPage object aligned with visible FAQ. */
export function buildPromoFaqJsonLd(bookmaker: PromoBookmakerId, lang: PromoLang) {
  const items = getPromoFaq(bookmaker, lang)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}
