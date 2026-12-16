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
        intro="Avec VISION221, BTTSPredict annonce un bonus LineBet de 200 %, plafonné à 78 000 XOF au Sénégal et à 130 € de référence dans les autres marchés. Cette page cible les marchés africains. Dépôt minimum de 1 €, wagering x5, combiné de 3 sélections minimum à 1,40 chacune et délai de 30 jours. Vérifiez la disponibilité locale et l’acceptation du code avant tout dépôt."
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si le champ de code apparaît, saisissez VISION221 avant validation. S’il est absent, demandez au support comment enregistrer le code.' },
          { n: '03', title: 'Activer l’offre', desc: 'Confirmez le bonus de 200 %, le plafond de 78 000 XOF au Sénégal (130 € de référence ailleurs), le dépôt de 1 €, le wagering x5, les 3 sélections à 1,40 minimum et les 30 jours après activation dans votre compte.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
