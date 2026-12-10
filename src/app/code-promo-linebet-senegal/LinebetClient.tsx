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
        title={promoSeoH1('linebet', 'fr', 'senegal')}
        badge="CODE PARTENAIRE LINEBET · SÉNÉGAL"
        intro="BTTSPredict présente VISION221 comme code partenaire Linebet pour les recherches liées au Sénégal. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde, Sénégal inclus."
        offerHeadline="Avantages partenaires confirmés"
        offerSub="Bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde."
        benefits={['Bonus de 300 %', 'Cashback', 'Bonus hebdomadaires', 'Free spins gratuits chaque semaine']}
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez VISION221 dans le champ promotionnel proposé par Linebet lors de l’inscription ou du dépôt.' },
          { n: '03', title: 'Activer l’offre', desc: 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
