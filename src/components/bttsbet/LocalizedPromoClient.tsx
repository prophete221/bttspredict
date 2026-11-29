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
  { id: 'linebet', label: { fr: 'Guide Linebet', en: 'Linebet guide', ar: 'دليل Linebet' }, href: '/code-promo-linebet-senegal' },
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
      title: 'Code promo 1xBet vipbtts : 300 % + cashback',
      intro: 'L’offre communiquée pour le code 1xBet vipbtts annonce un bonus de dépôt de 300 %, du cashback et des bonus hebdomadaires. La disponibilité et l’éligibilité dépendent du pays et du compte : vérifiez les conditions affichées par 1xBet avant tout dépôt.',
      offerHeadline: 'Bonus de dépôt 1xBet',
      offerSub: 'Bonus de dépôt annoncé à 300 % · cashback · bonus hebdomadaires.',
      benefits: ['Code exact : vipbtts', 'Bonus de dépôt annoncé à 300 %', 'Cashback', 'Bonus hebdomadaires'],
      steps: [
        { n: '01', title: 'Copier le code exact', desc: 'Recopiez vipbtts tel qu’il apparaît sur cette page.' },
        { n: '02', title: 'Consulter les conditions 1xBet', desc: 'Le bouton ouvre le site de l’opérateur ; vérifiez-y les modalités en vigueur.' },
      ],
    },
    en: {
      badge: '1XBET CODE GUIDE',
      title: '1xBet Promo Code vipbtts: 300% + Cashback',
      intro: '1xBet promo code vipbtts: this page covers a 300% deposit bonus, cashback and weekly bonuses. It is not a verified no-deposit or free-bet code; check the terms that apply to your account with 1xBet before depositing.',
      offerHeadline: '1xBet deposit bonus',
      offerSub: 'Advertised 300% deposit bonus · cashback · weekly bonuses. Check country and account eligibility.',
      benefits: ['Exact code: vipbtts', 'advertised 300% deposit bonus', 'Cashback', 'Weekly bonuses'],
      steps: [
        { n: '01', title: 'Copy the exact code', desc: 'Copy vipbtts exactly as shown on this page.' },
        { n: '02', title: 'Check 1xBet’s terms', desc: 'The button opens the operator’s site; review the current terms there.' },
      ],
    },
    ar: {
      badge: 'دليل رمز 1xBet',
      title: 'برومو كود 1xBet vipbtts: مكافأة 300% واسترداد نقدي',
      intro: 'تتضمن المزايا المعلنة لرمز 1xBet vipbtts مكافأة إيداع بنسبة 300% واستردادًا نقديًا ومكافآت أسبوعية. يعتمد التوفر والأهلية على البلد والحساب؛ تحقق من الشروط لدى 1xBet قبل الإيداع.',
      offerHeadline: 'مكافأة إيداع 1xBet',
      offerSub: 'مكافأة إيداع معلنة 300% · استرداد نقدي · مكافآت أسبوعية.',
      benefits: ['الرمز الدقيق: vipbtts', 'مكافأة إيداع معلنة 300%', 'استرداد نقدي', 'مكافآت أسبوعية'],
      steps: [
        { n: '01', title: 'انسخ الرمز الدقيق', desc: 'انسخ vipbtts كما يظهر في هذه الصفحة.' },
        { n: '02', title: 'تحقق من شروط 1xBet', desc: 'يفتح الزر موقع المشغّل؛ راجع الشروط السارية هناك.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PROMO LINEBET',
      title: 'Code promo Linebet VISION221 : 300 % + cashback',
      intro: 'L’offre communiquée pour VISION221 annonce un bonus de dépôt de 300 %, du cashback et des bonus hebdomadaires. Le code est présenté comme international, mais sa disponibilité dépend du pays et du compte : vérifiez sa reconnaissance auprès de Linebet avant tout dépôt.',
      offerHeadline: 'Offre Linebet : avantages annoncés',
      offerSub: 'Code VISION221 · bonus de dépôt annoncé à 300 % · cashback et bonus hebdomadaires. Disponibilité selon le pays et le compte.',
      benefits: ['Code Linebet : VISION221', 'Code communiqué comme international ; disponibilité à confirmer', 'Bonus de dépôt annoncé à 300 %', 'Cashback et bonus hebdomadaires'],
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Le code VISION221 est communiqué comme international ; vérifiez sa disponibilité pour votre pays et votre compte auprès de Linebet.' },
        { n: '02', title: 'Vérifier les règles locales', desc: 'Consultez Linebet pour les conditions et la disponibilité applicables dans votre pays.' },
      ],
    },
    en: {
      badge: 'LINEBET PROMO CODE',
      title: 'Linebet Promo Code VISION221: 300% + Cashback',
      intro: 'The VISION221 offer is advertised with a 300% deposit bonus, cashback and weekly bonuses. The code is described as international, but availability depends on your country and account; confirm eligibility with Linebet before depositing.',
      offerHeadline: 'Linebet offer',
      offerSub: 'VISION221 code · Advertised 300% deposit bonus · cashback and weekly bonuses. Check local eligibility.',
      benefits: ['Code: VISION221', 'International offer; local availability must be confirmed', 'Advertised 300% deposit bonus', 'Cashback and weekly bonuses'],
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Enter VISION221 where Linebet asks for a promo code.' },
        { n: '02', title: 'Check local rules', desc: 'Check the current offer terms with Linebet before making a deposit.' },
      ],
    },
    ar: {
      badge: 'دليل Linebet الدولي',
      title: 'برومو كود Linebet VISION221: مكافأة 300% واسترداد نقدي',
      intro: 'تتضمن المزايا المعلنة لرمز Linebet VISION221 مكافأة إيداع بنسبة 300% واستردادًا نقديًا ومكافآت أسبوعية. يُقدَّم الرمز كعرض دولي، لكن التوفر يعتمد على البلد والحساب؛ تحقق من الأهلية لدى Linebet قبل الإيداع.',
      offerHeadline: 'عرض Linebet والمزايا المعلنة',
      offerSub: 'رمز VISION221 · مكافأة إيداع معلنة 300% · استرداد نقدي ومكافآت أسبوعية.',
      benefits: ['رمز Linebet: VISION221', 'عرض دولي مع ضرورة التحقق من التوفر', 'مكافأة إيداع معلنة 300%', 'استرداد نقدي ومكافآت أسبوعية'],
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'يُقدَّم رمز Linebet VISION221 كعرض دولي؛ تحقق من توفره لبلدك وحسابك لدى Linebet.' },
        { n: '02', title: 'تحقق من القوانين المحلية', desc: 'اسأل Linebet عن الشروط والتوافر المطبقين في بلدك.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'GUIDE MELBET',
      title: 'Code promo Melbet Bttswin : bonus 300 % + cashback',
      intro: 'L’offre communiquée pour Melbet Bttswin annonce un bonus de dépôt de 300 %, du cashback et des bonus hebdomadaires. Recopiez Bttswin avec son B majuscule, puis vérifiez la disponibilité et les conditions de votre compte auprès de Melbet.',
      offerHeadline: 'Melbet : bonus et cashback',
      offerSub: 'Bonus de dépôt annoncé à 300 % · cashback · bonus hebdomadaires. Disponibilité selon le pays et le compte.',
      benefits: ['Code exact : Bttswin', 'Bonus de dépôt annoncé à 300 %', 'Cashback', 'Bonus hebdomadaires'],
      steps: [
        { n: '01', title: 'Recopier le code Bttswin', desc: 'Le code fourni pour Melbet est Bttswin, avec un B initial majuscule.' },
        { n: '02', title: 'Lire les conditions Melbet', desc: 'Les modalités détaillées ne sont pas précisées ici ; vérifiez-les sur le site de l’opérateur.' },
      ],
    },
    en: {
      badge: 'MELBET GUIDE',
      title: 'Melbet Promo Code Bttswin: 300% Bonus + Cashback',
      intro: 'The Melbet Bttswin offer is advertised with a 300% deposit bonus, cashback and weekly bonuses. Copy Bttswin with its initial capital B, then confirm availability and account terms with Melbet.',
      offerHeadline: 'Melbet bonus and cashback',
      offerSub: 'Advertised 300% deposit bonus · cashback · weekly bonuses. Check country and account eligibility.',
      benefits: ['Exact code: Bttswin', 'advertised 300% deposit bonus', 'Cashback', 'Weekly bonuses'],
      steps: [
        { n: '01', title: 'Copy the Bttswin code', desc: 'The code provided for Melbet is Bttswin, with an initial capital B.' },
        { n: '02', title: 'Read Melbet’s terms', desc: 'Detailed terms are not listed here; check them on the operator’s site.' },
      ],
    },
    ar: {
      badge: 'دليل Melbet',
      title: 'برومو كود Melbet Bttswin: مكافأة 300% واسترداد نقدي',
      intro: 'برومو كود Melbet هو Bttswin بحرف B كبير، ويُعرض معه مكافأة إيداع معلنة بنسبة 300% واسترداد نقدي ومكافآت أسبوعية. يعتمد التوفر على البلد والحساب؛ تحقق من الشروط لدى Melbet قبل الإيداع.',
      offerHeadline: 'مكافأة Melbet والاسترداد النقدي',
      offerSub: 'مكافأة إيداع معلنة 300% · استرداد نقدي · مكافآت أسبوعية.',
      benefits: ['الرمز الدقيق: Bttswin', 'مكافأة إيداع معلنة 300%', 'استرداد نقدي', 'مكافآت أسبوعية'],
      steps: [
        { n: '01', title: 'انسخ رمز Bttswin', desc: 'الرمز المقدم لـ Melbet هو Bttswin بحرف B كبير في البداية.' },
        { n: '02', title: 'اقرأ شروط Melbet', desc: 'لم تُدرج الشروط التفصيلية هنا؛ راجعها على موقع المشغّل.' },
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
