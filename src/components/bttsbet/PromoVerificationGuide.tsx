import type { PromoBookmakerId, PromoLang } from '@/lib/promo-faq'

const CODES: Record<PromoBookmakerId, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}
const COPY = {
  fr: { title: 'Avantages du code partenaire', body: 'BTTSPredict présente ce code partenaire avec les avantages confirmés pour tous ses partenaires bookmakers : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine. Le code est utilisable dans tous les pays du monde.' },
  en: { title: 'Partner code benefits', body: 'BTTSPredict displays this partner code with the benefits confirmed for all its partner bookmakers: 300% bonus, cashback, weekly bonuses and free spins every week. The code is usable in every country worldwide.' },
  ar: { title: 'مزايا رمز الشريك', body: 'تعرض BTTSPredict رمز الشريك هذا مع المزايا المؤكدة لجميع شركائها: مكافأة 300%، واسترداد نقدي، ومكافآت أسبوعية، ولفات مجانية كل أسبوع. الرمز يصلح للاستخدام في جميع دول العالم.' },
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
