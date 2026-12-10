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

const CONFIRMED_BENEFITS = {
  fr: ['Bonus de 300 %', 'Cashback', 'Bonus hebdomadaires', 'Free spins gratuits chaque semaine'],
  en: ['300% bonus', 'Cashback', 'Weekly bonuses', 'Free spins every week'],
  ar: ['مكافأة 300%', 'استرداد نقدي', 'مكافآت أسبوعية', 'لفات مجانية كل أسبوع'],
} as const

const COPY: Record<Exclude<BookmakerId, '888starz'>, Record<'fr' | 'en' | 'ar', PromoText>> = {
  '1xbet': {
    fr: {
      badge: 'CODE PARTENAIRE 1XBET',
      title: 'Code promo 1xBet vipbtts : où le saisir et le vérifier',
      intro: 'BTTSPredict présente vipbtts comme code partenaire 1xBet. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde.',
      status: 'Avantages partenaires confirmés : bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde.',
      steps: [
        { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ promotionnel proposé par 1xBet lors de l’inscription ou du dépôt.' },
        { n: '03', title: 'Activer l’offre', desc: 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.' },
      ],
    },
    en: {
      badge: '1XBET PARTNER CODE',
      title: '1xBet promo code vipbtts: where to enter and check it',
      intro: 'BTTSPredict displays vipbtts as a 1xBet partner code. The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, with a code usable in every country worldwide.',
      status: 'Confirmed partner benefits: 300% bonus, cashback, weekly bonuses, free spins every week. Code usable in every country worldwide.',
      steps: [
        { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no added spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type vipbtts into the promo field offered by 1xBet during sign-up or deposit.' },
        { n: '03', title: 'Activate the offer', desc: 'The 300% bonus, cashback and weekly benefits then show up in your account.' },
      ],
    },
    ar: {
      badge: 'رمز شريك 1XBET',
      title: 'رمز 1xBet الترويجي vipbtts: مكان إدخاله والتحقق منه',
      intro: 'تعرض BTTSPredict الرمز vipbtts كرمز شريك لـ 1xBet. تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مع رمز يصلح للاستخدام في جميع دول العالم.',
      status: 'المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع. رمز يصلح للاستخدام في جميع دول العالم.',
      steps: [
        { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب vipbtts في خانة الرمز الترويجي التي توفرها 1xBet عند التسجيل أو الإيداع.' },
        { n: '03', title: 'فعّل العرض', desc: 'ثم تظهر مكافأة 300% والاسترداد النقدي والمزايا الأسبوعية في حسابك.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PARTENAIRE LINEBET',
      title: 'Code promo Linebet VISION221 : où le saisir et le vérifier',
      intro: 'BTTSPredict présente VISION221 comme code partenaire Linebet. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde.',
      status: 'Avantages partenaires confirmés : bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ promotionnel proposé par Linebet lors de l’inscription ou du dépôt.' },
        { n: '03', title: 'Activer l’offre', desc: 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: 'Linebet promo code VISION221: where to enter and check it',
      intro: 'BTTSPredict displays VISION221 as a Linebet partner code. The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, with a code usable in every country worldwide.',
      status: 'Confirmed partner benefits: 300% bonus, cashback, weekly bonuses, free spins every week. Code usable in every country worldwide.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type VISION221 into the promo field offered by Linebet during sign-up or deposit.' },
        { n: '03', title: 'Activate the offer', desc: 'The 300% bonus, cashback and weekly benefits then show up in your account.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: 'رمز Linebet الترويجي VISION221: مكان إدخاله والتحقق منه',
      intro: 'تعرض BTTSPredict الرمز VISION221 كرمز شريك لـ Linebet. تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مع رمز يصلح للاستخدام في جميع دول العالم.',
      status: 'المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع. رمز يصلح للاستخدام في جميع دول العالم.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب VISION221 في خانة الرمز الترويجي التي توفرها Linebet عند التسجيل أو الإيداع.' },
        { n: '03', title: 'فعّل العرض', desc: 'ثم تظهر مكافأة 300% والاسترداد النقدي والمزايا الأسبوعية في حسابك.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: 'Code promo Melbet Bttswin : comment le vérifier',
      intro: 'BTTSPredict présente Bttswin comme code partenaire Melbet. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde.',
      status: 'Avantages partenaires confirmés : bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez Bttswin dans le champ promotionnel proposé par Melbet lors de l’inscription ou du dépôt.' },
        { n: '03', title: 'Activer l’offre', desc: 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: 'Melbet promo code Bttswin: how to check it',
      intro: 'BTTSPredict displays Bttswin as a Melbet partner code. The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, with a code usable in every country worldwide.',
      status: 'Confirmed partner benefits: 300% bonus, cashback, weekly bonuses, free spins every week. Code usable in every country worldwide.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Type Bttswin into the promo field offered by Melbet during sign-up or deposit.' },
        { n: '03', title: 'Activate the offer', desc: 'The 300% bonus, cashback and weekly benefits then show up in your account.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: 'رمز Melbet الترويجي Bttswin: كيفية التحقق منه',
      intro: 'تعرض BTTSPredict الرمز Bttswin كرمز شريك لـ Melbet. تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مع رمز يصلح للاستخدام في جميع دول العالم.',
      status: 'المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع. رمز يصلح للاستخدام في جميع دول العالم.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'اكتب Bttswin في خانة الرمز الترويجي التي توفرها Melbet عند التسجيل أو الإيداع.' },
        { n: '03', title: 'فعّل العرض', desc: 'ثم تظهر مكافأة 300% والاسترداد النقدي والمزايا الأسبوعية في حسابك.' },
      ],
    },
  },
}

export default function LocalizedPromoClient({ bookmaker }: { bookmaker: BookmakerId }) {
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
          title={copy.title}
          badge={copy.badge}
          intro={copy.intro}
          offerHeadline={langKey === 'fr' ? 'Avantages partenaires confirmés' : langKey === 'en' ? 'Confirmed partner benefits' : 'المزايا الشريكة المؤكدة'}
          offerSub={copy.status}
          benefits={[...CONFIRMED_BENEFITS[langKey]]}
          steps={copy.steps}
          faq={faq}
        />
      </main>
    </>
  )
}
