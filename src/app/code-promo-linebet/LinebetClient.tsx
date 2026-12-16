'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1 } from '@/lib/promo-seo'

export default function LinebetClient() {
  return (
    <div className={`${styles.glassPage} ${styles.linebet}`}>
      <PromoLandingShell
        brand="Linebet"
        code="VISION221"
        bookmakerId="linebet"
        accent="#2F7DFF"
        logo="/logos/linebet-logo.jpg"
        logoBg="#0d1b2a"
        signupUrl={AFFILIATE.linebet}
        downloadUrl={AFFILIATE.linebetDownload}
        lang="fr"
        title={promoSeoH1('linebet', 'fr')}
        badge="CODE PARTENAIRE LINEBET"
        intro="VISION221 est le code partenaire BTTSPredict pour LineBet. Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte avant de déposer."
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Saisissez VISION221 dans le champ de code proposé lors de l’inscription.' },
          { n: '03', title: 'Activer l’offre', desc: 'Consultez le bonus, le dépôt minimum et les conditions de mise affichés dans votre compte LineBet.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
