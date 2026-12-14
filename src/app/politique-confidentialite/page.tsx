import type { Metadata } from 'next'
import { frEnAlternates } from '@/lib/seo'
import { Navbar, Footer } from '@/components/bttsbet'

/* ──────────────────────────────────────────────────────────────
   Metadata
   ────────────────────────────────────────────────────────────── */
const SITE_URL = 'https://bttspredict.com'
const PAGE_URL = `${SITE_URL}/politique-confidentialite`
const TITLE = 'Politique de confidentialité et données personnelles'
const DESCRIPTION =
  'Politique de confidentialité de BTTSPredict : données de navigation, formulaires VIP, préférences de mesure d’audience et liens d’affiliation.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: frEnAlternates('/politique-confidentialite', 'fr'),
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'BTTSPredict',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Politique de Confidentialité – BTTSPredict' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
}

/* ──────────────────────────────────────────────────────────────
   JSON-LD
   ────────────────────────────────────────────────────────────── */
function buildWebPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    isPartOf: {
      '@type': 'WebSite',
      name: 'BTTSPredict',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'BTTSPredict',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
      },
    },
  }
}

function buildBreadcrumbJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Politique de Confidentialité',
        item: PAGE_URL,
      },
    ],
  }
}

/* ──────────────────────────────────────────────────────────────
   Page
   ────────────────────────────────────────────────────────────── */
export default function PolitiqueConfidentialitePage() {
  return (
    <div className="content-page legal-page min-h-screen flex flex-col">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebPageJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd()) }}
      />

      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-emerald focus:text-dark-900 focus:font-bold focus:rounded-lg"
      >
        Aller au contenu principal
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 relative z-10">
        {/* Breadcrumb */}
        <nav aria-label="Fil d'Ariane" className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
          <ol className="flex items-center gap-2 text-sm text-cendre">
            <li>
              <a href="/" className="hover:text-emerald transition-colors">
                Accueil
              </a>
            </li>
            <li aria-hidden="true" className="text-cendre">/</li>
            <li>
              <span className="text-cendre" aria-current="page">Politique de Confidentialité</span>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <section className="pb-8 sm:pb-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h1
              className="text-4xl sm:text-5xl text-papier mb-4"
              style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.04em' }}
            >
              POLITIQUE DE <span className="text-emerald neon-glow break-words">CONFIDENTIALITÉ</span>
            </h1>
            <p className="text-cendre text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Comment BTTSPredict collecte, utilise et protège vos données personnelles.
            </p>
            <div className="accent-line-emerald max-w-xs mx-auto mt-8" />
          </div>
        </section>

        {/* Content */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="space-y-8">

              {/* 1. Introduction */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  1. Introduction
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    La présente politique de confidentialité décrit les pratiques de BTTSPredict (ci-après « nous », « notre » ou « le site ») en matière de collecte, d&apos;utilisation, de stockage et de protection des données à caractère personnel des utilisateurs (ci-après « vous » ou « l&apos;utilisateur ») de notre site web accessible à l&apos;adresse{' '}
                    <a href={SITE_URL} className="text-emerald hover:text-emerald-soft transition-colors underline underline-offset-2">
                      {SITE_URL}
                    </a>.
                  </p>
                  <p>
                    Cette politique présente les principales catégories de données utilisées lors de la navigation et de l&apos;envoi d&apos;une demande VIP.
                  </p>
                  <p>
                    
                  </p>
                </div>
              </article>

              {/* 2. Données collectées */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  2. Données collectées
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Les données traitées dépendent des fonctions que vous utilisez et des informations que vous choisissez de transmettre.
                  </p>

                  <h3 className="text-lg text-gold font-semibold mt-4 mb-2">2.1 Données de navigation</h3>
                  <p>
                    Google Analytics 4 peut être chargé en production lorsque l&apos;identifiant de mesure est configuré et que vous avez activé la préférence de mesure d&apos;audience dans le panneau de consentement.
                  </p>

                  <h3 className="text-lg text-gold font-semibold mt-4 mb-2">2.2 Cookies</h3>
                  <p>
                    Le panneau de consentement permet d&apos;accepter, de refuser ou de personnaliser la mesure d&apos;audience. Votre choix est enregistré dans le stockage local du navigateur.
                  </p>
                  <p>
                    Le chargement de Google Analytics dépend de la configuration du site et de votre choix de consentement.
                  </p>

                  <h3 className="text-lg text-gold font-semibold mt-4 mb-2">2.3 Données de contact</h3>
                  <p>
                    Lors d&apos;une demande d&apos;accès VIP, les informations saisies dans le formulaire peuvent inclure le partenaire choisi, le montant de dépôt déclaré, l&apos;identifiant du compte bookmaker, une image de preuve et un identifiant Telegram. Ces informations sont utilisées pour examiner la demande et sont supprimées au plus tard après 7 jours. N&apos;envoyez jamais de mot de passe, de code PIN, de code OTP ou de document d&apos;identité.
                  </p>
                </div>
              </article>

              {/* 3. Utilisation des données */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  3. Utilisation des données
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Les informations sont utilisées pour afficher le site, traiter les demandes VIP, gérer les préférences de mesure d&apos;audience et suivre les clics d&apos;affiliation lorsque le consentement requis est donné.
                  </p>
                </div>
              </article>

              {/* 4. Services tiers */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  4. Services tiers
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Le site propose des liens vers des services externes. Google Analytics 4 peut également mesurer l’audience lorsque le service est configuré et que vous avez donné votre consentement.
                  </p>

                  <h3 className="text-lg text-gold font-semibold mt-4 mb-2">4.1 Service d&apos;analyse</h3>
                  <p>
                    Google Analytics 4 est utilisé uniquement lorsque la configuration du site le permet et que vous avez activé la mesure d&apos;audience. Les données transmises à Google sont également soumises aux conditions et à la politique de confidentialité de Google.
                  </p>

                  <h3 className="text-lg text-gold font-semibold mt-4 mb-2">4.2 Liens d&apos;affiliation partenaires</h3>
                  <p>
                    Certains liens vers Linebet et d&apos;autres partenaires comprennent des paramètres de suivi. Un clic sur un lien partenaire peut être associé à un identifiant d&apos;affiliation. Après redirection, le traitement des données relève également de la politique de confidentialité de l&apos;opérateur concerné.
                  </p>
                  <p>
                    BTTSPredict ne contrôle pas les données collectées par les sites partenaires après votre redirection. Consultez leurs politiques avant de créer un compte.
                  </p>

                  <h3 className="text-lg text-gold font-semibold mt-4 mb-2">4.3 Autres services</h3>
                  <p>
                    Les services ouverts depuis les liens externes sont gérés par leurs fournisseurs respectifs. Après votre redirection, leurs propres conditions et politiques de confidentialité s’appliquent.
                  </p>
                </div>
              </article>

              {/* 5. Droits des utilisateurs */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  5. Demandes concernant vos données
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Pour toute question concernant les informations que vous avez transmises à BTTSPredict, vous pouvez utiliser l&apos;adresse de contact ci-dessous.
                  </p>
                  <p>
                    Contact :{' '}
                    <a
                      href="mailto:contact@bttspredict.com"
                      className="text-emerald hover:text-emerald-soft transition-colors underline underline-offset-2"
                    >
                      contact@bttspredict.com
                    </a>.
                  </p>
                </div>
              </article>

              {/* 6. Politique de cookies */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  6. Politique de cookies
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Vous pouvez modifier votre choix de mesure d&apos;audience depuis les préférences disponibles sur le site. Le choix est enregistré dans le stockage local du navigateur.
                  </p>
                  <p>
                    Les services tiers peuvent appliquer leurs propres règles de durée de conservation. Consultez leurs politiques pour plus d&apos;informations.
                  </p>
                  <p>
                    Vous pouvez également gérer vos cookies directement via les paramètres de votre navigateur. La désactivation de certains cookies peut affecter le fonctionnement et l&apos;expérience du site.
                  </p>
                </div>
              </article>

              {/* 7. Sécurité des données */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  7. Sécurité des données
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    N&apos;envoyez jamais de mot de passe, de code PIN, de code OTP, de document d&apos;identité ou de clé privée dans un formulaire ou un message. Aucun service en ligne ne peut garantir un risque zéro.
                  </p>
                </div>
              </article>

              {/* 8. Modifications */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  8. Modifications de la politique
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Cette politique peut être mise à jour pour refléter l&apos;évolution du site. La date de dernière mise à jour figure au bas de cette page.
                  </p>
                </div>
              </article>

              {/* 9. Contact */}
              <article className="card p-6">
                <h2
                  className="text-2xl text-papier mb-4"
                  style={{ fontFamily: "var(--font-bebas-neue), 'Bebas Neue', sans-serif", letterSpacing: '0.03em' }}
                >
                  9. Contact
                </h2>
                <div className="space-y-3 text-cendre text-sm leading-relaxed">
                  <p>
                    Pour toute question concernant les données présentées dans cette politique, vous pouvez nous contacter :
                  </p>
                  <ul className="list-none space-y-2 ml-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-emerald flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                      <span>
                        <strong className="text-gold">Email :</strong>{' '}
                        <a
                          href="mailto:contact@bttspredict.com"
                          className="text-emerald hover:text-emerald-soft transition-colors underline underline-offset-2"
                        >
                          contact@bttspredict.com
                        </a>
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-emerald flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      <span>
                        <strong className="text-gold">Site web :</strong>{' '}
                        <a href={SITE_URL} className="text-emerald hover:text-emerald-soft transition-colors underline underline-offset-2">
                          {SITE_URL}
                        </a>
                      </span>
                    </li>
                  </ul>
                </div>
              </article>

              {/* Last updated */}
              <p className="text-center text-xs text-cendre pt-4">
                Dernière mise à jour : 9 décembre 2026
              </p>
            </div>
          </div>
        </section>
      
      </main>

      <Footer />
    </div>
  )
}
