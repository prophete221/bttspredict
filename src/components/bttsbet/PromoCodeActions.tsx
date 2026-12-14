'use client'

import { useEffect, useState } from 'react'
import { trackAffiliateAction, trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'

type Props = {
  brand: string
  code: string
  bookmakerId: '1xbet' | 'linebet' | 'melbet' | '888starz'
  logo: string
  signupUrl: string
  downloadUrl: string
  lang: 'fr' | 'en' | 'ar'
  codeLabel: string
  copyLabel: string
  copiedLabel: string
  copyFailedLabel: string
  signupLabel: string
  downloadLabel: string
  affiliateDisclosure: string
}

export default function PromoCodeActions(p: Props) {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  useEffect(() => {
    trackAffiliateAction(p.bookmakerId, 'promo_view', `promo:${p.bookmakerId}:${p.lang}`)
  }, [p.bookmakerId, p.lang])

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(p.code)
    if (ok) {
      trackAffiliateCodeCopy(p.bookmakerId, `promo-shell-${p.lang}`)
      setCopied(true)
      setCopyFailed(false)
      navigator.vibrate?.(12)
      window.setTimeout(() => setCopied(false), 2200)
    } else {
      setCopyFailed(true)
      window.setTimeout(() => setCopyFailed(false), 3000)
    }
  }

  return (
    <section className="bp-promo__code" aria-label={p.codeLabel}>
      <div className="bp-promo__code-label">{p.codeLabel}</div>
      <button type="button" className="bp-promo__copy-button" onClick={handleCopy} data-cta={`promo-copy-${p.bookmakerId}`} aria-label={`${p.code} — ${p.copyLabel}`} aria-live="polite">
        <bdi dir="ltr">{p.code}</bdi>
        <span>{copied ? p.copiedLabel : p.copyLabel}</span>
      </button>
      {copyFailed && <p className="bp-promo__copy-error" role="alert">{p.copyFailedLabel}</p>}
      <div className="bp-promo__actions">
        <a href={p.signupUrl} target="_blank" rel="sponsored nofollow noopener noreferrer" onClick={() => trackAffiliateAction(p.bookmakerId, 'signup_cta_click', `promo-hero-${p.lang}`)} data-cta={`promo-signup-${p.bookmakerId}`}>
          <img src={p.logo} alt="" width={22} height={22} loading="lazy" decoding="async" />{p.signupLabel}
        </a>
        <a href={p.downloadUrl} target="_blank" rel="sponsored nofollow noopener noreferrer" onClick={() => trackAffiliateAction(p.bookmakerId, 'download_click', `promo-apk-${p.lang}`)} data-cta={`promo-apk-${p.bookmakerId}`}>
          <img src="/logos/google-play.svg" alt="" width={20} height={20} loading="lazy" decoding="async" />{p.downloadLabel}
        </a>
      </div>
      <p className="bp-promo__disclosure" data-affiliate-disclosure>{p.affiliateDisclosure}</p>
    </section>
  )
}
