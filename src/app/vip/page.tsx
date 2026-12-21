'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import { trackAffiliateAction } from '@/lib/affiliateTracking'
import type { Locale } from '@/lib/i18n'
import VipPlans from './VipPlans'
import VipWinHistory from './VipWinHistory'
import VipJourneyModal from './VipJourneyModal'
import VipCryptoCheckout from './VipCryptoCheckout'
import { buildContactMailto, contactCopy, CONTACT_EMAIL } from '@/lib/contact-mailto'
import './vip.css'
import './vip-liquid-glass-2026.css'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })

// Référentiel des partenaires conservé pour les liens et les contrôles VIP.
const VIP_PARTNERS = ['1xbet', 'linebet', 'melbet', '888starz'] as const


export default function VipPage() {
  const { lang } = useLanguage()
  const locale: Locale = lang
  const [trialOpen, setTrialOpen] = useState(false)
  const [cryptoPlan, setCryptoPlan] = useState<'gold' | 'diamond' | null>(null)

  useEffect(() => {
    trackAffiliateAction('platform', 'vip_page_view', 'vip-page-visit')
  }, [])

  // The browser may process a cross-page hash before the client-rendered VIP
  // history exists. Re-apply the anchor after hydration so it cannot land at
  // the document footer when the target was initially missing.
  useEffect(() => {
    const scrollToVipHistory = () => {
      if (window.location.hash !== '#historique-vip') return
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById('historique-vip')?.scrollIntoView({
            behavior: 'auto',
            block: 'start',
          })
        })
      })
    }

    scrollToVipHistory()
    window.addEventListener('hashchange', scrollToVipHistory)
    return () => window.removeEventListener('hashchange', scrollToVipHistory)
  }, [])

  return (
    <div className="vipx vipx-clean" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar />
      <main id="main-content" className="vipx-clean__main" data-vip-partners={VIP_PARTNERS.join(',')}>
        <VipPlans lang={locale} onStartTrial={() => setTrialOpen(true)} onStartPaid={setCryptoPlan} />
        <section className="vip-assistance" aria-label={contactCopy(locale).assistance}>
          <p>{contactCopy(locale).assistanceText}</p>
          <a className="vip-assistance__button" href={buildContactMailto(locale)}>
            <span>{contactCopy(locale).assistance}</span>
            <span dir="ltr">{CONTACT_EMAIL}</span>
          </a>
        </section>
        {/* L’historique reste en bas de la page ; les CTA #historique-vip y accèdent directement. */}
        <VipWinHistory onUnlock={() => setTrialOpen(true)} />
      </main>
      <Footer />
      <VipJourneyModal isOpen={trialOpen} onClose={() => setTrialOpen(false)} />
      {cryptoPlan && <VipCryptoCheckout lang={locale} plan={cryptoPlan} onClose={() => setCryptoPlan(null)} />}
    </div>
  )
}
