'use client'

import Image from 'next/image'
import { useState } from 'react'
import { AFFILIATE, BOOKMAKERS } from '@/lib/constants'
import { trackAffiliateAction, trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1, promoSeoTitle, promoUpdatedLabel } from '@/lib/promo-seo'
import PromoCodeFeedback from './PromoCodeFeedback'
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
    positioning: 'Le code partenaire 888Starz btts221 donne accès à un bonus sportif de 300 %, plafonné à 78 000 XOF au Sénégal et à 130 € de référence dans les autres marchés. Dépôt minimum : 1 € ; mise requise : x5 ; combiné d’au moins 3 sélections à une cote minimale de 1,40 chacune ; délai : 30 jours après activation.',
    status: 'Bonus sportif de 300 % · plafond de 78 000 XOF au Sénégal · référence 130 € ailleurs · dépôt minimum de 1 € · wagering x5 · 3 sélections minimum à 1,40 · 30 jours après activation.',
    highlights: ['Bonus sportif : 300 %', 'Plafond Sénégal : 78 000 XOF', 'Wagering x5 · 30 jours'],
    guideTitle: 'Activer le code en trois étapes',
    steps: [
      { title: 'Copier btts221', body: 'Recopiez le code en minuscules, sans espace.' },
      { title: 'Saisir le code', body: 'Entrez btts221 dans le champ partenaire ou promotionnel proposé pendant l’inscription.' },
      { title: 'Utiliser le bonus', body: 'Le bonus est de 300 %, plafonné à 78 000 XOF au Sénégal et à 130 € de référence ailleurs. Le wagering est de x5 sur des combinés de 3 sélections minimum à 1,40 minimum chacune, sous 30 jours après activation.' },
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
    positioning: '888Starz partner code btts221 gives access to a 300% sports bonus, capped at XOF 78,000 in Senegal and a €130 reference cap in other markets. Minimum deposit: €1; wagering: x5; accumulator: at least 3 selections at minimum odds of 1.40 each; time limit: 30 days after activation.',
    status: '300% sports bonus · XOF 78,000 Senegal cap · €130 reference elsewhere · €1 minimum deposit · x5 wagering · 3 selections at 1.40 minimum · 30 days after activation.',
    highlights: ['Sports bonus: 300%', 'Senegal cap: XOF 78,000', 'x5 wagering · 30 days'],
    guideTitle: 'Activate the code in three steps',
    steps: [
      { title: 'Copy btts221', body: 'Copy the code in lowercase, with no added spaces.' },
      { title: 'Enter the code', body: 'Enter btts221 in the partner or promo field provided during registration.' },
      { title: 'Use the bonus', body: 'The bonus is 300%, capped at XOF 78,000 in Senegal and a €130 reference cap elsewhere. Wager x5 on accumulators with at least 3 selections at minimum odds of 1.40 each, within 30 days after activation.' },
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
    positioning: 'يتيح رمز الشريك 888Starz btts221 مكافأة رياضية بنسبة 300%، بحد أقصى 78,000 XOF في السنغال وسقف مرجعي 130 يورو في الأسواق الأخرى. الحد الأدنى للإيداع 1 يورو؛ ومتطلبات الرهان x5؛ ورهان تجميعي من 3 اختيارات على الأقل بمعامل 1.40 لكل منها؛ والمدة 30 يوماً بعد التفعيل.',
    status: 'مكافأة رياضية 300% · سقف السنغال 78,000 XOF · سقف مرجعي 130 يورو في الأسواق الأخرى · الحد الأدنى للإيداع 1 يورو · رهان x5 · 3 اختيارات بمعامل 1.40 كحد أدنى · 30 يوماً بعد التفعيل.',
    highlights: ['مكافأة رياضية: 300%', 'سقف السنغال: 78,000 XOF', 'متطلبات x5 · 30 يوماً'],
    guideTitle: 'فعّل الرمز في ثلاث خطوات',
    steps: [
      { title: 'انسخ btts221', body: 'انسخ الرمز بالأحرف الصغيرة دون مسافات إضافية.' },
      { title: 'أدخل الرمز', body: 'أدخل btts221 في خانة الشريك أو الرمز الترويجي أثناء التسجيل.' },
      { title: 'استخدم المكافأة', body: 'المكافأة 300% بحد أقصى 78,000 XOF في السنغال وسقف مرجعي 130 يورو في الأسواق الأخرى. متطلبات الرهان x5 على رهانات تجميعية من 3 اختيارات على الأقل بمعامل 1.40 لكل منها، خلال 30 يوماً بعد التفعيل.' },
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
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(CODE)
    if (ok) {
      setCopied(true)
      setCopyFailed(false)
      trackAffiliateCodeCopy('888starz', `promo-888starz-${lang}`)
      window.setTimeout(() => setCopied(false), 2200)
      navigator.vibrate?.(12)
    } else {
      setCopied(false)
      setCopyFailed(true)
      window.setTimeout(() => setCopyFailed(false), 3500)
    }
  }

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
            <p className="text-sm font-bold text-[#CBDDE0]">{copy.codeLabel}</p>
            <div className="mt-2 rounded-xl border border-white/15 bg-[#0B2B36] p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <code dir="ltr" className="select-all text-3xl font-extrabold tracking-[.12em] text-white sm:text-4xl">{CODE}</code>
                <button type="button" onClick={handleCopy} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/40 bg-transparent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65B9E8] focus-visible:ring-offset-2" data-cta={`promo-copy-888starz-${lang}`} aria-label={copy.copy} aria-live="polite">{copied ? copy.copied : copy.copy}</button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">{copyFailed ? copy.copyFailed : copied ? copy.copied : ''}</p>
              {copyFailed && <p className="mt-2 text-sm font-medium text-[#FF7A9C]" role="alert">{copy.copyFailed}</p>}
            </div>
            <a href={AFFILIATE.star888} target="_blank" rel="sponsored nofollow noopener noreferrer" onClick={() => trackAffiliateAction('888starz', 'signup_cta_click', `promo-hero-${lang}`)} data-cta={`promo-signup-888starz-${lang}`} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#65B9E8] px-5 py-3 text-center text-base font-extrabold text-white shadow-sm transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white p-1"><Image src={LOGO} alt="" width={28} height={28} className="h-6 w-6 object-contain" /></span>
              <span>{copy.visit}</span>
            </a>
            {showDownload && (
              <a href={AFFILIATE.star888Download} target="_blank" rel="sponsored nofollow noopener noreferrer" onClick={() => trackAffiliateAction('888starz', 'download_click', `promo-apk-${lang}`)} data-cta={`promo-apk-888starz-${lang}`} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-transparent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65B9E8] focus-visible:ring-offset-2">
                <Image src="/logos/google-play.svg" alt="" aria-hidden="true" width={23} height={23} className="h-6 w-6 shrink-0" /><span>{copy.download}</span>
              </a>
            )}
            <PromoCodeFeedback lang={lang} bookmaker="888starz" />
            <p data-affiliate-disclosure className="mt-4 text-center text-xs leading-relaxed text-[#9FB6BB]">{copy.affiliateDisclosure}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-[#9FB6BB]">
              <span>18+</span><span aria-hidden="true">·</span>
              <a href={lang === 'fr' ? '/jouer-responsable' : '/en/jouer-responsable'} className="font-semibold text-white underline underline-offset-2">{copy.responsible}</a>
            </div>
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
