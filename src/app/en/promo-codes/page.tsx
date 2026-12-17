import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import { AFFILIATE } from '@/lib/constants'
import styles from '@/components/bttsbet/PromoHub.module.css'

const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/en/promo-codes`
const FR_URL = `${SITE_URL}/codes-promo`
const TITLE = 'Bookmaker Promo Codes 2026: 1xBet, Linebet, Melbet, 888Starz'
const DESCRIPTION = 'Promo codes for 1xBet Global, LineBet, MelBet and 888Starz: vipbtts, VISION221, Bttswin and btts221. Find usage guides and information about offers available in your country. 18+.'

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
    offer: 'Promo code vipbtts. Check the offers and terms shown by 1xBet for your country and account.',
    guideHref: '/en/code-promo-1xbet',
    frHref: '/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'Promo code VISION221. Check the LineBet offers available in your country and the terms shown in your account.',
    guideHref: '/en/code-promo-linebet',
    frHref: '/code-promo-linebet',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'Promo code Bttswin. The 200% welcome bonus applies in the twelve countries listed on the MelBet page; amounts and terms vary by country.',
    guideHref: '/en/code-promo-melbet',
    frHref: '/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'Promo code btts221: 200% welcome bonus. Check the cap and terms in your account.',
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
        acceptedAnswer: { '@type': 'Answer', text: 'The 1xBet promo code is <strong>vipbtts</strong> (all lowercase). Check the offers and terms shown by 1xBet for your country and account.' },
      },
      {
        '@type': 'Question',
        name: 'What Linebet offer is advertised with VISION221?',
        acceptedAnswer: { '@type': 'Answer', text: '<strong>VISION221</strong> is the LineBet promo code. Available offers and terms depend on the country and are shown by LineBet in your account.' },
      },
      {
        '@type': 'Question',
        name: 'Is the Melbet Bttswin promo code still active?',
        acceptedAnswer: { '@type': 'Answer', text: '<strong>Bttswin</strong> (capital B) is the promo code for MelBet. It works in countries where MelBet operates. The 200% welcome bonus applies in the twelve countries listed on the MelBet page.' },
      },
      {
        '@type': 'Question',
        name: 'Where do I enter the 888Starz btts221 code?',
        acceptedAnswer: { '@type': 'Answer', text: 'Copy <strong>btts221</strong> and enter it in the promotional field provided by 888Starz during registration.' },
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
        <p className={styles.eyebrow}>Bookmaker promo codes</p>
        <h1 className={styles.title}>Bookmaker promo codes 2026: BTTSPredict promo codes</h1>
        <p className={styles.intro}>
          Find the promo codes for 1xBet Global, LineBet, MelBet and 888Starz:
          <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) and
          <strong> btts221</strong> (888Starz). Service availability, payment methods and promotions vary by country. Read the terms shown by each operator before registering or depositing. 18+.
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
            <li><strong>01 — Copy the exact code</strong>: respect the casing (vipbtts and btts221 lowercase; VISION221 uppercase; Bttswin with a capital B).</li>
            <li><strong>02 — Open the sign-up flow</strong>: follow the process offered by the operator and enter the code in the displayed promo-code field.</li>
            <li><strong>03 — Activate the offer</strong>: the selected offer and its exact terms appear in your account.</li>
            <li><strong>04 — Read the details</strong>: the rules shown by the operator in your account detail the activation and use of the confirmed benefits.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>FAQ — bookmaker promo codes</h2>
          <div className={styles.faq}>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>What is the 1xBet promo code in 2026?</h3>
              <p className={styles.faqAnswer}>The 1xBet promo code is <strong>vipbtts</strong> (all lowercase). Check the offers and terms shown by 1xBet for your country and account.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Do LineBet offers have the same terms in every country?</h3>
              <p className={styles.faqAnswer}><strong>VISION221</strong> is the LineBet promo code. No. Service availability and promotions vary by country. Check the terms shown in your account before depositing.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Is the Melbet Bttswin promo code still active?</h3>
              <p className={styles.faqAnswer}><strong>Bttswin</strong> (capital B) is the promo code for MelBet. It works in countries where MelBet operates; the 200% welcome bonus applies in the twelve countries listed on the MelBet page.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Where do I enter the 888Starz btts221 code?</h3>
              <p className={styles.faqAnswer}>Copy <strong>btts221</strong> and enter it in the promotional field provided by 888Starz during registration.</p>
            </div>
          </div>
        </section>

        <p className={styles.disclaimer} data-affiliate-disclosure="operator">
          Operator links are affiliate links. BTTSPredict may receive a commission; this does not change the price you pay.
        </p>
        <p className={styles.disclaimer}>
          Betting is prohibited for under-18s. Sports betting carries risk: only stake what you can afford to lose.
          Service availability and offer eligibility depend on the country and each operator’s rules. Check the terms shown before depositing.
        </p>
      </main>
      <Footer />
    </div>
  )
}
