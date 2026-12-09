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
import './vip.css'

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

  return (
    <div className="vipx vipx-clean" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar />
      <main id="main-content" className="vipx-clean__main" data-vip-partners={VIP_PARTNERS.join(',')}>
        {/* L’ancre ciblée par le CTA d’accueil doit apparaître immédiatement, avant les offres VIP. */}
        <VipWinHistory onUnlock={() => setTrialOpen(true)} />
        <VipPlans lang={locale} onStartTrial={() => setTrialOpen(true)} onStartPaid={setCryptoPlan} />
      </main>
      <Footer />
      <VipJourneyModal isOpen={trialOpen} onClose={() => setTrialOpen(false)} />
      {cryptoPlan && <VipCryptoCheckout lang={locale} plan={cryptoPlan} onClose={() => setCryptoPlan(null)} />}
    </div>
  )
}
