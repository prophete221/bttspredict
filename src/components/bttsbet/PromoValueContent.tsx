import OneXbetCountryCaps from './OneXbetCountryCaps'

type Lang = 'fr' | 'en' | 'ar'
type Bookmaker = 'linebet' | '1xbet' | 'melbet' | '888starz'

const FACTS = {
  linebet: {
    name: 'LineBet', code: 'VISION221',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '200 %, plafond 130 000 XOF', wagering: '5 fois le bonus crédité', bets: 'Combiné d’au moins 3 sélections ; chaque sélection à une cote minimale de 1,40', deadline: '30 jours', codeStatus: 'Code partenaire VISION221 ; vérifier son acceptation dans le récapitulatif LineBet' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '200%, capped at XOF 130,000', wagering: '5 times the credited bonus', bets: 'Accumulator with at least 3 selections; each selection at minimum odds of 1.40', deadline: '30 days', codeStatus: 'VISION221 partner code; confirm acceptance in the LineBet offer summary' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '200%، بحد أقصى 130,000 XOF', wagering: 'خمسة أضعاف المكافأة المضافة', bets: 'رهان تجميعي من 3 اختيارات على الأقل؛ معامل كل اختيار 1.40 كحد أدنى', deadline: '30 يوماً', codeStatus: 'رمز الشريك VISION221؛ تحقق من قبوله في ملخص عرض LineBet' },
  },
  melbet: {
    fr: [
      'Le code partenaire MelBet suivi par BTTSPredict est Bttswin. Il donne accès à un bonus sportif de 200 %, plafonné à 78 000 XOF au Sénégal. Dans les autres marchés, le plafond de référence est de 130 €.',
      'Le dépôt minimum est de 1 € ou son équivalent dans la devise locale. Le bonus est calculé sur le dépôt éligible, dans la limite du plafond applicable au pays du compte.',
      'Le wagering est de cinq fois le bonus crédité. Les paris admissibles sont des combinés d’au moins trois sélections, avec une cote minimale de 1,40 pour chaque sélection.',
      'Le délai pour remplir les conditions est de 30 jours après activation du bonus. Le guide concerne le bonus sportif associé au code Bttswin ; les offres de casino sont distinctes.',
    ],
    en: [
      'The MelBet partner code tracked by BTTSPredict is Bttswin. It provides access to a 200% sports bonus, capped at XOF 78,000 in Senegal. In other markets, the reference cap is €130.',
      'The minimum deposit is €1 or its local-currency equivalent. The bonus is calculated on the eligible deposit, subject to the cap for the account country.',
      'Wagering is five times the credited bonus. Qualifying bets are accumulators with at least three selections, each at minimum odds of 1.40.',
      'The time limit to complete the requirements is 30 days after bonus activation. This guide covers the sports bonus linked to Bttswin; casino offers are separate.',
    ],
    ar: [
      'رمز شريك MelBet الذي تتابعه BTTSPredict هو Bttswin. ويتيح مكافأة رياضية بنسبة 200%، بحد أقصى 78,000 XOF في السنغال. وفي الأسواق الأخرى يبلغ السقف المرجعي 130 يورو.',
      'الحد الأدنى للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية. تُحسب المكافأة على الإيداع المؤهل ضمن السقف المطبق على بلد الحساب.',
      'متطلبات الرهان تساوي خمسة أضعاف المكافأة المضافة. والرهانات المؤهلة هي رهانات تجميعية تضم ثلاثة اختيارات على الأقل، بمعامل 1.40 كحد أدنى لكل اختيار.',
      'المهلة لاستكمال الشروط هي 30 يوماً بعد تفعيل المكافأة. يشرح هذا الدليل المكافأة الرياضية المرتبطة بالرمز Bttswin؛ أما عروض الكازينو فهي منفصلة.',
    ],
  },
  '1xbet': {
    name: '1xBet', code: 'vipbtts',
    fr: { deposit: '1 € minimum (ou équivalent dans la devise locale)', bonus: '300 % du premier dépôt éligible ; plafond selon le pays (78 000 XOF au Sénégal)', wagering: '5 fois le montant du bonus', bets: 'Paris sportifs combinés d’au moins 3 événements ; cote minimale de 1,40 pour chaque sélection', deadline: '30 jours après activation du bonus', codeStatus: 'Code partenaire BTTSPredict : vipbtts ; contrôler le récapitulatif de l’offre' },
    en: { deposit: '€1 minimum (or local-currency equivalent)', bonus: '300% of the first eligible deposit; country cap applies (XOF 78,000 in Senegal)', wagering: '5 times the bonus amount', bets: 'Sports accumulators with at least 3 events; minimum odds of 1.40 for each selection', deadline: '30 days after bonus activation', codeStatus: 'BTTSPredict partner code: vipbtts; check the offer summary' },
    ar: { deposit: '1 يورو كحد أدنى (أو ما يعادله بالعملة المحلية)', bonus: '300% من أول إيداع مؤهل؛ ويُطبق الحد الأقصى حسب البلد (78,000 XOF في السنغال)', wagering: 'خمسة أضعاف مبلغ المكافأة', bets: 'رهانات رياضية تجميعية تضم 3 أحداث على الأقل؛ معامل لا يقل عن 1.40 لكل اختيار', deadline: '30 يوماً بعد تفعيل المكافأة', codeStatus: 'رمز شريك BTTSPredict: vipbtts؛ تحقق من ملخص العرض' },
  },
  '888starz': {
    fr: [
      'Le code partenaire 888Starz suivi par BTTSPredict est btts221. Il donne accès à un bonus sportif de 300 %, plafonné à 78 000 XOF au Sénégal. Dans les autres marchés, le plafond de référence est de 130 €.',
      'Le dépôt minimum est de 1 € ou son équivalent dans la devise locale. Le bonus est calculé sur le dépôt éligible, dans la limite du plafond applicable au pays du compte.',
      'Le wagering est de cinq fois le bonus crédité. Les paris admissibles sont des combinés d’au moins trois sélections, avec une cote minimale de 1,40 pour chaque sélection.',
      'Le délai pour remplir les conditions est de 30 jours après activation du bonus. Cette fiche concerne le bonus sportif associé au code btts221 ; les offres de casino sont distinctes.',
    ],
    en: [
      'The 888Starz partner code tracked by BTTSPredict is btts221. It provides access to a 300% sports bonus, capped at XOF 78,000 in Senegal. In other markets, the reference cap is €130.',
      'The minimum deposit is €1 or its local-currency equivalent. The bonus is calculated on the eligible deposit, subject to the cap for the account country.',
      'Wagering is five times the credited bonus. Qualifying bets are accumulators with at least three selections, each at minimum odds of 1.40.',
      'The time limit to complete the requirements is 30 days after bonus activation. This guide covers the sports bonus linked to btts221; casino offers are separate.',
    ],
    ar: [
      'رمز شريك 888Starz الذي تتابعه BTTSPredict هو btts221. ويتيح مكافأة رياضية بنسبة 300%، بحد أقصى 78,000 XOF في السنغال. وفي الأسواق الأخرى يبلغ السقف المرجعي 130 يورو.',
      'الحد الأدنى للإيداع هو 1 يورو أو ما يعادله بالعملة المحلية. تُحسب المكافأة على الإيداع المؤهل ضمن السقف المطبق على بلد الحساب.',
      'متطلبات الرهان تساوي خمسة أضعاف المكافأة المضافة. والرهانات المؤهلة هي رهانات تجميعية تضم ثلاثة اختيارات على الأقل، بمعامل 1.40 كحد أدنى لكل اختيار.',
      'المهلة لاستكمال الشروط هي 30 يوماً بعد تفعيل المكافأة. يشرح هذا الدليل المكافأة الرياضية المرتبطة بالرمز btts221؛ أما عروض الكازينو فهي منفصلة.',
    ],
  },
} as const

const REGISTRATION_URLS} as const

const REGISTRATION_URLS = {
  linebet: 'https://linebet.com/en/registration',
  melbet: 'https://melbet-sn.com/en/registration',
  '1xbet': 'https://1xbet.sn/en/registration',
  '888starz': 'https://888starz.com/en/registration',
}

const URLS = {
  linebet: 'https://linebet.com/en/promotions/1st',
  melbet: 'https://melbet-sn.com/en/bonus/rules/1st',
  '1xbet': 'https://1xbet.sn/fr/bonus/rules',
  '888starz': 'https://888starz.com/web-api/rulespdf',
}

export default function PromoValueContent({ bookmaker, lang }: { bookmaker: Bookmaker; lang: Lang }) {
  const facts = FACTS[bookmaker]
  const values = facts[lang]
  const labels = LABELS[lang]
  const prefix = lang === 'fr' ? '' : '/' + lang
  const publicPrefix = lang === 'ar' ? '/en' : prefix
  const hubHref = lang === 'fr' ? '/codes-promo' : '/en/promo-codes'
  return (
    <article lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-promo-editorial={bookmaker + '-' + lang}
      className="mx-auto my-6 w-full min-w-0 max-w-4xl overflow-x-clip px-4 sm:px-6">
      <div data-site-card="true" className="rounded-2xl border border-[var(--at-line-strong)] bg-[var(--at-surface-1)] p-4 sm:p-7">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--at-text-3)]">BTTSPredict · {facts.name}</p>
          <h2 className="mt-2 text-xl font-bold text-[var(--at-text-1)] sm:text-2xl">{labels.title}</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{labels.intro}</p>
          <p className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border border-[var(--at-line)] bg-[var(--at-surface-2)] px-3 py-2 text-sm font-semibold text-[var(--at-text-1)]">{labels.code}: <bdi dir="ltr" className="font-mono text-[var(--at-accent-bright)]">{facts.code}</bdi></p>
        </header>
        <section className="mt-5 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-4">
          <h3 className="font-bold text-[var(--at-text-1)]">{labels.bonus}</h3>
          <p className="mt-2 text-sm leading-7 text-[var(--at-text-2)]">{values.bonus}</p>
        </section>
        {bookmaker === '1xbet' ? <OneXbetCountryCaps lang={lang} /> : null}
        <section className="mt-5" aria-label={labels.title}>
          <div className="overflow-x-auto rounded-xl border border-[var(--at-line)]">
            <table className="w-full min-w-[460px] border-collapse text-start text-sm">
              <tbody>
                {[
                  [labels.deposit, values.deposit],
                  [labels.wagering, values.wagering],
                  [labels.bets, values.bets],
                  [labels.deadline, values.deadline],
                  [labels.code, values.codeStatus],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-[var(--at-line)] last:border-b-0">
                    <th scope="row" className="w-2/5 bg-[var(--at-surface-2)] px-3 py-3 text-start font-semibold text-[var(--at-text-1)]">{label}</th>
                    <td className="px-3 py-3 leading-6 text-[var(--at-text-2)]">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{labels.guide}</h3>
          <ol className="mt-3 grid gap-3">
            {labels.steps.map((step, index) => (
              <li key={step[0]} className="flex gap-3 rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3 sm:p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--at-accent-soft)] text-sm font-extrabold text-[var(--at-accent-bright)]">{String(index + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h4 className="font-semibold text-[var(--at-text-1)]">{step[0]}</h4>
                  <p className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{step[1]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{labels.title} · {facts.name}</h3>
          {DETAILS[bookmaker][lang].map((paragraph) => <p key={paragraph.slice(0, 42)} className="mt-3 text-sm leading-7 text-[var(--at-text-2)]">{paragraph}</p>)}
        </section>
        <section className="mt-6">
          <h3 className="text-lg font-bold text-[var(--at-text-1)]">{labels.faq}</h3>
          <dl className="mt-3 grid gap-3">
            {labels.q.map((item) => (
              <div key={item[0]} className="rounded-xl border border-[var(--at-line)] bg-[var(--at-surface-2)] p-3 sm:p-4">
                <dt className="font-semibold text-[var(--at-text-1)]">{item[0]}</dt>
                <dd className="mt-1 text-sm leading-7 text-[var(--at-text-2)]">{item[1]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <footer className="mt-6 border-t border-[var(--at-line)] pt-4">
          <p className="text-xs leading-6 text-[var(--at-text-3)]">{bookmaker === '1xbet' ? ({ fr: 'Conditions commerciales communiquées par le propriétaire de BTTSPredict pour le code vipbtts. Les plafonds géographiques proviennent du tableau de référence fourni ; ils ne remplacent pas la confirmation de disponibilité et du montant dans le compte 1xBet.', en: 'Commercial terms supplied by the BTTSPredict owner for code vipbtts. Geographic caps come from the supplied reference table; they do not replace confirmation of availability and the credited amount in the 1xBet account.', ar: 'الشروط التجارية التي قدمها مالك BTTSPredict للرمز vipbtts. تستند السقوف الجغرافية إلى جدول المرجع المقدم؛ ولا تغني عن تأكيد التوفر والمبلغ المضاف داخل حساب 1xBet.' }[lang]) : labels.source}</p>
          <p className="mt-2 text-xs leading-6 text-[var(--at-text-3)]">{labels.notice}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"><a href={URLS[bookmaker]} target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{labels.official} · {facts.name}</a><a href={REGISTRATION_URLS[bookmaker]} target="_blank" rel="noopener noreferrer" className="text-[var(--at-accent-bright)] underline underline-offset-4">{labels.registration} · {facts.name}</a></div>
          <nav aria-label={labels.resources} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
            <a href={publicPrefix + '/resultats-verifies'} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.results}</a>
            <a href={publicPrefix + '/historique'} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.history}</a>
            <a href={publicPrefix + '/methodologie'} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.method}</a>
            {lang !== 'ar' && <a href={hubHref} className="text-[var(--at-text-2)] underline underline-offset-4">{labels.hub}</a>}
          </nav>
        </footer>
      </div>
    </article>
  )
}
