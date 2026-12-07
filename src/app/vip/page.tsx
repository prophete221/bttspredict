'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'
import { trackAffiliateAction } from '@/lib/affiliateTracking'
import type { Locale } from '@/lib/i18n'
import VipPlans from './VipPlans'
import VipJourneyModal from './VipJourneyModal'
import VipCryptoCheckout from './VipCryptoCheckout'
import './vip.css'

const Navbar = dynamic(() => import('@/components/bttsbet/Navbar'), { loading: () => null })
const Footer = dynamic(() => import('@/components/bttsbet/Footer'), { loading: () => null })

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
      <main id="main-content" className="vipx-clean__main">
        <header className="vipx-clean__intro vipx-shell">
          <span className="vipx-eyebrow">BTTSPredict · VIP</span>
          <h1>{locale === 'fr' ? 'Choisis ton accès VIP' : locale === 'ar' ? 'اختر اشتراك VIP' : 'Choose your VIP access'}</h1>
          <p>{locale === 'fr' ? 'Trois formules. Un accès clair. Aucun mélange entre essai gratuit et abonnements crypto.' : locale === 'ar' ? 'ثلاث باقات واضحة، مع فصل التجربة المجانية عن الاشتراكات بالعملات الرقمية.' : 'Three clear plans. The free trial and crypto subscriptions stay separate.'}</p>
        </header>
        <VipPlans lang={locale} onStartTrial={() => setTrialOpen(true)} onStartPaid={setCryptoPlan} />
        <section className="vipx-clean__footnote vipx-shell">
          <p>{locale === 'fr'
            ? 'L’essai gratuit de 72 h conserve le parcours bookmaker existant et son dépôt minimum de 3 $. Gold et Diamond+ se règlent séparément en crypto. L’accès payant est activé uniquement après vérification réelle du paiement.'
            : locale === 'ar'
              ? 'تحتفظ التجربة المجانية لمدة 72 ساعة بمسار شركة المراهنات الحالي وإيداعه الأدنى البالغ 3 دولارات. يتم دفع Gold وDiamond+ بشكل منفصل ولا يتم التفعيل إلا بعد التحقق من الدفع.'
              : 'The 72-hour free trial keeps the existing bookmaker route and its $3 minimum deposit. Gold and Diamond+ are paid separately in crypto and activated only after the payment is actually verified.'}</p>
          <p>18+ · {locale === 'fr' ? 'Les paris comportent des risques. Aucun gain n’est garanti.' : locale === 'ar' ? 'المراهنات تنطوي على مخاطر. لا توجد أرباح مضمونة.' : 'Betting involves risk. No winnings are guaranteed.'}</p>
        </section>
      </main>
      <Footer />
      <VipJourneyModal isOpen={trialOpen} onClose={() => setTrialOpen(false)} />
      {cryptoPlan && <VipCryptoCheckout lang={locale} plan={cryptoPlan} onClose={() => setCryptoPlan(null)} />}
    </div>
  )
}
