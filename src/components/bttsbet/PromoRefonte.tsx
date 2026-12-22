'use client'

import { useEffect, useState } from 'react'
import { AFFILIATE } from '@/lib/constants'
import { trackAffiliateAction, trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1, promoSeoTitle, promoUpdatedLabel } from '@/lib/promo-seo'
import PromoCodeFeedback from './PromoCodeFeedback'
import { localizedMarketName, marketCountForBookmaker, marketsForBookmaker } from '@/lib/country-bonus-data'
import styles from './OneXbetRefonte.module.css'

export type PromoRefonteLang = 'fr' | 'en' | 'ar'
export type PromoRefonteBrand = 'melbet' | 'linebet' | '888starz'

const BRANDS = {
  melbet: { name: 'MelBet', code: 'Bttswin', logo: '/logos/melbet-logo.jpg', signup: AFFILIATE.melbet, download: AFFILIATE.melbetDownload, banner: { fr: '/promo-banners/melbet.svg', en: '/promo-banners/melbet.svg', ar: '/promo-banners/melbet.svg' }, bannerW: 728, bannerH: 90 },
  linebet: { name: 'LineBet', code: 'VISION221', logo: '/logos/linebet-logo.jpg', signup: AFFILIATE.linebet, download: AFFILIATE.linebetDownload, banner: { fr: '/promo-banners/linebet-fr.svg', en: '/promo-banners/linebet-en.svg', ar: '/promo-banners/linebet-en.svg' }, bannerW: 600, bannerH: 94 },
  '888starz': { name: '888Starz', code: 'btts221', logo: '/logos/888starz-logo.jpg', signup: AFFILIATE.star888, download: AFFILIATE.star888Download, banner: null, bannerW: 0, bannerH: 0 },
} as const

const BANNER_ALT: Record<PromoRefonteBrand, Record<PromoRefonteLang, string>> = {
  melbet: { fr: 'Univers visuel MelBet', en: 'MelBet visual identity', ar: 'الهوية البصرية MelBet' },
  linebet: { fr: 'LineBet — obtenir un bonus', en: 'LineBet — get bonus', ar: 'LineBet — احصل على مكافأة' },
  '888starz': { fr: '', en: '', ar: '' },
}

type Copy = {
  badge: string; intro: string; facts: string[]; codeLabel: string; copy: string; copied: string; copyFailed: string
  signup: string; download: string; disclosure: string; summaryTitle: string; summary: [string, string][]
  intentsTitle: string; intents: [string, string][]; stepsTitle: string; steps: { n: string; title: string; desc: string }[]
  checksTitle: string; checks: [string, string][]; faqTitle: string; responsible: string
}

const UI = {
  fr: { copy: 'Copier le code', copied: 'Copié !', copyFailed: 'Copie échouée — sélectionnez le code', disclosure: 'Les liens vers l’opérateur sont affiliés. BTTSPredict peut percevoir une commission, sans modifier le prix payé.', responsible: '18+ · Jouez responsable · Aucun résultat futur n’est garanti.' },
  en: { copy: 'Copy code', copied: 'Copied!', copyFailed: 'Copy failed — select the code', disclosure: 'Operator links are affiliate links. BTTSPredict may receive a commission; this does not change the price you pay.', responsible: '18+ · Gamble responsibly · No future result is guaranteed.' },
  ar: { copy: 'انسخ الرمز', copied: 'تم النسخ!', copyFailed: 'تعذر النسخ — حدّد الرمز', disclosure: 'روابط المشغّل روابط تابعة. قد يحصل BTTSPredict على عمولة دون تغيير السعر الذي تدفعه.', responsible: '+18 · العب بمسؤولية · لا نتيجة مستقبلية مضمونة.' },
} as const

const COPY: Record<PromoRefonteBrand, Record<PromoRefonteLang, Omit<Copy, 'copy' | 'copied' | 'copyFailed' | 'disclosure' | 'responsible'>>> = {
  melbet: {
    fr: {
      badge: 'Code promo MelBet', codeLabel: 'Votre code promo MelBet', signup: 'Consulter MelBet', download: 'Télécharger l’application',
      intro: 'Bttswin, avec un B majuscule, est le code promo MelBet à saisir à l’inscription. Le bonus de bienvenue varie selon le pays, de 100 % à 300 % : 200 % au Sénégal avec un plafond de 130 000 XOF, porté à 169 000 XOF avec le code. Le tableau ci-dessous est classé par ordre alphabétique ; la Côte d’Ivoire et le Royaume-Uni ne sont pas acceptés.',
      facts: ['Bonus de 100 % à 300 % selon le pays', 'Sénégal : 200 %, plafond 130 000 XOF', 'Code exact : Bttswin'],
      summaryTitle: 'Le code Bttswin en résumé',
      summary: [['Code promo', 'Bttswin'], ['Bonus de bienvenue', '100 % à 300 % selon le pays'], ['Sénégal', '200 %, plafond 130 000 XOF, 169 000 XOF avec le code'], ['Marchés du tableau', '{count} marchés affichés, pays exclus non listés'], ['Non disponible', 'Côte d’Ivoire et Royaume-Uni']],
      intentsTitle: 'Questions avant de vous inscrire',
      intents: [
        ['Où saisir le code promo MelBet Bttswin ?', 'Dans le champ de code proposé pendant l’inscription, avant de confirmer le formulaire. Recopiez Bttswin exactement, avec un B majuscule et sans espace.'],
        ['Je suis déjà inscrit chez MelBet, puis-je utiliser Bttswin ?', 'Le code se saisit à l’inscription. Si votre compte existe déjà, consultez les promotions affichées dans votre compte : BTTSPredict ne peut pas garantir l’ajout du code après la création du compte.'],
        ['Existe-t-il un bonus MelBet sans dépôt avec Bttswin ?', 'Aucun bonus sans dépôt n’est promis sur cette page. Le bonus de bienvenue concerne généralement le premier dépôt ; vérifiez l’offre affichée dans votre compte.'],
        ['Pourquoi mon code MelBet ne fonctionne-t-il pas ?', 'Vérifiez la casse (Bttswin), l’absence d’espace, le champ utilisé et la disponibilité de MelBet dans votre pays. La Côte d’Ivoire et le Royaume-Uni ne sont pas acceptés.'],
        ['Le code Bttswin fonctionne-t-il sur l’application ?', 'Si le formulaire d’inscription de l’application affiche un champ de code, saisissez Bttswin avant de confirmer, puis contrôlez l’offre dans votre compte.'],
      ],
      stepsTitle: 'Comment utiliser le code Bttswin',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez Bttswin dans le champ de code proposé lors de l’inscription.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Vérifiez le bonus, le dépôt minimum et le plafond de votre pays avant de déposer.' },
      ],
      checksTitle: 'À vérifier avant de déposer',
      checks: [['Pays exclus', 'La Côte d’Ivoire et le Royaume-Uni ne sont pas acceptés.'], ['Dépôt minimum', 'Il est affiché par MelBet lors de l’inscription, selon le pays.'], ['Plafond', 'Le plafond avec Bttswin est indiqué par pays dans le tableau.'], ['Conditions de mise', 'Lisez les exigences affichées dans votre compte avant de déposer.']],
      faqTitle: 'Questions fréquentes sur le code MelBet',
    },
    en: {
      badge: 'MelBet promo code', codeLabel: 'Your MelBet promo code', signup: 'Visit MelBet', download: 'Download the app',
      intro: 'Bttswin, with a capital B, is the MelBet promo code to enter at registration. The welcome bonus varies by country, from 100% to 300%: 200% in Senegal with a 130,000 XOF cap, raised to 169,000 XOF with the code. The table below is alphabetical; Côte d’Ivoire and the United Kingdom are not accepted.',
      facts: ['100% to 300% bonus by country', 'Senegal: 200%, 130,000 XOF cap', 'Exact code: Bttswin'],
      summaryTitle: 'The Bttswin code at a glance',
      summary: [['Promo code', 'Bttswin'], ['Welcome bonus', '100% to 300% by country'], ['Senegal', '200%, 130,000 XOF cap, 169,000 XOF with the code'], ['Markets in the table', '{count} markets shown, excluded countries not listed'], ['Unavailable', 'Côte d’Ivoire and the United Kingdom']],
      intentsTitle: 'Questions before you register',
      intents: [
        ['Where do I enter the MelBet promo code Bttswin?', 'In the code field shown during registration, before confirming the form. Copy Bttswin exactly, with a capital B and no spaces.'],
        ['I already have a MelBet account — can I use Bttswin?', 'The code is entered at registration. If your account already exists, check the promotions shown in your account: BTTSPredict cannot guarantee adding the code after sign-up.'],
        ['Is there a MelBet no-deposit bonus with Bttswin?', 'No no-deposit bonus is promised on this page. The welcome bonus generally applies to the first deposit; check the offer shown in your account.'],
        ['Why is my MelBet code not working?', 'Check the spelling (Bttswin), no spaces, the field used, and MelBet availability in your country. Côte d’Ivoire and the United Kingdom are not accepted.'],
        ['Does Bttswin work in the app?', 'If the app registration form shows a code field, enter Bttswin before confirming, then check the offer in your account.'],
      ],
      stepsTitle: 'How to use the Bttswin code',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; add no spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type Bttswin in the code field shown during registration.' },
        { n: '03', title: 'Check the offer', desc: 'Verify the bonus, minimum deposit and cap for your country before depositing.' },
      ],
      checksTitle: 'Check before depositing',
      checks: [['Excluded countries', 'Côte d’Ivoire and the United Kingdom are not accepted.'], ['Minimum deposit', 'It is shown by MelBet at registration, by country.'], ['Cap', 'The cap with Bttswin is shown per country in the table.'], ['Wagering terms', 'Read the requirements shown in your account before depositing.']],
      faqTitle: 'MelBet promo code FAQ',
    },
    ar: {
      badge: 'برومو كود MelBet', codeLabel: 'رمز MelBet الترويجي', signup: 'زيارة MelBet', download: 'تنزيل التطبيق',
      intro: 'Bttswin بحرف B كبير هو رمز MelBet الترويجي الذي يُدخل عند التسجيل. تختلف مكافأة الترحيب حسب البلد من 100% إلى 300%: في مصر 200% بسقف 6,200 EGP يرتفع إلى 8,060 EGP مع الرمز، وفي المغرب 200% بسقف 2,000 MAD. الجدول أدناه مرتّب أبجدياً؛ ساحل العاج والمملكة المتحدة غير مقبولتين.',
      facts: ['مكافأة من 100% إلى 300% حسب البلد', 'مصر: 200%، سقف 6,200 EGP', 'الرمز بالضبط: Bttswin'],
      summaryTitle: 'رمز Bttswin باختصار',
      summary: [['الرمز الترويجي', 'Bttswin'], ['مكافأة الترحيب', 'من 100% إلى 300% حسب البلد'], ['مصر', '200%، سقف 6,200 EGP، و8,060 EGP مع الرمز'], ['أسواق الجدول', '{count} سوقاً معروضاً، دون البلدان المستبعدة'], ['غير متاح', 'ساحل العاج والمملكة المتحدة']],
      intentsTitle: 'أسئلة قبل التسجيل',
      intents: [
        ['أين أُدخل برومو كود MelBet Bttswin؟', 'في خانة الرمز الظاهرة أثناء التسجيل، قبل تأكيد النموذج. انسخ Bttswin كما هو بحرف B كبير ودون مسافات.'],
        ['لدي حساب MelBet بالفعل، هل يمكنني استخدام Bttswin؟', 'يُدخل الرمز عند التسجيل. إذا كان حسابك موجوداً، راجع العروض الظاهرة فيه: لا يضمن BTTSPredict إضافة الرمز بعد إنشاء الحساب.'],
        ['هل توجد مكافأة MelBet دون إيداع مع Bttswin؟', 'لا نعد بأي مكافأة دون إيداع في هذه الصفحة. تتعلق مكافأة الترحيب عادةً بالإيداع الأول؛ تحقق من العرض الظاهر في حسابك.'],
        ['لماذا لا يعمل رمز MelBet؟', 'تحقق من كتابة Bttswin دون مسافات، ومن الخانة المستخدمة، ومن توفر MelBet في بلدك. ساحل العاج والمملكة المتحدة غير مقبولتين.'],
        ['هل يعمل Bttswin في التطبيق؟', 'إذا أظهر نموذج التسجيل في التطبيق خانة للرمز، أدخل Bttswin قبل التأكيد ثم تحقق من العرض في حسابك.'],
      ],
      stepsTitle: 'كيفية استخدام رمز Bttswin',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب Bttswin في خانة الرمز الظاهرة أثناء التسجيل.' },
        { n: '03', title: 'تحقق من العرض', desc: 'راجع المكافأة والحد الأدنى للإيداع وسقف بلدك قبل الإيداع.' },
      ],
      checksTitle: 'تحقق قبل الإيداع',
      checks: [['بلدان مستبعدة', 'ساحل العاج والمملكة المتحدة غير مقبولتين.'], ['الحد الأدنى للإيداع', 'يظهر لدى MelBet عند التسجيل حسب البلد.'], ['السقف', 'سقف المكافأة مع Bttswin مذكور لكل بلد في الجدول.'], ['شروط الرهان', 'اقرأ المتطلبات الظاهرة في حسابك قبل الإيداع.']],
      faqTitle: 'أسئلة شائعة عن رمز MelBet',
    },
  },
  linebet: {
    fr: {
      badge: 'Code promo LineBet', codeLabel: 'Votre code promo LineBet', signup: 'Consulter LineBet', download: 'Télécharger l’application',
      intro: 'VISION221 est le code promo LineBet à saisir en majuscules lors de l’inscription. Le bonus de bienvenue va de 100 % à 300 % selon le pays : 200 % au Sénégal, au Cameroun et au Maroc, 300 % au Ghana, au Nigeria, en Ouganda et en Zambie. Le tableau ci-dessous donne le pourcentage et le plafond des {count} marchés, marchés africains en premier.',
      facts: ['Bonus de 100 % à 300 % selon le pays', '200 % au Sénégal et au Cameroun', 'Code exact : VISION221'],
      summaryTitle: 'Le code VISION221 en résumé',
      summary: [['Code promo', 'VISION221'], ['Bonus de bienvenue', '100 % à 300 % selon le pays'], ['Marchés du tableau', '{count} marchés, Afrique en premier'], ['Plafond', 'Propre à chaque marché, voir le tableau'], ['Dépôt minimum', 'Affiché par LineBet à l’inscription']],
      intentsTitle: 'Questions avant de vous inscrire',
      intents: [
        ['Où saisir le code promo LineBet VISION221 ?', 'Dans le champ de code proposé pendant l’inscription, avant de confirmer le formulaire. Recopiez VISION221 en majuscules, sans espace.'],
        ['Je suis déjà inscrit chez LineBet, puis-je utiliser VISION221 ?', 'Le code se saisit à l’inscription. Si votre compte existe déjà, consultez les promotions affichées dans votre compte : BTTSPredict ne peut pas garantir l’ajout du code après la création du compte.'],
        ['Existe-t-il un bonus LineBet sans dépôt avec VISION221 ?', 'Aucun bonus sans dépôt n’est promis sur cette page : VISION221 concerne le bonus de bienvenue de 100 % à 300 % sur le premier dépôt, selon le marché du tableau.'],
        ['Pourquoi mon code LineBet ne fonctionne-t-il pas ?', 'Vérifiez les majuscules (VISION221), l’absence d’espace et le champ utilisé. Si votre pays n’apparaît pas dans le tableau des {count} marchés, l’offre peut ne pas y être proposée.'],
        ['Le code VISION221 fonctionne-t-il sur l’application ?', 'Si le formulaire d’inscription de l’application affiche un champ de code, saisissez VISION221 avant de confirmer, puis contrôlez l’offre dans votre compte.'],
      ],
      stepsTitle: 'Comment utiliser le code VISION221',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ de code proposé lors de l’inscription.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Consultez le bonus, le dépôt minimum et les conditions de mise affichés dans votre compte.' },
      ],
      checksTitle: 'À vérifier avant de déposer',
      checks: [['Marché', 'Retrouvez votre pays dans le tableau : son pourcentage et son plafond y sont indiqués.'], ['Dépôt minimum', 'Consultez le montant affiché par LineBet à l’inscription.'], ['Plafond avec VISION221', 'Comparez le plafond de base et le plafond avec le code dans le tableau.'], ['Conditions de mise', 'Lisez les exigences de mise et la durée de validité avant de déposer.']],
      faqTitle: 'Questions fréquentes sur le code LineBet',
    },
    en: {
      badge: 'LineBet promo code', codeLabel: 'Your LineBet promo code', signup: 'Visit LineBet', download: 'Download the app',
      intro: 'VISION221 is the LineBet promo code to enter in uppercase at registration. The welcome bonus ranges from 100% to 300% by country: 200% in Senegal, Cameroon and Morocco, 300% in Ghana, Nigeria, Uganda and Zambia. The table below lists the percentage and cap for {count} markets, African markets first.',
      facts: ['100% to 300% bonus by country', '200% in Senegal and Cameroon', 'Exact code: VISION221'],
      summaryTitle: 'The VISION221 code at a glance',
      summary: [['Promo code', 'VISION221'], ['Welcome bonus', '100% to 300% by country'], ['Markets in the table', '{count} markets, Africa first'], ['Cap', 'Specific to each market, see the table'], ['Minimum deposit', 'Shown by LineBet at registration']],
      intentsTitle: 'Questions before you register',
      intents: [
        ['Where do I enter the LineBet promo code VISION221?', 'In the code field shown during registration, before confirming the form. Copy VISION221 in uppercase, with no spaces.'],
        ['I already have a LineBet account — can I use VISION221?', 'The code is entered at registration. If your account already exists, check the promotions shown in your account: BTTSPredict cannot guarantee adding the code after sign-up.'],
        ['Is there a LineBet no-deposit bonus with VISION221?', 'No no-deposit bonus is promised on this page: VISION221 is about the 100% to 300% welcome bonus on the first deposit, by market in the table.'],
        ['Why is my LineBet code not working?', 'Check the uppercase spelling (VISION221), no spaces and the field used. If your country is not among the {count} markets in the table, the offer may not be available there.'],
        ['Does VISION221 work in the app?', 'If the app registration form shows a code field, enter VISION221 before confirming, then check the offer in your account.'],
      ],
      stepsTitle: 'How to use the VISION221 code',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the uppercase letters and add no spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type VISION221 in the code field shown during registration.' },
        { n: '03', title: 'Check the offer', desc: 'Review the bonus, minimum deposit and wagering terms shown in your account.' },
      ],
      checksTitle: 'Check before depositing',
      checks: [['Market', 'Find your country in the table: its percentage and cap are listed there.'], ['Minimum deposit', 'Check the amount shown by LineBet at registration.'], ['Cap with VISION221', 'Compare the base cap and the cap with the code in the table.'], ['Wagering terms', 'Read the wagering requirements and validity period before depositing.']],
      faqTitle: 'LineBet promo code FAQ',
    },
    ar: {
      badge: 'برومو كود LineBet', codeLabel: 'رمز LineBet الترويجي', signup: 'زيارة LineBet', download: 'تنزيل التطبيق',
      intro: 'VISION221 هو رمز LineBet الترويجي الذي يُدخل بالأحرف الكبيرة عند التسجيل. تتراوح مكافأة الترحيب بين 100% و300% حسب البلد: 200% في السنغال والكاميرون والمغرب، و300% في غانا ونيجيريا وأوغندا وزامبيا. ويعرض الجدول أدناه النسبة والسقف لـ{count} سوقاً، الأسواق الإفريقية أولاً.',
      facts: ['مكافأة من 100% إلى 300% حسب البلد', '200% في السنغال والكاميرون', 'الرمز بالضبط: VISION221'],
      summaryTitle: 'رمز VISION221 باختصار',
      summary: [['الرمز الترويجي', 'VISION221'], ['مكافأة الترحيب', 'من 100% إلى 300% حسب البلد'], ['أسواق الجدول', '{count} سوقاً، إفريقيا أولاً'], ['السقف', 'خاص بكل سوق، انظر الجدول'], ['الحد الأدنى للإيداع', 'يظهر لدى LineBet عند التسجيل']],
      intentsTitle: 'أسئلة قبل التسجيل',
      intents: [
        ['أين أُدخل برومو كود LineBet VISION221؟', 'في خانة الرمز الظاهرة أثناء التسجيل، قبل تأكيد النموذج. انسخ VISION221 بالأحرف الكبيرة دون مسافات.'],
        ['لدي حساب LineBet بالفعل، هل يمكنني استخدام VISION221؟', 'يُدخل الرمز عند التسجيل. إذا كان حسابك موجوداً، راجع العروض الظاهرة فيه: لا يضمن BTTSPredict إضافة الرمز بعد إنشاء الحساب.'],
        ['هل توجد مكافأة LineBet دون إيداع مع VISION221؟', 'لا نعد بأي مكافأة دون إيداع في هذه الصفحة: يتعلق VISION221 بمكافأة الترحيب من 100% إلى 300% على الإيداع الأول حسب سوق الجدول.'],
        ['لماذا لا يعمل رمز LineBet؟', 'تحقق من الأحرف الكبيرة (VISION221) دون مسافات ومن الخانة المستخدمة. إذا لم يظهر بلدك ضمن أسواق الجدول الـ{count} فقد لا يتوفر العرض فيه.'],
        ['هل يعمل VISION221 في التطبيق؟', 'إذا أظهر نموذج التسجيل في التطبيق خانة للرمز، أدخل VISION221 قبل التأكيد ثم تحقق من العرض في حسابك.'],
      ],
      stepsTitle: 'كيفية استخدام رمز VISION221',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة دون مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب VISION221 في خانة الرمز الظاهرة أثناء التسجيل.' },
        { n: '03', title: 'تحقق من العرض', desc: 'راجع المكافأة والحد الأدنى للإيداع وشروط الرهان الظاهرة في حسابك.' },
      ],
      checksTitle: 'تحقق قبل الإيداع',
      checks: [['السوق', 'اعثر على بلدك في الجدول: نسبته وسقفه مذكوران فيه.'], ['الحد الأدنى للإيداع', 'راجع المبلغ الظاهر لدى LineBet عند التسجيل.'], ['السقف مع VISION221', 'قارن السقف الأساسي والسقف مع الرمز في الجدول.'], ['شروط الرهان', 'اقرأ متطلبات الرهان ومدة الصلاحية قبل الإيداع.']],
      faqTitle: 'أسئلة شائعة عن رمز LineBet',
    },
  },
  '888starz': {
    fr: {
      badge: 'Code promo 888Starz', codeLabel: 'Votre code promo 888Starz', signup: 'Consulter 888Starz', download: 'Télécharger l’application',
      intro: 'Avec btts221, saisi en minuscules à l’inscription, le bonus de bienvenue 888Starz dépend de votre pays : quatre niveaux, de 100 % à 300 %. Quatre marchés sont à 300 %, vingt-sept à 200 %. Trouvez votre niveau dans le tableau, puis confirmez l’offre affichée dans votre compte avant le premier dépôt.',
      facts: ['Quatre niveaux : 100 % à 300 %', '{count} marchés dans le tableau', 'Code exact : btts221'],
      summaryTitle: 'Le code btts221 en résumé',
      summary: [['Code promo', 'btts221'], ['Bonus de bienvenue', '100 % à 300 % selon le pays'], ['Niveaux', '300 % ×4 · 200 % ×27 · 120 % ×5 · 100 % ×63'], ['Plafond avec le code', 'Indiqué par marché dans le tableau'], ['Dépôt minimum', 'Affiché par 888Starz à l’inscription']],
      intentsTitle: 'Questions avant de vous inscrire',
      intents: [
        ['Où saisir le code promo 888Starz btts221 ?', 'Dans le champ de code proposé pendant l’inscription, avant de confirmer le formulaire. Recopiez btts221 en minuscules, sans espace.'],
        ['Je suis déjà inscrit chez 888Starz, puis-je utiliser btts221 ?', 'Le code se saisit à l’inscription. Si votre compte existe déjà, consultez les promotions affichées dans votre compte : BTTSPredict ne peut pas garantir l’ajout du code après la création du compte.'],
        ['Existe-t-il un bonus 888Starz sans dépôt avec btts221 ?', 'Aucun bonus sans dépôt n’est promis sur cette page : btts221 détermine le niveau de bonus de bienvenue, de 100 % à 300 %, appliqué au premier dépôt.'],
        ['Pourquoi mon code 888Starz ne fonctionne-t-il pas ?', 'Vérifiez les minuscules (btts221) et l’absence d’espace. Le niveau affiché dans votre compte doit correspondre au niveau de votre pays dans le tableau ; sinon, contactez l’assistance avant de déposer.'],
        ['Le code btts221 fonctionne-t-il sur l’application ?', 'Si le formulaire d’inscription de l’application affiche un champ de code, saisissez btts221 avant de confirmer, puis contrôlez l’offre dans votre compte.'],
      ],
      stepsTitle: 'Comment utiliser le code btts221',
      steps: [
        { n: '01', title: 'Copier btts221', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez btts221 dans le champ de code proposé lors de l’inscription.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Vérifiez le niveau de bonus de votre pays, le plafond avec btts221 et le dépôt minimum affichés dans votre compte.' },
      ],
      checksTitle: 'À vérifier avant de déposer',
      checks: [['Niveau du pays', 'Identifiez si votre marché est à 300 %, 200 %, 120 % ou 100 % dans le tableau.'], ['Plafond avec btts221', 'C’est le maximum du bonus lorsque le code est saisi à l’inscription.'], ['Dépôt minimum', 'Consultez le montant affiché par 888Starz lors de l’inscription.'], ['Conditions de mise', 'Lisez les exigences de mise et la durée de validité avant de déposer.']],
      faqTitle: 'Questions fréquentes sur le code 888Starz',
    },
    en: {
      badge: '888Starz promo code', codeLabel: 'Your 888Starz promo code', signup: 'Visit 888Starz', download: 'Download the app',
      intro: 'With btts221, entered in lowercase at registration, the 888Starz welcome bonus depends on your country: four levels, from 100% to 300%. Four markets sit at 300%, twenty-seven at 200%. Find your level in the table, then confirm the offer shown in your account before your first deposit.',
      facts: ['Four levels: 100% to 300%', '{count} markets in the table', 'Exact code: btts221'],
      summaryTitle: 'The btts221 code at a glance',
      summary: [['Promo code', 'btts221'], ['Welcome bonus', '100% to 300% by country'], ['Levels', '300% ×4 · 200% ×27 · 120% ×5 · 100% ×63'], ['Cap with the code', 'Shown per market in the table'], ['Minimum deposit', 'Shown by 888Starz at registration']],
      intentsTitle: 'Questions before you register',
      intents: [
        ['Where do I enter the 888Starz promo code btts221?', 'In the code field shown during registration, before confirming the form. Copy btts221 in lowercase, with no spaces.'],
        ['I already have an 888Starz account — can I use btts221?', 'The code is entered at registration. If your account already exists, check the promotions shown in your account: BTTSPredict cannot guarantee adding the code after sign-up.'],
        ['Is there an 888Starz no-deposit bonus with btts221?', 'No no-deposit bonus is promised on this page: btts221 sets the welcome bonus level, from 100% to 300%, applied to the first deposit.'],
        ['Why is my 888Starz code not working?', 'Check the lowercase spelling (btts221) and no spaces. The level shown in your account should match your country level in the table; if not, contact support before depositing.'],
        ['Does btts221 work in the app?', 'If the app registration form shows a code field, enter btts221 before confirming, then check the offer in your account.'],
      ],
      stepsTitle: 'How to use the btts221 code',
      steps: [
        { n: '01', title: 'Copy btts221', desc: 'Copy the code in lowercase, with no spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type btts221 in the code field shown during registration.' },
        { n: '03', title: 'Check the offer', desc: 'Verify your country bonus level, the cap with btts221 and the minimum deposit shown in your account.' },
      ],
      checksTitle: 'Check before depositing',
      checks: [['Country level', 'Identify whether your market is at 300%, 200%, 120% or 100% in the table.'], ['Cap with btts221', 'This is the bonus maximum when the code is entered at registration.'], ['Minimum deposit', 'Check the amount shown by 888Starz during registration.'], ['Wagering terms', 'Read the wagering requirements and validity period before depositing.']],
      faqTitle: '888Starz promo code FAQ',
    },
    ar: {
      badge: 'برومو كود 888Starz', codeLabel: 'رمز 888Starz الترويجي', signup: 'زيارة 888Starz', download: 'تنزيل التطبيق',
      intro: 'مع btts221، الذي يُدخل بالأحرف الصغيرة عند التسجيل، تعتمد مكافأة ترحيب 888Starz على بلدك: أربعة مستويات من 100% إلى 300%. أربعة أسواق عند 300% وسبعة وعشرون عند 200%. اعثر على مستواك في الجدول، ثم أكّد العرض الظاهر في حسابك قبل إيداعك الأول.',
      facts: ['أربعة مستويات: 100% إلى 300%', '{count} سوقاً في الجدول', 'الرمز بالضبط: btts221'],
      summaryTitle: 'رمز btts221 باختصار',
      summary: [['الرمز الترويجي', 'btts221'], ['مكافأة الترحيب', 'من 100% إلى 300% حسب البلد'], ['المستويات', '300% ×4 · 200% ×27 · 120% ×5 · 100% ×63'], ['السقف مع الرمز', 'مذكور لكل سوق في الجدول'], ['الحد الأدنى للإيداع', 'يظهر لدى 888Starz عند التسجيل']],
      intentsTitle: 'أسئلة قبل التسجيل',
      intents: [
        ['أين أُدخل برومو كود 888Starz btts221؟', 'في خانة الرمز الظاهرة أثناء التسجيل، قبل تأكيد النموذج. انسخ btts221 بالأحرف الصغيرة دون مسافات.'],
        ['لدي حساب 888Starz بالفعل، هل يمكنني استخدام btts221؟', 'يُدخل الرمز عند التسجيل. إذا كان حسابك موجوداً، راجع العروض الظاهرة فيه: لا يضمن BTTSPredict إضافة الرمز بعد إنشاء الحساب.'],
        ['هل توجد مكافأة 888Starz دون إيداع مع btts221؟', 'لا نعد بأي مكافأة دون إيداع في هذه الصفحة: يحدد btts221 مستوى مكافأة الترحيب من 100% إلى 300% على الإيداع الأول.'],
        ['لماذا لا يعمل رمز 888Starz؟', 'تحقق من الأحرف الصغيرة (btts221) دون مسافات. يجب أن يطابق المستوى الظاهر في حسابك مستوى بلدك في الجدول؛ وإلا تواصل مع الدعم قبل الإيداع.'],
        ['هل يعمل btts221 في التطبيق؟', 'إذا أظهر نموذج التسجيل في التطبيق خانة للرمز، أدخل btts221 قبل التأكيد ثم تحقق من العرض في حسابك.'],
      ],
      stepsTitle: 'كيفية استخدام رمز btts221',
      steps: [
        { n: '01', title: 'انسخ btts221', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب btts221 في خانة الرمز الظاهرة أثناء التسجيل.' },
        { n: '03', title: 'تحقق من العرض', desc: 'راجع مستوى مكافأة بلدك والسقف مع btts221 والحد الأدنى للإيداع الظاهرة في حسابك.' },
      ],
      checksTitle: 'تحقق قبل الإيداع',
      checks: [['مستوى البلد', 'حدّد إن كان سوقك عند 300% أو 200% أو 120% أو 100% في الجدول.'], ['السقف مع btts221', 'هذا هو الحد الأقصى للمكافأة عند إدخال الرمز أثناء التسجيل.'], ['الحد الأدنى للإيداع', 'راجع المبلغ الظاهر لدى 888Starz أثناء التسجيل.'], ['شروط الرهان', 'اقرأ متطلبات الرهان ومدة الصلاحية قبل الإيداع.']],
      faqTitle: 'أسئلة شائعة عن رمز 888Starz',
    },
  },
}


const AFRICA = new Set(['GH','NG','UG','ZM','DZ','BJ','BF','BI','CM','TD','CD','EG','GA','GQ','GW','GN','KE','ML','MA','MZ','NE','CG','SN','SO','TZ','TG','TN','ZW','CF','CI'])

const TABLE_COPY = {
  melbet: {
    fr: { title: 'Plafond MelBet par pays, de A à Z', lead: 'Parcourez les marchés par ordre alphabétique et lisez d’abord le plafond obtenu avec Bttswin. La Côte d’Ivoire et le Royaume-Uni ne sont pas acceptés et ne figurent pas comme éligibles.', search: 'Trouver mon pays…', cols: ['Pays', 'Plafond avec Bttswin', 'Bonus', 'Plafond de base'], empty: 'Ce pays ne figure pas dans le tableau.', note: 'Les conditions complètes de l’offre sont affichées par MelBet lors de l’inscription.', exTitle: 'Trois lectures du tableau MelBet', examples: [['Sénégal', 'Bonus de 200 % : un premier dépôt de 20 000 XOF donne 40 000 XOF de bonus, sous le plafond de 130 000 XOF, porté à 169 000 XOF avec Bttswin.'], ['Égypte', 'Bonus de 200 % : un premier dépôt de 1 000 EGP donne 2 000 EGP de bonus, sous le plafond de 6 200 EGP, porté à 8 060 EGP avec Bttswin.'], ['Tunisie', 'Bonus de 200 % : un premier dépôt de 100 TND donne 200 TND de bonus, sous le plafond de 600 TND, porté à 780 TND avec Bttswin.']] },
    en: { title: 'MelBet cap by country, A to Z', lead: 'Browse markets alphabetically and read the cap obtained with Bttswin first. Côte d’Ivoire and the United Kingdom are not accepted and are not listed as eligible.', search: 'Find my country…', cols: ['Country', 'Cap with Bttswin', 'Bonus', 'Base cap'], empty: 'This country is not in the table.', note: 'The full offer terms are shown by MelBet during registration.', exTitle: 'Three ways to read the MelBet table', examples: [['Senegal', '200% bonus: a first deposit of 20,000 XOF gives a 40,000 XOF bonus, under the 130,000 XOF cap, raised to 169,000 XOF with Bttswin.'], ['Egypt', '200% bonus: a first deposit of 1,000 EGP gives a 2,000 EGP bonus, under the 6,200 EGP cap, raised to 8,060 EGP with Bttswin.'], ['Tunisia', '200% bonus: a first deposit of 100 TND gives a 200 TND bonus, under the 600 TND cap, raised to 780 TND with Bttswin.']] },
    ar: { title: 'سقف MelBet حسب البلد، من الألف إلى الياء', lead: 'تصفّح الأسواق أبجدياً واقرأ أولاً السقف المحصّل مع Bttswin. ساحل العاج والمملكة المتحدة غير مقبولتين ولا تظهران كمؤهلتين.', search: 'اعثر على بلدك…', cols: ['البلد', 'السقف مع Bttswin', 'المكافأة', 'السقف الأساسي'], empty: 'هذا البلد غير وارد في الجدول.', note: 'تظهر شروط العرض الكاملة لدى MelBet أثناء التسجيل.', exTitle: 'ثلاث قراءات لجدول MelBet', examples: [['مصر', 'مكافأة 200%: إيداع أول بقيمة 1,000 EGP يعطي مكافأة 2,000 EGP، دون سقف 6,200 EGP الذي يرتفع إلى 8,060 EGP مع Bttswin.'], ['المغرب', 'مكافأة 200%: إيداع أول بقيمة 250 MAD يعطي مكافأة 500 MAD، دون سقف 2,000 MAD الذي يرتفع إلى 2,600 MAD مع Bttswin.'], ['تونس', 'مكافأة 200%: إيداع أول بقيمة 100 TND يعطي مكافأة 200 TND، دون سقف 600 TND الذي يرتفع إلى 780 TND مع Bttswin.']] },
  },
  linebet: {
    fr: { title: 'Bonus LineBet par pays : l’Afrique d’abord', lead: 'Le tableau s’ouvre sur les marchés africains, puis les autres pays par ordre alphabétique. Recherchez votre pays pour lire son pourcentage, son plafond et le plafond avec VISION221.', search: 'Rechercher un pays…', cols: ['Plafond', 'Pays', 'Bonus', 'Plafond avec VISION221'], empty: 'Aucun pays ne correspond à cette recherche.', note: 'Les conditions complètes de l’offre sont affichées par LineBet lors de l’inscription.', exTitle: 'Exemples de calcul avec VISION221', examples: [['Sénégal, 200 %', 'Un premier dépôt de 10 000 XOF donne un bonus de 20 000 XOF, sous le plafond de 130 000 XOF (169 000 XOF avec le code).'], ['Cameroun, 200 %', 'Un premier dépôt de 25 000 XAF donne un bonus de 50 000 XAF, sous le plafond de 130 000 XAF (169 000 XAF avec le code).'], ['Maroc, 200 %', 'Un premier dépôt de 500 MAD donne un bonus de 1 000 MAD, sous le plafond de 2 000 MAD (2 600 MAD avec le code).']] },
    en: { title: 'LineBet bonus by country: Africa first', lead: 'The table opens with African markets, then the other countries alphabetically. Search for your country to read its percentage, cap and cap with VISION221.', search: 'Search a country…', cols: ['Cap', 'Country', 'Bonus', 'Cap with VISION221'], empty: 'No country matches this search.', note: 'The full offer terms are shown by LineBet during registration.', exTitle: 'Worked examples with VISION221', examples: [['Senegal, 200%', 'A first deposit of 10,000 XOF gives a 20,000 XOF bonus, under the 130,000 XOF cap (169,000 XOF with the code).'], ['Cameroon, 200%', 'A first deposit of 25,000 XAF gives a 50,000 XAF bonus, under the 130,000 XAF cap (169,000 XAF with the code).'], ['Morocco, 200%', 'A first deposit of 500 MAD gives a 1,000 MAD bonus, under the 2,000 MAD cap (2,600 MAD with the code).']] },
    ar: { title: 'مكافأة LineBet حسب البلد: إفريقيا أولاً', lead: 'يبدأ الجدول بالأسواق الإفريقية، ثم بقية البلدان أبجدياً. ابحث عن بلدك لقراءة نسبته وسقفه والسقف مع VISION221.', search: 'ابحث عن بلد…', cols: ['السقف', 'البلد', 'المكافأة', 'السقف مع VISION221'], empty: 'لا يوجد بلد مطابق لهذا البحث.', note: 'تظهر شروط العرض الكاملة لدى LineBet أثناء التسجيل.', exTitle: 'أمثلة حسابية مع VISION221', examples: [['السنغال، 200%', 'إيداع أول بقيمة 10,000 XOF يعطي مكافأة 20,000 XOF، دون سقف 130,000 XOF (169,000 XOF مع الرمز).'], ['الكاميرون، 200%', 'إيداع أول بقيمة 25,000 XAF يعطي مكافأة 50,000 XAF، دون سقف 130,000 XAF (169,000 XAF مع الرمز).'], ['المغرب، 200%', 'إيداع أول بقيمة 500 MAD يعطي مكافأة 1,000 MAD، دون سقف 2,000 MAD (2,600 MAD مع الرمز).']] },
  },
  '888starz': {
    fr: { title: 'Les quatre niveaux du bonus 888Starz', lead: 'Chaque marché appartient à un niveau : 300 %, 200 %, 120 % ou 100 %. Le tableau est trié du niveau le plus élevé au plus bas ; filtrez par niveau ou recherchez votre pays.', search: 'Filtrer par pays…', cols: ['Niveau', 'Pays', 'Plafond avec btts221', 'Plafond'], empty: 'Aucun marché dans ce niveau pour cette recherche.', note: 'Les conditions complètes de l’offre sont affichées par 888Starz lors de l’inscription.', exTitle: 'Ce que donne chaque niveau, en exemples', examples: [['Niveau 300 % — Nigeria', 'Un premier dépôt de 10 000 NGN donne un bonus de 30 000 NGN, sous le plafond de 145 600 NGN (189 280 NGN avec le code).'], ['Niveau 120 % — Azerbaïdjan', 'Un premier dépôt de 100 AZN donne un bonus de 120 AZN, sous le plafond de 680 AZN (884 AZN avec le code).'], ['Niveau 100 % — France', 'Un premier dépôt de 50 EUR donne un bonus de 50 EUR, sous le plafond de 100 EUR (130 EUR avec le code).']] },
    en: { title: 'The four 888Starz bonus levels', lead: 'Every market belongs to a level: 300%, 200%, 120% or 100%. The table is sorted from the highest level down; filter by level or search for your country.', search: 'Filter by country…', cols: ['Level', 'Country', 'Cap with btts221', 'Cap'], empty: 'No market at this level for this search.', note: 'The full offer terms are shown by 888Starz during registration.', exTitle: 'What each level pays, in examples', examples: [['300% level — Nigeria', 'A first deposit of 10,000 NGN gives a 30,000 NGN bonus, under the 145,600 NGN cap (189,280 NGN with the code).'], ['120% level — Azerbaijan', 'A first deposit of 100 AZN gives a 120 AZN bonus, under the 680 AZN cap (884 AZN with the code).'], ['100% level — France', 'A first deposit of 50 EUR gives a 50 EUR bonus, under the 100 EUR cap (130 EUR with the code).']] },
    ar: { title: 'مستويات مكافأة 888Starz الأربعة', lead: 'ينتمي كل سوق إلى مستوى: 300% أو 200% أو 120% أو 100%. الجدول مرتّب من المستوى الأعلى إلى الأدنى؛ صفِّ حسب المستوى أو ابحث عن بلدك.', search: 'صفِّ حسب البلد…', cols: ['المستوى', 'البلد', 'السقف مع btts221', 'السقف'], empty: 'لا يوجد سوق في هذا المستوى لهذا البحث.', note: 'تظهر شروط العرض الكاملة لدى 888Starz أثناء التسجيل.', exTitle: 'ما يعطيه كل مستوى، بأمثلة', examples: [['مستوى 300% — نيجيريا', 'إيداع أول بقيمة 10,000 NGN يعطي مكافأة 30,000 NGN، دون سقف 145,600 NGN (189,280 NGN مع الرمز).'], ['مستوى 120% — أذربيجان', 'إيداع أول بقيمة 100 AZN يعطي مكافأة 120 AZN، دون سقف 680 AZN (884 AZN مع الرمز).'], ['مستوى 100% — فرنسا', 'إيداع أول بقيمة 50 EUR يعطي مكافأة 50 EUR، دون سقف 100 EUR (130 EUR مع الرمز).']] },
  },
} as const

function fmt(value: number, lang: PromoRefonteLang): string {
  return value.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')
}

function CountryBonusSection({ brand, lang }: { brand: PromoRefonteBrand; lang: PromoRefonteLang }) {
  const c: { title: string; lead: string; search: string; cols: readonly string[]; empty: string; note: string; exTitle: string; examples: readonly (readonly [string, string])[] } = TABLE_COPY[brand][lang]
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState<number | null>(null)
  const q = query.trim().toLowerCase()
  const pool = marketsForBookmaker(brand)
  const sorted = [...pool].sort((a, b) => {
    if (brand === 'melbet') return localizedMarketName(a, lang).localeCompare(localizedMarketName(b, lang), lang)
    if (brand === 'linebet') {
      const d = Number(AFRICA.has(b.code)) - Number(AFRICA.has(a.code))
      if (d !== 0) return d
      return localizedMarketName(a, lang).localeCompare(localizedMarketName(b, lang), lang)
    }
    return b.percent - a.percent || localizedMarketName(a, lang).localeCompare(localizedMarketName(b, lang), lang)
  })
  const rows = sorted.filter((r) => (level === null || r.percent === level) && (q === '' || (localizedMarketName(r, lang).toLowerCase().includes(q) || r.country.toLowerCase().includes(q)) || r.currency.toLowerCase().includes(q)))
  return (
    <>
      <section className={styles.section}>
        <h2>{c.title}</h2>
        <p className={styles.lead}>{c.lead}</p>
        {brand === '888starz' && (
          <div className={styles.tiers}>
            {[300, 200, 120, 100].map((percent) => (
              <article key={percent} className={styles.tier}>
                <strong><bdi dir="ltr">{percent}%</bdi></strong>
                <p>{pool.filter((r) => r.percent === percent).length} {lang === 'ar' ? 'سوقاً' : lang === 'en' ? 'markets' : 'marchés'}</p>
              </article>
            ))}
          </div>
        )}
        <div className={styles.controls}>
          <input className={styles.search} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={c.search} aria-label={c.search} />
          {brand === '888starz' && (
            <div className={styles.filters} role="group" aria-label={c.cols[0]}>
              {[null, 300, 200, 120, 100].map((percent) => (
                <button key={String(percent)} type="button" className={styles.filterBtn} aria-pressed={level === percent} onClick={() => setLevel(percent)}>
                  {percent === null ? (lang === 'ar' ? 'الكل' : lang === 'en' ? 'All' : 'Tous') : `${percent}%`}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table} data-country-bonus-table={brand}>
            <thead><tr>{c.cols.map((col) => <th key={col} scope="col">{col}</th>)}</tr></thead>
            <tbody>
              {rows.map((r) => brand === 'linebet' ? (
                <tr key={r.code}><td className={styles.amount}><bdi dir="ltr">{fmt(r.maxBonus, lang)} {r.currency}</bdi></td><td>{localizedMarketName(r, lang)}</td><td className={styles.percent}><bdi dir="ltr">{r.percent}%</bdi></td><td className={styles.amount}><bdi dir="ltr">{fmt(r.maxWithPromoCode, lang)} {r.currency}</bdi></td></tr>
              ) : brand === 'melbet' ? (
                <tr key={r.code}><td>{localizedMarketName(r, lang)}</td><td className={styles.amount}><bdi dir="ltr">{fmt(r.maxWithPromoCode, lang)} {r.currency}</bdi></td><td className={styles.percent}><bdi dir="ltr">{r.percent}%</bdi></td><td className={styles.amount}><bdi dir="ltr">{fmt(r.maxBonus, lang)} {r.currency}</bdi></td></tr>
              ) : (
                <tr key={r.code}><td className={styles.percent}><bdi dir="ltr">{r.percent}%</bdi></td><td>{localizedMarketName(r, lang)}</td><td className={styles.amount}><bdi dir="ltr">{fmt(r.maxWithPromoCode, lang)} {r.currency}</bdi></td><td className={styles.amount}><bdi dir="ltr">{fmt(r.maxBonus, lang)} {r.currency}</bdi></td></tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={4} className={styles.empty}>{c.empty}</td></tr>}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>{c.note}</p>
      </section>
      <section className={styles.section}>
        <h2>{c.exTitle}</h2>
        <div className={styles.checks}>
          {c.examples.map(([k, v]) => <article key={k} className={styles.check}><h3>{k}</h3><p>{v}</p></article>)}
        </div>
      </section>
    </>
  )
}

export default function PromoRefonte({ brand, lang, variant = 'main', showDownload = true, code, logo, signupUrl, downloadUrl }: {
  brand: PromoRefonteBrand; lang: PromoRefonteLang; variant?: 'main' | 'tutorial'; showDownload?: boolean
  code?: string; logo?: string; signupUrl?: string; downloadUrl?: string
}) {
  const base = BRANDS[brand]
  const b = { ...base, code: code ?? base.code, logo: logo ?? base.logo, signup: signupUrl ?? base.signup, download: downloadUrl ?? base.download }
  const count = marketCountForBookmaker(brand)
  const fill = (text: string) => text.replaceAll('{count}', String(count))
  const raw = COPY[brand][lang]
  const t = { ...raw, ...UI[lang], intro: fill(raw.intro), facts: raw.facts.map(fill), summary: raw.summary.map(([k, v]) => [k, fill(v)] as [string, string]), intents: raw.intents.map(([k, v]) => [k, fill(v)] as [string, string]) }
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const faq = getPromoFaq(brand, lang)
  const h1 = variant === 'tutorial' ? promoSeoTitle(brand, lang, 'tutorial') : promoSeoH1(brand, lang)
  const h1CodeIndex = h1.indexOf(b.code)

  useEffect(() => { trackAffiliateAction(brand, 'promo_view', `promo:${brand}:${lang}`) }, [brand, lang])

  const onCopy = async () => {
    const ok = await copyTextToClipboard(b.code)
    setCopied(ok ? 'ok' : 'fail')
    if (ok) trackAffiliateCodeCopy(brand, `promo-shell-${lang}`)
  }

  return (
    <div className={styles.page} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-refonte={brand} data-brand={brand}>
      <section className={styles.hero}>
        {b.banner ? (
          <img className={styles.heroBanner} src={b.banner[lang]} alt={BANNER_ALT[brand][lang]} width={b.bannerW} height={b.bannerH} fetchPriority="high" />
        ) : (
          <div className={styles.heroUniverse} aria-hidden="true"><span>888</span></div>
        )}
        <p className={styles.badge}>{t.badge} · {promoUpdatedLabel(lang)}</p>
        <img className={styles.logo} src={b.logo} alt={b.name} width={180} height={64} />
        <h1 className={styles.title}>{h1CodeIndex >= 0 ? <>{h1.slice(0, h1CodeIndex)}<bdi dir="ltr" className={styles.titleCode}>{b.code}</bdi>{h1.slice(h1CodeIndex + b.code.length)}</> : h1}</h1>
        <p className={styles.intro}>{t.intro}</p>
        <ul className={styles.facts}>{t.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className={styles.codeCard}>
          <p className={styles.codeLabel}>{t.codeLabel}</p>
          <button type="button" className={styles.copyButton} onClick={onCopy} data-cta={`promo-copy-${brand}-${lang}`}>
            <bdi dir="ltr">{b.code}</bdi><span>{copied === 'ok' ? t.copied : copied === 'fail' ? t.copyFailed : t.copy}</span>
          </button>
          <div className={styles.actions}>
            <a className={styles.cta} href={b.signup} target="_blank" rel="sponsored nofollow noopener noreferrer" data-cta={`promo-signup-${brand}-${lang}`} onClick={() => trackAffiliateAction(brand, 'signup_cta_click', `promo-hero-${lang}`)}>{t.signup}</a>
            {showDownload && <a className={`${styles.cta} ${styles.ctaSecondary}`} href={b.download} target="_blank" rel="sponsored nofollow noopener noreferrer" data-cta={`promo-apk-${brand}-${lang}`} onClick={() => trackAffiliateAction(brand, 'download_click', `promo-apk-${lang}`)}><svg className={styles.playIcon} viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 21h16" /></svg><span>{t.download}</span></a>}
          </div>
          <PromoCodeFeedback lang={lang} bookmaker={brand} />
          <p className={styles.disclosure} data-affiliate-disclosure="operator">{t.disclosure}</p>
        </div>
      </section>

      {brand === '888starz' && <CountryBonusSection brand="888starz" lang={lang} />}
      <section className={styles.section}>
        <h2>{t.summaryTitle}</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <tbody>
              {t.summary.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      {brand === 'linebet' && <CountryBonusSection brand="linebet" lang={lang} />}
      <section className={styles.section}>
        <h2>{t.stepsTitle}</h2>
        <div className={styles.steps}>
          {t.steps.map((s) => <article key={s.n} className={styles.step}><span>{s.n}</span><h3>{s.title}</h3><p>{s.desc}</p></article>)}
        </div>
      </section>

      <section className={styles.section}>
        <h2>{t.intentsTitle}</h2>
        {t.intents.map(([q, a]) => <article key={q} className={styles.check}><h3>{q}</h3><p>{a}</p></article>)}
      </section>

      {brand === 'melbet' && <CountryBonusSection brand="melbet" lang={lang} />}
      <section className={styles.section}>
        <h2>{t.checksTitle}</h2>
        <div className={styles.checks}>
          {t.checks.map(([k, v]) => <article key={k} className={styles.check}><h3>{k}</h3><p>{v}</p></article>)}
        </div>
      </section>

      <section className={styles.section}>
        <h2>{t.faqTitle}</h2>
        <div className={styles.faq}>
          {faq.map((item) => (
            <details key={item.q} className={styles.faqItem}>
              <summary className={styles.faqBtn}>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <p className={styles.footerNote}>{t.responsible}</p>
      </section>
      <div className={styles.stickyBar}>
        <button type="button" className={styles.stickyCode} onClick={onCopy} data-cta={`promo-sticky-copy-${brand}-${lang}`} aria-label={`${b.code} — ${t.copy}`}>
          <bdi dir="ltr">{b.code}</bdi><span>{copied === 'ok' ? t.copied : t.copy}</span>
        </button>
        <a className={styles.stickyCta} href={b.signup} target="_blank" rel="sponsored nofollow noopener noreferrer" data-cta={`promo-sticky-signup-${brand}-${lang}`} onClick={() => trackAffiliateAction(brand, 'signup_cta_click', `promo-sticky-${lang}`)}>{t.signup}</a>
      </div>
    </div>
  )
}
