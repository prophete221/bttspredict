'use client'

import { AFFILIATE } from '@/lib/constants'
import { useLanguage } from './LanguageSwitcher'
import Navbar from './Navbar'
import PromoLandingShell from './PromoLandingShell'
import { getPromoFaq, type PromoBookmakerId } from '@/lib/promo-faq'
import Star888PromoClient from './Star888PromoClient'

type BookmakerId = PromoBookmakerId

const INFO: Record<BookmakerId, {
  brand: string
  code: string
  signup: string
  download: string
  logo: string
  logoBg: string
  accent: string
}> = {
  '1xbet': {
    brand: '1xBet',
    code: 'vipbtts',
    signup: AFFILIATE.oneXbet,
    download: AFFILIATE.oneXbetDownload,
    logo: '/logos/1xbet-logo.png',
    logoBg: '#1a237e',
    accent: '#1B6EF3',
  },
  linebet: {
    brand: 'Linebet',
    code: 'VISION221',
    signup: AFFILIATE.linebet,
    download: AFFILIATE.linebetDownload,
    logo: '/logos/linebet-logo.jpg',
    logoBg: '#0d1b2a',
    accent: '#2F7DFF',
  },
  melbet: {
    brand: 'Melbet',
    code: 'Bttswin',
    signup: AFFILIATE.melbet,
    download: AFFILIATE.melbetDownload,
    logo: '/logos/melbet-logo.jpg',
    logoBg: '#1b1b1b',
    accent: '#F59E0B',
  },
  '888starz': {
    brand: '888Starz',
    code: 'btts221',
    signup: AFFILIATE.star888,
    download: AFFILIATE.star888Download,
    logo: '/logos/888starz-logo.jpg',
    logoBg: '#1a0a0f',
    accent: '#FF4D6D',
  },
}

const CROSS: { id: BookmakerId; label: Record<'fr' | 'en' | 'ar', string>; href: string }[] = [
  { id: '1xbet', label: { fr: 'Guide 1xBet', en: '1xBet guide', ar: 'دليل 1xBet' }, href: '/code-promo-1xbet' },
  { id: 'linebet', label: { fr: 'Guide Linebet', en: 'Linebet guide', ar: 'دليل Linebet' }, href: '/code-promo-linebet' },
  { id: 'melbet', label: { fr: 'Guide Melbet', en: 'Melbet guide', ar: 'دليل Melbet' }, href: '/code-promo-melbet' },
  { id: '888starz', label: { fr: 'Guide 888Starz', en: '888Starz guide', ar: 'دليل 888Starz' }, href: '/bonus-888starz' },
]

type PromoText = {
  badge: string
  title: string
  intro: string
  offerHeadline: string
  offerSub: string
  benefits: string[]
  steps: { n: string; title: string; desc: string }[]
}

const LOCALIZED_COPY: Record<Exclude<BookmakerId, '888starz'>, Record<'fr' | 'en' | 'ar', PromoText>> = {
  '1xbet': {
    fr: {
      badge: 'GUIDE CODE 1XBET',
      title: 'Code promo 1xBet vipbtts : jusqu’à 300 % de bonus en décembre 2026',
      intro: 'Le code 1xBet vipbtts est présenté avec un bonus de dépôt annoncé jusqu’à 300 %, du cashback et des bonus hebdomadaires. Son acceptation n’est pas garantie dans chaque pays ni sur chaque compte : vérifiez que 1xBet reconnaît le code et affiche les conditions applicables avant tout dépôt.',
      offerHeadline: 'Bonus d’ouverture 1xBet',
      offerSub: 'Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires.',
      benefits: ['Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback annoncé (modalités à vérifier)', 'Bonus hebdomadaires annoncés', 'Code présenté : vipbtts'],
      steps: [
        { n: '01', title: 'Copier le code exact', desc: 'Recopiez vipbtts en minuscules, sans espace ni ajout.' },
        { n: '02', title: 'Vérifier les options de bonus', desc: 'Suivez uniquement les options réellement proposées par 1xBet dans votre parcours. Ne cochez aucune option supposée obligatoire : vérifiez que le code et les conditions sont confirmés sur votre compte.' },
        { n: '03', title: 'Vérifier l’acceptation du code', desc: 'Après la saisie, l’offre liée au code doit s’afficher dans votre compte. Sans cet affichage, ne déposez pas et contactez le support.' },
        { n: '04', title: 'Lire les conditions avant de déposer', desc: 'Éligibilité, minimum, plafond, durée de validité et règles de retrait sont fixés par l’opérateur : lisez-les avant de financer votre compte.' },
      ],
    },
    en: {
      badge: '1XBET CODE GUIDE',
      title: '1xBet Promo Code vipbtts: Up to 300% Bonus (December 2026)',
      intro: 'The 1xBet code vipbtts is presented with an advertised deposit bonus of up to 300%, cashback, weekly bonuses and the free-bet promotions 1xBet advertises in its promo store. Acceptance is not guaranteed in every country or account: confirm that 1xBet recognises the code and displays the applicable terms before depositing.',
      offerHeadline: '1xBet opening bonus',
      offerSub: 'Up to 300% on the opening deposit · cashback · weekly bonuses.',
      benefits: ['Deposit bonus up to 300% (advertised)', 'Cashback advertised (terms to verify)', 'Weekly bonuses advertised', 'Code presented: vipbtts'],
      steps: [
        { n: '01', title: 'Copy the exact code', desc: 'Copy vipbtts in lowercase, with no added spaces.' },
        { n: '02', title: 'Check the bonus options', desc: 'Follow only the options actually shown by 1xBet in your sign-up flow. Do not assume a specific box is mandatory; confirm the code and terms in your account.' },
        { n: '03', title: 'Confirm the code is accepted', desc: 'After entering it, the offer linked to the code must be displayed in your account. Without that display, do not deposit and contact support.' },
        { n: '04', title: 'Read the terms before depositing', desc: 'Eligibility, minimum, cap, validity and withdrawal rules are set by the operator: read them before funding your account.' },
      ],
    },
    ar: {
      badge: 'دليل رمز 1xBet',
      title: 'برومو كود 1xBet vipbtts: مكافأة حتى 300% (ديسمبر 2026)',
      intro: 'يُقدَّم الرمز 1xBet vipbtts مع مكافأة إيداع معلنة تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. لا يُضمن قبوله في كل بلد أو حساب؛ تحقق من قبول 1xBet للرمز وظهور الشروط المطبقة قبل الإيداع.',
      offerHeadline: 'مكافأة افتتاح 1xBet',
      offerSub: 'حتى 300% على إيداع الافتتاح · استرداد نقدي · مكافآت أسبوعية.',
      benefits: ['مكافأة إيداع حتى 300% (معلنة)', 'استرداد نقدي معلن (تحقق من الشروط)', 'مكافآت أسبوعية معلنة', 'الرمز المعروض: vipbtts'],
      steps: [
        { n: '01', title: 'انسخ الرمز الدقيق', desc: 'انسخ vipbtts بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'تحقق من خيارات المكافآت', desc: 'اتبع الخيارات التي تعرضها 1xBet فعلياً أثناء التسجيل. لا تفترض وجود خانة إلزامية؛ تحقق من قبول الرمز وظهور الشروط في حسابك.' },
        { n: '03', title: 'تأكد من قبول الرمز', desc: 'بعد إدخال الرمز يجب أن يظهر العرض المرتبط به في حسابك. بدون ذلك العرض لا تودع وتواصل مع الدعم.' },
        { n: '04', title: 'اقرأ الشروط قبل الإيداع', desc: 'الأهلية والحد الأدنى والسقف ومدة الصلاحية وقواعد السحب يحددها المشغّل: اقرأها قبل تمويل حسابك.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PROMO LINEBET',
      title: 'Code promo Linebet VISION221 : inscription et bonus',
      intro: 'Vous cherchez un code promo Linebet ? BTTSPredict présente VISION221, annoncé avec un bonus de dépôt jusqu’à 300 %, du cashback et des bonus hebdomadaires. L’acceptation dépend du pays et du compte : vérifiez que Linebet affiche l’offre et ses conditions avant tout dépôt.',
      offerHeadline: 'Code promo Linebet VISION221 : offre et conditions',
      offerSub: 'Bonus de dépôt annoncé jusqu’à 300 % · cashback · bonus hebdomadaires. Conditions selon le pays et le compte.',
      benefits: ['Code présenté : VISION221', 'Bonus de dépôt annoncé jusqu’à 300 %', 'Cashback annoncé', 'Bonus hebdomadaires annoncés'],
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Recopiez le code en respectant les majuscules, sans espace.' },
        { n: '02', title: 'Vérifier l’offre pendant l’inscription', desc: 'Si Linebet propose un champ de code promo, saisissez VISION221 puis vérifiez que l’offre et ses conditions s’affichent pour votre compte.' },
        { n: '03', title: 'Vérifier l’acceptation du code', desc: 'Après la saisie, l’offre liée au code doit s’afficher dans votre compte. Sans cet affichage, ne déposez pas et contactez le support.' },
        { n: '04', title: 'Lire les conditions avant de déposer', desc: 'Éligibilité, minimum, plafond, durée de validité et règles de retrait sont fixés par l’opérateur : lisez-les avant de financer votre compte.' },
      ],
    },
    en: {
      badge: 'LINEBET PROMO CODE',
      title: 'Linebet promo code VISION221: sign-up and bonus terms',
      intro: 'Looking for a Linebet promo code? BTTSPredict presents VISION221, advertised with a deposit bonus of up to 300%, cashback and weekly bonuses. Acceptance depends on the country and account: check that Linebet displays the offer and its terms before depositing.',
      offerHeadline: 'Linebet promo code VISION221: offer and terms',
      offerSub: 'Deposit bonus advertised up to 300% · cashback · weekly bonuses. Terms depend on country and account.',
      benefits: ['Code presented: VISION221', 'Deposit bonus advertised up to 300%', 'Cashback advertised', 'Weekly bonuses advertised'],
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Copy the code respecting capital letters, with no spaces.' },
        { n: '02', title: 'Check the offer during sign-up', desc: 'If Linebet provides a promo-code field, enter VISION221 and check that the offer and its terms appear for your account.' },
        { n: '03', title: 'Confirm the code is accepted', desc: 'After entering it, the offer linked to the code must be displayed in your account. Without that display, do not deposit and contact support.' },
        { n: '04', title: 'Read the terms before depositing', desc: 'Eligibility, minimum, cap, validity and withdrawal rules are set by the operator: read them before funding your account.' },
      ],
    },
    ar: {
      badge: 'دليل Linebet الدولي',
      title: 'رمز Linebet الترويجي VISION221: التسجيل وشروط المكافأة',
      intro: 'هل تبحث عن رمز Linebet الترويجي؟ تعرض BTTSPredict الرمز VISION221 مع مكافأة إيداع معلنة تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. يعتمد القبول على البلد والحساب: تحقق من ظهور العرض وشروطه لدى Linebet قبل الإيداع.',
      offerHeadline: 'رمز Linebet VISION221: العرض والشروط',
      offerSub: 'مكافأة إيداع معلنة حتى 300% · استرداد نقدي · مكافآت أسبوعية. تختلف الشروط حسب البلد والحساب.',
      benefits: ['الرمز المعروض: VISION221', 'مكافأة إيداع معلنة حتى 300%', 'استرداد نقدي معلن', 'مكافآت أسبوعية معلنة'],
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'انسخ الرمز مع مراعاة الأحرف الكبيرة، دون مسافات.' },
        { n: '02', title: 'تحقق من العرض أثناء التسجيل', desc: 'إذا وفّرت Linebet خانة للرمز الترويجي، فأدخل VISION221 وتحقق من ظهور العرض وشروطه لحسابك.' },
        { n: '03', title: 'تأكد من قبول الرمز', desc: 'بعد إدخال الرمز يجب أن يظهر العرض المرتبط به في حسابك. بدون ذلك العرض لا تودع وتواصل مع الدعم.' },
        { n: '04', title: 'اقرأ الشروط قبل الإيداع', desc: 'الأهلية والحد الأدنى والسقف ومدة الصلاحية وقواعد السحب يحددها المشغّل: اقرأها قبل تمويل حسابك.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'GUIDE MELBET',
      title: 'Code promo Melbet Bttswin : jusqu’à 300 % de bonus en décembre 2026',
      intro: 'Le code Melbet Bttswin (B majuscule) est présenté avec un bonus de dépôt annoncé jusqu’à 300 %, du cashback et des bonus hebdomadaires. Son acceptation et l’éligibilité dépendent du pays et du compte : vérifiez les conditions affichées par Melbet avant tout dépôt.',
      offerHeadline: 'Bonus d’ouverture Melbet',
      offerSub: 'Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires.',
      benefits: ['Code exact : Bttswin (B majuscule)', 'Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback annoncé (modalités à vérifier)', 'Bonus hebdomadaires annoncés'],
      steps: [
        { n: '01', title: 'Recopier le code Bttswin', desc: 'Le code Melbet est Bttswin : un B initial majuscule, aucune espace.' },
        { n: '02', title: 'Vérifier les options de bonus', desc: 'Suivez uniquement les options réellement proposées par Melbet. Ne supposez pas qu’une case précise est obligatoire : vérifiez que le code et les conditions sont confirmés sur votre compte.' },
        { n: '03', title: 'Vérifier l’acceptation du code', desc: 'Après la saisie, l’offre liée au code doit s’afficher dans votre compte. Sans cet affichage, ne déposez pas et contactez le support.' },
        { n: '04', title: 'Lire les conditions avant de déposer', desc: 'Éligibilité, minimum, plafond, durée de validité et règles de retrait sont fixés par l’opérateur : lisez-les avant de financer votre compte.' },
      ],
    },
    en: {
      badge: 'MELBET GUIDE',
      title: 'Melbet Promo Code Bttswin: Up to 300% Bonus (December 2026)',
      intro: 'The Melbet code Bttswin (capital B) is presented with an advertised deposit bonus of up to 300%, cashback and weekly bonuses. Acceptance and eligibility depend on the country and account: check the terms displayed by Melbet before depositing.',
      offerHeadline: 'Melbet opening bonus',
      offerSub: 'Up to 300% on the opening deposit · cashback · weekly bonuses.',
      benefits: ['Exact code: Bttswin (capital B)', 'Deposit bonus up to 300% (advertised)', 'Cashback advertised (terms to verify)', 'Weekly bonuses advertised'],
      steps: [
        { n: '01', title: 'Copy the Bttswin code', desc: 'The Melbet code is Bttswin: an initial capital B, no spaces.' },
        { n: '02', title: 'Check the bonus options', desc: 'Follow only the options actually shown by Melbet. Do not assume a specific box is mandatory; confirm the code and terms in your account.' },
        { n: '03', title: 'Confirm the code is accepted', desc: 'After entering it, the offer linked to the code must be displayed in your account. Without that display, do not deposit and contact support.' },
        { n: '04', title: 'Read the terms before depositing', desc: 'Eligibility, minimum, cap, validity and withdrawal rules are set by the operator: read them before funding your account.' },
      ],
    },
    ar: {
      badge: 'دليل Melbet',
      title: 'برومو كود Melbet Bttswin: مكافأة حتى 300% (ديسمبر 2026)',
      intro: 'الرمز الترويجي لموقع Melbet (ميلبيت) هو Bttswin بحرف B كبير، ويُعلن معه مكافأة إيداع تصل إلى 300% واسترداد نقدي ومكافآت أسبوعية. يعتمد القبول والأهلية على البلد والحساب؛ تحقق من قبول الرمز وظهور الشروط في حسابك قبل الإيداع.',
      offerHeadline: 'مكافأة افتتاح Melbet',
      offerSub: 'حتى 300% على إيداع الافتتاح · استرداد نقدي · مكافآت أسبوعية.',
      benefits: ['الرمز الدقيق: Bttswin (حرف B كبير)', 'مكافأة إيداع حتى 300% (معلنة)', 'استرداد نقدي معلن (تحقق من الشروط)', 'مكافآت أسبوعية معلنة'],
      steps: [
        { n: '01', title: 'انسخ رمز Bttswin', desc: 'رمز Melbet هو Bttswin بحرف B كبير في البداية ودون مسافات.' },
        { n: '02', title: 'تحقق من خيارات المكافآت', desc: 'اتبع الخيارات التي تعرضها Melbet فعلياً. لا تفترض وجود خانة إلزامية؛ تحقق من قبول الرمز وظهور الشروط في حسابك.' },
        { n: '03', title: 'تأكد من قبول الرمز', desc: 'بعد إدخال الرمز يجب أن يظهر العرض المرتبط به في حسابك. بدون ذلك العرض لا تودع وتواصل مع الدعم.' },
        { n: '04', title: 'اقرأ الشروط قبل الإيداع', desc: 'الأهلية والحد الأدنى والسقف ومدة الصلاحية وقواعد السحب يحددها المشغّل: اقرأها قبل تمويل حسابك.' },
      ],
    },
  },
}

export default function LocalizedPromoClient({
  bookmaker,
  reviewDate: _reviewDate,
}: {
  bookmaker: BookmakerId
  reviewDate?: string
}) {
  const { lang } = useLanguage()
  const langKey = lang === 'en' || lang === 'ar' ? lang : 'fr'
  const info = INFO[bookmaker]
  const faq = getPromoFaq(bookmaker, langKey)

  if (bookmaker === '888starz') {
    return (
      <>
        <Navbar />
        <main id="main-content">
          <Star888PromoClient lang={langKey} showDownload variant="main" />
        </main>
      </>
    )
  }

  const copy = LOCALIZED_COPY[bookmaker][langKey]
  const prefix = langKey === 'fr' ? '' : `/${langKey}`
  const crossLinks = CROSS.filter((c) => c.id !== bookmaker).map((c) => ({
    label: c.label[langKey],
    href: `${prefix}${c.href}`,
  }))

  return (
    <>
      <Navbar />
      <main id="main-content">
      <PromoLandingShell
        brand={info.brand}
        code={info.code}
        bookmakerId={bookmaker}
        accent={info.accent}
        logo={info.logo}
        logoBg={info.logoBg}
        signupUrl={info.signup}
        downloadUrl={info.download}
        lang={langKey}
        title={copy.title}
        badge={copy.badge}
        intro={copy.intro}
        offerHeadline={copy.offerHeadline}
        offerSub={copy.offerSub}
        benefits={copy.benefits}
        steps={copy.steps}
        faq={faq}
        crossLinks={crossLinks}
      />
      </main>
    </>
  )
}
