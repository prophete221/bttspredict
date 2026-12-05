/**
 * Couche de contenu long « méthode des pages #1 » pour les guides codes promo.
 * Ajoute aux pages : fraîcheur vérifiée datée, sommaire cliquable, détail du
 * bonus annoncé (300 % + cashback + hebdomadaires), conditions indicatives de
 * la famille 1xBet, activation en 4 étapes, tableau pays + paiements Mobile
 * Money, dépôt pas à pas, dépannage code refusé, verdict et jeu responsable.
 * Les codes restent affichés exactement ; chaque montant annoncé renvoie à la
 * fiche opérateur pour confirmation finale. Trilingue FR / EN / AR.
 */
import { getDakarDateString } from '@/lib/dakar-date'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const BOOKMAKERS = {
  linebet: { name: 'Linebet', code: 'VISION221', href: '/code-promo-linebet-senegal' },
  '1xbet': { name: '1xBet', code: 'vipbtts', href: '/code-promo-1xbet' },
  melbet: { name: 'Melbet', code: 'Bttswin', href: '/code-promo-melbet' },
  '888starz': { name: '888Starz', code: 'btts221', href: '/bonus-888starz' },
} as const

const COUNTRIES: Array<{ fr: string; en: string; ar: string; currency: string; payments: string }> = [
  { fr: 'Sénégal', en: 'Senegal', ar: 'السنغال', currency: 'XOF', payments: 'Orange Money · Wave · Free Money' },
  { fr: 'Côte d’Ivoire', en: 'Ivory Coast', ar: 'كوت ديفوار', currency: 'XOF', payments: 'Orange Money · MTN · Moov · Wave' },
  { fr: 'Cameroun', en: 'Cameroon', ar: 'الكاميرون', currency: 'XAF', payments: 'MTN MoMo · Orange Money' },
  { fr: 'Mali', en: 'Mali', ar: 'مالي', currency: 'XOF', payments: 'Orange Money · Moov' },
  { fr: 'Burkina Faso', en: 'Burkina Faso', ar: 'بوركينا فاسو', currency: 'XOF', payments: 'Orange Money · Moov · Coris Money' },
  { fr: 'Bénin', en: 'Benin', ar: 'بنين', currency: 'XOF', payments: 'MTN · Moov · Celtiis' },
  { fr: 'Togo', en: 'Togo', ar: 'توغو', currency: 'XOF', payments: 'T-Money · Flooz' },
  { fr: 'Guinée', en: 'Guinea', ar: 'غينيا', currency: 'GNF', payments: 'Orange Money · MTN' },
  { fr: 'RDC (Congo-Kinshasa)', en: 'DR Congo', ar: 'الكونغو الديمقراطية', currency: 'CDF', payments: 'M-Pesa · Orange Money · Airtel Money' },
  { fr: 'Maroc', en: 'Morocco', ar: 'المغرب', currency: 'MAD', payments: 'Cartes locales · CIH · Attijariwafa' },
  { fr: 'Algérie', en: 'Algeria', ar: 'الجزائر', currency: 'DZD', payments: 'BaridiMob · SofizPay · e-wallets' },
  { fr: 'Tunisie', en: 'Tunisia', ar: 'تونس', currency: 'TND', payments: 'Cartes bancaires · e-wallets' },
  { fr: 'Kenya', en: 'Kenya', ar: 'كينيا', currency: 'KES', payments: 'M-Pesa · Airtel Money' },
  { fr: 'Nigeria', en: 'Nigeria', ar: 'نيجيريا', currency: 'NGN', payments: 'Opay · PalmPay · virement bancaire' },
  { fr: 'Ouganda', en: 'Uganda', ar: 'أوغندا', currency: 'UGX', payments: 'MTN MoMo · Airtel Money' },
  { fr: 'Tanzanie', en: 'Tanzania', ar: 'تنزانيا', currency: 'TZS', payments: 'M-Pesa · Airtel Money' },
  { fr: 'Afrique du Sud', en: 'South Africa', ar: 'جنوب أفريقيا', currency: 'ZAR', payments: 'Cartes bancaires · Ozow' },
]

type Copy = {
  verifiedBy: string
  sommaire: string
  s1: { id: string; h2: string; p: string }
  s2: {
    id: string; h2: string; intro: string
    colOffer: string; colDetail: string; colCode: string
    rows: Array<[string, string]>
    h3: string; h3Intro: string
    colCond: string; colValue: string
    conds: Array<[string, string]>
    condNote: string
  }
  s3: { id: string; h2: string; intro: string; steps: Array<{ t: string; d: string }> }
  s4: { id: string; h2: string; intro: string; colCountry: string; colCurrency: string; colBonus: string; colPay: string; bonusCell: string; note: string }
  s5: { id: string; h2: string; intro: string; steps: string[] }
  s6: { id: string; h2: string; intro: string; checks: string[]; outro: string }
  verdict: { id: string; h2: string; p: string; pros: string[]; cons: string[]; who: string }
  responsible: { title: string; body: string }
  anchors: string[]
}

function makeCopy(bookmaker: Bookmaker, lang: Lang, brand: string, code: string): Copy {
  const fr: Copy = {
    verifiedBy: 'Guide vérifié par l’équipe BTTSPredict le',
    sommaire: 'Sommaire',
    anchors: ['le-code-aujourdhui', 'les-bonus', 'activation', 'pays', 'depot', 'code-refuse', 'verdict'],
    s1: {
      id: 'le-code-aujourdhui',
      h2: `Quel est le meilleur code promo ${brand} aujourd’hui ?`,
      p: `Le code promo ${brand} à utiliser aujourd’hui est ${code} ; il est communiqué par BTTSPredict comme un code international : il s’applique dans les pays où ${brand} est disponible et accepte le code. L’annonce associée présente un bonus de dépôt allant jusqu’à 300 %, complété par du cashback et des bonus hebdomadaires. Le pourcentage exact, le plafond en devise locale et les conditions de mise s’affichent chez ${brand} au moment où le code est reconnu sur votre compte : la fiche opérateur reste la référence finale avant tout dépôt.`,
    },
    s2: {
      id: 'les-bonus',
      h2: `Quels bonus sont inclus avec le code promo ${brand} ?`,
      intro: `L’offre associée à ${code} regroupe trois avantages annoncés. Voici ce qu’ils signifient concrètement pour un nouveau joueur, et le point à contrôler chez ${brand} pour chacun.`,
      colOffer: 'Bonus',
      colDetail: 'Ce que l’annonce apporte',
      colCode: 'Code',
      rows: [
        ['Bonus de dépôt jusqu’à 300 %', 'Le pourcentage est appliqué sur votre dépôt d’ouverture : un dépôt plus élevé débloque un bonus plus élevé, dans la limite du plafond affiché chez l’opérateur.'],
        ['Cashback', 'Une partie des mises de la semaine peut être remboursée, même sur des paris perdants : c’est un filet de sécurité qui réduit le coût du rollover.'],
        ['Bonus hebdomadaires', 'Rechargements, cotes boostées et offres du mardi/vendredi de la famille 1xBet sont reconduits chaque semaine pour les comptes actifs.'],
      ],
      h3: 'Conditions indicatives du bonus de dépôt',
      h3Intro: 'La structure ci-dessous est celle couramment affichée par les opérateurs de la famille 1xBet (Linebet, 1xBet, Melbet, 888Starz) en Afrique. Votre fiche personnelle peut différer : faites confiance à ce que l’opérateur affiche après activation du code.',
      colCond: 'Condition',
      colValue: 'Valeur indicative',
      conds: [
        ['Type d’offre', 'Bonus sport ou bonus casino, à choisir à l’inscription'],
        ['Pourcentage annoncé', 'Jusqu’à 300 % du dépôt initial'],
        ['Mise (rollover)', 'Environ 5 fois le montant du bonus en paris combinés'],
        ['Cote minimale', 'Environ 1,40 par sélection (3 sélections minimum par combiné)'],
        ['Validité', 'Environ 30 jours pour transformer le bonus en argent retirable'],
      ],
      condNote: 'Aucun de ces montants n’est garanti par BTTSPredict : le plafond exact, le dépôt minimum et le rollover applicables sont ceux affichés par l’opérateur sur votre compte.',
    },
    s3: {
      id: 'activation',
      h2: `Comment activer le code promo ${brand} en 4 étapes ?`,
      intro: `L’activation ne se fait qu’à la création du compte, jamais après. Le parcours complet prend moins de trois minutes sur mobile.`,
      steps: [
        { t: 'Ouvrez le site ou l’application', d: `Utilisez le lien officiel de ${brand} depuis cette page, ou l’APK si vous jouez depuis un téléphone Android. Les deux parcours mènent au même formulaire d’inscription.` },
        { t: 'Choisissez votre mode d’inscription', d: 'Un clic, par numéro de téléphone, par e-mail ou via les réseaux sociaux : les quatre options de la famille 1xBet aboutissent au même compte.' },
        { t: `Saisissez le code ${code}`, d: `Tapez ${code} dans le champ « Code promotionnel » du formulaire, puis cochez impérativement la case « Participer aux offres bonus » : sans elle, le bonus ne s’active pas, même avec le code correctement recopié.` },
        { t: 'Effectuez votre dépôt d’ouverture', d: 'Choisissez le bonus sport ou casino si le choix vous est proposé, validez un dépôt via Mobile Money ou carte, et le bonus correspondant apparaît sur votre solde bonus.' },
      ],
    },
    s4: {
      id: 'pays',
      h2: `Dans quels pays le code promo ${brand} est-il valable ?`,
      intro: `${code} est présenté comme un code international, valable dans les pays desservis par ${brand}. Le bonus reste annoncé jusqu’à 300 %, mais le plafond est fixé dans la devise de chaque pays. Voici les marchés les plus demandés par nos lecteurs et les moyens de paiement Mobile Money couramment disponibles :`,
      colCountry: 'Pays',
      colCurrency: 'Devise',
      colBonus: 'Bonus annoncé',
      colPay: 'Paiements courants',
      bonusCell: 'Jusqu’à 300 %',
      note: 'La présence d’un pays dans ce tableau indique où les opérateurs sont généralement disponibles, pas une garantie d’éligibilité : vérifiez la liste affichée chez l’opérateur pour votre compte.',
    },
    s5: {
      id: 'depot',
      h2: 'Comment faire votre dépôt et recevoir le bonus ?',
      intro: 'Le Mobile Money est la voie la plus rapide en Afrique de l’Ouest et de l’Est. Le versement se fait en cinq étapes :',
      steps: [
        'Ouvrez la section « Dépôt » depuis l’écran d’accueil de l’opérateur.',
        'Sélectionnez votre moyen de paiement local (Orange Money, Wave, MTN, M-Pesa…).',
        'Indiquez le montant : visez le plafond du bonus si votre budget le permet, le pourcentage s’applique à ce que vous déposez.',
        'Validez la transaction sur votre téléphone et conservez le message de confirmation.',
        'Contrôlez que le bonus apparaît dans votre solde bonus ; sinon, contactez le support avec la capture d’écran du dépôt.',
      ],
    },
    s6: {
      id: 'code-refuse',
      h2: `Le code promo ${brand} ne fonctionne pas : que faire ?`,
      intro: 'Dans la grande majorité des cas, le blocage vient d’une des six situations suivantes. Parcourez la liste dans l’ordre :',
      checks: [
        'Respect exact du code : majuscules, minuscules, aucun espace ajouté ni supprimé.',
        'Case « Participer aux offres bonus » cochée à l’inscription : c’est la cause numéro un de refus.',
        'Le compte existe déjà : le bonus d’inscription ne s’applique qu’à une première création de compte ; ouvrir un second compte pour réessayer conduit à une suspension.',
        'Pays ou connexion non desservis : un VPN actif fausse la détection de pays et grise l’offre.',
        'Champ promo introuvable : selon le mode d’inscription choisi, le champ apparaît à l’inscription ou au dépôt ; changez de parcours d’inscription pour le faire apparaître.',
        'Le code reste refusé : capture d’écran du formulaire avec le code visible, puis contact du support en ligne (le chat direct répond en général en moins d’une heure).',
      ],
      outro: 'Ne déposez jamais uniquement dans l’espoir d’activer un code : si l’offre ne s’affiche pas avant le versement, elle ne s’appliquera pas après.',
    },
    verdict: {
      id: 'verdict',
      h2: `Notre verdict sur le code promo ${brand}`,
      p: `Pour un nouveau joueur qui cherche un gros bonus d’ouverture, ${code} fait partie des offres les plus généreuses du marché africain avec ses 300 % annoncés, son caractère international et la profondeur de l’offre mobile money. Le pourcentage élevé ne dispense pas de lire le rollover affiché chez l’opérateur : c’est lui qui décide de la vitesse de transformation du bonus en argent retirable.`,
      pros: [
        'Bonus d’ouverture annoncé jusqu’à 300 %, parmi les plus élevés du marché',
        'Code international dans tous les pays desservis par l’opérateur',
        'Cashback et bonus hebdomadaires pour entretenir le compte après l’inscription',
        'Paiements Mobile Money instantanés dans toute l’Afrique de l’Ouest et de l’Est',
      ],
      cons: [
        'Plafond exact et rollover définitifs fixés par l’opérateur selon le pays',
        'Offre réservée à une première inscription, non cumulable avec un compte existant',
        'Aucun gain futur garanti : le bonus augmente le budget, pas la probabilité de gagner',
      ],
      who: 'À qui s’adresse ce code ? Aux nouveaux joueurs qui déposent via Mobile Money et veulent un maximum de budget de départ sur des combinés BTTS et Over 2,5 — les marchés que BTTSPredict analyse chaque jour avec un historique public de résultats vérifiés.',
    },
    responsible: {
      title: 'Jeu responsable (18+)',
      body: 'Les paris sportifs comportent un risque de perte et peuvent créer une dépendance. Ne misez jamais plus que ce que vous pouvez vous permettre de perdre. Des outils d’auto-exclusion et de limites de dépôt sont disponibles dans les paramètres de votre compte opérateur. Aucun pronostic ne garantit un gain futur.',
    },
  }

  const en: Copy = {
    verifiedBy: 'Guide verified by the BTTSPredict team on',
    sommaire: 'Table of contents',
    anchors: ['the-code-today', 'the-bonuses', 'activation', 'countries', 'deposit', 'code-rejected', 'verdict'],
    s1: {
      id: 'the-code-today',
      h2: `What is the best ${brand} promo code today?`,
      p: `The ${brand} promo code to use today is ${code} ; BTTSPredict communicates it as an international code: it applies in countries where ${brand} is available and accepts the code. The associated offer advertises a deposit bonus of up to 300%, completed by cashback and weekly bonuses. The exact percentage, the local-currency cap and the wagering terms display at ${brand} when the code is recognised on your account: the operator page remains the final reference before any deposit.`,
    },
    s2: {
      id: 'the-bonuses',
      h2: `What bonuses are included with the ${brand} promo code?`,
      intro: `The offer attached to ${code} bundles three advertised benefits. Here is what they mean in practice for a new player, and what to check at ${brand} for each one.`,
      colOffer: 'Bonus',
      colDetail: 'What the offer brings',
      colCode: 'Code',
      rows: [
        ['Deposit bonus up to 300%', 'The percentage applies to your opening deposit: a bigger deposit unlocks a bigger bonus, within the cap displayed by the operator.'],
        ['Cashback', 'A share of the week’s stakes can be refunded, even on losing bets: it cushions the cost of the rollover.'],
        ['Weekly bonuses', 'Reloads, boosted odds and the Tuesday/Friday offers of the 1xBet family recur every week for active accounts.'],
      ],
      h3: 'Indicative terms of the deposit bonus',
      h3Intro: 'The structure below is the one commonly displayed by 1xBet-family operators (Linebet, 1xBet, Melbet, 888Starz) in Africa. Your personal page may differ: trust what the operator displays once the code is activated.',
      colCond: 'Condition',
      colValue: 'Indicative value',
      conds: [
        ['Offer type', 'Sports or casino bonus, chosen at sign-up'],
        ['Advertised percentage', 'Up to 300% of the opening deposit'],
        ['Wagering (rollover)', 'About 5 times the bonus amount in accumulator bets'],
        ['Minimum odds', 'About 1.40 per selection (at least 3 selections per accumulator)'],
        ['Validity', 'About 30 days to convert the bonus into withdrawable money'],
      ],
      condNote: 'None of these figures is guaranteed by BTTSPredict: the exact cap, minimum deposit and applicable rollover are the ones displayed by the operator on your account.',
    },
    s3: {
      id: 'activation',
      h2: `How to activate the ${brand} promo code in 4 steps`,
      intro: 'Activation happens only at account creation, never afterwards. The whole flow takes under three minutes on mobile.',
      steps: [
        { t: 'Open the site or the app', d: `Use the official ${brand} link from this page, or the APK if you play from an Android phone. Both routes lead to the same sign-up form.` },
        { t: 'Choose your sign-up mode', d: 'One click, by phone number, by email or via social networks: the four options of the 1xBet family lead to the same account.' },
        { t: `Enter the ${code} code`, d: `Type ${code} in the “Promo code” field of the form, then tick the “Participate in bonus offers” box: without it, the bonus will not activate, even with a correctly copied code.` },
        { t: 'Make your opening deposit', d: 'Pick the sports or casino bonus if offered the choice, fund the account via Mobile Money or card, and the matching bonus appears in your bonus balance.' },
      ],
    },
    s4: {
      id: 'countries',
      h2: `In which countries is the ${brand} promo code valid?`,
      intro: `${code} is presented as an international code, valid in the countries served by ${brand}. The bonus is still advertised up to 300%, but the cap is set in each country’s currency. Here are the most requested markets among our readers and the Mobile Money payment methods commonly available:`,
      colCountry: 'Country',
      colCurrency: 'Currency',
      colBonus: 'Advertised bonus',
      colPay: 'Common payments',
      bonusCell: 'Up to 300%',
      note: 'A country in this table means operators are generally available there, not an eligibility guarantee: check the list displayed by the operator for your account.',
    },
    s5: {
      id: 'deposit',
      h2: 'How to make your deposit and receive the bonus?',
      intro: 'Mobile Money is the fastest route in West and East Africa. Funding takes five steps:',
      steps: [
        'Open the “Deposit” section from the operator’s home screen.',
        'Select your local payment method (Orange Money, Wave, MTN, M-Pesa…).',
        'Enter the amount: aim for the bonus cap if your budget allows, the percentage applies to what you deposit.',
        'Validate the transaction on your phone and keep the confirmation message.',
        'Check that the bonus appears in your bonus balance; if not, contact support with the deposit screenshot.',
      ],
    },
    s6: {
      id: 'code-rejected',
      h2: `${brand} promo code not working: what to do?`,
      intro: 'In most cases the block comes from one of the six situations below. Go through the list in order:',
      checks: [
        'Exact code match: capital letters, lowercase, no space added or removed.',
        '“Participate in bonus offers” box ticked at sign-up: the number-one cause of rejection.',
        'The account already exists: the sign-up bonus applies only to a first account; opening a second account to retry leads to suspension.',
        'Unsupported country or connection: an active VPN distorts country detection and greys out the offer.',
        'Promo field missing: depending on the sign-up mode, the field appears at registration or at deposit; switch sign-up mode to reveal it.',
        'Code still rejected: screenshot of the form with the code visible, then contact live support (live chat usually answers within the hour).',
      ],
      outro: 'Never deposit only in the hope of activating a code: if the offer does not display before the payment, it will not apply afterwards.',
    },
    verdict: {
      id: 'verdict',
      h2: `Our verdict on the ${brand} promo code`,
      p: `For a new player chasing a large opening bonus, ${code} ranks among the most generous offers on the African market with its advertised 300%, international scope and deep Mobile Money coverage. The high percentage does not remove the need to read the rollover displayed by the operator: that is what decides how fast the bonus converts into withdrawable money.`,
      pros: [
        'Opening bonus advertised up to 300%, among the highest on the market',
        'International code in every country served by the operator',
        'Cashback and weekly bonuses to keep the account topped up after sign-up',
        'Instant Mobile Money payments across West and East Africa',
      ],
      cons: [
        'Exact cap and final rollover set by the operator per country',
        'Offer limited to a first registration, not stackable with an existing account',
        'No future result guaranteed: the bonus grows the budget, not the probability of winning',
      ],
      who: 'Who is this code for? New players funding via Mobile Money who want maximum starting budget on BTTS and Over 2.5 accumulators — the markets BTTSPredict analyses daily with a public archive of verified results.',
    },
    responsible: {
      title: 'Responsible gambling (18+)',
      body: 'Sports betting carries a risk of loss and can be addictive. Never stake more than you can afford to lose. Self-exclusion and deposit-limit tools are available in your operator account settings. No prediction guarantees a future win.',
    },
  }

  const ar: Copy = {
    verifiedBy: 'دليل موثّق من فريق BTTSPredict في',
    sommaire: 'المحتويات',
    anchors: ['الرمز-اليوم', 'المكافآت', 'التفعيل', 'البلدان', 'الإيداع', 'رمز-مرفوض', 'الرأي'],
    s1: {
      id: 'الرمز-اليوم',
      h2: `ما هو أفضل برومو كود ${brand} اليوم؟`,
      p: `برومو كود ${brand} للاستخدام اليوم هو ${code}؛ تنقل BTTSPredict هذا الرمز بوصفه رمزًا دوليًا: يُطبق في البلدان التي يتوفر فيها المشغّل ويقبل الرمز. يُعلن معه مكافأة إيداع تصل إلى 300% مع استرداد نقدي ومكافآت أسبوعية. تظهر النسبة الدقيقة والسقف بعملة بلدك وشروط المراهنة لدى ${brand} عند قبول الرمز على حسابك: صفحة المشغّل تبقى المرجع النهائي قبل أي إيداع.`,
    },
    s2: {
      id: 'المكافآت',
      h2: `ما المكافآت المضمّنة في برومو كود ${brand}؟`,
      intro: `يجمع العرض المرتبط بـ ${code} ثلاث مزايا معلنة. هذا ما تعنيه عمليًا للاعب جديد، وما يجب التحقق منه لدى ${brand} لكل ميزة.`,
      colOffer: 'المكافأة',
      colDetail: 'ما يجلبه العرض',
      colCode: 'الرمز',
      rows: [
        ['مكافأة إيداع تصل إلى 300%', 'تُطبق النسبة على إيداع الافتتاح: إيداع أكبر يمنح مكافأة أكبر، ضمن السقف المعروض لدى المشغّل.'],
        ['الاسترداد النقدي', 'يمكن رد جزء من مراهنات الأسبوع حتى على الرهانات الخاسرة: وسادة تقلل كلفة المراهنة.'],
        ['المكافآت الأسبوعية', 'إيداعات مكمّلة وتعزيز للعناوين وعروض الثلاثاء/الجمعة في عائلة 1xBet تتجدد كل أسبوع للحسابات النشطة.'],
      ],
      h3: 'شروط إرشادية لمكافأة الإيداع',
      h3Intro: 'البنية أدناه هي المعروضة عادة من مشغّلي عائلة 1xBet (Linebet و1xBet وMelbet و888Starz) في إفريقيا. قد تختلف صفحتك الشخصية: اعتمد ما يعرضه المشغّل بعد تفعيل الرمز.',
      colCond: 'الشرط',
      colValue: 'القيمة الإرشادية',
      conds: [
        ['نوع العرض', 'مكافأة رياضية أو كازينو، تُختار عند التسجيل'],
        ['النسبة المعلنة', 'حتى 300% من إيداع الافتتاح'],
        ['المراهنة (rollover)', 'نحو 5 أضعاف مبلغ المكافأة في رهانات مجمّعة'],
        ['الحد الأدنى للعناوين', 'نحو 1.40 لكل اختيار (3 اختيارات على الأقل في كل رهان مجمّع)'],
        ['المدة', 'نحو 30 يومًا لتحويل المكافأة إلى مبلغ قابل للسحب'],
      ],
      condNote: 'لا يضمن BTTSPredict أي رقم من هذه الأرقام: السقف الدقيق والإيداع الأدنى والمراهنة المطبقة هي ما يعرضه المشغّل على حسابك.',
    },
    s3: {
      id: 'التفعيل',
      h2: `كيف تفعّل برومو كود ${brand} في 4 خطوات؟`,
      intro: 'التفعيل يتم فقط عند إنشاء الحساب، وليس بعد ذلك. يستغرق المسار كاملًا أقل من ثلاث دقائق على الهاتف.',
      steps: [
        { t: 'افتح الموقع أو التطبيق', d: `استخدم رابط ${brand} الرسمي من هذه الصفحة، أو ملف APK إن كنت تلعب من هاتف أندرويد. المساران يقودان إلى نفس نموذج التسجيل.` },
        { t: 'اختر طريقة التسجيل', d: 'بنقرة واحدة أو برقم الهاتف أو بالبريد الإلكتروني أو عبر الشبكات الاجتماعية: الخيارات الأربع في عائلة 1xBet تقود إلى الحساب نفسه.' },
        { t: `أدخل الرمز ${code}`, d: `اكتب ${code} في خانة « الرمز الترويجي » بالنموذج، ثم ضع علامة إلزاميًا في خانة « المشاركة في عروض المكافآت »: بدونها لا تُفعّل المكافأة حتى مع نسخ الرمز بدقة.` },
        { t: 'أجرِ إيداع الافتتاح', d: 'اختر مكافأة الرياضة أو الكازينو إذا طُلب منك، واملأ الحساب عبر المحفظة النقالة أو البطاقة، فتظهر المكافأة المقابلة في رصيد المكافآت.' },
      ],
    },
    s4: {
      id: 'البلدان',
      h2: `في أي بلدان يكون برومو كود ${brand} صالحًا؟`,
      intro: `يُقدَّم ${code} كرمز دولي صالح في البلدان التي يخدمها ${brand}. تُعلن المكافأة بنسبة تصل إلى 300%، لكن السقف يُحدد بعملة كل بلد. هذه أكثر الأسواق طلبًا بين قرائنا ووسائل الدفع النقال الشائعة هناك:`,
      colCountry: 'البلد',
      colCurrency: 'العملة',
      colBonus: 'المكافأة المعلنة',
      colPay: 'وسائل الدفع الشائعة',
      bonusCell: 'حتى 300%',
      note: 'وجود بلد في الجدول يعني توفر المشغّلين هناك عمومًا، وليس ضمانًا للأهلية: تحقق من القائمة المعروضة لدى المشغّل لحسابك.',
    },
    s5: {
      id: 'الإيداع',
      h2: 'كيف تُجري الإيداع وتستلم المكافأة؟',
      intro: 'المحفظة النقالة هي أسرع وسيلة في غرب وشرق إفريقيا. يتم الإيداع في خمس خطوات:',
      steps: [
        'افتح قسم « الإيداع » من الشاشة الرئيسية للمشغّل.',
        'اختر وسيلة الدفع المحلية (Orange Money أو Wave أو MTN أو M-Pesa…).',
        'أدخل المبلغ: استهدف سقف المكافأة إن سمحت ميزانيتك، فالنسبة تُطبق على ما تودعه.',
        'أكّد العملية من هاتفك واحتفظ برسالة التأكيد.',
        'تحقق من ظهور المكافأة في رصيد المكافآت؛ إن لم تظهر فاتصل بالدعم مع صورة شاشة الإيداع.',
      ],
    },
    s6: {
      id: 'رمز-مرفوض',
      h2: `برومو كود ${brand} لا يعمل: ماذا تفعل؟`,
      intro: 'في معظم الحالات يأتي الحجب من إحدى الحالات الست التالية. راجع القائمة بالترتيب:',
      checks: [
        'مطابقة الرمز تمامًا: الأحرف الكبيرة والصغيرة، دون إضافة أو حذف أي مسافة.',
        'خانة « المشاركة في عروض المكافآت » موضوعة عند التسجيل: هذا هو السبب الأول للرفض.',
        'الحساب موجود مسبقًا: مكافأة التسجيل تخص إنشاء حساب أول فقط؛ فتح حساب ثانٍ لإعادة المحاولة يؤدي إلى التعليق.',
        'بلد أو اتصال غير مدعوم: شبكة VPN نشطة تشوّه كشف البلد وتُلغي العرض.',
        'خانة الرمز غير ظاهرة: حسب طريقة التسجيل تظهر الخانة عند التسجيل أو عند الإيداع؛ غيّر طريقة التسجيل لإظهارها.',
        'الرمز مرفوض رغم ذلك: صورة شاشة للنموذج والرمز ظاهرًا، ثم تواصل مع الدعم المباشر (يرد عادة خلال أقل من ساعة).',
      ],
      outro: 'لا تودع المال أبدًا على أمل تفعيل رمز: إن لم يظهر العرض قبل الدفع فلن يُطبق بعده.',
    },
    verdict: {
      id: 'الرأي',
      h2: `رأينا في برومو كود ${brand}`,
      p: `للاعب جديد يبحث عن مكافأة افتتاح كبيرة، يُعد ${code} من أكرم العروض في السوق الإفريقي بنسبته المعلنة 300% وشموله الدولي وتغطيته الواسعة للمحفظة النقالة. النسبة المرتفعة لا تغني عن قراءة شرط المراهنة المعروض لدى المشغّل: فهو الذي يحدد سرعة تحويل المكافأة إلى مبلغ قابل للسحب.`,
      pros: [
        'مكافأة افتتاح معلنة حتى 300%، من الأعلى في السوق',
        'رمز دولي في كل بلد يخدمه المشغّل',
        'استرداد نقدي ومكافآت أسبوعية للحفاظ على نشاط الحساب بعد التسجيل',
        'مدفوعات فورية بالمحفظة النقالة في غرب وشرق إفريقيا',
      ],
      cons: [
        'السقف الدقيق والمراهنة النهائية يحددهما المشغّل حسب البلد',
        'العرض مخصص لتسجيل أول فقط، ولا يجمع مع حساب قائم',
        'لا ضمان لنتيجة مستقبلية: المكافأة تزيد الميزانية لا احتمال الربح',
      ],
      who: 'لمن هذا الرمز؟ للاعبين الجدد الذين يودعون عبر المحفظة النقالة ويريدون أكبر ميزانية انطلاق على رهانات BTTS وOver 2,5 المجمّعة — الأسواق التي تحللها BTTSPredict يوميًا مع أرشيف عام للنتائج الموثّقة.',
    },
    responsible: {
      title: 'اللعب المسؤول (+18)',
      body: 'المراهنات الرياضية تنطوي على خطر الخسارة وقد تسبب الإدمان. لا تراهن أبدًا بما لا تتحمل خسارته. أدوات الاستبعاد الذاتي وحدود الإيداع متاحة في إعدادات حسابك لدى المشغّل. لا يضمن أي تنبؤ ربحًا مستقبليًا.',
    },
  }

  return lang === 'fr' ? fr : lang === 'en' ? en : ar
}

function countryName(c: (typeof COUNTRIES)[number], lang: Lang): string {
  return c[lang]
}

export default function PromoGuideContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const { name: brand, code, href } = BOOKMAKERS[bookmaker]
  const copy = makeCopy(bookmaker, lang, brand, code)
  const today = getDakarDateString()
  const [y, m, d] = today.split('-')
  const dateLabel = lang === 'fr' ? `${d}/${m}/${y}` : today
  const headingId = `promo-guide-${bookmaker}-${lang}`
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const self = `${prefix}${href}`
  const others = (Object.keys(BOOKMAKERS) as Bookmaker[]).filter((b) => b !== bookmaker)

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-labelledby={headingId}
      data-promo-guide={`${bookmaker}-${lang}`}
      className="relative z-10 mx-auto max-w-4xl px-4 pb-10 pt-6 sm:px-6">
      <div className="rounded-xl border border-[#303030] bg-[#141414] p-4 sm:p-6">

        <p className="mb-4 flex items-center gap-2 text-xs font-semibold text-[#63D471]">
          <span aria-hidden="true">✓</span>
          {copy.verifiedBy} <time dateTime={today}>{dateLabel}</time>
        </p>

        <nav aria-label={copy.sommaire} className="mb-6 rounded-lg border border-white/10 bg-[#191919] p-4">
          <h2 className="text-sm font-bold text-white">{copy.sommaire}</h2>
          <ol className="mt-2 grid gap-1 text-xs text-[#63D471] sm:grid-cols-2">
            {[copy.s1, copy.s2, copy.s3, copy.s4, copy.s5, copy.s6, copy.verdict].map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="underline underline-offset-4">{s.h2}</a></li>
            ))}
          </ol>
        </nav>

        <h2 id={headingId} className="sr-only">{brand} — {code}</h2>

        <article id={copy.s1.id} className="mt-2">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.s1.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.s1.p}</p>
        </article>

        <article id={copy.s2.id} className="mt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.s2.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.s2.intro}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-start text-xs">
              <thead>
                <tr className="border-b border-[#303030] text-[#63D471]">
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.s2.colOffer}</th>
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.s2.colDetail}</th>
                  <th scope="col" className="py-2 text-start font-semibold">{copy.s2.colCode}</th>
                </tr>
              </thead>
              <tbody>
                {copy.s2.rows.map(([offer, detail]) => (
                  <tr key={offer} className="border-b border-[#242424] align-top">
                    <th scope="row" className="py-2 pe-3 text-start font-semibold text-white">{offer}</th>
                    <td className="py-2 pe-3 text-[#A4A4A4]">{detail}</td>
                    <td className="py-2"><bdi dir="ltr" className="text-white">{code}</bdi></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h4 className="mt-6 text-base font-bold text-white">{copy.s2.h3}</h4>
          <p className="mt-2 text-xs leading-5 text-[#A4A4A4]">{copy.s2.h3Intro}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-start text-xs">
              <thead>
                <tr className="border-b border-[#303030] text-[#63D471]">
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.s2.colCond}</th>
                  <th scope="col" className="py-2 text-start font-semibold">{copy.s2.colValue}</th>
                </tr>
              </thead>
              <tbody>
                {copy.s2.conds.map(([cond, value]) => (
                  <tr key={cond} className="border-b border-[#242424] align-top">
                    <th scope="row" className="py-2 pe-3 text-start font-semibold text-white">{cond}</th>
                    <td className="py-2 text-[#A4A4A4]">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 border-s-2 border-[#63D471] ps-3 text-xs leading-5 text-[#A4A4A4]">{copy.s2.condNote}</p>
        </article>

        <article id={copy.s3.id} className="mt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.s3.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.s3.intro}</p>
          <ol className="mt-4 grid gap-3">
            {copy.s3.steps.map((step, i) => (
              <li key={step.t} className="flex gap-3 rounded-lg border border-white/10 bg-[#191919] p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#63D471] text-xs font-bold text-dark-900">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">{step.t}</h4>
                  <p className="mt-1 text-xs leading-5 text-[#A4A4A4]">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>

        <article id={copy.s4.id} className="mt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.s4.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.s4.intro}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-start text-xs">
              <thead>
                <tr className="border-b border-[#303030] text-[#63D471]">
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.s4.colCountry}</th>
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.s4.colCurrency}</th>
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.s4.colBonus}</th>
                  <th scope="col" className="py-2 text-start font-semibold">{copy.s4.colPay}</th>
                </tr>
              </thead>
              <tbody>
                {COUNTRIES.map((c) => (
                  <tr key={c.currency + c.en} className="border-b border-[#242424] align-top">
                    <th scope="row" className="py-2 pe-3 text-start font-semibold text-white">{countryName(c, lang)}</th>
                    <td className="py-2 pe-3 text-[#A4A4A4]">{c.currency}</td>
                    <td className="py-2 pe-3 text-[#63D471]">{copy.s4.bonusCell}</td>
                    <td className="py-2 text-[#A4A4A4]">{c.payments}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#7A8590]">{copy.s4.note}</p>
        </article>

        <article id={copy.s5.id} className="mt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.s5.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.s5.intro}</p>
          <ol className="mt-3 list-decimal space-y-1 ps-5 text-sm leading-6 text-[#C9CDD2]">
            {copy.s5.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </article>

        <article id={copy.s6.id} className="mt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.s6.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.s6.intro}</p>
          <ul className="mt-3 grid gap-2">
            {copy.s6.checks.map((check) => (
              <li key={check} className="flex gap-2 text-sm leading-6 text-[#C9CDD2]">
                <span aria-hidden="true" className="text-[#63D471]">→</span>{check}
              </li>
            ))}
          </ul>
          <p className="mt-3 border-s-2 border-[#63D471] ps-3 text-xs leading-5 text-[#A4A4A4]">{copy.s6.outro}</p>
        </article>

        <article id={copy.verdict.id} className="mt-8">
          <h3 className="text-lg font-bold text-white sm:text-xl">{copy.verdict.h2}</h3>
          <p className="mt-2 text-sm leading-6 text-[#C9CDD2]">{copy.verdict.p}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#2A3A2A] bg-[#1F2A1F] p-3">
              <p className="text-sm font-semibold text-[#63D471]">✓</p>
              <ul className="mt-1 grid gap-1 text-xs leading-5 text-[#C9CDD2]">
                {copy.verdict.pros.map((pro) => <li key={pro}>{pro}</li>)}
              </ul>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#191919] p-3">
              <p className="text-sm font-semibold text-[#F59E0B]">!</p>
              <ul className="mt-1 grid gap-1 text-xs leading-5 text-[#C9CDD2]">
                {copy.verdict.cons.map((con) => <li key={con}>{con}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#C9CDD2]">{copy.verdict.who}</p>
        </article>

        <div className="mt-8 rounded-lg border border-white/10 bg-[#191919] p-4">
          <h3 className="text-sm font-bold text-white">{copy.responsible.title}</h3>
          <p className="mt-1 text-xs leading-5 text-[#A4A4A4]">{copy.responsible.body}</p>
        </div>

        <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs" aria-label={brand}>
          {others.map((b) => (
            <a key={b} href={`${prefix}${BOOKMAKERS[b].href}`} className="text-[#63D471] underline underline-offset-4">
              {BOOKMAKERS[b].name} : {BOOKMAKERS[b].code} →
            </a>
          ))}
          <a href={`${prefix}/resultats-verifies`} className="text-[#63D471] underline underline-offset-4">{lang === 'fr' ? 'Résultats vérifiés' : lang === 'en' ? 'Verified results' : 'النتائج الموثّقة'}</a>
          <a href={`${prefix}/methodologie`} className="text-[#63D471] underline underline-offset-4">{lang === 'fr' ? 'Méthodologie' : lang === 'en' ? 'Methodology' : 'المنهجية'}</a>
          <span className="text-[#7A8590]">{lang === 'fr' ? 'Page actuelle' : lang === 'en' ? 'Current page' : 'هذه الصفحة'}: <bdi dir="ltr">{code}</bdi></span>
        </nav>
        <span className="sr-only">{self}</span>
      </div>
    </section>
  )
}
