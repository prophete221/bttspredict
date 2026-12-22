'use client'

import { useEffect, useMemo, useState } from 'react'
import { AFFILIATE } from '@/lib/constants'
import { trackAffiliateAction, trackAffiliateCodeCopy } from '@/lib/affiliateTracking'
import { copyTextToClipboard } from '@/lib/clipboard'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1, promoUpdatedLabel } from '@/lib/promo-seo'
import { localizedMarketName, marketCountForBookmaker, marketsForBookmaker } from '@/lib/country-bonus-data'

const ONEXBET_COUNTRY_BONUSES = marketsForBookmaker('1xbet')
import PromoCodeFeedback from './PromoCodeFeedback'
import styles from './OneXbetRefonte.module.css'

export type OneXbetLang = 'fr' | 'en' | 'ar'

/** Code promo 1xBet — ne jamais modifier. */
const CODE = 'vipbtts'

const COPY = {
  fr: {
    badge: 'Code promo 1xBet Global',
    intro:
      'Le code promo 1xBet est vipbtts, en minuscules. Le bonus de bienvenue va de 100 % à 300 % selon le pays sur le premier dépôt, avec un plafond propre à chaque marché. Trouvez votre pays dans le tableau ci-dessous, copiez le code, puis vérifiez l’offre affichée dans votre compte avant tout dépôt.',
    facts: ['Bonus 100 % à 300 % selon le pays', '{count} marchés dans le tableau', 'Code exact : vipbtts'],
    codeLabel: 'Votre code promo 1xBet',
    copy: 'Copier le code',
    copied: 'Copié !',
    copyFailed: 'Copie échouée — sélectionnez le code',
    signup: 'Consulter 1xBet',
    download: 'Télécharger l’application',
    disclosure:
      'Les liens vers l’opérateur sont affiliés. BTTSPredict peut percevoir une commission, sans modifier le prix payé.',
    tiersTitle: 'Quatre niveaux de bonus selon le pays',
    tiersLead:
      'Le pourcentage n’est pas le même partout : il dépend du pays d’inscription. Voici la répartition des {count} marchés du tableau ci-dessous.',
    tierCountries: (n: number) => `${n} pays à ce niveau`,
    tableTitle: 'Bonus 1xBet par pays : pourcentage et plafond',
    tableLead:
      'Recherchez votre pays ou filtrez par niveau de bonus pour trouver le pourcentage et le plafond qui s’appliquent à votre marché.',
    searchLabel: 'Rechercher un pays',
    searchPlaceholder: 'Rechercher un pays…',
    all: 'Tous',
    colCountry: 'Pays / marché',
    colPercent: 'Bonus',
    colCap: 'Plafond du bonus',
    colWithCode: 'Plafond avec code promo',
    empty: 'Aucun pays ne correspond à cette recherche dans le tableau.',
    sourceNote:
      'Les conditions complètes de l’offre sont affichées par 1xBet lors de l’inscription.',
    stepsTitle: 'Comment utiliser le code vipbtts',
    steps: [
      { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace, avec le bouton ci-dessus.' },
      { n: '02', title: 'Saisir le code', desc: 'Si 1xBet affiche un champ de code promotionnel pendant l’inscription, entrez vipbtts avant de confirmer le formulaire.' },
      { n: '03', title: 'Contrôler l’offre', desc: 'Avant de déposer, vérifiez le pourcentage, le plafond, le dépôt minimum et les conditions de mise affichés dans votre compte.' },
    ],
    checksTitle: 'À vérifier avant de déposer',
    checks: [
      ['Éligibilité', 'Vérifiez que 1xBet et l’offre sont disponibles dans votre pays et pour votre type de compte.'],
      ['Dépôt minimum', 'Consultez le montant affiché lors de l’inscription.'],
      ['Conditions de mise', 'Lisez les exigences de mise, cotes minimales et paris admissibles dans les règles de l’offre.'],
      ['Validité et retrait', 'Vérifiez la durée de validité du bonus et les conditions de retrait avant de déposer.'],
    ],
    faqTitle: 'Questions fréquentes sur le code 1xBet',
    responsible: '18+ · Jouez responsable · Aucun résultat futur n’est garanti.',
  },
  en: {
    badge: '1xBet Global promo code',
    intro:
      'The 1xBet promo code is vipbtts, in lowercase. The welcome bonus ranges from 100% to 300% depending on the country on your first deposit, with a cap for each market. Find your country in the table below, copy the code, then check the offer shown in your account before depositing.',
    facts: ['100% to 300% bonus by country', '{count} markets in the table', 'Exact code: vipbtts'],
    codeLabel: 'Your 1xBet promo code',
    copy: 'Copy code',
    copied: 'Copied!',
    copyFailed: 'Copy failed — select the code',
    signup: 'Visit 1xBet',
    download: 'Download the app',
    disclosure:
      'Operator links are affiliate links. BTTSPredict may receive a commission; this does not change the price you pay.',
    tiersTitle: 'Four bonus levels depending on the country',
    tiersLead:
      'The percentage is not the same everywhere: it depends on the registration country. Here is how the {count} markets in the table below are distributed.',
    tierCountries: (n: number) => `${n} countries at this level`,
    tableTitle: '1xBet bonus by country: percentage and cap',
    tableLead:
      'Search for your country or filter by bonus level to find the percentage and cap that apply to your market.',
    searchLabel: 'Search for a country',
    searchPlaceholder: 'Search for a country…',
    all: 'All',
    colCountry: 'Country / market',
    colPercent: 'Bonus',
    colCap: 'Bonus cap',
    colWithCode: 'Cap with promo code',
    empty: 'No country matches this search in the provided schedule.',
    sourceNote:
      'The full offer terms are shown by 1xBet during registration.',
    stepsTitle: 'How to use the vipbtts code',
    steps: [
      { n: '01', title: 'Copy vipbtts', desc: 'Copy the code in lowercase, with no spaces, using the button above.' },
      { n: '02', title: 'Enter the code', desc: 'If 1xBet shows a promo-code field during registration, enter vipbtts before submitting the form.' },
      { n: '03', title: 'Check the offer', desc: 'Before depositing, check the percentage, cap, minimum deposit and wagering terms shown in your account.' },
    ],
    checksTitle: 'Check before depositing',
    checks: [
      ['Eligibility', 'Check that 1xBet and the offer are available in your country and for your account type.'],
      ['Minimum deposit', 'Check the amount shown during registration.'],
      ['Wagering requirements', 'Read the wagering, minimum odds and eligible bets in the offer rules.'],
      ['Validity and withdrawals', 'Check the bonus validity period and withdrawal conditions before depositing.'],
    ],
    faqTitle: 'Frequently asked questions about the 1xBet code',
    responsible: '18+ · Play responsibly · No future result is guaranteed.',
  },
  ar: {
    badge: 'الرمز الترويجي 1xBet العالمي',
    intro:
      'الرمز الترويجي لدى 1xBet هو vipbtts بالأحرف الصغيرة. تتراوح مكافأة الترحيب بين 100% و300% حسب البلد على الإيداع الأول، مع سقف خاص بكل سوق. ابحث عن بلدك في الجدول أدناه، وانسخ الرمز، ثم تحقق من العرض الظاهر في حسابك قبل أي إيداع.',
    facts: ['مكافأة من 100% إلى 300% حسب البلد', '{count} سوقاً في الجدول', 'الرمز الدقيق: vipbtts'],
    codeLabel: 'رمزك الترويجي لدى 1xBet',
    copy: 'نسخ الرمز',
    copied: 'تم النسخ!',
    copyFailed: 'فشل النسخ — حدّد الرمز',
    signup: 'افتح 1xBet',
    download: 'تنزيل التطبيق',
    disclosure: 'روابط المشغّل تابعة؛ قد تحصل BTTSPredict على عمولة، دون تغيير السعر الذي تدفعه.',
    tiersTitle: 'أربعة مستويات للمكافأة حسب البلد',
    tiersLead:
      'النسبة ليست واحدة في كل مكان: فهي تعتمد على بلد التسجيل. وفيما يلي توزيع الأسواق الـ{count} الواردة في الجدول أدناه.',
    tierCountries: (n: number) => `${n} بلداً في هذا المستوى`,
    tableTitle: 'مكافأة 1xBet حسب البلد: النسبة والسقف',
    tableLead:
      'ابحث عن بلدك أو صفِّ حسب مستوى المكافأة لمعرفة النسبة والسقف المطبقين في سوقك.',
    searchLabel: 'ابحث عن بلد',
    searchPlaceholder: 'ابحث عن بلد…',
    all: 'الكل',
    colCountry: 'البلد / السوق',
    colPercent: 'المكافأة',
    colCap: 'سقف المكافأة',
    colWithCode: 'السقف مع الرمز الترويجي',
    empty: 'لا يوجد بلد مطابق لهذا البحث في الجدول المقدَّم.',
    sourceNote:
      'تظهر شروط العرض الكاملة لدى 1xBet أثناء التسجيل.',
    stepsTitle: 'كيفية استخدام الرمز vipbtts',
    steps: [
      { n: '01', title: 'انسخ vipbtts', desc: 'انسخ الرمز بالأحرف الصغيرة دون مسافات باستخدام الزر أعلاه.' },
      { n: '02', title: 'أدخل الرمز', desc: 'إذا ظهرت خانة للرمز الترويجي أثناء التسجيل لدى 1xBet، فأدخل vipbtts قبل تأكيد النموذج.' },
      { n: '03', title: 'تحقق من العرض', desc: 'قبل الإيداع، تحقق من النسبة والسقف والحد الأدنى للإيداع وشروط الرهان الظاهرة في حسابك.' },
    ],
    checksTitle: 'تحقق قبل الإيداع',
    checks: [
      ['الأهلية', 'تحقق من توفر 1xBet والعرض في بلدك ونوع حسابك.'],
      ['الحد الأدنى للإيداع', 'راجع المبلغ الظاهر أثناء التسجيل.'],
      ['متطلبات الرهان', 'اقرأ متطلبات الرهان والمعاملات الدنيا والرهانات المؤهلة في قواعد العرض.'],
      ['الصلاحية والسحب', 'تحقق من مدة صلاحية المكافأة وشروط السحب قبل الإيداع.'],
    ],
    faqTitle: 'أسئلة شائعة حول رمز 1xBet',
    responsible: '+18 · العب بمسؤولية · لا توجد ضمانات مستقبلية.',
  },
} as const

function formatAmount(value: number, lang: OneXbetLang): string {
  return value.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')
}

export default function OneXbetRefonte({
  lang,
  code = CODE,
  logo = '/logos/1xbet-logo.png',
  signupUrl = AFFILIATE.oneXbet,
  downloadUrl = AFFILIATE.oneXbetDownload,
}: {
  lang: OneXbetLang
  code?: string
  logo?: string
  signupUrl?: string
  downloadUrl?: string
}) {
  const rawCopy = COPY[lang]
  const fill = (text: string) => text.replaceAll('{count}', String(marketCountForBookmaker('1xbet')))
  const c = { ...rawCopy, facts: rawCopy.facts.map(fill), tiersLead: fill(rawCopy.tiersLead) }
  const faq = getPromoFaq('1xbet', lang)
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [query, setQuery] = useState('')
  const [tier, setTier] = useState<number | null>(null)

  useEffect(() => {
    trackAffiliateAction('1xbet', 'promo_view', `promo:1xbet:${lang}`)
  }, [lang])

  const tiers = useMemo(() => {
    const counts = new Map<number, number>()
    for (const row of ONEXBET_COUNTRY_BONUSES) counts.set(row.percent, (counts.get(row.percent) ?? 0) + 1)
    return [300, 200, 120, 100].map((percent) => ({ percent, count: counts.get(percent) ?? 0 }))
  }, [])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ONEXBET_COUNTRY_BONUSES.filter(
      (row) =>
        (tier === null || row.percent === tier) &&
        (q === '' || (localizedMarketName(row, lang).toLowerCase().includes(q) || row.country.toLowerCase().includes(q)) || row.currency.toLowerCase().includes(q)),
    )
  }, [query, tier])

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(code)
    if (ok) {
      trackAffiliateCodeCopy('1xbet', `promo-shell-${lang}`)
      setCopied(true)
      setCopyFailed(false)
      navigator.vibrate?.(12)
      window.setTimeout(() => setCopied(false), 2200)
    } else {
      setCopyFailed(true)
      window.setTimeout(() => setCopyFailed(false), 3000)
    }
  }

  const title = promoSeoH1('1xbet', lang)
  const titleIndex = title.indexOf(code)

  return (
    <div className={styles.page} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-onexbet-refonte data-brand="1xbet">
      <section className={styles.hero} aria-labelledby="onexbet-title">
        <img className={styles.heroBanner} src="/promo-banners/1xbet-barca.svg" alt={lang === 'fr' ? '1xBet — univers football' : lang === 'en' ? '1xBet football identity' : 'الهوية الكروية 1xBet'} width={850} height={225} fetchPriority="high" />
        <header>
          <span className={styles.badge}>
            <i aria-hidden="true" />
            {c.badge} · {promoUpdatedLabel(lang)}
          </span>
          <div className={styles.logo}>
            <img src={logo} alt="1xBet logo" width={200} height={56} />
          </div>
          <h1 id="onexbet-title" className={styles.title}>
            {titleIndex >= 0 ? (
              <>
                {title.slice(0, titleIndex)}
                <bdi dir="ltr" className={styles.titleCode}>{code}</bdi>
                {title.slice(titleIndex + code.length)}
              </>
            ) : (
              title
            )}
          </h1>
          <p className={styles.intro}>{c.intro}</p>
          <ul className={styles.facts}>
            {c.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </header>

        <section className={styles.codeCard} aria-label={c.codeLabel}>
          <div className={styles.codeLabel}>{c.codeLabel}</div>
          <button
            type="button"
            className={styles.copyButton}
            onClick={handleCopy}
            data-cta="promo-copy-1xbet"
            aria-label={`${code} — ${c.copy}`}
            aria-live="polite"
          >
            <bdi dir="ltr">{code}</bdi>
            <span>{copied ? c.copied : c.copy}</span>
          </button>
          {copyFailed && (
            <p role="alert" className={styles.disclosure}>
              {c.copyFailed}
            </p>
          )}
          <div className={styles.actions}>
            <a
              className={styles.cta}
              href={signupUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              onClick={() => trackAffiliateAction('1xbet', 'signup_cta_click', `promo-hero-${lang}`)}
              data-cta="promo-signup-1xbet"
            >
              {c.signup}
            </a>
            <a
              className={`${styles.cta} ${styles.ctaSecondary}`}
              href={downloadUrl}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              onClick={() => trackAffiliateAction('1xbet', 'download_click', `promo-apk-${lang}`)}
              data-cta="promo-apk-1xbet"
            >
              <svg className={styles.playIcon} viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 21h16" /></svg><span>{c.download}</span>
            </a>
          </div>
          <PromoCodeFeedback lang={lang} bookmaker="1xbet" />
          <p className={styles.disclosure} data-affiliate-disclosure>
            {c.disclosure}
          </p>
        </section>
      </section>

      <section className={styles.section} aria-labelledby="onexbet-tiers-title">
        <h2 id="onexbet-tiers-title">{c.tiersTitle}</h2>
        <p className={styles.lead}>{c.tiersLead}</p>
        <div className={styles.tiers}>
          {tiers.map(({ percent, count }) => (
            <article key={percent} className={styles.tier}>
              <strong>
                <bdi dir="ltr">{percent}%</bdi>
              </strong>
              <p>{c.tierCountries(count)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="onexbet-table-title">
        <h2 id="onexbet-table-title">{c.tableTitle}</h2>
        <p className={styles.lead}>{c.tableLead}</p>
        <div className={styles.controls}>
          <input
            className={styles.search}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.searchPlaceholder}
            aria-label={c.searchLabel}
          />
          <div className={styles.filters} role="group" aria-label={c.colPercent}>
            <button type="button" className={styles.filterBtn} aria-pressed={tier === null} onClick={() => setTier(null)}>
              {c.all}
            </button>
            {[300, 200, 120, 100].map((percent) => (
              <button
                key={percent}
                type="button"
                className={styles.filterBtn}
                aria-pressed={tier === percent}
                onClick={() => setTier(tier === percent ? null : percent)}
              >
                <bdi dir="ltr">{percent}%</bdi>
              </button>
            ))}
          </div>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{c.colCountry}</th>
                <th scope="col">{c.colPercent}</th>
                <th scope="col">{c.colCap}</th>
                <th scope="col">{c.colWithCode}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.code}>
                  <td>{localizedMarketName(row, lang)}</td>
                  <td className={styles.percent}>
                    <bdi dir="ltr">{row.percent}%</bdi>
                  </td>
                  <td className={styles.amount}>
                    <bdi dir="ltr">
                      {formatAmount(row.maxBonus, lang)} {row.currency}
                    </bdi>
                  </td>
                  <td className={styles.amount}>
                    <bdi dir="ltr">
                      {formatAmount(row.maxWithPromoCode, lang)} {row.currency}
                    </bdi>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    {c.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>{c.sourceNote}</p>
      </section>

      <section className={styles.section} aria-labelledby="onexbet-steps-title">
        <h2 id="onexbet-steps-title">{c.stepsTitle}</h2>
        <ol className={styles.steps}>
          {c.steps.map((step) => (
            <li key={step.n} className={styles.step}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="onexbet-checks-title">
        <h2 id="onexbet-checks-title">{c.checksTitle}</h2>
        <ul className={styles.checks}>
          {(c.checks as readonly (readonly [string, string])[]).map(([heading, text]) => (
            <li key={heading} className={styles.check}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="onexbet-faq-title">
        <h2 id="onexbet-faq-title">{c.faqTitle}</h2>
        <div className={styles.faq}>
          {faq.map((item, index) => (
            <article key={item.q} className={styles.faqItem}>
              <button
                type="button"
                className={styles.faqBtn}
                aria-expanded={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span>{item.q}</span>
                <b aria-hidden="true">{openFaq === index ? '−' : '+'}</b>
              </button>
              {openFaq === index && <p>{item.a}</p>}
            </article>
          ))}
        </div>
      </section>

      <p className={styles.footerNote}>{c.responsible}</p>
      <div className={styles.stickyBar}>
        <button type="button" className={styles.stickyCode} onClick={handleCopy} data-cta="promo-sticky-copy-1xbet" aria-label={`${code} — ${c.copy}`}>
          <bdi dir="ltr">{code}</bdi><span>{copied ? c.copied : c.copy}</span>
        </button>
        <a className={styles.stickyCta} href={signupUrl} target="_blank" rel="sponsored nofollow noopener noreferrer" data-cta="promo-sticky-signup-1xbet" onClick={() => trackAffiliateAction('1xbet', 'signup_cta_click', `promo-sticky-${lang}`)}>{c.signup}</a>
      </div>
    </div>
  )
}
