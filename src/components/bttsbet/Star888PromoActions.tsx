'use client'

import Image from 'next/image'
import { useState } from 'react'
import { trackAffiliateAction, trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'
import PromoCodeFeedback from './PromoCodeFeedback'

type Props = {
  lang: 'fr' | 'en' | 'ar'
  code: string
  logo: string
  signupUrl: string
  downloadUrl: string
  showDownload: boolean
  codeLabel: string
  copyLabel: string
  copiedLabel: string
  copyFailedLabel: string
  visitLabel: string
  downloadLabel: string
  affiliateDisclosure: string
  responsibleLabel: string
  responsibleHref: string
}

export default function Star888PromoActions(p: Props) {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(p.code)
    if (ok) {
      setCopied(true)
      setCopyFailed(false)
      trackAffiliateCodeCopy('888starz', `promo-888starz-${p.lang}`)
      window.setTimeout(() => setCopied(false), 2200)
      navigator.vibrate?.(12)
    } else {
      setCopied(false)
      setCopyFailed(true)
      window.setTimeout(() => setCopyFailed(false), 3500)
    }
  }

  return (
    <>
      <p className="text-sm font-bold text-[#CBDDE0]">{p.codeLabel}</p>
      <div className="mt-2 rounded-xl border border-white/15 bg-[#0B2B36] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <code dir="ltr" className="select-all text-3xl font-extrabold tracking-[.12em] text-white sm:text-4xl">{p.code}</code>
          <button type="button" onClick={handleCopy} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/40 bg-transparent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65B9E8] focus-visible:ring-offset-2" data-cta={`promo-copy-888starz-${p.lang}`} aria-label={p.copyLabel} aria-live="polite">{copied ? p.copiedLabel : p.copyLabel}</button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">{copyFailed ? p.copyFailedLabel : copied ? p.copiedLabel : ''}</p>
        {copyFailed && <p className="mt-2 text-sm font-medium text-[#FF7A9C]" role="alert">{p.copyFailedLabel}</p>}
      </div>
      <a href={p.signupUrl} target="_blank" rel="sponsored nofollow noopener noreferrer" onClick={() => trackAffiliateAction('888starz', 'signup_cta_click', `promo-hero-${p.lang}`)} data-cta={`promo-signup-888starz-${p.lang}`} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#65B9E8] px-5 py-3 text-center text-base font-extrabold text-white shadow-sm transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-white p-1"><Image src={p.logo} alt="" width={28} height={28} className="h-6 w-6 object-contain" /></span>
        <span>{p.visitLabel}</span>
      </a>
      {p.showDownload && (
        <a href={p.downloadUrl} target="_blank" rel="sponsored nofollow noopener noreferrer" onClick={() => trackAffiliateAction('888starz', 'download_click', `promo-apk-${p.lang}`)} data-cta={`promo-apk-888starz-${p.lang}`} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-transparent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65B9E8] focus-visible:ring-offset-2">
          <Image src="/logos/google-play.svg" alt="" aria-hidden="true" width={23} height={23} className="h-6 w-6 shrink-0" /><span>{p.downloadLabel}</span>
        </a>
      )}
      <PromoCodeFeedback lang={p.lang} bookmaker="888starz" />
      <p data-affiliate-disclosure className="mt-4 text-center text-xs leading-relaxed text-[#9FB6BB]">{p.affiliateDisclosure}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-[#9FB6BB]">
        <span>18+</span><span aria-hidden="true">·</span>
        <a href={p.responsibleHref} className="font-semibold text-white underline underline-offset-2">{p.responsibleLabel}</a>
      </div>
    </>
  )
}
