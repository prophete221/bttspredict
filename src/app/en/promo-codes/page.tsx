import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import { AFFILIATE } from '@/lib/constants'
import styles from '@/components/bttsbet/PromoHub.module.css'

const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/en/promo-codes`
const FR_URL = `${SITE_URL}/codes-promo`
const TITLE = 'Bookmaker promo codes 2026: 4 partner codes'
const DESCRIPTION = 'vipbtts, VISION221, Bttswin and btts221: promo-code guides, advertised benefits and eligibility checks by country and account. 18+.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      fr: FR_URL,
      en: PAGE_URL,
      'x-default': FR_URL,
    },
  },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: 'BTTSPredict', type: 'website', locale: 'en_US', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-image.png'] },
}

const BOOKMAKERS = [
  {
    id: '1xbet',
    name: '1xBet',
    code: 'vipbtts',
    offer: 'partner code tracked by BTTSPredict: advertised 300% bonus, cashback and weekly benefits; eligibility depends on country and account',
    guideHref: '/en/code-promo-1xbet',
    frHref: '/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'partner code tracked by BTTSPredict: 300% bonus, cashback, weekly bonuses and free spins every week, shared for international use, subject to local eligibility',
    guideHref: '/en/code-promo-linebet',
    frHref: '/code-promo-linebet',
    senegalHref: '/en/code-promo-linebet-senegal',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'partner code tracked by BTTSPredict: 300% bonus, cashback, weekly bonuses and free spins every week, usable in every country worldwide',
    guideHref: '/en/code-promo-melbet',
    frHref: '/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'partner code tracked by BTTSPredict: 300% bonus, cashback, weekly bonuses and free spins every week, usable in every country worldwide',
    guideHref: '/en/bonus-888starz',
    frHref: '/bonus-888starz',
    tutorialHref: '/en/bonus-888starz-btts221',
    signup: AFFILIATE.star888,
  },
]

function collectionJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    isPartOf: { '@type': 'WebSite', name: 'BTTSPredict', url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: BOOKMAKERS.map((b, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: `${b.name} promo code ${b.code}`,
        url: `${SITE_URL}${b.guideHref}`,
      })),
    },
  }
}

function breadcrumbJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Bookmaker promo codes', item: PAGE_URL },
    ],
  }
}

function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the 1xBet promo code in 2026?',
        acceptedAnswer: { '@type': 'Answer', text: 'The 1xBet code tracked by BTTSPredict is vipbtts (all lowercase). Partner information advertises a 300% bonus, cashback, weekly bonuses and free spins every week. Eligibility depends on operator terms, country and account.' },
      },
      {
        '@type': 'Question',
        name: 'Does the Linebet VISION221 promo code work in Senegal?',
        acceptedAnswer: { '@type': 'Answer', text: 'VISION221 (exact casing) is the Linebet code tracked by BTTSPredict. The code is shared for international use, including Senegal. Eligibility for the advertised 300% bonus, cashback and weekly benefits depends on the Linebet terms that apply to the account.' },
      },
      {
        '@type': 'Question',
        name: 'Is the Melbet Bttswin promo code still active?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bttswin (capital B) is the Melbet code currently tracked by BTTSPredict. The code is shared for international use. Availability of the advertised 300% bonus, cashback and weekly benefits depends on the Melbet terms for the country and account.' },
      },
      {
        '@type': 'Question',
        name: 'Where do I enter the 888Starz btts221 code?',
        acceptedAnswer: { '@type': 'Answer', text: 'Copy btts221 and enter it in the promo-code field provided by 888Starz during sign-up or deposit. The dedicated tutorial walks through each screen of the flow.' },
      },
    ],
  }
}

export default function PromoCodesHubPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      <a href="#main-content" className={styles.skipLink}>Skip to main content</a>
      <Navbar />
      <main id="main-content" className={styles.main}>
        <p className={styles.eyebrow}>Partner codes tracked · advertised benefits for every partner</p>
        <h1 className={styles.title}>Bookmaker promo codes 2026: 4 partner codes</h1>
        <p className={styles.intro}>
          BTTSPredict follows four bookmaker partners and publishes one exact-casing promo code for each:
          <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) and
          <strong> btts221</strong> (888Starz). This hub lists the codes, the advertised partner benefits and the
          links to the usage guides. Confirmed benefits for every partner: 300% bonus, cashback,
          weekly bonuses and free spins every week; the codes are shared for international use; eligibility and terms vary by country and account.
          The operator’s terms for your country and account remain the reference for eligibility and activation. 18+.
        </p>

        <div className={styles.grid}>
          {BOOKMAKERS.map((b) => (
            <section key={b.id} className={styles.card}>
              <h2 className={styles.cardTitle}>
                {b.name} promo code <span className={styles.code}>{b.code}</span>
              </h2>
              <p className={styles.cardDescription}>{b.offer}</p>
              <ul className={styles.links}>
                <li><a href={b.guideHref} className={styles.link}>Full {b.name} {b.code} guide (English)</a></li>
                <li><a href={b.frHref} className={styles.link}>Guide {b.name} {b.code} en français</a></li>
                {b.id === 'linebet' ? (
                  <li><a href="/en/code-promo-linebet-senegal" className={styles.link}>Senegal version: VISION221 and eligibility terms</a></li>
                ) : null}
                {b.id === '888starz' ? (
                  <li><a href="/en/bonus-888starz-btts221" className={styles.link}>Where to enter the btts221 code — application tutorial</a></li>
                ) : null}
              </ul>
              <a
                href={b.signup}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.cta}
              >
                Visit {b.name} and check code {b.code}
              </a>
            </section>
          ))}
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How to use a promo code: the 4 steps</h2>
          <ol className={styles.steps}>
            <li><strong>01 — Copy the exact code</strong>: respect the casing (vipbtts lowercase; VISION221, Bttswin, btts221 with their capitals).</li>
            <li><strong>02 — Open the sign-up flow</strong>: follow the process offered by the operator and enter the code in the displayed promo-code field.</li>
            <li><strong>03 — Activate the offer</strong>: the 300% bonus, cashback, weekly bonuses and free spins show up in your account.</li>
            <li><strong>04 — Read the details</strong>: the rules shown by the operator in your account detail the activation and use of the confirmed benefits.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>FAQ — bookmaker promo codes</h2>
          <div className={styles.faq}>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>What is the 1xBet promo code in 2026?</h3>
              <p className={styles.faqAnswer}>The 1xBet code tracked by BTTSPredict is <strong>vipbtts</strong> (all lowercase). The confirmed partner benefits apply: 300% bonus, cashback, weekly bonuses and free spins every week, with a code usable in every country worldwide.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Does the Linebet VISION221 promo code work in Senegal?</h3>
              <p className={styles.faqAnswer}><strong>VISION221</strong> (exact casing) is the Linebet code tracked by BTTSPredict. It is usable in every country worldwide, Senegal included, with the confirmed partner benefits: 300% bonus, cashback, weekly bonuses and free spins every week.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Is the Melbet Bttswin promo code still active?</h3>
              <p className={styles.faqAnswer}><strong>Bttswin</strong> (capital B) is the Melbet code currently tracked by BTTSPredict. It remains usable in every country worldwide with the advertised benefits: 300% bonus, cashback, weekly bonuses and free spins every week. Check eligibility by country and account.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Where do I enter the 888Starz btts221 code?</h3>
              <p className={styles.faqAnswer}>Copy <strong>btts221</strong> and enter it in the promo-code field provided by 888Starz during sign-up or deposit. The dedicated tutorial walks through each screen of the flow.</p>
            </div>
          </div>
        </section>

        <p className={styles.disclaimer}>
          Betting is prohibited for under-18s. Sports betting carries risk: only stake what you can afford to lose.
          BTTSPredict is an independent information site. The partner benefits (300% bonus, cashback, weekly bonuses, free spins every week) are commercial offers confirmed by BTTSPredict; the activation rules shown by the operator in your account remain the reference.
        </p>
      </main>
      <Footer />
    </div>
  )
}
