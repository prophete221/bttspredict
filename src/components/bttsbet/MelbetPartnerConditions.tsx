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
    eyebrow: 'INFORMATIONS PARTENAIRE · 16 DÉCEMBRE 2026',
    title: 'Code partenaire MelBet Bttswin : conditions par pays',
    intro: 'Le responsable partenaire de MelBet confirme que le code Bttswin est actif et fonctionne dans les pays où MelBet est présent. Le bonus annoncé dans les douze marchés détaillés ci-dessous est de 200 % ; les montants et conditions varient selon le pays.',
    rate: 'Bonus communiqué', rateValue: '200 %', active: 'Statut du code', activeValue: 'Actif', scope: 'Portée', scopeValue: 'Marchés MelBet disponibles',
    tableTitle: 'Montants communiqués par MelBet',
    country: 'Pays', deposit: 'Dépôt minimum', standard: 'Bonus max. sans code', code: 'Bonus max. avec Bttswin',
    senegalTitle: 'Sénégal : code confirmé, montants à préciser',
    senegalText: 'Le responsable confirme que Bttswin fonctionne au Sénégal, mais n’a pas encore communiqué le dépôt minimum ni les plafonds du bonus standard et du bonus avec code pour ce pays. Aucun montant n’est donc affiché ici.',
    limitsTitle: 'Disponibilité et limites géographiques',
    limitsText: 'Selon le responsable, MelBet n’accepte actuellement pas le trafic provenant de Côte d’Ivoire et ne travaille pas avec le Royaume-Uni. Le code est annoncé comme utilisable dans les autres pays où MelBet est présent, sous réserve de la disponibilité réelle du service.',
    conditionsTitle: 'Conditions qui peuvent varier',
    conditionsText: 'Le bonus de bienvenue concerne généralement le premier dépôt. Le dépôt minimum, la devise, les plafonds, les exigences de mise, les cotes minimales, les paris admissibles, la durée, les retraits, les moyens de paiement, les commissions et la vérification du compte peuvent varier selon le pays. Les promotions ultérieures dépendent également du marché.',
    caution: 'Ces données sont celles communiquées directement par le responsable partenaire MelBet le 16 décembre 2026. Elles ne remplacent pas le règlement officiel ni le récapitulatif personnalisé affiché dans votre compte. Vérifiez les conditions exactes avant tout dépôt.',
    rules: 'Règles officielles du bonus', partner: 'Conditions du programme partenaire',
    note: 'Les montants sont reproduits dans la devise locale communiquée. Aucun taux de conversion ni montant manquant n’a été estimé.',
  },
  en: {
    eyebrow: 'PARTNER INFORMATION · 16 DECEMBER 2026',
    title: 'MelBet Bttswin partner code: country-specific terms',
    intro: 'MelBet’s partner manager confirms that Bttswin is active and works in countries where MelBet operates. The bonus rate communicated for the twelve markets below is 200%; amounts and terms vary by country.',
    rate: 'Reported bonus', rateValue: '200%', active: 'Code status', activeValue: 'Active', scope: 'Coverage', scopeValue: 'Available MelBet markets',
    tableTitle: 'Amounts supplied by MelBet',
    country: 'Country', deposit: 'Minimum deposit', standard: 'Max. bonus without code', code: 'Max. bonus with Bttswin',
    senegalTitle: 'Senegal: code confirmed, amounts pending',
    senegalText: 'The manager confirms that Bttswin works in Senegal but has not yet provided the minimum deposit or the standard and code-linked bonus caps for this country. No amount is estimated or displayed.',
    limitsTitle: 'Geographic availability and limits',
    limitsText: 'According to the manager, MelBet currently does not accept traffic from Côte d’Ivoire and does not operate in the United Kingdom. The code is reported to work in other countries where MelBet is present, subject to actual service availability.',
    conditionsTitle: 'Terms that may vary',
    conditionsText: 'The welcome bonus generally applies to the first deposit. Minimum deposit, currency, caps, wagering requirements, minimum odds, eligible bets, validity, withdrawals, payment methods, fees and account verification may vary by country. Later promotions also depend on the market.',
    caution: 'These details were supplied directly by MelBet’s partner manager on 16 December 2026. They do not replace the official rules or the personalized offer summary shown in your account. Check the exact terms before depositing.',
    rules: 'Official bonus rules', partner: 'Affiliate programme terms',
    note: 'Amounts are reproduced in the local currencies supplied. No exchange rate or missing amount has been estimated.',
  },
  ar: {
    eyebrow: 'معلومات الشريك · 16 ديسمبر 2026',
    title: 'رمز شريك MelBet Bttswin: الشروط حسب البلد',
    intro: 'يؤكد مدير الشراكة في MelBet أن الرمز Bttswin نشط ويعمل في البلدان التي تتوفر فيها MelBet. نسبة المكافأة المعلنة للأسواق الاثني عشر أدناه هي 200%، بينما تختلف المبالغ والشروط حسب البلد.',
    rate: 'نسبة المكافأة', rateValue: '200%', active: 'حالة الرمز', activeValue: 'نشط', scope: 'النطاق', scopeValue: 'الأسواق المتاحة لدى MelBet',
    tableTitle: 'المبالغ التي قدمتها MelBet',
    country: 'البلد', deposit: 'الحد الأدنى للإيداع', standard: 'أقصى مكافأة دون رمز', code: 'أقصى مكافأة مع Bttswin',
    senegalTitle: 'السنغال: الرمز مؤكد والمبالغ قيد التأكيد',
    senegalText: 'يؤكد المدير أن Bttswin يعمل في السنغال، لكنه لم يرسل بعد الحد الأدنى للإيداع أو سقف المكافأة العادية وسقف المكافأة مع الرمز لهذا البلد. لذلك لا نعرض أي مبلغ تقديري.',
    limitsTitle: 'التوفر والقيود الجغرافية',
    limitsText: 'وفقاً للمدير، لا تقبل MelBet حالياً الزيارات القادمة من ساحل العاج ولا تعمل في المملكة المتحدة. ويُذكر أن الرمز يعمل في البلدان الأخرى التي تتوفر فيها MelBet، مع مراعاة التوفر الفعلي للخدمة.',
    conditionsTitle: 'شروط قد تختلف',
    conditionsText: 'تتعلق مكافأة الترحيب عادةً بالإيداع الأول. وقد يختلف الحد الأدنى للإيداع والعملة والسقوف ومتطلبات الرهان والمعاملات الدنيا والرهانات المؤهلة ومدة الصلاحية والسحب ووسائل الدفع والرسوم والتحقق من الحساب حسب البلد. كما تعتمد العروض اللاحقة على السوق.',
    caution: 'قدّم مدير الشراكة في MelBet هذه المعلومات مباشرة بتاريخ 16 ديسمبر 2026. وهي لا تحل محل القواعد الرسمية أو ملخص العرض المخصص الظاهر في حسابك. تحقق من الشروط الدقيقة قبل الإيداع.',
    rules: 'القواعد الرسمية للمكافأة', partner: 'شروط برنامج الشراكة',
    note: 'نُقلت المبالغ بالعملات المحلية كما وردت. لم يتم تقدير أي سعر صرف أو مبلغ غير متوفر.',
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
                  <tr key={row.currency} className={index % 2 ? 'bg-[var(--at-surface-1)]' : 'bg-[var(--at-surface-2)]'}>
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
