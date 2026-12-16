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
      intro: 'BTTSPredict présente vipbtts comme code partenaire 1xBet. Son acceptation et toute promotion associée doivent être confirmées dans le compte 1xBet avant un dépôt.',
      steps: [
        { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si 1xBet propose un champ de code, saisissez vipbtts avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si 1xBet a accepté le code et lisez les conditions exactes affichées dans votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: '1XBET PARTNER CODE',
      title: promoSeoH1('1xbet', 'en'),
      intro: 'BTTSPredict displays vipbtts as a 1xBet partner code. Acceptance and any associated promotion must be confirmed in the 1xBet account before depositing.',
      steps: [
        { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no added spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If 1xBet provides a code field, enter vipbtts before submitting; otherwise ask support where partner codes are accepted.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether 1xBet accepted the code and read the exact terms shown in your account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك 1XBET',
      title: promoSeoH1('1xbet', 'ar'),
      intro: 'تعرض BTTSPredict الرمز vipbtts كشيفرة شريك لـ 1xBet. يجب تأكيد قبول الرمز وأي عرض مرتبط به داخل حساب 1xBet قبل الإيداع.',
      steps: [
        { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا وفرت 1xBet خانة للرمز، فأدخل vipbtts قبل التأكيد؛ وإلا فاسأل الدعم أين تُقبل رموز الشركاء.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق مما إذا كانت 1xBet قد قبلت الرمز واقرأ الشروط الدقيقة الظاهرة في حسابك قبل الإيداع.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PARTENAIRE LINEBET',
      title: promoSeoH1('linebet', 'fr'),
      intro: 'BTTSPredict présente VISION221 comme code partenaire LineBet. Le champ promotionnel observé sur le formulaire public ne garantit pas l’acceptation du code ni l’attribution d’un bonus.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si le champ de code apparaît, saisissez VISION221 avant validation. S’il est absent, demandez au support comment enregistrer le code.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si LineBet a accepté le code et lisez les conditions exactes affichées dans votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: promoSeoH1('linebet', 'en'),
      intro: 'BTTSPredict displays VISION221 as a LineBet partner code. The promo field observed on the public form does not guarantee code acceptance or bonus credit.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If the code field appears, enter VISION221 before submitting. If it is absent, ask support how to register the code.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether LineBet accepted VISION221 and read the exact terms shown in your account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: promoSeoH1('linebet', 'ar'),
      intro: 'تعرض BTTSPredict الرمز VISION221 كشيفرة شريك لـ LineBet. ظهور خانة ترويجية في النموذج العام لا يضمن قبول الرمز أو إضافة مكافأة.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا ظهرت خانة الرمز، فأدخل VISION221 قبل التأكيد. وإذا لم تظهر، فاسأل الدعم عن طريقة تسجيل الرمز.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق مما إذا كانت LineBet قد قبلت VISION221 واقرأ الشروط الدقيقة الظاهرة في حسابك قبل الإيداع.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: promoSeoH1('melbet', 'fr'),
      intro: 'BTTSPredict présente Bttswin comme code partenaire MelBet. Les conditions de l’offre publique observée au Sénégal sont détaillées plus bas ; leur attribution au code doit être confirmée par MelBet.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si MelBet propose un champ de code, saisissez Bttswin avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si 1xBet a accepté le code et lisez les conditions exactes affichées dans votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: promoSeoH1('melbet', 'en'),
      intro: 'BTTSPredict displays Bttswin as a MelBet partner code. The public offer terms observed in Senegal are detailed below; MelBet must confirm whether they apply to this code.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If MelBet provides a code field, enter Bttswin before submitting; otherwise ask support where partner codes are accepted.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether 1xBet accepted the code and read the exact terms shown in your account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: promoSeoH1('melbet', 'ar'),
      intro: 'تعرض BTTSPredict الرمز Bttswin كشيفرة شريك لـ MelBet. تُعرض أدناه شروط العرض العام الذي ظهر في السنغال، ويجب على MelBet تأكيد ارتباطه بهذا الرمز.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا وفرت MelBet خانة للرمز، فأدخل Bttswin قبل التأكيد؛ وإلا فاسأل الدعم أين تُقبل رموز الشركاء.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق مما إذا كانت 1xBet قد قبلت الرمز واقرأ الشروط الدقيقة الظاهرة في حسابك قبل الإيداع.' },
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
