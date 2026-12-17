import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import { AFFILIATE } from '@/lib/constants'
import styles from '@/components/bttsbet/PromoHub.module.css'

const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/codes-promo`
const EN_URL = `${SITE_URL}/en/promo-codes`
const TITLE = 'Codes promo bookmakers 2026 : 1xBet, Linebet, Melbet, 888Starz'
const DESCRIPTION = 'Codes promo 1xBet Global, LineBet, MelBet et 888Starz : vipbtts, VISION221, Bttswin et btts221. Retrouvez les guides d’utilisation et les offres disponibles selon votre pays. 18+.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      fr: PAGE_URL,
      en: EN_URL,
      'x-default': PAGE_URL,
    },
  },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: 'BTTSPredict', type: 'website', locale: 'fr_FR', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: TITLE }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og-image.png'] },
}

const BOOKMAKERS = [
  {
    id: '1xbet',
    name: '1xBet',
    code: 'vipbtts',
    offer: 'Code promo vipbtts. Les offres et conditions sont celles affichées par 1xBet pour votre pays et votre compte.',
    guideHref: '/code-promo-1xbet',
    enHref: '/en/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'Code promo VISION221. Consultez les promotions LineBet disponibles dans votre pays et les conditions affichées dans votre compte.',
    guideHref: '/code-promo-linebet',
    enHref: '/en/code-promo-linebet',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'Code promo Bttswin. Bonus de bienvenue de 200 % dans les douze pays détaillés sur la page dédiée ; dépôt minimum et plafonds selon le pays.',
    guideHref: '/code-promo-melbet',
    enHref: '/en/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'Code promo btts221 : bonus de bienvenue de 200 %. Vérifiez le plafond et les conditions dans votre compte.',
    guideHref: '/bonus-888starz',
    enHref: '/en/bonus-888starz',
    tutorialHref: '/bonus-888starz-btts221',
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
        name: `Code promo ${b.name} ${b.code}`,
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
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Codes promo bookmakers', item: PAGE_URL },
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
        name: 'Quel est le code promo 1xBet en 2026 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Le code promo 1xBet est <strong>vipbtts</strong> (tout en minuscules). Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte.' },
      },
      {
        '@type': 'Question',
        name: 'Quelles conditions s’appliquent au code Linebet VISION221 ?',
        acceptedAnswer: { '@type': 'Answer', text: '<strong>VISION221</strong> est le code promo LineBet. Les offres et conditions disponibles dépendent du pays et sont précisées par LineBet dans votre compte.' },
      },
      {
        '@type': 'Question',
        name: 'Le code Melbet Bttswin fonctionne-t-il encore ?',
        acceptedAnswer: { '@type': 'Answer', text: '<strong>Bttswin</strong> (B majuscule) est le code promo indiqué pour MelBet. Il fonctionne dans les pays où MelBet est présent. Le bonus de bienvenue est de 200 % dans les douze pays détaillés sur la page MelBet.' },
      },
      {
        '@type': 'Question',
        name: 'Où saisir le code 888Starz btts221 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Copiez <strong>btts221</strong> et saisissez-le dans le champ promotionnel proposé par 888Starz lors de l’inscription.' },
      },
    ],
  }
}

export default function CodesPromoHubPage() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      <a href="#main-content" className={styles.skipLink}>Aller au contenu principal</a>
      <Navbar />
      <main id="main-content" className={styles.main}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Codes promo · accès directs</p>
            <h1 className={styles.title}>Codes promo bookmakers 2026 : les quatre codes à connaître</h1>
            <p className={styles.intro}>
              Retrouvez les codes promo de 1xBet Global, LineBet, MelBet et 888Starz :
              <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) et
              <strong> btts221</strong> (888Starz). La disponibilité des services, les moyens de paiement et les promotions varient selon le pays. Consultez les conditions affichées par chaque opérateur avant de vous inscrire ou de déposer. 18+.
            </p>
          </div>
          <div className={styles.heroAside} aria-label="Résumé des codes promo">
            <span className={styles.heroAsideLabel}>Répertoire des codes promo</span>
            <strong>04</strong>
            <span>codes promo</span>
            <div className={styles.heroRule} />
            <small>Code exact · guide dédié · accès opérateur</small>
          </div>
        </header>

        <div className={styles.grid}>
          {BOOKMAKERS.map((b) => (
            <section key={b.id} className={styles.card} data-partner={b.id}>
              <div className={styles.cardTop}>
                <span className={styles.cardBrand}>{b.name}</span>
                <span className={styles.cardType}>Code promo</span>
              </div>
              <h2 className={styles.cardTitle}>
                Code promo {b.name} <span className={styles.code}>{b.code}</span>
              </h2>
              <p className={styles.cardDescription}>{b.offer}</p>
              <ul className={styles.links}>
                <li><a href={b.guideHref} className={styles.link}>Guide complet {b.name} {b.code} (FR)</a></li>
                <li><a href={b.enHref} className={styles.link}>{b.name} promo code {b.code} (English guide)</a></li>
                {b.id === '888starz' ? (
                  <li><a href="/bonus-888starz-btts221" className={styles.link}>Où saisir le code btts221 ? Tutoriel d’application</a></li>
                ) : null}
              </ul>
              <a
                href={b.signup}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.cta}
              >
                Consulter {b.name} et vérifier le code {b.code}
              </a>
            </section>
          ))}
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Comment utiliser un code promo : les 4 étapes</h2>
          <ol className={styles.steps}>
            <li><strong>01 — Copier le code exact</strong> : respectez la casse (vipbtts et btts221 en minuscules ; VISION221 en majuscules ; Bttswin avec un B majuscule).</li>
            <li><strong>02 — Ouvrir l’inscription</strong> : suivez le parcours proposé par l’opérateur et saisissez le code dans le champ promotionnel affiché.</li>
            <li><strong>03 — Activer l’offre</strong> : l’offre et ses conditions exactes apparaissent dans votre compte.</li>
            <li><strong>04 — Lire les modalités</strong> : les règles affichées par l’opérateur dans votre compte détaillent l’activation et l’usage des avantages confirmés.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>FAQ — codes promo bookmakers</h2>
          <div className={styles.faq}>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Quel est le code promo 1xBet en 2026 ?</h3>
              <p className={styles.faqAnswer}>Le code promo 1xBet est <strong>vipbtts</strong> (tout en minuscules). Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Les offres LineBet ont-elles les mêmes conditions dans tous les pays ?</h3>
              <p className={styles.faqAnswer}><strong>VISION221</strong> est le code promo LineBet. Non, les conditions et les promotions disponibles peuvent varier selon le pays. Consultez les informations affichées dans votre compte avant de déposer.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Le code Melbet Bttswin fonctionne-t-il encore ?</h3>
              <p className={styles.faqAnswer}><strong>Bttswin</strong> (B majuscule) est le code promo indiqué pour MelBet. Il fonctionne dans les pays où MelBet est présent ; bonus de bienvenue de 200 % dans les douze pays du tableau de la page MelBet, conditions selon le pays.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Où saisir le code 888Starz btts221 ?</h3>
              <p className={styles.faqAnswer}>Copiez <strong>btts221</strong> et saisissez-le dans le champ promotionnel proposé par 888Starz lors de l’inscription.</p>
            </div>
          </div>
        </section>

        <p className={styles.disclaimer} data-affiliate-disclosure="operator">
          Les liens vers les opérateurs sont affiliés. BTTSPredict peut percevoir une commission, sans modifier le prix payé.
        </p>
        <p className={styles.disclaimer}>
          Jeu interdit aux moins de 18 ans. Les paris sportifs comportent des risques : misez uniquement ce que vous pouvez vous permettre de perdre.
          La disponibilité des services et des offres dépend du pays et des règles de chaque opérateur. Vérifiez les conditions affichées avant tout dépôt.
        </p>
      </main>
      <Footer />
    </div>
  )
}
