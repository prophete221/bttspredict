/**
 * Partner-specific offer summary for promo landing pages.
 * Keeps one concise verification table and links back to public evidence.
 * The four-code comparison lives on the dedicated promo hub, not on every page.
 */
import { getDakarDateString } from '@/lib/dakar-date'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const PARTNER_NAMES: Record<Bookmaker, string> = {
  linebet: 'Linebet',
  '1xbet': '1xBet',
  melbet: 'Melbet',
  '888starz': '888Starz',
}

const BONUS_LABELS: Record<Bookmaker, Record<Lang, string>> = {
  linebet: {
    fr: 'Jusqu’à 300 % annoncé',
    en: 'Up to 300% advertised',
    ar: 'حتى 300% معلنة',
  },
  '1xbet': {
    fr: 'Jusqu’à 300 % annoncé',
    en: 'Up to 300% advertised',
    ar: 'حتى 300% معلنة',
  },
  melbet: {
    fr: 'Jusqu’à 300 % annoncé',
    en: 'Up to 300% advertised',
    ar: 'حتى 300% معلنة',
  },
  '888starz': {
    fr: '300 % annoncé (portée mondiale annoncée)',
    en: '300% advertised (worldwide claim)',
    ar: '300% معلنة (بنطاق عالمي معلن)',
  },
}

const COPY = {
  fr: {
    updated: 'Page générée le',
    offerTitle: 'Ce que l’offre de {brand} annonce — et ce qu’il reste à vérifier',
    offerIntro: 'Les avantages présentés ci-dessous sont ceux communiqués par BTTSPredict pour {brand}. Ils ne remplacent pas les conditions affichées par l’opérateur pour votre pays et votre compte.',
    colItem: 'Avantage',
    colAdvertised: 'Annonce',
    colCheck: 'À vérifier avant dépôt',
    deposit: 'Bonus de dépôt',
    cashback: 'Cashback',
    weekly: 'Bonus hebdomadaires',
    announced: 'Annoncé',
    announcedPlural: 'Annoncés',
    depositCheck: 'Confirmer le plafond, le montant éligible, la durée et les exigences de mise affichés par l’opérateur.',
    cashbackCheck: 'Vérifier le taux, le périmètre et la fréquence réellement proposés.',
    weeklyCheck: 'Vérifier l’éligibilité et les modalités de chaque bonus hebdomadaire.',
    tableLabel: 'Avantages annoncés et vérifications',
    trustTitle: 'Informations BTTSPredict',
    trustBody: 'BTTSPredict publie ses sélections BTTS et Over 2,5 avant les matchs et conserve les résultats, gagnants comme perdants, dans un historique public.',
    linksLabel: 'Ressources BTTSPredict',
    linkResults: 'Résultats vérifiés',
    linkHistory: 'Historique complet',
    linkMethod: 'Méthodologie',
    linkHub: 'Comparer les quatre codes promo',
  },
  en: {
    updated: 'Page generated on',
    offerTitle: 'What {brand}’s offer advertises — and what you still need to check',
    offerIntro: 'The benefits below are the ones communicated by BTTSPredict for {brand}. They do not replace the terms displayed by the operator for your country and account.',
    colItem: 'Benefit',
    colAdvertised: 'Advertised',
    colCheck: 'Check before depositing',
    deposit: 'Deposit bonus',
    cashback: 'Cashback',
    weekly: 'Weekly bonuses',
    announced: 'Advertised',
    announcedPlural: 'Advertised',
    depositCheck: 'Confirm the cap, eligible amount, validity period and wagering requirements shown by the operator.',
    cashbackCheck: 'Check the rate, scope and frequency actually offered.',
    weeklyCheck: 'Check eligibility and the terms of each weekly bonus.',
    tableLabel: 'Advertised benefits and checks',
    trustTitle: 'BTTSPredict information',
    trustBody: 'BTTSPredict publishes BTTS and Over 2.5 picks before kick-off and keeps both winning and losing outcomes in a public history.',
    linksLabel: 'BTTSPredict resources',
    linkResults: 'Verified results',
    linkHistory: 'Full history',
    linkMethod: 'Methodology',
    linkHub: 'Compare the four promo codes',
  },
  ar: {
    updated: 'تاريخ إنشاء الصفحة',
    offerTitle: 'ما يعلنه عرض {brand} — وما يجب التحقق منه',
    offerIntro: 'المزايا أدناه هي التي تنقلها BTTSPredict عن {brand}. ولا تحل محل الشروط التي يعرضها المشغّل لبلدك وحسابك.',
    colItem: 'الميزة',
    colAdvertised: 'المعلن',
    colCheck: 'ما يجب التحقق منه قبل الإيداع',
    deposit: 'مكافأة الإيداع',
    cashback: 'الاسترداد النقدي',
    weekly: 'المكافآت الأسبوعية',
    announced: 'معلن',
    announcedPlural: 'معلنة',
    depositCheck: 'تحقق من السقف والمبلغ المؤهل والمدة ومتطلبات المراهنة التي يعرضها المشغّل.',
    cashbackCheck: 'تحقق من النسبة والنطاق وتكرار الاسترداد المعروض فعلياً.',
    weeklyCheck: 'تحقق من الأهلية وشروط كل مكافأة أسبوعية.',
    tableLabel: 'المزايا المعلنة وعمليات التحقق',
    trustTitle: 'معلومات BTTSPredict',
    trustBody: 'تنشر BTTSPredict اختيارات BTTS وOver 2.5 قبل انطلاق المباريات، وتحتفظ بالنتائج الرابحة والخاسرة في سجل عام.',
    linksLabel: 'موارد BTTSPredict',
    linkResults: 'النتائج الموثّقة',
    linkHistory: 'السجل الكامل',
    linkMethod: 'المنهجية',
    linkHub: 'مقارنة الرموز الترويجية الأربعة',
  },
} as const

function formatGeneratedDate(iso: string, lang: Lang): string {
  const [year, month, day] = iso.split('-')
  return lang === 'fr' ? `${day}/${month}/${year}` : iso
}

export default function PromoValueContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const copy = COPY[lang]
  const partnerName = PARTNER_NAMES[bookmaker]
  const today = getDakarDateString()
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const hubHref = lang === 'fr' ? '/codes-promo' : '/en/promo-codes'
  const headingId = `promo-value-${bookmaker}-${lang}`
  const rows = [
    [copy.deposit, BONUS_LABELS[bookmaker][lang], copy.depositCheck],
    [copy.cashback, copy.announced, copy.cashbackCheck],
    [copy.weekly, copy.announcedPlural, copy.weeklyCheck],
  ]

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-labelledby={headingId}
      data-promo-value={`${bookmaker}-${lang}`}
      className="relative z-10 mx-auto w-full min-w-0 max-w-4xl overflow-x-clip px-4 pb-10 pt-2 sm:px-6">
      <div className="w-full min-w-0 max-w-full rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-6">
        <p className="mb-3 text-xs text-[var(--at-text-3)]">{copy.updated} <time dateTime={today}>{formatGeneratedDate(today, lang)}</time></p>

        <h2 id={headingId} className="text-lg font-bold text-[var(--at-text-1)] sm:text-xl">
          {copy.offerTitle.replace('{brand}', partnerName)}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--at-text-2)]">
          {copy.offerIntro.replace('{brand}', partnerName)}
        </p>

        <div role="region" aria-label={copy.tableLabel} tabIndex={0} className="mt-4 min-w-0 max-w-full overflow-x-auto rounded-xl border border-[var(--at-line)]">
          <table className="w-full min-w-[520px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-[var(--at-line)] bg-[var(--at-surface-2)] text-[var(--at-accent-bright)]">
                <th scope="col" className="px-3 py-3 text-start font-semibold">{copy.colItem}</th>
                <th scope="col" className="px-3 py-3 text-start font-semibold">{copy.colAdvertised}</th>
                <th scope="col" className="px-3 py-3 text-start font-semibold">{copy.colCheck}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([item, advertised, check]) => (
                <tr key={item} className="border-b border-[var(--at-line)] align-top transition-colors hover:bg-white/[0.025]">
                  <th scope="row" className="px-3 py-3 text-start font-semibold text-[var(--at-text-1)]">{item}</th>
                  <td className="px-3 py-3 text-[var(--at-text-2)]">{advertised}</td>
                  <td className="px-3 py-3 text-[var(--at-text-2)]">{check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 border-t border-[var(--at-line)] pt-5">
          <h3 className="text-base font-bold text-[var(--at-text-1)]">{copy.trustTitle}</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--at-text-2)]">{copy.trustBody}</p>
          <nav aria-label={copy.linksLabel} className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a href={`${publicPrefix}/resultats-verifies`} className="font-semibold text-[var(--at-accent-bright)] underline underline-offset-4">{copy.linkResults}</a>
            <a href={`${publicPrefix}/historique`} className="font-semibold text-[var(--at-accent-bright)] underline underline-offset-4">{copy.linkHistory}</a>
            <a href={`${publicPrefix}/methodologie`} className="font-semibold text-[var(--at-accent-bright)] underline underline-offset-4">{copy.linkMethod}</a>
            {lang !== 'ar' && <a href={hubHref} className="font-semibold text-[var(--at-accent-bright)] underline underline-offset-4">{copy.linkHub}</a>}
          </nav>
        </div>
      </div>
    </section>
  )
}
