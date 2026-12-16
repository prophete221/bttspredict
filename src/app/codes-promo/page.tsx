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
    offer: 'partenariat international BTTSPredict ; code vipbtts associé à une offre sportive annoncée de 300 % du premier dépôt éligible, conditions selon le marché',
    guideHref: '/code-promo-1xbet',
    enHref: '/en/code-promo-1xbet',
    signup: AFFILIATE.oneXbet,
  },
  {
    id: 'linebet',
    name: 'Linebet',
    code: 'VISION221',
    offer: 'partenariat international LineBet ; code VISION221. Bonus de 200 % annoncé dans les informations précédentes ; conditions définitives à confirmer selon le marché et le compte',
    guideHref: '/code-promo-linebet',
    enHref: '/en/code-promo-linebet',
    signup: AFFILIATE.linebet,
  },
  {
    id: 'melbet',
    name: 'Melbet',
    code: 'Bttswin',
    offer: 'partenariat international BTTSPredict ; code vipbtts associé à une offre sportive annoncée de 300 % du premier dépôt éligible, conditions selon le marché',
    guideHref: '/code-promo-melbet',
    enHref: '/en/code-promo-melbet',
    signup: AFFILIATE.melbet,
  },
  {
    id: '888starz',
    name: '888Starz',
    code: 'btts221',
    offer: 'partenariat international BTTSPredict ; code vipbtts associé à une offre sportive annoncée de 300 % du premier dépôt éligible, conditions selon le marché',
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
        acceptedAnswer: { '@type': 'Answer', text: 'Le code 1xBet Global communiqué à BTTSPredict est vipbtts (tout en minuscules). Le partenariat concerne le programme international 1xBet Global ; l’offre sportive annoncée est de 300 % du premier dépôt éligible, avec conditions selon le marché.' },
      },
      {
        '@type': 'Question',
        name: 'Quel est le bonus LineBet associé à VISION221 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Un bonus de 200 % a été annoncé dans les informations précédentes. Le plafond et les conditions exactes restent à confirmer par LineBet pour le marché et le compte concernés.' },
      },
      {
        '@type': 'Question',
        name: 'Le code Melbet Bttswin fonctionne-t-il encore ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bttswin (B majuscule) est le code du partenariat international MelBet suivi par BTTSPredict. L’offre précise associée au code reste à confirmer par l’opérateur.' },
      },
      {
        '@type': 'Question',
        name: 'Où saisir le code 888Starz btts221 ?',
        acceptedAnswer: { '@type': 'Answer', text: 'Copiez btts221 et saisissez-le dans le champ promotionnel proposé par 888Starz lors de l’inscription ou du dépôt. Le tutoriel de la page dédiée détaille chaque écran du parcours.' },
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
              BTTSPredict suit quatre partenariats internationaux avec des bookmakers et publie pour chacun un code promo à casse exacte :
              <strong> vipbtts</strong> (1xBet), <strong>VISION221</strong> (Linebet), <strong>Bttswin</strong> (Melbet) et
              <strong> btts221</strong> (888Starz). Cette page récapitule les codes et renvoie vers les conditions propres à chaque opérateur. Les partenariats sont internationaux, mais cela ne garantit pas la disponibilité du service dans chaque juridiction. L’accès, les offres, les plafonds, les devises et les règles peuvent varier selon le pays et le compte. Vérifiez le récapitulatif officiel avant tout dépôt. 18+.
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
            <li><strong>04 — Lire les modalités</strong> : les règles affichées par l’opérateur dans votre compte détaillent l’activation et l’usage des avantages confirmés.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>FAQ — codes promo bookmakers</h2>
          <div className={styles.faq}>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Quel est le code promo 1xBet en 2026 ?</h3>
              <p className={styles.faqAnswer}>Le code 1xBet communiqué par BTTSPredict est <strong>vipbtts</strong> (tout en minuscules). Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins chaque semaine, avec un code utilisable dans tous les pays du monde.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Quel est le code partenaire international LineBet ?</h3>
              <p className={styles.faqAnswer}>Le code communiqué pour Linebet est <strong>VISION221</strong> (casse exacte). Il est utilisable dans tous les pays du monde, Sénégal inclus, avec les avantages partenaires confirmés : bonus de 300 %, cashback, bonus hebdomadaires et free spins chaque semaine.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Le code Melbet Bttswin fonctionne-t-il encore ?</h3>
              <p className={styles.faqAnswer}><strong>Bttswin</strong> (B majuscule) est le code Melbet actuellement suivi par BTTSPredict. Il reste utilisable dans tous les pays du monde avec les avantages confirmés : bonus de 300 %, cashback, bonus hebdomadaires et free spins chaque semaine.</p>
            </div>
            <div className={styles.faqItem}>
              <h3 className={styles.faqQuestion}>Où saisir le code 888Starz btts221 ?</h3>
              <p className={styles.faqAnswer}>Copiez <strong>btts221</strong> et saisissez-le dans le champ promotionnel proposé par 888Starz lors de l’inscription ou du dépôt. Le tutoriel de la page dédiée détaille chaque écran du parcours.</p>
            </div>
          </div>
        </section>

        <p className={styles.disclaimer}>
          Jeu interdit aux moins de 18 ans. Les paris sportifs comportent des risques : misez uniquement ce que vous pouvez vous permettre de perdre.
          BTTSPredict est un site d’information indépendant. Les codes sont suivis dans le cadre de partenariats internationaux. Les bonus et conditions propres à chaque code ne sont publiés comme définitifs qu’après confirmation de l’opérateur ; les règles affichées dans le compte prévalent.
        </p>
      </main>
      <Footer />
    </div>
  )
}
