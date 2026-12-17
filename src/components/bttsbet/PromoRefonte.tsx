'use client'

import { useEffect, useState } from 'react'
import { AFFILIATE } from '@/lib/constants'
import { trackAffiliateAction, trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1, promoSeoTitle, promoUpdatedLabel } from '@/lib/promo-seo'
import PromoCodeFeedback from './PromoCodeFeedback'
import styles from './OneXbetRefonte.module.css'

export type PromoRefonteLang = 'fr' | 'en' | 'ar'
export type PromoRefonteBrand = 'melbet' | 'linebet' | '888starz'

const BRANDS = {
  melbet: { name: 'MelBet', code: 'Bttswin', logo: '/logos/melbet-logo.jpg', signup: AFFILIATE.melbet, download: AFFILIATE.melbetDownload },
  linebet: { name: 'LineBet', code: 'VISION221', logo: '/logos/linebet-logo.jpg', signup: AFFILIATE.linebet, download: AFFILIATE.linebetDownload },
  '888starz': { name: '888Starz', code: 'btts221', logo: '/logos/888starz-logo.jpg', signup: AFFILIATE.star888, download: AFFILIATE.star888Download },
} as const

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
      badge: 'Code promo MelBet', codeLabel: 'Votre code promo MelBet', signup: 'Consulter MelBet', download: 'Télécharger l’APK',
      intro: 'Le code promo MelBet est Bttswin, avec un B majuscule. Saisissez-le dans le champ de code du formulaire d’inscription : le bonus de bienvenue est de 200 % dans les douze pays du tableau ci-dessous, avec un dépôt minimum et un plafond propres à chaque pays. Le code fonctionne aussi au Sénégal, selon l’offre locale affichée dans votre compte.',
      facts: ['Bonus de bienvenue 200 % dans 12 pays', 'Code actif au Sénégal', 'Code exact : Bttswin'],
      summaryTitle: 'Le code Bttswin en résumé',
      summary: [['Code promo', 'Bttswin'], ['Bonus de bienvenue', '200 % dans les 12 pays du tableau'], ['Où saisir le code', 'Champ de code du formulaire d’inscription'], ['Sénégal', 'Code actif, conditions selon l’offre locale'], ['Non disponible', 'Côte d’Ivoire et Royaume-Uni']],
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
      checks: [['Pays', 'Le bonus de 200 % vaut pour les douze pays du tableau ; ailleurs, consultez l’offre locale.'], ['Dépôt minimum', 'Il varie selon le pays, comme indiqué dans le tableau.'], ['Plafond', 'Le plafond avec Bttswin est indiqué par pays dans le tableau.'], ['Conditions de mise', 'Lisez les exigences affichées dans votre compte avant de déposer.']],
      faqTitle: 'Questions fréquentes sur le code MelBet',
    },
    en: {
      badge: 'MelBet promo code', codeLabel: 'Your MelBet promo code', signup: 'Visit MelBet', download: 'Download APK',
      intro: 'The MelBet promo code is Bttswin, with a capital B. Enter it in the code field on the registration form: the welcome bonus is 200% in the twelve countries in the table below, with a minimum deposit and cap for each country. The code also works in Senegal, under the local offer shown in your account.',
      facts: ['200% welcome bonus in 12 countries', 'Code active in Senegal', 'Exact code: Bttswin'],
      summaryTitle: 'The Bttswin code at a glance',
      summary: [['Promo code', 'Bttswin'], ['Welcome bonus', '200% in the 12 countries in the table'], ['Where to enter it', 'Code field on the registration form'], ['Senegal', 'Code active, local offer terms apply'], ['Unavailable', 'Côte d’Ivoire and the United Kingdom']],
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
      checks: [['Country', 'The 200% bonus applies to the twelve countries in the table; elsewhere, check the local offer.'], ['Minimum deposit', 'It varies by country, as shown in the table.'], ['Cap', 'The cap with Bttswin is shown per country in the table.'], ['Wagering terms', 'Read the requirements shown in your account before depositing.']],
      faqTitle: 'MelBet promo code FAQ',
    },
    ar: {
      badge: 'برومو كود MelBet', codeLabel: 'رمز MelBet الترويجي', signup: 'زيارة MelBet', download: 'تنزيل التطبيق',
      intro: 'رمز MelBet الترويجي هو Bttswin بحرف B كبير. أدخله في خانة الرمز بنموذج التسجيل: مكافأة الترحيب 200% في الدول الاثنتي عشرة الواردة في الجدول أدناه، مع حد أدنى للإيداع وسقف خاصين بكل بلد. ويعمل الرمز أيضاً في السنغال وفق العرض المحلي الظاهر في حسابك.',
      facts: ['مكافأة ترحيب 200% في 12 دولة', 'الرمز نشط في السنغال', 'الرمز بالضبط: Bttswin'],
      summaryTitle: 'رمز Bttswin باختصار',
      summary: [['الرمز الترويجي', 'Bttswin'], ['مكافأة الترحيب', '200% في الدول الـ12 في الجدول'], ['أين تُدخله', 'خانة الرمز في نموذج التسجيل'], ['السنغال', 'الرمز نشط والشروط حسب العرض المحلي'], ['غير متاح', 'ساحل العاج والمملكة المتحدة']],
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
      checks: [['البلد', 'مكافأة 200% للدول الاثنتي عشرة في الجدول؛ وفي غيرها راجع العرض المحلي.'], ['الحد الأدنى للإيداع', 'يختلف حسب البلد كما في الجدول.'], ['السقف', 'سقف المكافأة مع Bttswin مذكور لكل بلد في الجدول.'], ['شروط الرهان', 'اقرأ المتطلبات الظاهرة في حسابك قبل الإيداع.']],
      faqTitle: 'أسئلة شائعة عن رمز MelBet',
    },
  },
  linebet: {
    fr: {
      badge: 'Code promo LineBet', codeLabel: 'Votre code promo LineBet', signup: 'Consulter LineBet', download: 'Télécharger l’APK',
      intro: 'Le code promo LineBet est VISION221, en majuscules. Copiez-le exactement et saisissez-le dans le champ de code du formulaire d’inscription, puis consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte avant de déposer.',
      facts: ['Code exact : VISION221', 'À saisir à l’inscription', 'Offres selon le pays'],
      summaryTitle: 'Le code VISION221 en résumé',
      summary: [['Code promo', 'VISION221'], ['Où saisir le code', 'Champ de code du formulaire d’inscription'], ['Offre associée', 'Selon le pays et le compte, à vérifier avant de déposer'], ['Dépôt minimum et plafond', 'Affichés par LineBet dans votre compte']],
      intentsTitle: 'Questions avant de vous inscrire',
      intents: [
        ['Où saisir le code promo LineBet VISION221 ?', 'Dans le champ de code proposé pendant l’inscription, avant de confirmer le formulaire. Recopiez VISION221 en majuscules, sans espace.'],
        ['Je suis déjà inscrit chez LineBet, puis-je utiliser VISION221 ?', 'Le code se saisit à l’inscription. Si votre compte existe déjà, consultez les promotions affichées dans votre compte : BTTSPredict ne peut pas garantir l’ajout du code après la création du compte.'],
        ['Existe-t-il un bonus LineBet sans dépôt avec VISION221 ?', 'Aucun bonus sans dépôt n’est promis sur cette page. Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte.'],
        ['Pourquoi mon code LineBet ne fonctionne-t-il pas ?', 'Vérifiez les majuscules (VISION221), l’absence d’espace, le champ utilisé et la disponibilité de LineBet et de l’offre dans votre pays.'],
        ['Le code VISION221 fonctionne-t-il sur l’application ?', 'Si le formulaire d’inscription de l’application affiche un champ de code, saisissez VISION221 avant de confirmer, puis contrôlez l’offre dans votre compte.'],
      ],
      stepsTitle: 'Comment utiliser le code VISION221',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ de code proposé lors de l’inscription.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Consultez le bonus, le dépôt minimum et les conditions de mise affichés dans votre compte.' },
      ],
      checksTitle: 'À vérifier avant de déposer',
      checks: [['Éligibilité', 'Vérifiez que LineBet et l’offre sont disponibles dans votre pays.'], ['Dépôt minimum', 'Consultez le montant affiché dans votre compte.'], ['Plafond', 'Vérifiez le plafond de l’offre proposée pour votre compte.'], ['Conditions de mise', 'Lisez les exigences de mise et la durée de validité avant de déposer.']],
      faqTitle: 'Questions fréquentes sur le code LineBet',
    },
    en: {
      badge: 'LineBet promo code', codeLabel: 'Your LineBet promo code', signup: 'Visit LineBet', download: 'Download APK',
      intro: 'The LineBet promo code is VISION221, in uppercase. Copy it exactly and enter it in the code field on the registration form, then check the offers available in your country and the terms shown in your account before depositing.',
      facts: ['Exact code: VISION221', 'Enter it at registration', 'Offers vary by country'],
      summaryTitle: 'The VISION221 code at a glance',
      summary: [['Promo code', 'VISION221'], ['Where to enter it', 'Code field on the registration form'], ['Linked offer', 'Depends on country and account; check before depositing'], ['Minimum deposit and cap', 'Shown by LineBet in your account']],
      intentsTitle: 'Questions before you register',
      intents: [
        ['Where do I enter the LineBet promo code VISION221?', 'In the code field shown during registration, before confirming the form. Copy VISION221 in uppercase, with no spaces.'],
        ['I already have a LineBet account — can I use VISION221?', 'The code is entered at registration. If your account already exists, check the promotions shown in your account: BTTSPredict cannot guarantee adding the code after sign-up.'],
        ['Is there a LineBet no-deposit bonus with VISION221?', 'No no-deposit bonus is promised on this page. Check the offers available in your country and the terms shown in your account.'],
        ['Why is my LineBet code not working?', 'Check the uppercase spelling (VISION221), no spaces, the field used, and LineBet and offer availability in your country.'],
        ['Does VISION221 work in the app?', 'If the app registration form shows a code field, enter VISION221 before confirming, then check the offer in your account.'],
      ],
      stepsTitle: 'How to use the VISION221 code',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the uppercase letters and add no spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type VISION221 in the code field shown during registration.' },
        { n: '03', title: 'Check the offer', desc: 'Review the bonus, minimum deposit and wagering terms shown in your account.' },
      ],
      checksTitle: 'Check before depositing',
      checks: [['Eligibility', 'Check that LineBet and the offer are available in your country.'], ['Minimum deposit', 'Check the amount shown in your account.'], ['Cap', 'Check the cap of the offer available to your account.'], ['Wagering terms', 'Read the wagering requirements and validity period before depositing.']],
      faqTitle: 'LineBet promo code FAQ',
    },
    ar: {
      badge: 'برومو كود LineBet', codeLabel: 'رمز LineBet الترويجي', signup: 'زيارة LineBet', download: 'تنزيل التطبيق',
      intro: 'رمز LineBet الترويجي هو VISION221 بالأحرف الكبيرة. انسخه كما هو وأدخله في خانة الرمز بنموذج التسجيل، ثم اطّلع على العروض المتاحة في بلدك والشروط الظاهرة في حسابك قبل الإيداع.',
      facts: ['الرمز بالضبط: VISION221', 'أدخله عند التسجيل', 'العروض حسب البلد'],
      summaryTitle: 'رمز VISION221 باختصار',
      summary: [['الرمز الترويجي', 'VISION221'], ['أين تُدخله', 'خانة الرمز في نموذج التسجيل'], ['العرض المرتبط', 'حسب البلد والحساب؛ تحقق قبل الإيداع'], ['الحد الأدنى والسقف', 'يظهران لدى LineBet في حسابك']],
      intentsTitle: 'أسئلة قبل التسجيل',
      intents: [
        ['أين أُدخل برومو كود LineBet VISION221؟', 'في خانة الرمز الظاهرة أثناء التسجيل، قبل تأكيد النموذج. انسخ VISION221 بالأحرف الكبيرة دون مسافات.'],
        ['لدي حساب LineBet بالفعل، هل يمكنني استخدام VISION221؟', 'يُدخل الرمز عند التسجيل. إذا كان حسابك موجوداً، راجع العروض الظاهرة فيه: لا يضمن BTTSPredict إضافة الرمز بعد إنشاء الحساب.'],
        ['هل توجد مكافأة LineBet دون إيداع مع VISION221؟', 'لا نعد بأي مكافأة دون إيداع في هذه الصفحة. اطّلع على العروض المتاحة في بلدك والشروط الظاهرة في حسابك.'],
        ['لماذا لا يعمل رمز LineBet؟', 'تحقق من الأحرف الكبيرة (VISION221) دون مسافات، ومن الخانة المستخدمة، ومن توفر LineBet والعرض في بلدك.'],
        ['هل يعمل VISION221 في التطبيق؟', 'إذا أظهر نموذج التسجيل في التطبيق خانة للرمز، أدخل VISION221 قبل التأكيد ثم تحقق من العرض في حسابك.'],
      ],
      stepsTitle: 'كيفية استخدام رمز VISION221',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة دون مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب VISION221 في خانة الرمز الظاهرة أثناء التسجيل.' },
        { n: '03', title: 'تحقق من العرض', desc: 'راجع المكافأة والحد الأدنى للإيداع وشروط الرهان الظاهرة في حسابك.' },
      ],
      checksTitle: 'تحقق قبل الإيداع',
      checks: [['الأهلية', 'تحقق من توفر LineBet والعرض في بلدك.'], ['الحد الأدنى للإيداع', 'راجع المبلغ الظاهر في حسابك.'], ['السقف', 'تحقق من سقف العرض المتاح لحسابك.'], ['شروط الرهان', 'اقرأ متطلبات الرهان ومدة الصلاحية قبل الإيداع.']],
      faqTitle: 'أسئلة شائعة عن رمز LineBet',
    },
  },
  '888starz': {
    fr: {
      badge: 'Code promo 888Starz', codeLabel: 'Votre code promo 888Starz', signup: 'Consulter 888Starz', download: 'Télécharger l’APK',
      intro: 'Le code promo 888Starz est btts221, en minuscules. Saisissez-le dans le champ de code du formulaire d’inscription pour le bonus de bienvenue de 200 %, puis vérifiez le plafond, le dépôt minimum et les conditions affichés dans votre compte avant de déposer.',
      facts: ['Bonus de bienvenue 200 %', 'Code exact : btts221', 'À saisir à l’inscription'],
      summaryTitle: 'Le code btts221 en résumé',
      summary: [['Code promo', 'btts221'], ['Bonus de bienvenue', '200 %'], ['Où saisir le code', 'Champ de code du formulaire d’inscription'], ['Plafond et dépôt minimum', 'Affichés par 888Starz dans votre compte']],
      intentsTitle: 'Questions avant de vous inscrire',
      intents: [
        ['Où saisir le code promo 888Starz btts221 ?', 'Dans le champ de code proposé pendant l’inscription, avant de confirmer le formulaire. Recopiez btts221 en minuscules, sans espace.'],
        ['Je suis déjà inscrit chez 888Starz, puis-je utiliser btts221 ?', 'Le code se saisit à l’inscription. Si votre compte existe déjà, consultez les promotions affichées dans votre compte : BTTSPredict ne peut pas garantir l’ajout du code après la création du compte.'],
        ['Existe-t-il un bonus 888Starz sans dépôt avec btts221 ?', 'Aucun bonus sans dépôt n’est promis sur cette page. Vérifiez l’offre de bienvenue affichée dans votre compte avant de déposer.'],
        ['Pourquoi mon code 888Starz ne fonctionne-t-il pas ?', 'Vérifiez les minuscules (btts221), l’absence d’espace, le champ utilisé et la disponibilité de 888Starz et de l’offre dans votre pays.'],
        ['Le code btts221 fonctionne-t-il sur l’application ?', 'Si le formulaire d’inscription de l’application affiche un champ de code, saisissez btts221 avant de confirmer, puis contrôlez l’offre dans votre compte.'],
      ],
      stepsTitle: 'Comment utiliser le code btts221',
      steps: [
        { n: '01', title: 'Copier btts221', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez btts221 dans le champ de code proposé lors de l’inscription.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Vérifiez le bonus de 200 %, le plafond et le dépôt minimum affichés dans votre compte.' },
      ],
      checksTitle: 'À vérifier avant de déposer',
      checks: [['Éligibilité', 'Vérifiez que 888Starz et l’offre sont disponibles dans votre pays.'], ['Plafond', 'Consultez le plafond du bonus affiché dans votre compte.'], ['Dépôt minimum', 'Consultez le montant affiché lors de l’inscription.'], ['Conditions de mise', 'Lisez les exigences de mise et la durée de validité avant de déposer.']],
      faqTitle: 'Questions fréquentes sur le code 888Starz',
    },
    en: {
      badge: '888Starz promo code', codeLabel: 'Your 888Starz promo code', signup: 'Visit 888Starz', download: 'Download APK',
      intro: 'The 888Starz promo code is btts221, in lowercase. Enter it in the code field on the registration form for the 200% welcome bonus, then check the cap, minimum deposit and terms shown in your account before depositing.',
      facts: ['200% welcome bonus', 'Exact code: btts221', 'Enter it at registration'],
      summaryTitle: 'The btts221 code at a glance',
      summary: [['Promo code', 'btts221'], ['Welcome bonus', '200%'], ['Where to enter it', 'Code field on the registration form'], ['Cap and minimum deposit', 'Shown by 888Starz in your account']],
      intentsTitle: 'Questions before you register',
      intents: [
        ['Where do I enter the 888Starz promo code btts221?', 'In the code field shown during registration, before confirming the form. Copy btts221 in lowercase, with no spaces.'],
        ['I already have an 888Starz account — can I use btts221?', 'The code is entered at registration. If your account already exists, check the promotions shown in your account: BTTSPredict cannot guarantee adding the code after sign-up.'],
        ['Is there an 888Starz no-deposit bonus with btts221?', 'No no-deposit bonus is promised on this page. Check the welcome offer shown in your account before depositing.'],
        ['Why is my 888Starz code not working?', 'Check the lowercase spelling (btts221), no spaces, the field used, and 888Starz and offer availability in your country.'],
        ['Does btts221 work in the app?', 'If the app registration form shows a code field, enter btts221 before confirming, then check the offer in your account.'],
      ],
      stepsTitle: 'How to use the btts221 code',
      steps: [
        { n: '01', title: 'Copy btts221', desc: 'Copy the code in lowercase, with no spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type btts221 in the code field shown during registration.' },
        { n: '03', title: 'Check the offer', desc: 'Verify the 200% bonus, cap and minimum deposit shown in your account.' },
      ],
      checksTitle: 'Check before depositing',
      checks: [['Eligibility', 'Check that 888Starz and the offer are available in your country.'], ['Cap', 'Check the bonus cap shown in your account.'], ['Minimum deposit', 'Check the amount shown during registration.'], ['Wagering terms', 'Read the wagering requirements and validity period before depositing.']],
      faqTitle: '888Starz promo code FAQ',
    },
    ar: {
      badge: 'برومو كود 888Starz', codeLabel: 'رمز 888Starz الترويجي', signup: 'زيارة 888Starz', download: 'تنزيل التطبيق',
      intro: 'رمز 888Starz الترويجي هو btts221 بالأحرف الصغيرة. أدخله في خانة الرمز بنموذج التسجيل للحصول على مكافأة الترحيب 200%، ثم تحقق من السقف والحد الأدنى للإيداع والشروط الظاهرة في حسابك قبل الإيداع.',
      facts: ['مكافأة ترحيب 200%', 'الرمز بالضبط: btts221', 'أدخله عند التسجيل'],
      summaryTitle: 'رمز btts221 باختصار',
      summary: [['الرمز الترويجي', 'btts221'], ['مكافأة الترحيب', '200%'], ['أين تُدخله', 'خانة الرمز في نموذج التسجيل'], ['السقف والحد الأدنى', 'يظهران لدى 888Starz في حسابك']],
      intentsTitle: 'أسئلة قبل التسجيل',
      intents: [
        ['أين أُدخل برومو كود 888Starz btts221؟', 'في خانة الرمز الظاهرة أثناء التسجيل، قبل تأكيد النموذج. انسخ btts221 بالأحرف الصغيرة دون مسافات.'],
        ['لدي حساب 888Starz بالفعل، هل يمكنني استخدام btts221؟', 'يُدخل الرمز عند التسجيل. إذا كان حسابك موجوداً، راجع العروض الظاهرة فيه: لا يضمن BTTSPredict إضافة الرمز بعد إنشاء الحساب.'],
        ['هل توجد مكافأة 888Starz دون إيداع مع btts221؟', 'لا نعد بأي مكافأة دون إيداع في هذه الصفحة. تحقق من عرض الترحيب الظاهر في حسابك قبل الإيداع.'],
        ['لماذا لا يعمل رمز 888Starz؟', 'تحقق من الأحرف الصغيرة (btts221) دون مسافات، ومن الخانة المستخدمة، ومن توفر 888Starz والعرض في بلدك.'],
        ['هل يعمل btts221 في التطبيق؟', 'إذا أظهر نموذج التسجيل في التطبيق خانة للرمز، أدخل btts221 قبل التأكيد ثم تحقق من العرض في حسابك.'],
      ],
      stepsTitle: 'كيفية استخدام رمز btts221',
      steps: [
        { n: '01', title: 'انسخ btts221', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب btts221 في خانة الرمز الظاهرة أثناء التسجيل.' },
        { n: '03', title: 'تحقق من العرض', desc: 'راجع مكافأة 200% والسقف والحد الأدنى للإيداع الظاهرة في حسابك.' },
      ],
      checksTitle: 'تحقق قبل الإيداع',
      checks: [['الأهلية', 'تحقق من توفر 888Starz والعرض في بلدك.'], ['السقف', 'راجع سقف المكافأة الظاهر في حسابك.'], ['الحد الأدنى للإيداع', 'راجع المبلغ الظاهر أثناء التسجيل.'], ['شروط الرهان', 'اقرأ متطلبات الرهان ومدة الصلاحية قبل الإيداع.']],
      faqTitle: 'أسئلة شائعة عن رمز 888Starz',
    },
  },
}

export default function PromoRefonte({ brand, lang, variant = 'main', showDownload = true, code, logo, signupUrl, downloadUrl }: {
  brand: PromoRefonteBrand; lang: PromoRefonteLang; variant?: 'main' | 'tutorial'; showDownload?: boolean
  code?: string; logo?: string; signupUrl?: string; downloadUrl?: string
}) {
  const base = BRANDS[brand]
  const b = { ...base, code: code ?? base.code, logo: logo ?? base.logo, signup: signupUrl ?? base.signup, download: downloadUrl ?? base.download }
  const t = { ...COPY[brand][lang], ...UI[lang] }
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const faq = getPromoFaq(brand, lang)
  const h1 = variant === 'tutorial' ? promoSeoTitle(brand, lang, 'tutorial') : promoSeoH1(brand, lang)

  useEffect(() => { trackAffiliateAction(brand, 'promo_view', `promo:${brand}:${lang}`) }, [brand, lang])

  const onCopy = async () => {
    const ok = await copyTextToClipboard(b.code)
    setCopied(ok ? 'ok' : 'fail')
    if (ok) trackAffiliateCodeCopy(brand, `promo-shell-${lang}`)
  }

  return (
    <div className={styles.page} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-refonte={brand}>
      <section className={styles.hero}>
        <p className={styles.badge}>{t.badge} · {promoUpdatedLabel(lang)}</p>
        <img className={styles.logo} src={b.logo} alt={b.name} width={180} height={64} />
        <h1 className={styles.title}>{h1}</h1>
        <p className={styles.intro}>{t.intro}</p>
        <ul className={styles.facts}>{t.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className={styles.codeCard}>
          <p className={styles.codeLabel}>{t.codeLabel}</p>
          <button type="button" className={styles.copyButton} onClick={onCopy} data-cta={`promo-copy-${brand}-${lang}`}>
            <bdi dir="ltr">{b.code}</bdi><span>{copied === 'ok' ? t.copied : copied === 'fail' ? t.copyFailed : t.copy}</span>
          </button>
          <div className={styles.actions}>
            <a className={styles.cta} href={b.signup} target="_blank" rel="sponsored nofollow noopener noreferrer" data-cta={`promo-signup-${brand}-${lang}`} onClick={() => trackAffiliateAction(brand, 'signup_cta_click', `promo-hero-${lang}`)}>{t.signup}</a>
            {showDownload && <a className={`${styles.cta} ${styles.ctaSecondary}`} href={b.download} target="_blank" rel="sponsored nofollow noopener noreferrer" data-cta={`promo-apk-${brand}-${lang}`} onClick={() => trackAffiliateAction(brand, 'download_click', `promo-apk-${lang}`)}>{t.download}</a>}
          </div>
          <PromoCodeFeedback lang={lang} bookmaker={brand} />
          <p className={styles.disclosure} data-affiliate-disclosure="operator">{t.disclosure}</p>
        </div>
      </section>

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
    </div>
  )
}
