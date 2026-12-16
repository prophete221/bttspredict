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
      intro: 'Le code vipbtts est le code partenaire BTTSPredict pour 1xBet. Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte avant de déposer.',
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
        { n: '03', title: 'Check the bonus', desc: 'Check the offer, minimum deposit and wagering terms displayed in your 1xBet account before betting.' },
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
      intro: 'VISION221 est le code partenaire BTTSPredict pour LineBet. Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte avant de déposer.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de valider.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Vérifiez le bonus de 200 % (plafond 130 000 XOF), le dépôt minimum de 1 €, le wagering x5, les 3 sélections à 1,40 minimum et le délai de 30 jours dans votre compte.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: promoSeoH1('linebet', 'en'),
      intro: 'With VISION221, BTTSPredict advertises a 200% LineBet bonus capped at XOF 130,000 in every country. This page targets African markets. Minimum deposit: €1; wagering: x5; accumulator: at least 3 selections at minimum odds of 1.40 each; period: 30 days. Check local availability and code acceptance before depositing.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter VISION221 in the partner or promo field shown during registration, before submitting.' },
        { n: '03', title: 'Check the offer', desc: 'Check the offer and its minimum deposit, bonus cap and wagering terms in your Linebet account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: promoSeoH1('linebet', 'ar'),
      intro: 'VISION221 هو رمز الشريك لدى BTTSPredict لـ LineBet. اطّلع على العروض المتاحة في بلدك والشروط الظاهرة في حسابك قبل الإيداع.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل VISION221 في خانة الشريك أو الرمز الترويجي أثناء التسجيل وقبل إرسال النموذج.' },
        { n: '03', title: 'تحقق من العرض', desc: 'راجع العرض والحد الأدنى للإيداع وسقف المكافأة وشروط الرهان الظاهرة في حسابك لدى LineBet قبل الإيداع.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: promoSeoH1('melbet', 'fr'),
      intro: 'Bttswin fonctionne dans les pays où MelBet est présent. Le bonus de bienvenue est de 200 % dans les douze pays détaillés ci-dessous. Les montants et conditions varient selon le pays.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Saisissez Bttswin dans le champ de code proposé lors de l’inscription.' },
        { n: '03', title: 'Activer l’offre', desc: 'Consultez le bonus, le dépôt minimum et les plafonds applicables à votre pays avant de déposer.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: promoSeoH1('melbet', 'en'),
      intro: 'Bttswin works in countries where MelBet operates. The welcome bonus is 200% in the twelve countries listed below. Amounts and terms vary by country.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter Bttswin in the code field provided during registration.' },
        { n: '03', title: 'Activate the offer', desc: 'Check the bonus, minimum deposit and caps that apply to your country before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: promoSeoH1('melbet', 'ar'),
      intro: 'يعمل Bttswin في البلدان التي تتوفر فيها MelBet. وتبلغ مكافأة الترحيب 200% في البلدان الاثني عشر المفصلة أدناه. وتختلف المبالغ والشروط حسب البلد.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل Bttswin في خانة الرمز المتاحة أثناء التسجيل.' },
        { n: '03', title: 'فعّل العرض', desc: 'راجع المكافأة والحد الأدنى للإيداع والسقوف المطبقة في بلدك قبل الإيداع.' },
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
