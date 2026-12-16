import type { PromoBookmakerId, PromoLang } from '@/lib/promo-faq'

const CODES: Record<PromoBookmakerId, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}
const COPY = {
  fr: { title: 'Vérifications avant dépôt', body: 'Les offres et leurs conditions diffèrent selon le bookmaker et le pays. Vérifiez que le code est accepté, le montant du bonus, le plafond, les exigences de mise et l’éligibilité directement dans votre compte avant tout dépôt.' },
  en: { title: 'Checks before depositing', body: 'Offers and terms vary by bookmaker and country. Check code acceptance, bonus amount, cap, wagering requirements and eligibility directly in your account before depositing.' },
  ar: { title: 'تحققات قبل الإيداع', body: 'تختلف العروض وشروطها حسب شركة المراهنات والبلد. تحقق من قبول الرمز ومبلغ المكافأة والسقف ومتطلبات الرهان والأهلية مباشرة في حسابك قبل الإيداع.' },
} as const

export default function PromoVerificationGuide({ bookmaker, lang, variant = 'offer' }: {
  bookmaker: PromoBookmakerId
  lang: PromoLang
  variant?: 'offer' | 'code'
}) {
  const copy = COPY[lang]
  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-verification={`${bookmaker}-${lang}-${variant}`} className="mx-auto my-4 w-full max-w-5xl px-4 sm:px-6">
      <div className="rounded-xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4">
        <h2 className="text-base font-bold text-[var(--at-text-1)]">{copy.title} · <bdi dir="ltr">{CODES[bookmaker]}</bdi></h2>
        <p className="mt-2 text-sm leading-6 text-[var(--at-text-2)]">{copy.body}</p>
      </div>
    </section>
  )
}
