import type { Metadata } from 'next'

/**
 * Page /linebet-promo-code — cible la requête anglaise "linebet promo code".
 *
 * Historique : ancienne page de redirection noindex, devenue indexable pour
 * résoudre des erreurs Bing Webmaster Tools. La redirection .htaccess 301
 * serveur reste le mécanisme principal vers /code-promo-linebet-senegal.
 *
 * Éditorial (2026-12) : la page cible désormais la requête EN "linebet promo
 * code". Le contenu visible est en anglais et le title est différencié du
 * title FR de la page principale, afin qu'aucun doublon de titre n'apparaisse
 * dans les SERP si la page est servie avant la redirection. Le canonical
 * continue de consolider les signaux SEO sur /code-promo-linebet-senegal
 * pour éviter le duplicate content.
 */

const TARGET = '/code-promo-linebet-senegal'
const SITE_URL = 'https://bttspredict.com'

export const metadata: Metadata = {
  title: 'Linebet Promo Code VISION221 — How to Activate the 300% Offer',
  description: 'Linebet promo code VISION221: advertised 300% deposit bonus, cashback and weekly bonuses. Where to enter the code, how to verify it and what to check before depositing. 18+.',
  robots: { index: true, follow: true },
  alternates: {
    // Canonical vers la page principale — conformément à l'intention
    // documentée en tête de fichier. La 301 serveur (.htaccess) reste le
    // mécanisme principal ; ce canonical consolide les signaux SEO sur
    // /code-promo-linebet-senegal si le fichier statique est servi.
    canonical: `${SITE_URL}${TARGET}`,
  },
  openGraph: {
    title: 'Linebet Promo Code VISION221 | BTTSPredict',
    description: 'Linebet promo code VISION221: advertised 300% deposit bonus, cashback and weekly bonuses. Verify availability and terms for your country and account before depositing. 18+.',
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
          Linebet Promo Code VISION221
        </h1>
        <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem', color: '#9DABBB', lineHeight: 1.6 }}>
          The code <strong style={{ color: '#8fb5ff' }}>VISION221</strong> is presented as international in the countries where Linebet accepts it. Check its availability and the terms of your account before any deposit.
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
          Open the Linebet promo guide
        </a>
        <p style={{ fontSize: '0.75rem', marginTop: '1.5rem', color: '#9DABBB' }}>
          18+ · Paid affiliate link · No winnings guaranteed
        </p>
      </div>
      {/* Redirection JavaScript — fallback si .htaccess 301 non atteint */}
      <script dangerouslySetInnerHTML={{ __html: `window.location.href='${TARGET}';` }} />
    </div>
  )
}
