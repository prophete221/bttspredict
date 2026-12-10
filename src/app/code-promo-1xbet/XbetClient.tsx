'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1 } from '@/lib/promo-seo'

const CODE = 'vipbtts'

export default function XbetClient() {
  return (
    <div className={`${styles.glassPage} ${styles.oneXbet}`}>
      <PromoLandingShell
        brand="1xBet"
        code={CODE}
        bookmakerId="1xbet"
        accent="#1B6EF3"
        logo="/logos/1xbet-logo.png"
        logoBg="#1a237e"
        signupUrl={AFFILIATE.oneXbet}
        downloadUrl={AFFILIATE.oneXbetDownload}
        lang="fr"
        title={promoSeoH1('1xbet', 'fr')}
        badge="CODE PARTENAIRE 1XBET"
        intro="BTTSPredict présente vipbtts comme code partenaire 1xBet. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde."
        offerHeadline="Avantages partenaires confirmés"
        offerSub="Bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde."
        benefits={['Bonus de 300 %', 'Cashback', 'Bonus hebdomadaires', 'Free spins gratuits chaque semaine']}
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ promotionnel proposé par 1xBet lors de l’inscription ou du dépôt.' },
          { n: '03', title: 'Activer l’offre', desc: 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
