'use client'

import { AFFILIATE } from '@/lib/constants'
import dynamic from 'next/dynamic'
import { useLanguage } from './LanguageSwitcher'
import Navbar from './Navbar'

const PromoLandingShell = dynamic(() => import('./PromoLandingShell'))
import { getPromoFaq, type PromoBookmakerId } from '@/lib/promo-faq'
import { promoSeoH1 } from '@/lib/promo-seo'
const Star888PromoClient = dynamic(() => import('./Star888PromoClient'))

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
  '1xbet': { brand: '1xBet', code: 'vipbtts', signup: AFFILIATE.oneXbet, download: AFFILIATE.oneXbetDownload, logo: '/logos/1xbet-logo.png', logoBg: '#1a237e', accent: '#1B6EF3' },
  linebet: { brand: 'Linebet', code: 'VISION221', signup: AFFILIATE.linebet, download: AFFILIATE.linebetDownload, logo: '/logos/linebet-logo.jpg', logoBg: '#0d1b2a', accent: '#2F7DFF' },
  melbet: { brand: 'Melbet', code: 'Bttswin', signup: AFFILIATE.melbet, download: AFFILIATE.melbetDownload, logo: '/logos/melbet-logo.jpg', logoBg: '#1b1b1b', accent: '#F59E0B' },
  '888starz': { brand: '888Starz', code: 'btts221', signup: AFFILIATE.star888, download: AFFILIATE.star888Download, logo: '/logos/888starz-logo.jpg', logoBg: '#1a0a0f', accent: '#FF4D6D' },
}

type PromoText = {
  badge: string
  title: string
  intro: string
  status: string
  steps: { n: string; title: string; desc: string }[]
}

const ANNOUNCED_BENEFITS = {
  fr: ['Bonus de 300 % annoncé', 'Cashback annoncé', 'Bonus hebdomadaires annoncés', 'Free spins annoncés chaque semaine'],
  en: ['Advertised 300% bonus', 'Advertised cashback', 'Advertised weekly bonuses', 'Advertised weekly free spins'],
  ar: ['مكافأة 300% معلنة', 'استرداد نقدي معلن', 'مكافآت أسبوعية معلنة', 'لفات مجانية أسبوعية معلنة'],
} as const

const COPY: Record<Exclude<BookmakerId, '888starz'>, Record<'fr' | 'en' | 'ar', PromoText>> = {
  '1xbet': {
    fr: {
      badge: 'CODE PARTENAIRE 1XBET',
      title: promoSeoH1('1xbet', 'fr'),
      intro: 'BTTSPredict présente vipbtts comme code partenaire 1xBet. L’offre annoncée mentionne un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Le code est communiqué pour un usage international ; l’éligibilité et les conditions dépendent du pays et du compte.',
      status: 'Offre annoncée : bonus de 300 %, cashback, bonus hebdomadaires et free spins chaque semaine. Vérifiez l’éligibilité et les conditions selon votre pays et votre compte.',
      steps: [
        { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si 1xBet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y vipbtts.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez dans votre compte si l’offre apparaît et lisez ses conditions avant validation. Le code seul ne garantit pas son activation.' },
      ],
    },
    en: {
      badge: '1XBET PARTNER CODE',
      title: promoSeoH1('1xbet', 'en'),
      intro: 'BTTSPredict lists vipbtts as a 1xBet partner code. The advertised package mentions a 300% bonus, cashback, weekly bonuses and free spins every week. The code is shared for international use; offer eligibility and terms depend on country and account.',
      status: 'Advertised offer: 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms for your country and account.',
      steps: [
        { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no added spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If 1xBet offers a promo field during sign-up or deposit, enter vipbtts there.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether the offer appears in your account and read its terms before accepting. The code alone does not guarantee activation.' },
      ],
    },
    ar: {
      badge: 'رمز شريك 1XBET',
      title: promoSeoH1('1xbet', 'ar'),
      intro: 'تعرض BTTSPredict الرمز vipbtts كرمز شريك لـ 1xBet. تشمل المزايا المعلنة مكافأة 300% واسترداداً نقدياً ومكافآت أسبوعية ولفات مجانية كل أسبوع. الرمز مخصص للاستخدام الدولي، لكن الأهلية والشروط تختلف حسب البلد والحساب.',
      status: 'العرض المعلن: مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط حسب بلدك وحسابك.',
      steps: [
        { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا وفّرت 1xBet خانة للرمز الترويجي أثناء التسجيل أو الإيداع، فأدخل فيها vipbtts.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق من ظهور العرض في حسابك واقرأ شروطه قبل الموافقة. الرمز وحده لا يضمن التفعيل.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PARTENAIRE LINEBET',
      title: promoSeoH1('linebet', 'fr'),
      intro: 'BTTSPredict présente VISION221 comme code partenaire Linebet. L’offre annoncée mentionne un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Le code est communiqué pour un usage international ; l’éligibilité et les conditions dépendent du pays et du compte.',
      status: 'Offre annoncée : bonus de 300 %, cashback, bonus hebdomadaires et free spins chaque semaine. Vérifiez l’éligibilité et les conditions selon votre pays et votre compte.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si Linebet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y VISION221.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez dans votre compte si l’offre apparaît et lisez ses conditions avant validation. Le code seul ne garantit pas son activation.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: promoSeoH1('linebet', 'en'),
      intro: 'BTTSPredict lists VISION221 as a Linebet partner code. The advertised package mentions a 300% bonus, cashback, weekly bonuses and free spins every week. The code is shared for international use; offer eligibility and terms depend on country and account.',
      status: 'Advertised offer: 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms for your country and account.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If Linebet offers a promo field during sign-up or deposit, enter VISION221 there.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether the offer appears in your account and read its terms before accepting. The code alone does not guarantee activation.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: promoSeoH1('linebet', 'ar'),
      intro: 'تعرض BTTSPredict الرمز VISION221 كرمز شريك لـ Linebet. تشمل المزايا المعلنة مكافأة 300% واسترداداً نقدياً ومكافآت أسبوعية ولفات مجانية كل أسبوع. الرمز مخصص للاستخدام الدولي، لكن الأهلية والشروط تختلف حسب البلد والحساب.',
      status: 'العرض المعلن: مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط حسب بلدك وحسابك.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا وفّرت Linebet خانة للرمز الترويجي أثناء التسجيل أو الإيداع، فأدخل فيها VISION221.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق من ظهور العرض في حسابك واقرأ شروطه قبل الموافقة. الرمز وحده لا يضمن التفعيل.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: promoSeoH1('melbet', 'fr'),
      intro: 'BTTSPredict présente Bttswin comme code partenaire Melbet. L’offre annoncée mentionne un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Le code est communiqué pour un usage international ; l’éligibilité et les conditions dépendent du pays et du compte.',
      status: 'Offre annoncée : bonus de 300 %, cashback, bonus hebdomadaires et free spins chaque semaine. Vérifiez l’éligibilité et les conditions selon votre pays et votre compte.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si Melbet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y Bttswin.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez dans votre compte si l’offre apparaît et lisez ses conditions avant validation. Le code seul ne garantit pas son activation.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: promoSeoH1('melbet', 'en'),
      intro: 'BTTSPredict lists Bttswin as a Melbet partner code. The advertised package mentions a 300% bonus, cashback, weekly bonuses and free spins every week. The code is shared for international use; offer eligibility and terms depend on country and account.',
      status: 'Advertised offer: 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility and terms for your country and account.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If Melbet offers a promo field during sign-up or deposit, enter Bttswin there.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether the offer appears in your account and read its terms before accepting. The code alone does not guarantee activation.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: promoSeoH1('melbet', 'ar'),
      intro: 'تعرض BTTSPredict الرمز Bttswin كرمز شريك لـ Melbet. تشمل المزايا المعلنة مكافأة 300% واسترداداً نقدياً ومكافآت أسبوعية ولفات مجانية كل أسبوع. الرمز مخصص للاستخدام الدولي، لكن الأهلية والشروط تختلف حسب البلد والحساب.',
      status: 'العرض المعلن: مكافأة 300% واسترداد نقدي ومكافآت أسبوعية ولفات مجانية كل أسبوع. تحقق من الأهلية والشروط حسب بلدك وحسابك.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا وفّرت Melbet خانة للرمز الترويجي أثناء التسجيل أو الإيداع، فأدخل فيها Bttswin.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق من ظهور العرض في حسابك واقرأ شروطه قبل الموافقة. الرمز وحده لا يضمن التفعيل.' },
      ],
    },
  },
}

export default function LocalizedPromoClient({ bookmaker, variant = 'main' }: { bookmaker: BookmakerId; variant?: 'main' | 'senegal' }) {
  const { lang } = useLanguage()
  const langKey = lang === 'en' || lang === 'ar' ? lang : 'fr'
  const info = INFO[bookmaker]
  const faq = getPromoFaq(bookmaker, langKey)

  if (bookmaker === '888starz') {
    return (
      <>
        <Navbar />
        <main id="main-content" lang={langKey} dir={langKey === 'ar' ? 'rtl' : 'ltr'}><Star888PromoClient lang={langKey} showDownload variant="main" /></main>
      </>
    )
  }

  const copy = COPY[bookmaker][langKey]
  const isSenegalLinebet = bookmaker === 'linebet' && variant === 'senegal'
  const pageTitle = isSenegalLinebet ? promoSeoH1('linebet', langKey, 'senegal') : copy.title
  const pageIntro = isSenegalLinebet
    ? langKey === 'en'
      ? 'BTTSPredict lists VISION221 as the Linebet partner code for Senegal-related searches. The advertised benefits include a 300% bonus, cashback and weekly promotions. Availability and terms must be checked for the Senegal account.'
      : 'تعرض BTTSPredict الرمز VISION221 كشيفرة شريك Linebet للباحثين عن معلومات تخص السنغال. تشمل المزايا المعلنة مكافأة 300% واسترداداً نقدياً وعروضاً أسبوعية. تحقق من التوفر والشروط لحسابك في السنغال.'
    : copy.intro
  return (
    <>
      <Navbar />
      <main id="main-content" lang={langKey} dir={langKey === 'ar' ? 'rtl' : 'ltr'}>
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
          title={pageTitle}
          badge={copy.badge}
          intro={pageIntro}
          offerHeadline={langKey === 'fr' ? 'Avantages partenaires annoncés' : langKey === 'en' ? 'Advertised partner benefits' : 'المزايا الشريكة المعلنة'}
          offerSub={copy.status}
          benefits={[...ANNOUNCED_BENEFITS[langKey]]}
          steps={copy.steps}
          faq={faq}
        />
      </main>
    </>
  )
}
