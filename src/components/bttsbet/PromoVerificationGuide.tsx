import type { PromoBookmakerId, PromoLang } from '@/lib/promo-faq'

const CODES: Record<PromoBookmakerId, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}
const COPY = {
  fr: { title: 'Vérifications avant dépôt', body: 'Le pourcentage du bonus varie selon le bookmaker ; le plafond dépend du marché. Vérifiez que le code est accepté, le montant du bonus, le plafond local et l’éligibilité directement dans votre compte avant tout dépôt.' },
  en: { title: 'Checks before depositing', body: 'The bonus percentage varies by bookmaker; the cap depends on the market. Check code acceptance, bonus amount, local cap and eligibility directly in your account before depositing.' },
  ar: { title: 'تحققات قبل الإيداع', body: 'تختلف نسبة المكافأة حسب شركة المراهنات؛ ويعتمد السقف على السوق. تحقق من قبول الرمز ومبلغ المكافأة والسقف المحلي والأهلية مباشرة في حسابك قبل الإيداع.' },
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
