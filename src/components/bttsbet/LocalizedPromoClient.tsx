'use client'

import { AFFILIATE } from '@/lib/constants'
import { useLanguage } from './LanguageSwitcher'
import Navbar from './Navbar'
import PromoLandingShell from './PromoLandingShell'
import { getPromoFaq, type PromoBookmakerId } from '@/lib/promo-faq'
import { promoSeoH1 } from '@/lib/promo-seo'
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
  steps: { n: string; title: string; desc: string }[]
}

const COPY: Record<Exclude<BookmakerId, '888starz'>, Record<'fr' | 'en' | 'ar', PromoText>> = {
  '1xbet': {
    fr: {
      badge: 'CODE PARTENAIRE 1XBET',
      title: promoSeoH1('1xbet', 'fr'),
      intro: 'Avec le code partenaire vipbtts, BTTSPredict présente une offre sportive de bienvenue de 300 % du premier dépôt éligible, avec plafonds adaptés au pays, wagering x5 et délai de 30 jours. Vérifiez le plafond local et le récapitulatif avant de déposer.',
      steps: [
        { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de confirmer le formulaire.' },
        { n: '03', title: 'Contrôler le bonus', desc: 'Avant de miser, vérifiez les 300 %, le plafond de votre pays, le dépôt pris en compte, le wagering x5 et les 30 jours affichés dans votre compte.' },
      ],
    },
    en: {
      badge: '1XBET PARTNER CODE',
      title: promoSeoH1('1xbet', 'en'),
      intro: 'With partner code vipbtts, BTTSPredict describes a 300% sports welcome bonus on the first eligible deposit, with country-specific caps, x5 wagering and a 30-day period. Check the local cap and account summary before depositing.',
      steps: [
        { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no added spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter vipbtts in the partner or promotion field shown during registration, before submitting the form.' },
        { n: '03', title: 'Check the bonus', desc: 'Before betting, confirm the 300% rate, your country cap, qualifying deposit, x5 wagering and 30-day period after bonus activation in your account.' },
      ],
    },
    ar: {
      badge: 'رمز شريك 1XBET',
      title: promoSeoH1('1xbet', 'ar'),
      intro: 'باستخدام رمز الشريك vipbtts تعرض BTTSPredict مكافأة ترحيبية رياضية بنسبة 300% من أول إيداع مؤهل، مع سقوف تختلف حسب البلد ومتطلبات رهان x5 ومدة 30 يوماً. تحقق من السقف المحلي وملخص الحساب قبل الإيداع.',
      steps: [
        { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل vipbtts في خانة الشريك أو الرمز الترويجي أثناء التسجيل وقبل تأكيد النموذج.' },
        { n: '03', title: 'تحقق من المكافأة', desc: 'قبل المراهنة، تأكد من نسبة 300% وسقف بلدك والإيداع المؤهل ومتطلبات x5 ومدة الثلاثين يوماً داخل حسابك.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PARTENAIRE LINEBET',
      title: promoSeoH1('linebet', 'fr'),
      intro: 'Avec VISION221, BTTSPredict présente un bonus LineBet de 200 %, plafonné à 78 000 XOF au Sénégal et à 130 € de référence dans les autres marchés. Cette page cible les marchés africains. Dépôt minimum : 1 € ; wagering : x5 ; combiné de 3 sélections minimum à 1,40 chacune ; délai : 30 jours après activation du bonus. Vérifiez la disponibilité locale et l’acceptation du code avant de déposer.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de valider.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Vérifiez le bonus de 200 % (plafond Sénégal 78 000 XOF ; référence 130 € ailleurs), le dépôt minimum de 1 €, le wagering x5, les 3 sélections à 1,40 minimum et le délai de 30 jours après activation du bonus dans votre compte.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: promoSeoH1('linebet', 'en'),
      intro: 'With VISION221, BTTSPredict advertises a 200% LineBet bonus capped at XOF 78,000 in Senegal, with a €130 reference cap in other markets. This page targets African markets. Minimum deposit: €1; wagering: x5; accumulator: at least 3 selections at minimum odds of 1.40 each; period: 30 days after bonus activation. Check local availability and code acceptance before depositing.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter VISION221 in the partner or promo field shown during registration, before submitting.' },
        { n: '03', title: 'Check the offer', desc: 'Confirm the 200% bonus (XOF 78,000 Senegal cap; €130 reference elsewhere), €1 minimum deposit, x5 wagering, 3 selections at minimum 1.40 odds and 30-day period after bonus activation in your account.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: promoSeoH1('linebet', 'ar'),
      intro: 'باستخدام الرمز VISION221 تعلن BTTSPredict عن مكافأة LineBet بنسبة 200% وبحد أقصى 78,000 XOF في السنغال وسقف مرجعي 130 يورو في الأسواق الأخرى. تستهدف هذه الصفحة الأسواق الأفريقية. الحد الأدنى للإيداع 1 يورو؛ متطلبات الرهان x5؛ رهان تجميعي من 3 اختيارات على الأقل بمعامل 1.40 لكل منها؛ المدة 30 يوماً بعد تفعيل المكافأة. تحقق من التوفر المحلي وقبول الرمز قبل الإيداع.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل VISION221 في خانة الشريك أو الرمز الترويجي أثناء التسجيل وقبل إرسال النموذج.' },
        { n: '03', title: 'تحقق من العرض', desc: 'تأكد من مكافأة 200% (سقف 78,000 XOF في السنغال و130 يورو كمرجع في الأسواق الأخرى)، والحد الأدنى للإيداع 1 يورو، ومتطلبات x5، وثلاثة اختيارات بمعامل 1.40 على الأقل، ومدة 30 يوماً في حسابك.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: promoSeoH1('melbet', 'fr'),
      intro: 'Le code partenaire MelBet Bttswin donne accès à un bonus sportif de 200 %, plafonné à 78 000 XOF au Sénégal. Dépôt minimum : 1 € ; mise requise : x5 ; combiné d’au moins 3 sélections à une cote minimale de 1,40 chacune ; délai : 30 jours.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez Bttswin dans le champ partenaire ou promotionnel proposé pendant l’inscription.' },
        { n: '03', title: 'Profiter du bonus', desc: 'Le bonus est de 200 %, dans la limite du plafond applicable. Le wagering est de x5 sur des combinés d’au moins 3 sélections à 1,40 minimum chacune, à réaliser sous 30 jours.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: promoSeoH1('melbet', 'en'),
      intro: 'MelBet partner code Bttswin gives access to a 200% sports bonus, capped at XOF 78,000 in Senegal. Minimum deposit: €1; wagering: x5; accumulator: at least 3 selections at minimum odds of 1.40 each; time limit: 30 days.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter Bttswin in the partner or promo field provided during registration.' },
        { n: '03', title: 'Use the bonus', desc: 'The bonus is 200%, subject to the applicable cap. Wager x5 on accumulators with at least 3 selections at minimum odds of 1.40 each, within 30 days.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: promoSeoH1('melbet', 'ar'),
      intro: 'يتيح رمز الشريك MelBet Bttswin مكافأة رياضية بنسبة 200%، بحد أقصى 78,000 XOF في السنغال. الحد الأدنى للإيداع 1 يورو؛ ومتطلبات الرهان x5؛ ورهان تجميعي من 3 اختيارات على الأقل بمعامل 1.40 لكل منها؛ والمدة 30 يوماً.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل Bttswin في خانة الشريك أو الرمز الترويجي أثناء التسجيل.' },
        { n: '03', title: 'استخدم المكافأة', desc: 'المكافأة 200% ضمن السقف المطبق. متطلبات الرهان x5 على رهانات تجميعية من 3 اختيارات على الأقل بمعامل 1.40 لكل منها، خلال 30 يوماً.' },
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
          steps={copy.steps}
          faq={faq}
        />
      </main>
    </>
  )
}
