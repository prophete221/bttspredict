import type { Metadata } from 'next'
import { Navbar, Footer } from '@/components/bttsbet'
import { AFFILIATE } from '@/lib/constants'
import styles from '@/components/bttsbet/PromoHub.module.css'

const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/codes-promo`
const EN_URL = `${SITE_URL}/en/promo-codes`
const TITLE = 'Codes promo bookmakers 2026 : 1xBet, Linebet, Melbet, 888Starz'
const DESCRIPTION = 'Les quatre codes promo suivis par BTTSPredict : vipbtts (1xBet), VISION221 (Linebet), Bttswin (Melbet) et btts221 (888Starz). Où saisir chaque code, guides complets et vérifications avant dépôt. 18+.'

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
    offer: 'Code partenaire vipbtts. Bonus sportif annoncé de 300 % ; plafond de 78 000 XOF au Sénégal et référence de 130 € ailleurs. Dépôt 1 €, wagering x5, combiné de 3 sélections à 1,40 minimum, délai 30 jours.',
    guideHref: '/code-promo-1xbet',
    enHref: '/en/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'Code partenaire VISION221. Bonus annoncé de 200 % ; plafond de 78 000 XOF au Sénégal et référence de 130 € ailleurs. Dépôt 1 €, wagering x5, combiné de 3 sélections à 1,40 minimum, délai 30 jours.',
    guideHref: '/code-promo-linebet',
    enHref: '/en/code-promo-linebet',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'Code partenaire Bttswin. Bonus annoncé de 200 % ; plafond de 78 000 XOF au Sénégal et référence de 130 € ailleurs. Dépôt 1 €, wagering x5, combiné de 3 sélections à 1,40 minimum, délai 30 jours.',
    guideHref: '/code-promo-melbet',
    enHref: '/en/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'Code partenaire btts221. Bonus sportif annoncé de 300 % ; plafond de 78 000 XOF au Sénégal et référence de 130 € ailleurs. Dépôt 1 €, wagering x5, combiné de 3 sélections à 1,40 minimum, délai 30 jours.',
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
        acceptedAnswer: { '@type': 'Answer', text: 'Le code 1xBet communiqué par BTTSPredict est vipbtts (tout en minuscules). BTTSPredict annonce un bonus sportif de 300 %. Le plafond, les conditions détaillées et l’éligibilité doivent être vérifiés dans le compte 1xBet.' },
      },
      {
        '@type': 'Question',
        name: 'Quel est le bonus Linebet avec VISION221 en Afrique ?',
        acceptedAnswer: { '@type': 'Answer', text: 'BTTSPredict annonce un bonus de 200 % plafonné à 130 000 XOF, un dépôt minimum de 1 €, un wagering x5, un combiné de trois sélections minimum à 1,40 chacune et un délai de 30 jours. La disponibilité dépend du pays et de l’éligibilité du compte.' },
      },
      {
        '@type': 'Question',
        name: 'Le code Melbet Bttswin fonctionne-t-il encore ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bttswin (B majuscule) est le code partenaire MelBet suivi par BTTSPredict. Le bonus annoncé est de 200 %. Vérifiez dans votre compte si le code est accepté et quelles conditions s’appliquent.' },
      },
      {
        '@type': 'Question',
        name: 'Quel bonus est annoncé avec le code 888Starz btts221 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'BTTSPredict annonce un bonus sportif de 300 %, avec les conditions de mise communes : dépôt minimum 1 €, wagering x5, combiné d’au moins 3 sélections à 1,40 minimum et délai de 30 jours. Plafond de référence : 78 000 XOF au Sénégal et 130 € ailleurs. Vérifiez l’éligibilité dans votre compte.' },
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
            <p className={styles.eyebrow}>Espace partenaires · codes et accès directs</p>
            <h1 className={styles.title}>Codes promo bookmakers 2026 : les 4 codes suivis par BTTSPredict</h1>
            <p className={styles.intro}>
              BTTSPredict suit quatre partenaires bookmakers et publie pour chacun un code promo à casse exacte :
              <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) et
              <strong> btts221</strong> (888Starz). Cette page récapitule les codes et renvoie vers les conditions propres à chaque opérateur. Le pourcentage du bonus varie selon le bookmaker ; les conditions de référence sont communes : dépôt minimum de 1 €, wagering x5, combiné d’au moins 3 sélections à 1,40 minimum chacune et délai de 30 jours. Le plafond de référence est de 78 000 XOF au Sénégal et de 130 € dans les autres marchés. Vérifiez l’offre affichée dans votre compte avant de déposer. 18+.
            </p>
          </div>
          <div className={styles.heroAside} aria-label="Résumé des partenaires">
            <span className={styles.heroAsideLabel}>Répertoire partenaires</span>
            <strong>04</strong>
            <span>codes suivis</span>
            <div className={styles.heroRule} />
            <small>Code exact · guide dédié · accès opérateur</small>
          </div>
        </header>

        <div className={styles.grid}>
          {BOOKMAKERS.map((b) => (
            <section key={b.id} className={styles.card} data-partner={b.id}>
              <div className={styles.cardTop}>
                <span className={styles.cardBrand}>{b.name}</span>
                <span className={styles.cardType}>Code partenaire</span>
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
            <li><strong>01 — Copier le code exact</strong> : respectez la casse (vipbtts en minuscules ; VISION221, Bttswin, btts221 avec leurs majuscules).</li>
            <li><strong>02 — Ouvrir l’inscription</strong> : suivez le parcours proposé par l’opérateur et saisissez le code dans le champ promotionnel affiché.</li>
            <li><strong>03 — Activer l’offre</strong> : l’offre et ses conditions exactes apparaissent dans votre compte.</li>
            <li><strong>04 — Lire les modalités</strong> : les règles affichées par l’opérateur dans votre compte déterminent l’activation, les limites et l’usage de l’offre.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>FAQ — codes promo bookmakers</h2>
          <div className={styles.faq}>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Quel est le code promo 1xBet en 2026 ?</h3>
              <p className={styles.faqAnswer}>Le code 1xBet communiqué par BTTSPredict est <strong>vipbtts</strong> (tout en minuscules). BTTSPredict annonce un bonus sportif de 300 %. Le plafond, les conditions détaillées et l’éligibilité doivent être vérifiés dans votre compte 1xBet.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Quel code promo Linebet pour le Sénégal ?</h3>
              <p className={styles.faqAnswer}>Le code communiqué pour Linebet est <strong>VISION221</strong> (casse exacte). BTTSPredict annonce un bonus de 200 %, plafonné à 78 000 XOF au Sénégal et à 130 € de référence dans les autres marchés. Vérifiez l’offre affichée dans votre compte.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Le code Melbet Bttswin fonctionne-t-il encore ?</h3>
              <p className={styles.faqAnswer}><strong>Bttswin</strong> (B majuscule) est le code partenaire MelBet suivi par BTTSPredict. Le bonus annoncé est de 200 %. Vérifiez si le code est accepté et quelles conditions s’appliquent dans votre compte.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Où saisir le code 888Starz btts221 ?</h3>
              <p className={styles.faqAnswer}>Copiez <strong>btts221</strong> et saisissez-le dans le champ promotionnel proposé par 888Starz lors de l’inscription ou du dépôt. Consultez le guide dédié pour connaître les vérifications à effectuer avant de déposer.</p>
            </div>
          </div>
        </section>

        <p className={styles.disclaimer}>
          Jeu interdit aux moins de 18 ans. Les paris sportifs comportent des risques : misez uniquement ce que vous pouvez vous permettre de perdre.
          BTTSPredict est un site d’information indépendant. Les codes et bonus présentés sont des informations commerciales suivies par BTTSPredict. Les conditions, plafonds et critères d’éligibilité doivent être vérifiés dans le compte de l’opérateur avant tout dépôt.
        </p>
      </main>
      <Footer />
    </div>
  )
}
