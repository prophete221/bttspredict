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

// Space VIP réel (inscriptions/connexion) : changer ce domaine suffit.
const SPACE_VIP_URL = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'

const SPACE_VIP_LOGIN_LABEL = {
  fr: 'Connexion Space VIP',
  en: 'Space VIP login',
  ar: 'تسجيل الدخول إلى Space VIP',
} as const

const SPACE_VIP_COPY = {
  fr: {
    title: 'Space VIP — espace membre sécurisé',
    text: 'Inscription Telegram ou code email, passkey, approbation après vérification du paiement crypto, pronostics privés réservés aux membres actifs.',
    button: 'Ouvrir le Space VIP',
  },
  en: {
    title: 'VIP Space — secure member area',
    text: 'Telegram or email-code sign-up, passkey, approval after crypto payment verification, private picks for active members only.',
    button: 'Open VIP Space',
  },
  ar: {
    title: 'مساحة VIP — منطقة أعضاء آمنة',
    text: 'التسجيل عبر Telegram أو رمز البريد، مفتاح مرور، موافقة بعد التحقق من الدفع الرقمي، توقعات خاصة للأعضاء النشطين فقط.',
    button: 'فتح مساحة VIP',
  },
} as const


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
        <div className="vipx-shell vip-space-login">
          <a className="vip-assistance__button vip-space-login__button" href={`${SPACE_VIP_URL}/?lang=${locale}`}>
            <span aria-hidden="true">♛</span>
            <span>{SPACE_VIP_LOGIN_LABEL[locale]}</span>
          </a>
        </div>
        <VipPlans lang={locale} onStartTrial={() => setTrialOpen(true)} onStartPaid={setCryptoPlan} />
        <section className="vip-assistance" aria-label={SPACE_VIP_COPY[locale].title}>
          <p><strong>{SPACE_VIP_COPY[locale].title}</strong><br />{SPACE_VIP_COPY[locale].text}</p>
          <a className="vip-assistance__button" href={`${SPACE_VIP_URL}/?lang=${locale}`}>
            <span>{SPACE_VIP_COPY[locale].button}</span>
            <span aria-hidden="true">♛</span>
          </a>
        </section>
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
