import type { PromoBookmakerId, PromoLang } from '@/lib/promo-faq'

const CODES: Record<PromoBookmakerId, string> = {
  linebet: 'VISION221',
  '1xbet': 'vipbtts',
  melbet: 'Bttswin',
  '888starz': 'btts221',
}
const COPY = {
  fr: { title: 'Vérifier le code partenaire', body: 'BTTSPredict présente ce code partenaire, mais ne confirme pas qu’il active une promotion précise. Vérifiez son acceptation et les conditions affichées par l’opérateur pour votre pays et votre compte.' },
  en: { title: 'Check the partner code', body: 'BTTSPredict displays this partner code but does not confirm that it activates a specific promotion. Check acceptance and the terms shown by the operator for your country and account.' },
  ar: { title: 'تحقق من رمز الشريك', body: 'تعرض BTTSPredict رمز الشريك هذا، لكنها لا تؤكد أنه يفعّل عرضاً محدداً. تحقق من قبوله والشروط التي يعرضها المشغّل لبلدك وحسابك.' },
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
