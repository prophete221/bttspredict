'use client'

import { useLanguage } from '@/components/bttsbet/LanguageSwitcher'

const COPY = {
  fr: {
    eyebrow: 'Historique VIP',
    empty: 'Les résultats VIP vérifiés seront affichés ici après confirmation. Aucun résultat privé vérifié n’est actuellement publié.',
    unlock: 'Demander l’accès VIP',
  },
  en: {
    eyebrow: 'VIP history',
    empty: 'Verified VIP results will appear here after confirmation. No verified private results are currently published.',
    unlock: 'Request VIP access',
  },
  ar: {
    eyebrow: 'سجل VIP',
    empty: 'ستظهر نتائج VIP الموثقة هنا بعد تأكيدها. لا توجد حالياً نتائج خاصة موثقة منشورة.',
    unlock: 'اطلب الوصول إلى VIP',
  },
} as const

export default function VipWinHistory({ onUnlock }: { onUnlock: () => void }) {
  const { lang } = useLanguage()
  const t = COPY[lang]

  return (
    <section className="vipx-shell" id="historique-vip" data-testid="vip-history-panel" style={{ scrollMarginTop: '96px' }} aria-labelledby="vip-win-history-title">
      <header className="vipx-section-head">
        <h2 id="vip-win-history-title">{t.eyebrow}</h2>
      </header>
      <p className="vipx-history-empty" role="status" aria-live="polite">{t.empty}</p>
      <div className="vipx-history-cta">
        <button type="button" className="vipx-btn vipx-btn--gold" onClick={onUnlock} data-cta="vip-history-unlock">
          {t.unlock}
        </button>
      </div>
    </section>
  )
}
