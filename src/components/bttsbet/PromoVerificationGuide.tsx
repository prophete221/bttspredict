import type { PromoBookmakerId, PromoLang } from '@/lib/promo-faq'

const CODES: Record<PromoBookmakerId, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}
const COPY = {
  fr: { title: 'Avantages du code partenaire', body: 'BTTSPredict suit ce code dans le cadre d’un partenariat international. Le bonus et les conditions propres au code doivent être confirmés auprès de l’opérateur pour le marché et le compte concernés. L’accès peut varier selon la réglementation locale.' },
  en: { title: 'Partner code benefits', body: 'BTTSPredict tracks this code under an international partnership. The bonus and code-specific terms must be confirmed with the operator for the relevant market and account. Access may vary under local regulations.' },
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
