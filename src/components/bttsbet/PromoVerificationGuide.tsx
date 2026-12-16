import type { PromoBookmakerId, PromoLang } from '@/lib/promo-faq'

const CODES: Record<PromoBookmakerId, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}
const COPY = {
  fr: { title: 'Avantages du code partenaire', body: 'BTTSPredict présente ce code partenaire avec les avantages confirmés pour tous ses partenaires bookmakers : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine. Le code est utilisable dans tous les pays du monde.' },
  en: { title: 'Partner code benefits', body: 'BTTSPredict works with bookmakers through international, not regional-only, partnerships. Each offer's availability and terms depend on the account country and the operator's rules.' },
  ar: { title: 'مزايا رمز الشريك', body: 'تعمل BTTSPredict مع شركات مراهنات ضمن شراكات دولية وليست إقليمية فقط. ويعتمد توفر كل عرض وشروطه على بلد الحساب وقواعد المشغّل.' },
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
