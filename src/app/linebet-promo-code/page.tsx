import type { Metadata } from 'next'

/**
 * Page /linebet-promo-code — page indexable avec H1
 *
 * Anciennement page de redirection noindex, cette page est désormais
 * indexable pour résoudre les erreurs Bing Webmaster Tools :
 *   1. noindex retiré → robots: { index: true, follow: true }
 *   2. Bug d'encodage meta robots corrigé (le champ `other` de Next.js
 *      générait des balises <meta name="http-equiv"> invalides au lieu de
 *      <meta http-equiv="refresh"> — le champ `other` est supprimé)
 *   3. H1 ajouté : "Linebet Promo Code Sénégal"
 *
 * Le canonical pointe vers /code-promo-linebet-senegal pour éviter le
 * duplicate content (Bing consolidera les signaux sur la page canonique).
 *
 * La redirection .htaccess 301 reste active côté serveur pour les
 * utilisateurs qui accèdent directement à cette URL.
 */

const TARGET = '/code-promo-linebet-senegal'
const SITE_URL = 'https://bttspredict.com'

export const metadata: Metadata = {
  title: 'Code promo Linebet VISION221 : bonus et conditions',
  description: 'Code promo Linebet VISION221 : bonus de dépôt annoncé à 300 %, cashback et bonus hebdomadaires. Vérifiez la disponibilité selon votre pays et votre compte avant dépôt. 18+.',
  robots: { index: true, follow: true },
  alternates: {
    // (2026-09-28) Canonical vers la page principale — conformément à
    // l'intention documentée en tête de fichier. La 301 serveur (.htaccess)
    // reste le mécanisme principal ; ce canonical consolide les signaux
    // SEO sur /code-promo-linebet-senegal si le fichier statique est servi.
    canonical: `${SITE_URL}${TARGET}`,
  },
  openGraph: {
    title: 'Code promo Linebet VISION221 | BTTSPredict',
    description: 'Code promo Linebet VISION221 : bonus de dépôt annoncé à 300 %, cashback et bonus hebdomadaires. Vérifiez la disponibilité selon votre pays et votre compte avant dépôt. 18+.',
    url: `${SITE_URL}${TARGET}`,
    type: 'website',
  },
}

export default function LinebetPromoCodePage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#090909',
        color: '#F5F5F5',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      <div style={{ maxWidth: '500px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: '#F2F6FA' }}>
          Code promo Linebet VISION221
        </h1>
        <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem', color: '#9DABBB', lineHeight: 1.6 }}>
          Le code <strong style={{ color: '#8fb5ff' }}>VISION221</strong> est présenté comme international dans les pays où Linebet l’accepte. Vérifiez sa disponibilité et les conditions de votre compte avant tout dépôt.
        </p>
        <a
          href={TARGET}
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#397cff',
            color: '#ffffff',
            fontWeight: 700,
            borderRadius: '0.75rem',
            boxShadow: '0 12px 28px rgba(57,124,255,.24)',
            textDecoration: 'none',
            fontSize: '0.875rem',
          }}
        >
          Voir le code promo Linebet
        </a>
        <p style={{ fontSize: '0.75rem', marginTop: '1.5rem', color: '#9DABBB' }}>
          18+ · Lien d&apos;affiliation rémunéré · Aucun gain garanti
        </p>
      </div>
      {/* Redirection JavaScript — fallback si .htaccess 301 non atteint */}
      <script dangerouslySetInnerHTML={{ __html: `window.location.href='${TARGET}';` }} />
    </div>
  )
}
