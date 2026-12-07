'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import dynamic from 'next/dynamic'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import { localizedPath, type Locale } from '@/lib/i18n'
import { trackAffiliateAction } from '@/lib/affiliateTracking'
import VipWinHistory from './VipWinHistory'
import VipLockedPicks from './VipLockedPicks'
import VipJourneyModal from './VipJourneyModal'
import VipPlans from './VipPlans'
import VipCryptoCheckout from './VipCryptoCheckout'
import './vip.css'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })
const ErrorBoundary = dynamic(() => import('@/components/bttsbet/ErrorBoundary'), { loading: () => null })

/* ─────────── Parcours VIP — quatre partenaires, deux prioritaires ─────
   L’inscription et les conditions sont consultées sur les guides promo
   dédiés; l’accès VIP fait ensuite l’objet d’une validation manuelle.
   ──────────────────────────────────────────────────────────────────── */
type VipBook = '1xbet' | 'linebet' | 'melbet' | '888starz'

const VIP_PARTNERS: Record<VipBook, { brand: string; guide: string }> = {
  '1xbet': { brand: '1xBet', guide: '/code-promo-1xbet' },
  linebet: { brand: 'Linebet', guide: '/code-promo-linebet-senegal' },
  melbet: { brand: 'MelBet', guide: '/code-promo-melbet' },
  '888starz': { brand: '888Starz', guide: '/bonus-888starz-btts221' },
}
const VIP_BOOKS: VipBook[] = ['1xbet', 'linebet', 'melbet', '888starz']
const VIP_LOGOS: Record<VipBook, string> = {
  '1xbet': '/logos/1xbet-logo.png',
  linebet: '/logos/linebet-logo.jpg',
  melbet: '/logos/melbet-logo.jpg',
  '888starz': '/logos/888starz-logo.jpg',
}

/* ────────────────────────── Icônes inline ────────────────────────── */

const Icon = {
  shield: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /></svg>
  ),
  eye: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="12" cy="12" r="3" /></svg>
  ),
  clock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
  ),
  check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
  ),
  copy: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
  ),
  lock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
  ),
  crown: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 18h20M4 18l-1.5-9 5.5 4 4-7 4 7 5.5-4L20 18" /></svg>
  ),
  spark: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" /></svg>
  ),
  target: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
  ),
  chart: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M7 15l4-6 4 3 5-8" /></svg>
  ),
  users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
}

type VipPageText = {
  eyebrow: string; freeLink: string; trust1: string; trust2: string
  memberTop: string; memberKind: string; memberPerks: string; memberVerified: string
  benefitsEyebrow: string; benefitsTitle: string
  b1Title: string; b1Desc: string; b2Title: string; b2Desc: string
  b3Title: string; b3Desc: string; b4Title: string; b4Desc: string
  b5Title: string; b5Desc: string; b6Title: string; b6Desc: string
  trustEyebrow: string; trustTitle: string; trustDesc: string; trustLink: string
  faqTitle: string; faq1Q: string; faq1A: string; faq2Q: string; faq2A: string
  faq3Q: string; faq3A: string; faq4Q: string; faq4A: string; faq5Q: string; faq5A: string
  finalTitle: string; finalDesc: string; responsible: string; footerNote: string
}

const VIP_PAGE_COPY: Record<Locale, VipPageText> = {
  fr: {
    eyebrow: 'Accès VIP privé', freeLink: 'Pronostics gratuits', trust1: 'Scores vérifiés ESPN',
    trust2: 'Historique VIP',
    memberTop: 'BTTSPredict', memberKind: 'Essai gratuit de 72 heures après confirmation',
    memberPerks: 'Pronostics · Statistiques complètes · Notifications · Alertes de signaux',
    memberVerified: 'Accès en préparation',
    benefitsEyebrow: 'Espace VIP',
    benefitsTitle: 'L’accès VIP comprend les pronostics, les statistiques, les notifications et les alertes.',
    b1Title: 'Essai VIP gratuit de 72 h', b1Desc: 'L’accès est disponible pendant 72 heures après confirmation de votre demande.',
    b2Title: 'Pronostics VIP', b2Desc: 'Les pronostics à venir sont réservés aux membres VIP.',
    b3Title: 'Statistiques complètes', b3Desc: 'Les statistiques complètes sont réservées à l’accès VIP approuvé; aucun chiffre de performance n’est promis ici.',
    b4Title: 'Notifications', b4Desc: 'Les notifications sont réservées aux membres dont l’accès VIP a été approuvé.',
    b5Title: 'Alertes de signaux', b5Desc: 'Les alertes de signaux sont réservées aux membres dont l’accès VIP a été approuvé.',
    b6Title: 'Activation de l’accès', b6Desc: 'Votre espace VIP devient accessible après confirmation de votre demande.',
    trustEyebrow: 'Confiance & transparence', trustTitle: 'Vérifiable — pas des promesses',
    trustDesc: 'Les pronostics publics restent consultables avec leurs résultats. Aucun gain n’est garanti; les paris sportifs comportent des risques.', trustLink: 'Historique VIP',
    faqTitle: 'Questions fréquentes',
    faq1Q: 'Les offres sont-elles identiques partout ?', faq1A: 'Non. Les informations et conditions peuvent varier selon l’opérateur et le pays. Consulte le guide dédié et les informations actuelles de l’opérateur.',
    faq2Q: 'Où trouver le code promo ?', faq2A: 'Le code exact de chaque partenaire figure sur son guide dédié. Cette page VIP générale ne révèle pas de code.',
    faq3Q: 'Comment obtenir l’accès VIP ?', faq3A: 'Pour l’essai gratuit, suis le parcours bookmaker. Gold et Diamond+ sont activés après confirmation du paiement crypto.',
    faq4Q: 'Quel identifiant faut-il fournir ?', faq4A: 'Le formulaire demande l’identifiant de ton compte bookmaker. N’envoie aucune pièce d’identité, aucun mot de passe, PIN ou code OTP.',
    faq5Q: 'Des gains sont-ils garantis ?', faq5A: 'Non. Aucun résultat n’est garanti dans les paris sportifs. Ne mise jamais plus que ce que tu peux te permettre de perdre (18+).',
    finalTitle: 'Demander l’accès VIP', finalDesc: 'Pour l’essai gratuit de 72 h, conserve le parcours bookmaker avec dépôt minimum de 3 $. Gold et Diamond+ disposent d’un paiement crypto séparé.',
    responsible: '18+ · Les paris sportifs comportent des risques. Aucun gain n’est garanti. Joue de manière responsable.',
    footerNote: 'Le dépôt bookmaker de 3 $ concerne uniquement l’essai gratuit de 72 h. Gold et Diamond+ se règlent séparément en USDT TRC20, TRX, Bitcoin, Solana ou Dogecoin. Choisis aussi de recevoir tes pronostics sur Telegram ou WhatsApp.',
  },
  en: {
    eyebrow: 'Private VIP access', freeLink: 'Free predictions', trust1: 'Scores checked against ESPN',
    trust2: 'VIP history',
    memberTop: 'BTTSPredict', memberKind: '72-hour free trial after approval',
    memberPerks: 'VIP picks · Full stats · Notifications · Signal alerts',
    memberVerified: 'Locked until approved',
    benefitsEyebrow: 'VIP area',
    benefitsTitle: 'VIP access includes picks, stats, notifications and signal alerts.',
    b1Title: 'Free 72-hour VIP trial', b1Desc: 'Access lasts 72 hours after your request is approved.',
    b2Title: 'VIP picks', b2Desc: 'Upcoming picks are reserved for VIP members.',
    b3Title: 'Full stats', b3Desc: 'Full statistics are reserved for approved VIP access; no performance figures are promised here.',
    b4Title: 'Notifications', b4Desc: 'Notifications are reserved for members whose VIP access has been approved.',
    b5Title: 'Signal alerts', b5Desc: 'Signal alerts are reserved for members whose VIP access has been approved.',
    b6Title: 'Access activation', b6Desc: 'Your VIP area becomes available once your request is confirmed.',
    trustEyebrow: 'Trust & transparency', trustTitle: 'Verifiable, not promised',
    trustDesc: 'Public predictions and their results remain available to review. No win is guaranteed; sports betting carries risk.', trustLink: 'VIP history',
    faqTitle: 'Frequently asked questions',
    faq1Q: 'Are offers the same everywhere?', faq1A: 'No. Information and terms may vary by operator and country. Check the dedicated guide and the operator’s current information.',
    faq2Q: 'Where do I find the promo code?', faq2A: 'Each partner’s exact code is on its dedicated guide. This general VIP page does not reveal codes.',
    faq3Q: 'How do I get VIP access?', faq3A: 'Follow the bookmaker steps for the free trial. Gold and Diamond+ are activated after the crypto payment is confirmed.',
    faq4Q: 'What identifier should I provide?', faq4A: 'The request form asks for your bookmaker account ID. Do not send identity documents, passwords, PINs or OTPs.',
    faq5Q: 'Are wins guaranteed?', faq5A: 'No. No sports betting result is guaranteed. Never bet more than you can afford to lose (18+).',
    finalTitle: 'Request VIP access', finalDesc: 'For the 72-hour free trial, keep the bookmaker route with its $3 minimum deposit. Gold and Diamond+ have a separate crypto checkout.',
    responsible: '18+ · Sports betting carries risk. No wins are guaranteed. Please play responsibly.',
    footerNote: 'The $3 bookmaker deposit applies only to the 72-hour free trial. Gold and Diamond+ are paid separately in USDT TRC20, TRX, Bitcoin, Solana or Dogecoin. Choose Telegram or WhatsApp to receive your picks.',
  },
  ar: {
    eyebrow: 'وصول VIP خاص', freeLink: 'التوقعات المجانية', trust1: 'نتائج متحققة من ESPN',
    trust2: 'سجل VIP',
    memberTop: 'BTTSPredict', memberKind: 'تجربة VIP مجانية لمدة 72 ساعة بعد الموافقة',
    memberPerks: 'توقعات VIP · إحصاءات كاملة · إشعارات · تنبيهات الإشارات',
    memberVerified: 'مقفل حتى الموافقة',
    benefitsEyebrow: 'مساحة VIP',
    benefitsTitle: 'تجربة VIP مجانية لمدة 72 ساعة بعد الموافقة، مع توقعات وإحصاءات وإشعارات وتنبيهات',
    b1Title: 'تجربة VIP مجانية لمدة 72 ساعة', b1Desc: 'يستمر الوصول لمدة 72 ساعة بعد الموافقة على طلبك.',
    b2Title: 'توقعات VIP', b2Desc: 'تبقى التوقعات القادمة مخفية عن المساحة العامة ومقفلة حتى الموافقة.',
    b3Title: 'إحصاءات كاملة', b3Desc: 'الإحصاءات الكاملة مخصصة لوصول VIP الموافق عليه؛ لا نعد هنا بأرقام أداء.',
    b4Title: 'الإشعارات', b4Desc: 'الإشعارات مخصصة للأعضاء الذين تمت الموافقة على وصولهم إلى VIP.',
    b5Title: 'تنبيهات الإشارات', b5Desc: 'تنبيهات الإشارات مخصصة للأعضاء الذين تمت الموافقة على وصولهم إلى VIP.',
    b6Title: 'تفعيل الوصول', b6Desc: 'تصبح مساحة VIP متاحة بعد تأكيد طلبك.',
    trustEyebrow: 'الثقة والشفافية', trustTitle: 'قابل للتحقق — بلا وعود',
    trustDesc: 'يمكن مراجعة التوقعات العامة ونتائجها. لا توجد أرباح مضمونة؛ وتنطوي المراهنات الرياضية على مخاطر.', trustLink: 'سجل VIP',
    faqTitle: 'الأسئلة الشائعة',
    faq1Q: 'هل العروض متطابقة في كل مكان؟', faq1A: 'لا. قد تختلف المعلومات والشروط حسب المشغل والبلد. راجع الدليل المخصص والمعلومات الحالية لدى المشغل.',
    faq2Q: 'أين أجد الرمز الترويجي؟', faq2A: 'يوجد الرمز الدقيق لكل شريك في دليله المخصص. لا تكشف صفحة VIP العامة هذه الرموز.',
    faq3Q: 'كيف أحصل على وصول VIP؟', faq3A: 'اتبع خطوات شركة المراهنات للتجربة المجانية. يتم تفعيل Gold وDiamond+ بعد تأكيد الدفع بالعملات الرقمية.',
    faq4Q: 'ما المعرّف المطلوب؟', faq4A: 'يطلب النموذج معرّف حساب شركة المراهنات. لا ترسل وثائق هوية أو كلمات مرور أو PIN أو رموز OTP.',
    faq5Q: 'هل الأرباح مضمونة؟', faq5A: 'لا. لا توجد نتيجة مضمونة في المراهنات الرياضية. لا تراهن بأكثر مما يمكنك تحمل خسارته (18+).',
    finalTitle: 'اطلب الوصول إلى VIP', finalDesc: 'للتجربة المجانية لمدة 72 ساعة، استخدم مسار شركة المراهنات مع حد أدنى للإيداع قدره 3 دولارات. تتمتع باقتا Gold وDiamond+ بمسار دفع منفصل بالعملات الرقمية.',
    responsible: '18+ · تنطوي المراهنات الرياضية على مخاطر. لا توجد أرباح مضمونة. العب بمسؤولية.',
    footerNote: 'إيداع 3 دولارات لدى شركة المراهنات يخص التجربة المجانية لمدة 72 ساعة فقط. يتم دفع Gold وDiamond+ بشكل منفصل عبر USDT TRC20 أو TRX أو Bitcoin أو Solana أو Dogecoin. اختر تيليجرام أو واتساب لاستلام التوقعات.',
  },
}

/* ────────────── Parcours VIP — quatre étapes ordonnées ────────────── */
type VipFlowCopy = {
  eyebrow: string; title: string; sub: string
  guidePanelTitle: string; guidePanelText: string
  accessPanelTitle: string; accessPanelText: string; deliveryText: string
  heroCta: string; finalCta: string; statusTitle: string; statusText: string; wizardStart: string
  wizardSteps: { title: string; body: string }[]
}

const VIP_FLOW: Record<Locale, VipFlowCopy> = {
  fr: {
    eyebrow: 'Parcours d’accès', title: 'Essai gratuit 72 h et abonnements VIP',
    sub: 'Pour l’essai gratuit de 72 h : inscription bookmaker et dépôt minimum de 3 $. Gold et Diamond+ se règlent séparément en crypto.',
    guidePanelTitle: 'Guides promo — codes et conditions',
    guidePanelText: 'Les codes exacts et les liens existants se trouvent sur les guides dédiés. Vérifie les conditions actuelles auprès de l’opérateur avant toute action.',
    accessPanelTitle: 'Comment obtenir l’accès VIP',
    accessPanelText: 'Suis les quatre étapes et utilise Telegram pour le suivi de ta demande. Aucun document d’identité ni mot de passe n’est demandé.',
    deliveryText: 'Après examen de votre demande, vous accédez aux pronostics VIP, aux statistiques, aux notifications et aux alertes. Aucun résultat n’est garanti.',
    heroCta: 'Débloquer le VIP', finalCta: 'Demander mon accès VIP',
    statusTitle: 'Accès verrouillé',
    statusText: 'L’accès VIP est activé après examen de la demande.',
    wizardStart: 'Ouvrir la procédure en 4 étapes',
    wizardSteps: [
      { title: '1. Choisir un bookmaker', body: 'Sélectionne l’un des quatre bookmakers ci-dessous.' },
      { title: '2. Utiliser le code du guide', body: 'Ouvre le guide du partenaire choisi et inscris-toi avec son code exact. Vérifie les conditions actuelles auprès de l’opérateur.' },
      { title: '3. Confirmer l’inscription et le dépôt', body: 'Confirme ton inscription et un dépôt d’au moins 3 $ auprès du bookmaker pour l’essai gratuit de 72 h uniquement. Ce dépôt n’est pas versé à BTTSPredict. Gold et Diamond+ utilisent le paiement crypto séparé.' },
      { title: '4. Envoyer la preuve et les identifiants', body: 'Ajoute la preuve du dépôt, l’identifiant de ton compte bookmaker et ton identifiant Telegram. N’envoie jamais de pièce d’identité, mot de passe, PIN ou code OTP.' },
    ],
  },
  en: {
    eyebrow: 'Access process', title: '72-hour free trial and VIP subscriptions',
    sub: 'For the 72-hour free trial: bookmaker registration and a $3 minimum deposit. Gold and Diamond+ are paid separately in crypto.',
    guidePanelTitle: 'Promo guides — codes and terms',
    guidePanelText: 'Exact codes and existing links are on the dedicated guides. Check the operator’s current terms before taking action.',
    accessPanelTitle: 'How to get VIP access',
    accessPanelText: 'Follow the four steps and use Telegram to track your request. No identity document or password is required.',
    deliveryText: 'Once your request is confirmed, you get access to VIP picks, stats, notifications and alerts. No result is guaranteed.',
    heroCta: 'Unlock VIP', finalCta: 'Request VIP access',
    statusTitle: 'Access locked',
    statusText: 'VIP access is activated once your request is confirmed.',
    wizardStart: 'Open the 4-step process',
    wizardSteps: [
      { title: '1. Choose a bookmaker', body: 'Select one of the four bookmakers below.' },
      { title: '2. Use the guide’s code', body: 'Open the selected partner’s guide and register with its exact code. Check the operator’s current terms.' },
      { title: '3. Confirm registration and deposit', body: 'Confirm your registration and a deposit of at least $3 with the bookmaker. This deposit is not paid to BTTSPredict. VIP subscription checkout is not available yet.' },
      { title: '4. Send your proof and identifiers', body: 'Add proof of deposit, your bookmaker account ID and your Telegram username. Never send an identity document, password, PIN or OTP.' },
    ],
  },
  ar: {
    eyebrow: 'إجراءات الوصول', title: 'تجربة مجانية لمدة 72 ساعة واشتراكات VIP',
    sub: 'الحد الأدنى للإيداع 3 دولارات في حسابك لدى شركة المراهنات. يتم تفعيل الوصول إلى VIP بعد مراجعة طلبك.',
    guidePanelTitle: 'أدلة العروض — الرموز والشروط',
    guidePanelText: 'توجد الرموز الدقيقة والروابط الحالية في الأدلة المخصصة. تحقق من الشروط الحالية لدى المشغل قبل أي إجراء.',
    accessPanelTitle: 'تجربة مجانية لمدة 72 ساعة بعد الموافقة',
    accessPanelText: 'اتبع الخطوات الأربع واستخدم تيليجرام لمتابعة طلبك. لا نطلب وثيقة هوية أو كلمة مرور.',
    deliveryText: 'بعد مراجعة طلبك، ستحصل على توقعات VIP والإحصاءات والإشعارات والتنبيهات. لا توجد نتيجة مضمونة.',
    heroCta: 'افتح VIP', finalCta: 'اطلب الوصول إلى VIP',
    statusTitle: 'الوصول مقفل',
    statusText: 'يتم تفعيل الوصول إلى VIP بعد مراجعة طلبك.',
    wizardStart: 'افتح الإجراءات في 4 خطوات',
    wizardSteps: [
      { title: '1. اختر شركة مراهنات', body: 'اختر إحدى شركات المراهنات الأربع أدناه.' },
      { title: '2. استخدم رمز الدليل', body: 'افتح دليل الشريك المختار وسجّل باستخدام رمزه الدقيق. تحقق من الشروط الحالية لدى المشغل.' },
      { title: '3. أكّد التسجيل والإيداع', body: 'أكّد التسجيل وإيداعاً لا يقل عن 3 دولارات في حساب شركة المراهنات. لا تجمع BTTSPredict الأموال ولا تتحقق تلقائياً من الحساب.' },
      { title: '4. أرسل الإثبات والمعرّفات', body: 'أرفق إثبات الإيداع ومعرّف حسابك لدى شركة المراهنات واسم المستخدم على تيليجرام. لا ترسل وثيقة هوية أو كلمة مرور أو PIN أو رمز OTP.' },
    ],
  },
}

const FLOW_HEADING: Record<Locale, string> = {
  fr: 'La procédure, étape par étape',
  en: 'The procedure, step by step',
  ar: 'الإجراءات خطوة بخطوة',
}

export default function VipPage() {
  const { lang: detectedLang } = useLanguage()
  const lang: Locale = detectedLang
  const [vipFlowOpen, setVipFlowOpen] = useState(false)
  const [cryptoPlan, setCryptoPlan] = useState<'gold' | 'diamond' | null>(null)

  const text = VIP_PAGE_COPY[lang]
  const flow = VIP_FLOW[lang]

  /* Mesure : 1 visite de la page VIP par session (visite ≠ clic ≠ inscription) */
  useEffect(() => {
    trackAffiliateAction('platform', 'vip_page_view', 'vip-page-visit')
  }, [])

  const openVipFlow = (event?: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event?.preventDefault()
    setVipFlowOpen(true)
  }

  return (
    <div className="vipx" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <ErrorBoundary><Navbar /></ErrorBoundary>

      <main id="main-content">
        <VipPlans lang={lang} onStartTrial={openVipFlow} onStartPaid={setCryptoPlan} />
        <div className="vipx-page-topline vipx-shell">
          <div className="vipx-page-topline__crumbs"><span>{text.memberTop}</span><span aria-hidden="true">/</span><strong>VIP</strong></div>
          <span className="vipx-page-topline__label"><i aria-hidden="true" />{text.eyebrow}</span>
        </div>

        {/* ═══════════ HERO ═══════════ */}
        <section className="vipx-hero">
          <div className="vipx-hero__aura" aria-hidden="true" />
          <div className="vipx-hero__grid vipx-shell">
            <div className="vipx-hero__copy">
              <span className="vipx-eyebrow"><i aria-hidden="true" />{text.eyebrow}</span>
              <h1 className="vipx-hero__title">{flow.title}</h1>
              <p className="vipx-hero__sub">{flow.sub}</p>
              <div className="vipx-hero__cta">
                <a className="vipx-btn vipx-btn--gold" href="#vip-application" onClick={openVipFlow}>{flow.heroCta}<span aria-hidden="true">→</span></a>
                <a className="vipx-btn vipx-btn--ghost" href="#historique-vip">{text.trustLink}<span aria-hidden="true">↘</span></a>
              </div>
              <a className="vipx-hero__free-link" href={localizedPath('/btts/predictions/today', lang)}>{text.freeLink}<span aria-hidden="true">↗</span></a>
              <p className="vipx-hero__note">{text.memberKind}</p>
              <ul className="vipx-hero__trust">
                <li><Icon.shield />{text.trust1}</li>
                <li><Icon.eye />{text.trust2}</li>
              </ul>
            </div>

            {/* La vidéo occupe le panneau hero encadré, juste avant l’aperçu VIP. */}
            <div className="vipx-hero__card">
              <video
                className="vipx-hero__video"
                controls
                preload="metadata"
                playsInline
                poster="/videos/vip-parcours-poster.jpg"
                aria-label={lang === 'fr' ? 'Vidéo du parcours VIP en français' : lang === 'en' ? 'French-language VIP walkthrough video' : 'فيديو شرح VIP باللغة الفرنسية'}
                data-testid="vip-hero-walkthrough-video"
              >
                <source src="/videos/vip-parcours.mp4" type="video/mp4" />
                {lang === 'ar' ? 'المتصفح لا يدعم تشغيل الفيديو.' : lang === 'en' ? 'Your browser does not support video playback.' : 'Ton navigateur ne prend pas en charge la lecture vidéo.'}
              </video>
            </div>
          </div>
        </section>

        <div className="vipx-content-grid vipx-shell">
          <div className="vipx-content-grid__main">
            <VipLockedPicks onRequestReview={openVipFlow} />
          </div>
          <aside className="vipx-content-grid__aside" aria-label={flow.eyebrow}>
        {/* ═══════════ PARCOURS VIP — 4 ÉTAPES DANS L'ORDRE ═══════════ */}
        <section id="parcours" className="vipx-flow vipx-flow--card" aria-labelledby="vip-flow-heading" style={{ scrollMarginTop: '96px' }}>
          <header className="vipx-section-head">
            <span className="vipx-eyebrow"><i aria-hidden="true" />{flow.eyebrow}</span>
            <h2 id="vip-flow-heading">{FLOW_HEADING[lang]}</h2>
            <p>{flow.sub}</p>
          </header>

          <div className="vipx-flow__status" role="note">
            <Icon.lock />
            <div>
              <strong>{flow.statusTitle}</strong>
              <span>{flow.statusText}</span>
            </div>
          </div>

          <a href="#vip-application" onClick={openVipFlow} className="vipx-btn vipx-btn--gold vipx-flow__start">
            {flow.wizardStart}<span aria-hidden="true">→</span>
          </a>

          <ol className="vipx-flow__steps vipx-flow__steps--full">
            {flow.wizardSteps.map((step, index) => (
              <li className="vipx-flow__step" key={step.title}>
                <span className="vipx-flow__num" aria-hidden="true">{index + 1}</span>
                <div className="vipx-flow__body">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {index === 0 && (
                    <div className="vipx-flow__actions vipx-flow__partner-guides">
                      {VIP_BOOKS.map((id, partnerIndex) => (
                        <a
                          key={id}
                          href={localizedPath(VIP_PARTNERS[id].guide, lang)}
                          className="vipx-flow__guide"
                          aria-label={`${VIP_PARTNERS[id].brand} — ${lang === 'en' ? 'promo guide' : lang === 'ar' ? 'دليل العرض' : 'guide promo'}`}
                          data-cta={`vip-guide-${id}`}
                        >
                          <img src={VIP_LOGOS[id]} alt="" width={64} height={26} loading="lazy" />
                          <span>{VIP_PARTNERS[id].brand}</span>
                          {partnerIndex < 2 && <small className="vipx-flow__priority">{lang === 'en' ? 'Priority' : lang === 'ar' ? 'أولوية' : 'Prioritaire'}</small>}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* Deux blocs distincts : guides promo d'un côté, accès VIP de l'autre */}
          <div className="vipx-flow__panels">
            <article className="vipx-flow__panel">
              <h3><Icon.target />{flow.guidePanelTitle}</h3>
              <p>{flow.guidePanelText}</p>
              <ul className="vipx-flow__links">
                {VIP_BOOKS.map((id) => (
                  <li key={id}>
                    <a href={localizedPath(VIP_PARTNERS[id].guide, lang)}>
                      {VIP_PARTNERS[id].brand}<span aria-hidden="true"> →</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
            <article className="vipx-flow__panel vipx-flow__panel--accent">
              <h3><Icon.crown />{flow.accessPanelTitle}</h3>
              <p>{flow.accessPanelText}</p>
              <p className="vipx-flow__delivery"><Icon.spark />{flow.deliveryText}</p>
              <a href="#vip-application" className="vipx-btn vipx-btn--gold vipx-btn--sm" onClick={openVipFlow} data-cta="vip-panel-procedure">
                {flow.wizardStart}<span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </section>
          </aside>
        </div>

        {/* Historique passé uniquement; l’accès aux pronostics à venir reste verrouillé. */}
        <VipWinHistory onUnlock={openVipFlow} />

        {/* ═══════════ BÉNÉFICES ═══════════ */}
        <section className="vipx-benefits vipx-shell">
          <header className="vipx-section-head">
            <span className="vipx-eyebrow"><i aria-hidden="true" />{text.benefitsEyebrow}</span>
            <h2>{text.benefitsTitle}</h2>
          </header>
          <div className="vipx-benefits__grid">
            <article><span className="vipx-benefits__icon"><Icon.spark /></span><h3>{text.b1Title}</h3><p>{text.b1Desc}</p></article>
            <article><span className="vipx-benefits__icon"><Icon.lock /></span><h3>{text.b2Title}</h3><p>{text.b2Desc}</p></article>
            <article><span className="vipx-benefits__icon"><Icon.target /></span><h3>{text.b3Title}</h3><p>{text.b3Desc}</p></article>
            <article><span className="vipx-benefits__icon"><Icon.eye /></span><h3>{text.b4Title}</h3><p>{text.b4Desc}</p></article>
            <article><span className="vipx-benefits__icon"><Icon.chart /></span><h3>{text.b5Title}</h3><p>{text.b5Desc}</p></article>
            <article><span className="vipx-benefits__icon"><Icon.users /></span><h3>{text.b6Title}</h3><p>{text.b6Desc}</p></article>
          </div>
        </section>

        {/* ═══════════ CONFIANCE ═══════════ */}
        <section className="vipx-trust vipx-shell">
          <div className="vipx-trust__card">
            <span className="vipx-eyebrow"><i aria-hidden="true" />{text.trustEyebrow}</span>
            <h2>{text.trustTitle}</h2>
            <p>{text.trustDesc}</p>
            <a className="vipx-btn vipx-btn--ghost" href="#historique-vip">{text.trustLink}<span aria-hidden="true">→</span></a>
          </div>
        </section>

        {/* ═══════════ FAQ ═══════════ */}
        <section className="vipx-faq vipx-shell">
          <header className="vipx-section-head">
            <h2>{text.faqTitle}</h2>
          </header>
          <div className="vipx-faq__list">
            <details>
              <summary>{text.faq1Q}</summary>
              <p>{text.faq1A}</p>
            </details>
            <details>
              <summary>{text.faq2Q}</summary>
              <p>{text.faq2A}</p>
            </details>
            <details>
              <summary>{text.faq3Q}</summary>
              <p>{text.faq3A}</p>
            </details>
            <details>
              <summary>{text.faq4Q}</summary>
              <p>{text.faq4A}</p>
            </details>
            <details>
              <summary>{text.faq5Q}</summary>
              <p>{text.faq5A}</p>
            </details>
          </div>
        </section>

        {/* ═══════════ CTA FINAL ═══════════ */}
        <section className="vipx-final">
          <div className="vipx-final__card vipx-shell">
            <h2>{text.finalTitle}</h2>
            <p>{text.finalDesc}</p>
            <a href="#vip-application" className="vipx-btn vipx-btn--gold" onClick={openVipFlow}>{flow.finalCta}<span aria-hidden="true">→</span></a>
            <p className="vipx-final__responsible">{text.responsible}</p>
            <p className="vipx-final__note">{text.footerNote}</p>
          </div>
        </section>
      </main>

      <ErrorBoundary><Footer /></ErrorBoundary>
      <VipJourneyModal isOpen={vipFlowOpen} onClose={() => setVipFlowOpen(false)} />
      {cryptoPlan && <VipCryptoCheckout lang={lang} plan={cryptoPlan} onClose={() => setCryptoPlan(null)} />}
    </div>
  )
}
