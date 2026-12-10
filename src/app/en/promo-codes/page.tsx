import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import PromoRelatedLinks from '@/components/bttsbet/PromoRelatedLinks'
import { AFFILIATE } from '@/lib/constants'
import { getDakarDateString } from '@/lib/dakar-date'

const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/en/promo-codes`
const FR_URL = `${SITE_URL}/codes-promo`
const TITLE = 'Bookmaker Promo Codes 2026: 1xBet, Linebet, Melbet, 888Starz'
const DESCRIPTION = 'The four promo codes tracked by BTTSPredict: vipbtts (1xBet), VISION221 (Linebet), Bttswin (Melbet) and btts221 (888Starz). Where to enter each code, full guides and the checks to make before depositing. 18+.'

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
    offer: 'advertised deposit bonus up to 300%, cashback and weekly bonuses (offers to verify in your account)',
    guideHref: '/en/code-promo-1xbet',
    frHref: '/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'advertised deposit bonus up to 300%, weekly cashback and losses bonus (offers to verify)',
    guideHref: '/en/code-promo-linebet',
    frHref: '/code-promo-linebet',
    senegalHref: '/en/code-promo-linebet-senegal',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'advertised deposit bonus up to 300%, cashback and weekly bonuses (offers to verify)',
    guideHref: '/en/code-promo-melbet',
    frHref: '/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'advertised welcome bonus up to 300% depending on the selected plan (offers to verify)',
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
    dateModified: getDakarDateString(),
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
        acceptedAnswer: { '@type': 'Answer', text: 'The 1xBet promo code provided by BTTSPredict is vipbtts (all lowercase, exact casing). Enter it during sign-up or in the promo field of your account, then confirm the offer displays before depositing.' },
      },
      {
        '@type': 'Question',
        name: 'Does the Linebet VISION221 promo code work in Senegal?',
        acceptedAnswer: { '@type': 'Answer', text: 'VISION221 (exact casing) is the Linebet promo code for both the international and the Senegal sign-up. Confirm the advertised bonus shows in your account for your country before depositing.' },
      },
      {
        '@type': 'Question',
        name: 'Is the Melbet Bttswin promo code still active?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bttswin (capital B) is the current Melbet promo code tracked by BTTSPredict. Operator offers change monthly: verify the code is accepted and the terms display in your account before any deposit.' },
      },
      {
        '@type': 'Question',
        name: 'Where do I enter the 888Starz btts221 code?',
        acceptedAnswer: { '@type': 'Answer', text: 'The 888Starz promo field appears during sign-up and later in the profile or bonus section of your account. The step-by-step tutorial (app and mobile site) is on the dedicated btts221 page.' },
      },
    ],
  }
}

export default function PromoCodesHubPage() {
  const today = getDakarDateString()
  return (
    <div className="min-h-screen bg-dark-800 flex flex-col text-papier">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-emerald focus:text-dark-900 focus:font-bold focus:rounded-lg">Skip to main content</a>
      <Navbar />
      <main id="main-content" className="flex-1 relative z-10 mx-auto w-full max-w-3xl px-4 py-10" style={{ paddingBottom: 'calc(80px + env(safe-area-inset-bottom, 0px))' }}>
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">Page checked on {today}</p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">Bookmaker promo codes 2026: the 4 codes tracked by BTTSPredict</h1>
        <p className="mt-4 text-white/70">
          BTTSPredict follows four bookmaker partners and publishes one exact-casing promo code for each:
          <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) and
          <strong> btts221</strong> (888Starz). This hub lists the codes, the bonuses advertised by the operators and the
          link to each brand’s detailed guide. No amount is assured upfront: offers depend on your country, your account and
          the official terms displayed by the bookmaker — always verify them before depositing. 18+.
        </p>

        <div className="mt-8 space-y-6">
          {BOOKMAKERS.map((b) => (
            <section key={b.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-bold text-white">
                {b.name} promo code <span className="inline-block rounded-lg bg-emerald/15 px-3 py-1 font-mono text-lg text-emerald-300">{b.code}</span>
              </h2>
              <p className="mt-2 text-sm text-white/70">{b.offer}</p>
              <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-emerald-300">
                <li><a href={b.guideHref} className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Full {b.name} {b.code} guide (English)</a></li>
                <li><a href={b.frHref} className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Guide {b.name} {b.code} en français</a></li>
                {b.id === 'linebet' ? (
                  <li><a href="/en/code-promo-linebet-senegal" className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Senegal version: VISION221 and advertised 300% bonus (December 2026)</a></li>
                ) : null}
                {b.id === '888starz' ? (
                  <li><a href="/en/bonus-888starz-btts221" className="underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-200">Where to enter the btts221 code — application tutorial</a></li>
                ) : null}
              </ul>
              <a
                href={b.signup}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex items-center rounded-xl bg-emerald px-4 py-2 text-sm font-bold text-dark-900 hover:bg-emerald/90"
              >
                Open {b.name} with code {b.code}
              </a>
            </section>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">How to use a promo code: the 4 steps</h2>
          <ol className="mt-4 space-y-3 text-white/75">
            <li><strong>01 — Copy the exact code</strong>: respect the casing (vipbtts lowercase; VISION221, Bttswin, btts221 with their capitals).</li>
            <li><strong>02 — Create the account</strong>: enter the code in the “promo code” field of the sign-up form, or in your profile if the account already exists.</li>
            <li><strong>03 — Verify the offer</strong>: the bonus must display in the bonus/promotions section of your account; if it does not, contact support before depositing.</li>
            <li><strong>04 — Read the terms</strong>: minimum stake, rollover, eligible countries and payment method are defined by the bookmaker, never by BTTSPredict.</li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">FAQ — bookmaker promo codes</h2>
          <div className="mt-4 space-y-4 text-white/75">
            <div>
              <h3 className="font-bold text-white/90">What is the 1xBet promo code in 2026?</h3>
              <p>The 1xBet promo code provided by BTTSPredict is <strong>vipbtts</strong> (all lowercase). Enter it at sign-up or in your account’s promo field, then confirm the offer displays before depositing.</p>
            </div>
            <div>
              <h3 className="font-bold text-white/90">Does the Linebet VISION221 promo code work in Senegal?</h3>
              <p><strong>VISION221</strong> (exact casing) is the Linebet promo code for both the international and the Senegal sign-up. Confirm the advertised bonus shows in your account for your country before depositing.</p>
            </div>
            <div>
              <h3 className="font-bold text-white/90">Is the Melbet Bttswin promo code still active?</h3>
              <p><strong>Bttswin</strong> (capital B) is the current Melbet promo code tracked by BTTSPredict. Operator offers change monthly: verify the code is accepted and the terms display in your account before any deposit.</p>
            </div>
            <div>
              <h3 className="font-bold text-white/90">Where do I enter the 888Starz btts221 code?</h3>
              <p>The promo field appears at sign-up and later in the account’s bonus section. The step-by-step tutorial (app and mobile site) is on the page dedicated to <strong>btts221</strong>.</p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-xs text-white/45">
          Betting is prohibited for under-18s. Sports betting carries risk: only stake what you can afford to lose.
          BTTSPredict is an independent information site; bonuses cited are operator announcements subject to change without notice.
        </p>
      </main>
      <PromoRelatedLinks bookmaker="hub" lang="en" />
      <Footer />
    </div>
  )
}
