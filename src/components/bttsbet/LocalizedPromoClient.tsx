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
  '1xbet': { brand: '1xBet Global', code: 'vipbtts', signup: AFFILIATE.oneXbet, download: AFFILIATE.oneXbetDownload, logo: '/logos/1xbet-logo.png', logoBg: '#1a237e', accent: '#1B6EF3' },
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
      intro: 'BTTSPredict est partenaire de 1xBet Global dans le cadre de son programme international, et non d’un programme national sénégalais. Le code vipbtts est associé à une offre sportive annoncée à 300 % du premier dépôt éligible. Les plafonds et conditions varient selon le marché et doivent être vérifiés dans l’offre Global.',
      steps: [
        { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de confirmer le formulaire.' },
        { n: '03', title: 'Contrôler le bonus', desc: 'Avant de miser, vérifiez l’offre 1xBet Global réellement affichée pour votre marché, notamment le plafond, le dépôt éligible, le wagering et le délai.' },
      ],
    },
    en: {
      badge: '1XBET PARTNER CODE',
      title: promoSeoH1('1xbet', 'en'),
      intro: 'BTTSPredict partners with 1xBet Global through its international programme, not a country-specific programme. Partner code vipbtts is associated with an advertised 300% sports bonus on the first eligible deposit. Caps and terms vary by market and must be checked in the Global offer.',
      steps: [
        { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no added spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter vipbtts in the partner or promotion field shown during registration, before submitting the form.' },
        { n: '03', title: 'Check the bonus', desc: 'Before betting, check the 1xBet Global offer actually displayed for your market, including the cap, qualifying deposit, wagering and time limit.' },
      ],
    },
    ar: {
      badge: 'رمز شريك 1XBET',
      title: promoSeoH1('1xbet', 'ar'),
      intro: 'ترتبط شراكة BTTSPredict بـ 1xBet Global ضمن برنامجها الدولي، وليست برنامجاً خاصاً بالسنغال. يرتبط رمز الشريك vipbtts بمكافأة رياضية معلنة بنسبة 300% من أول إيداع مؤهل. تختلف السقوف والشروط حسب السوق ويجب التحقق منها في عرض Global.',
      steps: [
        { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل vipbtts في خانة الشريك أو الرمز الترويجي أثناء التسجيل وقبل تأكيد النموذج.' },
        { n: '03', title: 'تحقق من المكافأة', desc: 'قبل المراهنة، تحقق من عرض 1xBet Global الظاهر فعلياً لسوقك، بما في ذلك السقف والإيداع المؤهل ومتطلبات الرهان والمهلة.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PARTENAIRE LINEBET',
      title: promoSeoH1('linebet', 'fr'),
      intro: 'BTTSPredict est partenaire international de LineBet. Le code suivi dans ce cadre est VISION221 et le bonus de 200 % a été annoncé dans les informations précédentes ; le plafond, le dépôt minimum, le wagering, les cotes et les délais doivent être confirmés pour le marché et le compte concernés. L’accès reste soumis aux règles locales.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de valider.' },
        { n: '03', title: 'Contrôler l’offre', desc: 'Vérifiez l’offre VISION221 réellement affichée dans votre compte, notamment le plafond, le dépôt, les exigences de mise et la date limite.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: promoSeoH1('linebet', 'en'),
      intro: 'BTTSPredict is an international LineBet partner. The code tracked under this partnership is VISION221 and a 200% bonus appeared in earlier information; the cap, minimum deposit, wagering, odds and deadlines must be confirmed for the relevant market and account. Access remains subject to local rules.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'Enter VISION221 in the partner or promo field shown during registration, before submitting.' },
        { n: '03', title: 'Check the offer', desc: 'Check the VISION221 offer actually displayed in your account, including its cap, deposit, wagering requirements and deadline.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: promoSeoH1('linebet', 'ar'),
      intro: 'BTTSPredict شريك دولي لـ LineBet. والرمز المتابع ضمن هذه الشراكة هو VISION221، وقد وردت مكافأة 200% في المعلومات السابقة؛ ويجب تأكيد السقف والحد الأدنى للإيداع ومتطلبات الرهان والمعاملات والمهل للسوق والحساب المعني. ويظل الوصول خاضعاً للقواعد المحلية.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'أدخل VISION221 في خانة الشريك أو الرمز الترويجي أثناء التسجيل وقبل إرسال النموذج.' },
        { n: '03', title: 'تحقق من العرض', desc: 'تحقق من عرض VISION221 الظاهر فعلياً في حسابك، بما في ذلك السقف والإيداع ومتطلبات الرهان والمهلة.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: promoSeoH1('melbet', 'fr'),
      intro: 'BTTSPredict est partenaire international de MelBet. Le code partenaire suivi est Bttswin et les conditions d’une offre affichée sur un site national ne sont pas automatiquement celles du partenariat international. Le bonus et ses modalités propres au code restent à confirmer par MelBet.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Saisir le code', desc: 'Si MelBet propose un champ de code, saisissez Bttswin avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
        { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si MelBet a accepté Bttswin et quelle offre précise apparaît dans votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: promoSeoH1('melbet', 'en'),
      intro: 'BTTSPredict is an international MelBet partner. The code tracked under this partnership is Bttswin and terms shown on a national website are not automatically the terms of the international partnership. The bonus and code-specific conditions remain to be confirmed by MelBet.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Enter the code', desc: 'If MelBet provides a code field, enter Bttswin before submitting; otherwise ask support where partner codes are accepted.' },
        { n: '03', title: 'Activate the offer', desc: 'Check whether MelBet accepted Bttswin and which exact offer appears in your account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: promoSeoH1('melbet', 'ar'),
      intro: 'BTTSPredict شريك دولي لـ MelBet. والرمز المتابع ضمن هذه الشراكة هو Bttswin، ولا تُعد الشروط المعروضة على موقع وطني شروطاً تلقائية للشراكة الدولية. ولا تزال المكافأة والشروط الخاصة بالرمز بانتظار تأكيد MelBet.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'أدخل الرمز', desc: 'إذا وفرت MelBet خانة للرمز، فأدخل Bttswin قبل التأكيد؛ وإلا فاسأل الدعم أين تُقبل رموز الشركاء.' },
        { n: '03', title: 'فعّل العرض', desc: 'تحقق مما إذا كانت MelBet قد قبلت Bttswin وما العرض المحدد الظاهر في حسابك قبل الإيداع.' },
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
