'use client'

import Image from 'next/image'
import { AFFILIATE, BOOKMAKERS } from '@/lib/constants'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1, promoSeoTitle, promoUpdatedLabel } from '@/lib/promo-seo'
import Star888PromoActions from './Star888PromoActions'
import styles from './PromoPageRedesign.module.css'

type Lang = 'fr' | 'en' | 'ar'
const CODE = 'btts221'
const LOGO = BOOKMAKERS.find((item) => item.id === '888starz')?.logoFull ?? '/logos/888starz-logo.jpg'

const COPY: Record<Lang, {
  dir: 'ltr' | 'rtl'
  badge: string
  title: string
  positioning: string
  status: string
  highlights: string[]
  guideTitle: string
  steps: { title: string; body: string }[]
  codeLabel: string
  copy: string
  copied: string
  copyFailed: string
  visit: string
  download: string
  affiliateDisclosure: string
  responsible: string
  faqTitle: string
}> = {
  fr: {
    dir: 'ltr',
    badge: 'CODE PARTENAIRE 888STARZ',
    title: promoSeoH1('888starz', 'fr'),
    positioning: 'BTTSPredict présente btts221 comme code partenaire 888Starz. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde.',
    status: 'Avantages partenaires confirmés : bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde.',
    highlights: ['Bonus de 300 %', 'Cashback · bonus hebdomadaires', 'Free spins gratuits chaque semaine'],
    guideTitle: 'Activer le code en trois étapes',
    steps: [
      { title: 'Copier btts221', body: 'Recopiez le code en minuscules, sans espace.' },
      { title: 'Saisir le code', body: 'Entrez btts221 dans le champ promotionnel proposé par 888Starz lors de l’inscription ou du dépôt.' },
      { title: 'Activer l’offre', body: 'Le bonus de 300 %, le cashback, les bonus hebdomadaires et les free spins s’affichent ensuite dans votre compte.' },
    ],
    codeLabel: 'Code partenaire',
    copy: 'Copier le code',
    copied: 'Code copié',
    copyFailed: 'Copie indisponible. Sélectionnez le code pour le copier.',
    visit: 'Consulter 888Starz',
    download: 'Télécharger l’APK',
    affiliateDisclosure: 'Les liens vers 888Starz sont affiliés ; BTTSPredict peut percevoir une commission si vous les utilisez.',
    responsible: 'Jouer responsable',
    faqTitle: 'Questions fréquentes',
  },
  en: {
    dir: 'ltr',
    badge: '888STARZ PARTNER CODE',
    title: promoSeoH1('888starz', 'en'),
    positioning: 'BTTSPredict displays btts221 as a 888Starz partner code. The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, with a code usable in every country worldwide.',
    status: 'Confirmed partner benefits: 300% bonus, cashback, weekly bonuses, free spins every week. Code usable in every country worldwide.',
    highlights: ['300% bonus', 'Cashback · weekly bonuses', 'Free spins every week'],
    guideTitle: 'Activate the code in three steps',
    steps: [
      { title: 'Copy btts221', body: 'Copy the code in lowercase, with no added spaces.' },
      { title: 'Enter the code', body: 'Type btts221 into the promo field offered by 888Starz during sign-up or deposit.' },
      { title: 'Activate the offer', body: 'The 300% bonus, cashback, weekly bonuses and free spins then show up in your account.' },
    ],
    codeLabel: 'Partner code',
    copy: 'Copy code',
    copied: 'Code copied',
    copyFailed: 'Copy unavailable. Select the code to copy it.',
    visit: 'Visit 888Starz',
    download: 'Download APK',
    affiliateDisclosure: 'Links to 888Starz are affiliate links; BTTSPredict may receive a commission if you use them.',
    responsible: 'Play responsibly',
    faqTitle: 'Frequently asked questions',
  },
  ar: {
    dir: 'rtl',
    badge: 'رمز شريك 888STARZ',
    title: promoSeoH1('888starz', 'ar'),
    positioning: 'تعرض BTTSPredict الرمز btts221 كرمز شريك لـ 888Starz. تنطبق المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع، مع رمز يصلح للاستخدام في جميع دول العالم.',
    status: 'المزايا الشريكة المؤكدة: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع. رمز يصلح للاستخدام في جميع دول العالم.',
    highlights: ['مكافأة 300%', 'استرداد نقدي · مكافآت أسبوعية', 'لفات مجانية كل أسبوع'],
    guideTitle: 'فعّل الرمز في ثلاث خطوات',
    steps: [
      { title: 'انسخ btts221', body: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
      { title: 'أدخل الرمز', body: 'اكتب btts221 في خانة الرمز الترويجي التي توفرها 888Starz عند التسجيل أو الإيداع.' },
      { title: 'فعّل العرض', body: 'ثم تظهر مكافأة 300% والاسترداد النقدي والمكافآت الأسبوعية واللفات المجانية في حسابك.' },
    ],
    codeLabel: 'رمز الشريك',
    copy: 'نسخ الرمز',
    copied: 'تم نسخ الرمز',
    copyFailed: 'تعذر النسخ. حدّد الرمز لنسخه.',
    visit: 'زيارة 888Starz',
    download: 'تحميل APK',
    affiliateDisclosure: 'روابط 888Starz تابعة؛ قد تحصل BTTSPredict على عمولة عند استخدامها.',
    responsible: 'اللعب المسؤول',
    faqTitle: 'الأسئلة الشائعة',
  },
}

const CODE_TITLE: Record<Lang, string> = {
  fr: promoSeoTitle('888starz', 'fr', 'tutorial'),
  en: promoSeoTitle('888starz', 'en', 'tutorial'),
  ar: promoSeoTitle('888starz', 'ar', 'tutorial'),
}

function titleWithCode(title: string) {
  const index = title.indexOf(CODE)
  if (index < 0) return title
  return <>{title.slice(0, index)}<bdi dir="ltr">{CODE}</bdi>{title.slice(index + CODE.length)}</>
}

export default function Star888PromoClient({
  lang = 'fr',
  showDownload = false,
  variant = 'general',
}: {
  lang?: Lang
  showDownload?: boolean
  variant?: 'general' | 'code' | 'main'
}) {
  const base = COPY[lang]
  const copy = variant === 'code' ? { ...base, title: CODE_TITLE[lang] } : base
  const faq = getPromoFaq('888starz', lang)

  return (
    <div
      lang={lang}
      dir={copy.dir}
      data-888starz-promo
      className={`${styles.starRedesign} min-h-[60vh] min-w-0 w-full px-4 py-6 sm:py-10`}
      style={{
        colorScheme: 'dark',
        fontFamily: lang === 'ar' ? 'var(--font-arabic), var(--font-body), Arial, sans-serif' : 'var(--font-body), Roboto, Arial, sans-serif',
      }}
    >
      <section className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#06232E] shadow-[0_10px_32px_rgba(0,0,0,0.45)]" aria-labelledby="star888-title">
        <div className="grid lg:grid-cols-[1.05fr_.95fr]">
          <div className="order-1 border-b border-white/10 p-5 sm:p-8 lg:order-1 lg:border-b-0 lg:border-e lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center rounded-full border border-[#65B9E8]/40 bg-[#65B9E8]/12 px-3 py-1.5 text-xs font-bold tracking-wide text-[#8FCCEF]">{copy.badge}</span>
              <span className="grid h-14 min-w-28 place-items-center rounded-lg border border-white/12 bg-white px-3">
                <Image src={LOGO} alt="888Starz" width={132} height={42} priority className="h-9 w-auto object-contain" />
              </span>
            </div>
            <h1 id="star888-title" className="mt-8 max-w-full break-words text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl [overflow-wrap:anywhere]">{titleWithCode(copy.title)}</h1>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8FCCEF]" data-promo-updated>{promoUpdatedLabel(lang)}</p>
            <p className="mt-3 text-base leading-7 text-[#B9CDD2] sm:text-lg">{copy.positioning}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-3" data-promo-highlights>
              {copy.highlights.map((highlight, index) => (
                <div key={highlight} className="rounded-lg border border-white/10 bg-[#0B2B36] p-3">
                  <span className="text-[10px] font-bold tracking-widest text-[#8FCCEF]">0{index + 1}</span>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#CBDDE0]">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-2 p-5 sm:p-8 lg:order-2 lg:p-10">
            <p className="mb-4 border-s-4 border-[#65B9E8] ps-3 text-lg font-extrabold leading-snug text-white">888Starz · {copy.status}</p>
            <Star888PromoActions
              lang={lang}
              code={CODE}
              logo={LOGO}
              signupUrl={AFFILIATE.star888}
              downloadUrl={AFFILIATE.star888Download}
              showDownload={showDownload}
              codeLabel={copy.codeLabel}
              copyLabel={copy.copy}
              copiedLabel={copy.copied}
              copyFailedLabel={copy.copyFailed}
              visitLabel={copy.visit}
              downloadLabel={copy.download}
              affiliateDisclosure={copy.affiliateDisclosure}
              responsibleLabel={copy.responsible}
              responsibleHref={lang === 'fr' ? '/jouer-responsable' : '/en/jouer-responsable'}
            />
          </div>
        </div>
      </section>
      <section data-promo-steps aria-labelledby="star888-steps-title" className="mx-auto mt-6 w-full max-w-5xl rounded-2xl border border-white/10 bg-[#06232E] p-5 sm:p-8">
        <h2 id="star888-steps-title" className="text-xl font-bold text-white sm:text-2xl">{copy.guideTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {copy.steps.map((step, index) => (
            <div key={step.title} className="rounded-xl border border-[#65B9E8]/25 bg-[#0B2B36] p-4">
              <span className="text-xs font-bold tracking-widest text-[#8FCCEF]">0{index + 1}</span>
              <h3 className="mt-1 font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B9CDD2]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section data-promo-faq aria-labelledby="star888-faq-title" className="mx-auto mt-6 w-full max-w-5xl rounded-2xl border border-white/10 bg-[#06232E] p-5 sm:p-8">
        <h2 id="star888-faq-title" className="text-xl font-bold text-white sm:text-2xl">{copy.faqTitle}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {faq.map((item) => (
            <div key={item.q} className="rounded-xl border border-white/10 bg-[#0B2B36] p-4">
              <h3 className="text-sm font-bold text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B9CDD2]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
