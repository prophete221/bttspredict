'use client'

type Lang = 'fr' | 'en' | 'ar'

const countries = [
  { fr: 'Kenya', en: 'Kenya', ar: 'كينيا', currency: 'KES', deposit: '130 KES', standard: '25 700 KES', code: '38 550 KES' },
  { fr: 'Nigéria', en: 'Nigeria', ar: 'نيجيريا', currency: 'NGN', deposit: '455 NGN', standard: '320 000 NGN', code: '480 000 NGN' },
  { fr: 'Ouganda', en: 'Uganda', ar: 'أوغندا', currency: 'UGX', deposit: '4 400 UGX', standard: '880 000 UGX', code: '1 320 000 UGX' },
  { fr: 'Tanzanie', en: 'Tanzania', ar: 'تنزانيا', currency: 'TZS', deposit: '2 780 TZS', standard: '500 000 TZS', code: '750 000 TZS' },
  { fr: 'Cameroun', en: 'Cameroon', ar: 'الكاميرون', currency: 'XAF', deposit: '600 XAF', standard: '130 000 XAF', code: '195 000 XAF' },
  { fr: 'Ghana', en: 'Ghana', ar: 'غانا', currency: 'GHS', deposit: '7 GHS', standard: '3 100 GHS', code: '4 650 GHS' },
  { fr: 'Maroc', en: 'Morocco', ar: 'المغرب', currency: 'MAD', deposit: '20 MAD', standard: '2 000 MAD', code: '3 000 MAD' },
  { fr: 'Guinée', en: 'Guinea', ar: 'غينيا', currency: 'GNF', deposit: '10 000 GNF', standard: '2 000 000 GNF', code: '3 000 000 GNF' },
  { fr: 'Éthiopie', en: 'Ethiopia', ar: 'إثيوبيا', currency: 'ETB', deposit: '50 ETB', standard: '24 100 ETB', code: '36 150 ETB' },
  { fr: 'République démocratique du Congo', en: 'Democratic Republic of the Congo', ar: 'جمهورية الكونغو الديمقراطية', currency: 'CDF', deposit: '2 375 CDF', standard: '570 000 CDF', code: '855 000 CDF' },
  { fr: 'République centrafricaine', en: 'Central African Republic', ar: 'جمهورية أفريقيا الوسطى', currency: 'XAF', deposit: '600 XAF', standard: '130 000 XAF', code: '195 000 XAF' },
  { fr: 'Burundi', en: 'Burundi', ar: 'بوروندي', currency: 'BIF', deposit: '1 000 BIF', standard: '1 400 000 BIF', code: '2 100 000 BIF' },
] as const

const copy = {
  fr: {
    eyebrow: 'OFFRE DE BIENVENUE · CONDITIONS PAR PAYS',
    title: 'Code partenaire MelBet Bttswin : conditions par pays',
    intro: 'Bttswin fonctionne dans les pays où MelBet est présent. Le bonus de bienvenue est de 200 % dans les douze pays détaillés ci-dessous. Les montants et conditions varient selon le pays.',
    rate: 'Bonus de bienvenue', rateValue: '200 %', active: 'Statut du code', activeValue: 'Actif', scope: 'Portée', scopeValue: 'Marchés MelBet disponibles',
    tableTitle: 'Plafonds du bonus par pays',
    country: 'Pays', deposit: 'Dépôt minimum', standard: 'Bonus max. sans code', code: 'Bonus max. avec Bttswin',
    senegalTitle: 'Sénégal : code actif, conditions selon l’offre locale',
    senegalText: 'Bttswin fonctionne au Sénégal. Le dépôt minimum et les plafonds applicables doivent être consultés dans l’offre affichée par MelBet pour votre compte.',
    limitsTitle: 'Disponibilité et limites géographiques',
    limitsText: 'MelBet n’accepte actuellement pas le trafic provenant de Côte d’Ivoire et ne travaille pas avec le Royaume-Uni. Bttswin fonctionne dans les pays où MelBet est présent.',
    conditionsTitle: 'Conditions qui peuvent varier',
    conditionsText: 'Le bonus de bienvenue concerne généralement le premier dépôt. Le dépôt minimum, la devise, les plafonds et les exigences de mise varient selon le pays. Les règles relatives aux paris, aux retraits, aux paiements et à la vérification du compte suivent les conditions locales.',
    caution: 'Avant de déposer, consultez les règles officielles du bonus et le récapitulatif affiché dans votre compte.',
    rules: 'Règles officielles du bonus', partner: 'Conditions du programme partenaire',
    note: 'Tous les montants sont indiqués dans la devise locale.',
  },
  en: {
    eyebrow: 'WELCOME OFFER · COUNTRY TERMS',
    title: 'MelBet Bttswin partner code: country-specific terms',
    intro: 'Bttswin works in countries where MelBet operates. The welcome bonus is 200% in the twelve countries listed below. Amounts and terms vary by country.',
    rate: 'Welcome bonus', rateValue: '200%', active: 'Code status', activeValue: 'Active', scope: 'Coverage', scopeValue: 'Available MelBet markets',
    tableTitle: 'Bonus caps by country',
    country: 'Country', deposit: 'Minimum deposit', standard: 'Max. bonus without code', code: 'Max. bonus with Bttswin',
    senegalTitle: 'Senegal: code active, local offer terms apply',
    senegalText: 'Bttswin works in Senegal. Check the MelBet offer displayed for your account for the applicable minimum deposit and bonus caps.',
    limitsTitle: 'Geographic availability and limits',
    limitsText: 'MelBet currently does not accept traffic from Côte d’Ivoire and does not work with the United Kingdom. Bttswin works in countries where MelBet operates.',
    conditionsTitle: 'Terms that may vary',
    conditionsText: 'The welcome bonus generally applies to the first deposit. Minimum deposit, currency, caps and wagering requirements vary by country. Rules for eligible bets, withdrawals, payments and account verification follow local terms.',
    caution: 'Before depositing, read the official bonus rules and the offer summary shown in your account.',
    rules: 'Official bonus rules', partner: 'Affiliate programme terms',
    note: 'All amounts are shown in local currency.',
  },
  ar: {
    eyebrow: 'عرض الترحيب · الشروط حسب البلد',
    title: 'رمز شريك MelBet Bttswin: الشروط حسب البلد',
    intro: 'يعمل Bttswin في البلدان التي تتوفر فيها MelBet. وتبلغ مكافأة الترحيب 200% في البلدان الاثني عشر المفصلة أدناه. وتختلف المبالغ والشروط حسب البلد.',
    rate: 'نسبة المكافأة', rateValue: '200%', active: 'حالة الرمز', activeValue: 'نشط', scope: 'النطاق', scopeValue: 'الأسواق المتاحة لدى MelBet',
    tableTitle: 'حدود المكافأة حسب البلد',
    country: 'البلد', deposit: 'الحد الأدنى للإيداع', standard: 'أقصى مكافأة دون رمز', code: 'أقصى مكافأة مع Bttswin',
    senegalTitle: 'السنغال: الرمز نشط والشروط حسب العرض المحلي',
    senegalText: 'يعمل Bttswin في السنغال. راجع عرض MelBet الظاهر في حسابك لمعرفة الحد الأدنى للإيداع وسقوف المكافأة المطبقة.',
    limitsTitle: 'التوفر والقيود الجغرافية',
    limitsText: 'لا تقبل MelBet حالياً الزيارات القادمة من ساحل العاج ولا تعمل في المملكة المتحدة. يعمل Bttswin في البلدان التي تتوفر فيها MelBet.',
    conditionsTitle: 'شروط قد تختلف',
    conditionsText: 'تتعلق مكافأة الترحيب عادةً بالإيداع الأول. ويختلف الحد الأدنى للإيداع والعملة والسقوف ومتطلبات الرهان حسب البلد. وتخضع أنواع الرهانات والسحب ووسائل الدفع والتحقق من الحساب للشروط المحلية.',
    caution: 'قبل الإيداع، اقرأ القواعد الرسمية للمكافأة وملخص العرض الظاهر في حسابك.',
    rules: 'القواعد الرسمية للمكافأة', partner: 'شروط برنامج الشراكة',
    note: 'جميع المبالغ معروضة بالعملة المحلية.',
  },
} as const

export default function MelbetPartnerConditions({ lang }: { lang: Lang }) {
  const t = copy[lang]
  return (
    <section lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className="mx-auto my-8 w-full min-w-0 max-w-5xl overflow-x-clip px-3 sm:px-5">
      <div className="overflow-hidden rounded-2xl border border-[var(--at-line)] bg-[var(--at-surface-1)] shadow-xl">
        <div className="border-b border-[var(--at-line)] p-4 sm:p-6">
          <p className="text-xs font-bold tracking-wider text-[var(--at-accent-bright)]">{t.eyebrow}</p>
          <h2 className="mt-2 text-xl font-extrabold leading-tight text-[var(--at-text-1)] sm:text-2xl">{t.title}</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{t.intro}</p>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[[t.rate, t.rateValue], [t.active, t.activeValue], [t.scope, t.scopeValue]].map(([label, value]) => (
              <div key={label} className="min-w-0 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3">
                <p className="text-xs text-[var(--at-text-3)]">{label}</p>
                <p className="mt-1 break-words text-sm font-bold text-[var(--at-text-1)]">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 sm:p-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{t.tableTitle}</h3>
          <div className="mt-3 w-full overflow-x-auto rounded-xl border border-[var(--at-line)]">
            <table className="w-full min-w-[720px] border-collapse text-start text-sm">
              <thead className="bg-[var(--at-surface-2)] text-[var(--at-text-1)]">
                <tr>
                  {[t.country, t.deposit, t.standard, t.code].map((label) => <th key={label} scope="col" className="px-3 py-3 text-start font-bold">{label}</th>)}
                </tr>
              </thead>
              <tbody>
                {countries.map((row, index) => (
                  <tr key={row.fr} className={index % 2 ? 'bg-[var(--at-surface-1)]' : 'bg-[var(--at-surface-2)]'}>
                    <th scope="row" className="max-w-[220px] px-3 py-3 text-start font-semibold text-[var(--at-text-1)]">{row[lang]}</th>
                    <td className="whitespace-nowrap px-3 py-3 text-[var(--at-text-2)]">{row.deposit}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-[var(--at-text-2)]">{row.standard}</td>
                    <td className="whitespace-nowrap px-3 py-3 font-bold text-[var(--at-accent-bright)]">{row.code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-6 text-[var(--at-text-3)]">{t.note}</p>
          <div className="mt-5 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4">
            <h3 className="font-bold text-[var(--at-text-1)]">{t.senegalTitle}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{t.senegalText}</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4">
              <h3 className="font-bold text-[var(--at-text-1)]">{t.limitsTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{t.limitsText}</p>
            </div>
            <div className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4">
              <h3 className="font-bold text-[var(--at-text-1)]">{t.conditionsTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{t.conditionsText}</p>
            </div>
          </div>
          <p className="mt-4 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4 text-xs leading-6 text-[var(--at-text-3)]">{t.caution}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a href="https://melbet.org/bonus/rules/1st" target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{t.rules}</a>
            <a href="https://melbetpartners.com/ru/terms/" target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{t.partner}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
