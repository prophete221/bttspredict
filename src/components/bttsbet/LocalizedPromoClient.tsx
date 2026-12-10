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

const COPY: Record<Exclude<BookmakerId, '888starz'>, Record<'fr' | 'en' | 'ar', PromoText>> = {
  '1xbet': {
    fr: {
      badge: 'CODE PARTENAIRE 1XBET',
      title: 'Code promo 1xBet vipbtts : où le saisir et le vérifier',
      intro: 'BTTSPredict présente vipbtts comme code partenaire 1xBet. Nous n’avons pas confirmé qu’il active une promotion précise. La disponibilité dépend du pays et du compte : vérifiez que 1xBet reconnaît le code et affiche les conditions applicables avant tout dépôt.',
      status: 'Code partenaire présenté par BTTSPredict. Activation et offre associée non confirmées indépendamment ; vérifiez leur acceptation et les conditions dans votre compte.',
      steps: [
        { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
        { n: '02', title: 'Vérifier le champ de code', desc: 'Saisissez-le uniquement si 1xBet affiche un champ promotionnel, puis vérifiez que le code est accepté.' },
        { n: '03', title: 'Lire les conditions', desc: 'Consultez les règles de l’offre affichée pour votre pays et votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: '1XBET PARTNER CODE',
      title: '1xBet promo code vipbtts: where to enter and check it',
      intro: 'BTTSPredict displays vipbtts as a 1xBet partner code. We have not confirmed that it activates a specific promotion. Availability depends on country and account: check that 1xBet recognises the code and displays the applicable terms before depositing.',
      status: 'Partner code displayed by BTTSPredict. Activation and any associated offer have not been independently confirmed; check acceptance and terms in your account.',
      steps: [
        { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no added spaces.' },
        { n: '02', title: 'Check for a code field', desc: 'Enter it only if 1xBet displays a promo-code field, then confirm that the code is accepted.' },
        { n: '03', title: 'Read the terms', desc: 'Review the offer rules shown for your country and account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك 1XBET',
      title: 'رمز 1xBet الترويجي vipbtts: مكان إدخاله والتحقق منه',
      intro: 'تعرض BTTSPredict الرمز vipbtts كرمز شريك لـ 1xBet. ولم نؤكد أنه يفعّل عرضاً محدداً. يعتمد التوفر على البلد والحساب؛ تحقق من تعرف 1xBet على الرمز وظهور الشروط المطبقة قبل الإيداع.',
      status: 'رمز شريك تعرضه BTTSPredict. لم يتم تأكيد تفعيله أو أي عرض مرتبط به بشكل مستقل؛ تحقق من القبول والشروط في حسابك.',
      steps: [
        { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
        { n: '02', title: 'تحقق من خانة الرمز', desc: 'أدخله فقط إذا عرضت 1xBet خانة للرمز الترويجي، ثم تأكد من قبوله.' },
        { n: '03', title: 'اقرأ الشروط', desc: 'راجع قواعد العرض الظاهرة لبلدك وحسابك قبل الإيداع.' },
      ],
    },
  },
  linebet: {
    fr: {
      badge: 'CODE PARTENAIRE LINEBET',
      title: 'Code promo Linebet VISION221 : où le saisir et le vérifier',
      intro: 'BTTSPredict présente VISION221 comme code partenaire Linebet. Son acceptation et l’offre éventuellement associée n’ont pas été confirmées indépendamment. L’accès au service et l’éligibilité dépendent du pays et du compte.',
      status: 'Code partenaire présenté par BTTSPredict. Activation et offre associée non confirmées indépendamment ; vérifiez leur acceptation et les conditions dans votre compte.',
      steps: [
        { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
        { n: '02', title: 'Vérifier le champ de code', desc: 'Saisissez-le uniquement si Linebet affiche un champ promotionnel, puis vérifiez qu’il est accepté.' },
        { n: '03', title: 'Consulter les conditions', desc: 'Vérifiez la disponibilité et les règles affichées pour votre pays et votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: 'LINEBET PARTNER CODE',
      title: 'Linebet promo code VISION221: where to enter and check it',
      intro: 'BTTSPredict displays VISION221 as a Linebet partner code. Its acceptance and any associated offer have not been independently confirmed. Service access and eligibility depend on country and account.',
      status: 'Partner code displayed by BTTSPredict. Activation and any associated offer have not been independently confirmed; check acceptance and terms in your account.',
      steps: [
        { n: '01', title: 'Copy VISION221', desc: 'Keep the capital letters and do not add spaces.' },
        { n: '02', title: 'Check for a code field', desc: 'Enter it only if Linebet displays a promo-code field, then confirm it is accepted.' },
        { n: '03', title: 'Review the terms', desc: 'Check availability and the rules shown for your country and account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك LINEBET',
      title: 'رمز Linebet الترويجي VISION221: مكان إدخاله والتحقق منه',
      intro: 'تعرض BTTSPredict الرمز VISION221 كرمز شريك لـ Linebet. ولم يتم تأكيد قبوله أو أي عرض مرتبط به بشكل مستقل. يعتمد الوصول إلى الخدمة والأهلية على البلد والحساب.',
      status: 'رمز شريك تعرضه BTTSPredict. لم يتم تأكيد تفعيله أو أي عرض مرتبط به بشكل مستقل؛ تحقق من القبول والشروط في حسابك.',
      steps: [
        { n: '01', title: 'انسخ VISION221', desc: 'حافظ على الأحرف الكبيرة ولا تضف مسافات.' },
        { n: '02', title: 'تحقق من خانة الرمز', desc: 'أدخله فقط إذا عرضت Linebet خانة للرمز الترويجي، ثم تأكد من قبوله.' },
        { n: '03', title: 'راجع الشروط', desc: 'تحقق من التوفر والقواعد المعروضة لبلدك وحسابك قبل الإيداع.' },
      ],
    },
  },
  melbet: {
    fr: {
      badge: 'CODE PARTENAIRE MELBET',
      title: 'Code promo Melbet Bttswin : comment le vérifier',
      intro: 'BTTSPredict présente Bttswin comme code partenaire Melbet. Nous n’avons pas confirmé qu’il active une promotion précise. Respectez le B majuscule initial et vérifiez l’acceptation ainsi que les conditions dans votre compte.',
      status: 'Code partenaire présenté par BTTSPredict. Bonus associé et éligibilité non confirmés indépendamment.',
      steps: [
        { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
        { n: '02', title: 'Vérifier le champ de code', desc: 'Saisissez le code uniquement si Melbet affiche un champ promotionnel, puis confirmez son acceptation.' },
        { n: '03', title: 'Lire les conditions', desc: 'Consultez les règles de l’offre affichée pour votre pays et votre compte avant tout dépôt.' },
      ],
    },
    en: {
      badge: 'MELBET PARTNER CODE',
      title: 'Melbet promo code Bttswin: how to check it',
      intro: 'BTTSPredict displays Bttswin as a Melbet partner code. We have not confirmed that it activates a specific promotion. Keep the initial capital B and check acceptance and terms in your account.',
      status: 'Partner code displayed by BTTSPredict. Associated bonus and eligibility have not been independently confirmed.',
      steps: [
        { n: '01', title: 'Copy Bttswin', desc: 'The first character is a capital B; do not add spaces.' },
        { n: '02', title: 'Check for a code field', desc: 'Enter the code only if Melbet displays a promo-code field, then confirm it is accepted.' },
        { n: '03', title: 'Read the terms', desc: 'Review the offer rules shown for your country and account before depositing.' },
      ],
    },
    ar: {
      badge: 'رمز شريك MELBET',
      title: 'رمز Melbet الترويجي Bttswin: كيفية التحقق منه',
      intro: 'تعرض BTTSPredict الرمز Bttswin كرمز شريك لـ Melbet. ولم نؤكد أنه يفعّل عرضاً محدداً. حافظ على الحرف B الكبير في البداية وتحقق من قبول الرمز والشروط في حسابك.',
      status: 'رمز شريك تعرضه BTTSPredict. لم يتم تأكيد المكافأة المرتبطة به أو الأهلية بشكل مستقل.',
      steps: [
        { n: '01', title: 'انسخ Bttswin', desc: 'الحرف الأول B كبير؛ لا تضف مسافات.' },
        { n: '02', title: 'تحقق من خانة الرمز', desc: 'أدخل الرمز فقط إذا عرضت Melbet خانة للرمز الترويجي، ثم تأكد من قبوله.' },
        { n: '03', title: 'اقرأ الشروط', desc: 'راجع قواعد العرض الظاهرة لبلدك وحسابك قبل الإيداع.' },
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
          offerHeadline={langKey === 'fr' ? 'Statut du code partenaire' : langKey === 'en' ? 'Partner code status' : 'حالة رمز الشريك'}
          offerSub={copy.status}
          benefits={langKey === 'en'
            ? ['Partner code supplied by BTTSPredict', 'Acceptance must be checked in your account', 'Terms depend on country and account']
            : langKey === 'ar'
              ? ['رمز شريك تعرضه BTTSPredict', 'يجب التحقق من القبول في حسابك', 'تختلف الشروط حسب البلد والحساب']
              : ['Code partenaire présenté par BTTSPredict', 'Acceptation à vérifier dans votre compte', 'Conditions selon le pays et le compte']}
          steps={copy.steps}
          faq={faq}
        />
      </main>
    </>
  )
}
