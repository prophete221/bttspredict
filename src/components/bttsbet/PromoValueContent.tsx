/**
 * Contenu de valeur additionnel pour les pages promotionnelles (FR/EN/AR).
 * Complète le shell promo avec : fraîcheur du guide, tableau "annoncé vs à
 * vérifier", comparatif des quatre codes partenaires et section confiance
 * vers les données publiques vérifiables. Aucune condition financière
 * supplémentaire n'est inventée ; tout écart renvoie à la vérification
 * auprès de l'opérateur.
 */
import { getDakarDateString } from '@/lib/dakar-date'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const PARTNERS: Record<Bookmaker, { name: string; code: string; href: string }> = {
  linebet: { name: 'Linebet', code: 'VISION221', href: '/code-promo-linebet' },
  '1xbet': { name: '1xBet', code: 'vipbtts', href: '/code-promo-1xbet' },
  melbet: { name: 'Melbet', code: 'Bttswin', href: '/code-promo-melbet' },
  '888starz': { name: '888Starz', code: 'btts221', href: '/bonus-888starz' },
}

const COPY = {
  fr: {
    updated: 'Guide mis à jour le',
    offerTitle: 'Ce que l’offre annonce — et ce qu’il reste à vérifier',
    offerIntro: 'Les avantages ci-dessous sont ceux communiqués par BTTSPredict. Ils ne préjugent pas des conditions finales que l’opérateur applique à votre compte et à votre pays : chaque ligne indique le point à contrôler avant de déposer.',
    colItem: 'Avantage',
    colAdvertised: 'Ce qui est annoncé',
    colCheck: 'Ce que vous devez vérifier',
    rows: [
      ['Bonus de dépôt', 'Annoncé à 300 %', 'Le plafond, le dépôt éligible et les exigences de mise affichés par l’opérateur'],
      ['Cashback', 'Annoncé dans l’offre communiquée', 'Le taux, le périmètre et la fréquence confirmés chez l’opérateur'],
      ['Bonus hebdomadaires', 'Annoncés dans l’offre communiquée', 'L’éligibilité et les modalités hebdomadaires fixées par l’opérateur'],
    ] as Array<[string, string, string]>,
    compareTitle: 'Les quatre codes partenaires en un coup d’œil',
    compareIntro: 'Chaque code correspond à un opérateur différent. Ouvrez le guide du code qui vous intéresse et vérifiez toujours les conditions chez l’opérateur avant de déposer.',
    colBookmaker: 'Opérateur',
    colCode: 'Code promo',
    colGuide: 'Guide',
    guideLabel: 'Voir le guide',
    currentLabel: 'cette page',
    trustTitle: 'Pourquoi passer par BTTSPredict',
    trustBody: 'BTTSPredict est un site informatif et d’affiliation indépendant : les sélections BTTS et Over 2,5 sont publiées avant les matchs, et les résultats gagnants comme perdants restent archivés publiquement. La consultation des analyses est gratuite et sans inscription.',
    linkResults: 'Résultats vérifiés',
    linkHistory: 'Historique complet',
    linkMethod: 'Méthodologie',
    disclaimer: '18+ · Les paris sportifs comportent un risque de perte · Aucun gain n’est garanti · Liens d’affiliation rémunérés',
  },
  en: {
    updated: 'Guide updated on',
    offerTitle: 'What the offer advertises — and what you still need to check',
    offerIntro: 'The benefits below are the ones communicated by BTTSPredict. They do not pre-empt the final terms the operator applies to your account and country: each line lists the point to verify before depositing.',
    colItem: 'Benefit',
    colAdvertised: 'What is advertised',
    colCheck: 'What you must verify',
    rows: [
      ['Deposit bonus', 'Advertised at 300%', 'The cap, the eligible deposit and wagering requirements displayed by the operator'],
      ['Cashback', 'Advertised in the communicated offer', 'The rate, scope and frequency confirmed by the operator'],
      ['Weekly bonuses', 'Advertised in the communicated offer', 'The eligibility and weekly terms set by the operator'],
    ] as Array<[string, string, string]>,
    compareTitle: 'The four partner codes at a glance',
    compareIntro: 'Each code belongs to a different operator. Open the guide for the code you need and always check the terms with the operator before depositing.',
    colBookmaker: 'Operator',
    colCode: 'Promo code',
    colGuide: 'Guide',
    guideLabel: 'Open the guide',
    currentLabel: 'this page',
    trustTitle: 'Why use BTTSPredict',
    trustBody: 'BTTSPredict is an independent informational and affiliate website: BTTS and Over 2.5 picks are published before the matches, and winning and losing results stay publicly archived. Reading the analysis is free and requires no sign-up.',
    linkResults: 'Verified results',
    linkHistory: 'Full history',
    linkMethod: 'Methodology',
    disclaimer: '18+ · Sports betting carries a risk of loss · No winnings are guaranteed · Paid affiliate links',
  },
  ar: {
    updated: 'آخر تحديث للدليل في',
    offerTitle: 'ما يعلنه العرض — وما يجب أن تتحقق منه',
    offerIntro: 'المزايا أدناه هي التي تنقلها BTTSPredict. وهي لا تسبق الشروط النهائية التي يطبقها المشغّل على حسابك وبلدك: كل سطر تُشير إلى النقطة التي تتحقق منها قبل الإيداع.',
    colItem: 'الميزة',
    colAdvertised: 'ما هو معلن',
    colCheck: 'ما يجب أن تتحقق منه',
    rows: [
      ['مكافأة الإيداع', 'معلنة بنسبة 300%', 'السقف والإيداع المؤهل وشروط المراهنة المعروضة لدى المشغّل'],
      ['الاسترداد النقدي', 'معلن ضمن العرض المنقول', 'النسبة والنطاق والتكرار المؤكدة لدى المشغّل'],
      ['المكافآت الأسبوعية', 'معلنة ضمن العرض المنقول', 'الأهلية والتفاصيل الأسبوعية التي يحددها المشغّل'],
    ] as Array<[string, string, string]>,
    compareTitle: 'رموز الشركاء الأربعة في لمحة واحدة',
    compareIntro: 'كل رمز يخص مشغّلاً مختلفاً. افتح دليل الرمز الذي تحتاجه وتحقق دائماً من الشروط لدى المشغّل قبل الإيداع.',
    colBookmaker: 'المشغّل',
    colCode: 'الرمز الترويجي',
    colGuide: 'الدليل',
    guideLabel: 'فتح الدليل',
    currentLabel: 'هذه الصفحة',
    trustTitle: 'لماذا عبر BTTSPredict',
    trustBody: 'BTTSPredict موقع معلومات وتسويق بالعمولة مستقل: تُنشر اختيارات BTTS وOver 2.5 قبل المباريات، وتبقى النتائج الرابحة والخاسرة مؤرشفة للعموم. تصفح التحليلات مجاني وبدون تسجيل.',
    linkResults: 'النتائج الموثّقة',
    linkHistory: 'السجل الكامل',
    linkMethod: 'المنهجية',
    disclaimer: '+18 · المراهنات الرياضية تنطوي على خطر الخسارة · لا توجد أرباح مضمونة · روابط تسويق بالعمولة',
  },
} as const

function formatUpdatedDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-')
  if (lang === 'fr') return `${d}/${m}/${y}`
  return iso
}

export default function PromoValueContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const copy = COPY[lang]
  const today = getDakarDateString()
  const prefix = lang === 'fr' ? '' : `/${lang}`
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const headingId = `promo-value-${bookmaker}-${lang}`

  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-labelledby={headingId}
      data-promo-value={`${bookmaker}-${lang}`}
      className="relative z-10 mx-auto w-full min-w-0 max-w-4xl overflow-x-clip px-4 pb-10 pt-2 sm:px-6">
      <div className="w-full min-w-0 max-w-full rounded-xl border border-[#303030] bg-[#191919] p-4 sm:p-5">
        <p className="mb-3 text-xs text-[#9DABBB]">{copy.updated} <time dateTime={today}>{formatUpdatedDate(today, lang)}</time></p>

        <h2 id={headingId} className="text-lg font-bold text-white sm:text-xl">{copy.offerTitle}</h2>
        <p className="mt-2 text-xs leading-5 text-[#A4A4A4]">{copy.offerIntro}</p>
        <div className="mt-4 min-w-0 max-w-full overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-start text-xs">
            <thead>
              <tr className="border-b border-[#303030] text-[#63D471]">
                <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.colItem}</th>
                <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.colAdvertised}</th>
                <th scope="col" className="py-2 text-start font-semibold">{copy.colCheck}</th>
              </tr>
            </thead>
            <tbody>
              {copy.rows.map(([item, advertised, check]) => (
                <tr key={item} className="border-b border-[#242424] align-top">
                  <th scope="row" className="py-2 pe-3 text-start font-semibold text-white">{item}</th>
                  <td className="py-2 pe-3 text-[#A4A4A4]">{advertised}</td>
                  <td className="py-2 text-[#A4A4A4]">{check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-base font-bold text-white sm:text-lg">{copy.compareTitle}</h3>
        <p className="mt-2 text-xs leading-5 text-[#A4A4A4]">{copy.compareIntro}</p>
        <div className="mt-4 min-w-0 max-w-full overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-start text-xs">
            <thead>
              <tr className="border-b border-[#303030] text-[#63D471]">
                <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.colBookmaker}</th>
                <th scope="col" className="py-2 pe-3 text-start font-semibold">{copy.colCode}</th>
                <th scope="col" className="py-2 text-start font-semibold">{copy.colGuide}</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(PARTNERS) as Bookmaker[]).map((id) => {
                const partner = PARTNERS[id]
                const isCurrent = id === bookmaker
                return (
                  <tr key={id} className={`border-b border-[#242424] align-top ${isCurrent ? 'bg-[#1F2A1F]' : ''}`}>
                    <th scope="row" className="py-2 pe-3 text-start font-semibold text-white">
                      {partner.name}
                      {isCurrent && <span className="ms-2 rounded bg-[#2A3A2A] px-1.5 py-0.5 text-[10px] font-normal text-[#63D471]">{copy.currentLabel}</span>}
                    </th>
                    <td className="py-2 pe-3"><bdi dir="ltr" className="text-white">{partner.code}</bdi></td>
                    <td className="py-2">
                      {isCurrent
                        ? <span aria-current="page" className="text-[#63D471]">{copy.guideLabel} →</span>
                        : <a href={`${prefix}${partner.href}`} className="text-[#63D471] underline underline-offset-4">{copy.guideLabel} →</a>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 text-base font-bold text-white sm:text-lg">{copy.trustTitle}</h3>
        <p className="mt-2 text-xs leading-5 text-[#A4A4A4]">{copy.trustBody}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
          <a href={`${publicPrefix}/resultats-verifies`} className="text-[#63D471] underline underline-offset-4">{copy.linkResults}</a>
          <a href={`${publicPrefix}/historique`} className="text-[#63D471] underline underline-offset-4">{copy.linkHistory}</a>
          <a href={`${publicPrefix}/methodologie`} className="text-[#63D471] underline underline-offset-4">{copy.linkMethod}</a>
        </p>

        <p className="mt-5 border-s-2 border-[#63D471] ps-3 text-xs leading-5 text-[#A4A4A4]">{copy.disclaimer}</p>
      </div>
    </section>
  )
}
