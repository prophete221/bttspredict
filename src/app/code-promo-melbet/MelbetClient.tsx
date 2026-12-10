'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1 } from '@/lib/promo-seo'

const CODE = 'Bttswin'

export default function MelbetClient() {
  return (
    <div className={`${styles.glassPage} ${styles.melbet}`}>
      <PromoLandingShell
        brand="Melbet"
        code={CODE}
        bookmakerId="melbet"
        accent="#F59E0B"
        logo="/logos/melbet-logo.jpg"
        logoBg="#1b1b1b"
        signupUrl={AFFILIATE.melbet}
        downloadUrl={AFFILIATE.melbetDownload}
        lang="fr"
        title={promoSeoH1('melbet', 'fr')}
        badge="CODE PARTENAIRE MELBET"
        intro="BTTSPredict présente Bttswin comme code partenaire Melbet. Les avantages partenaires confirmés s’appliquent : bonus de 300 %, cashback, bonus hebdomadaires et free spins gratuits chaque semaine, avec un code utilisable dans tous les pays du monde."
        offerHeadline="Avantages partenaires confirmés"
        offerSub="Bonus de 300 %, cashback, bonus hebdomadaires, free spins gratuits chaque semaine. Code utilisable dans tous les pays du monde."
        benefits={['Bonus de 300 %', 'Cashback', 'Bonus hebdomadaires', 'Free spins gratuits chaque semaine']}
        steps={[
          { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez Bttswin dans le champ promotionnel proposé par Melbet lors de l’inscription ou du dépôt.' },
          { n: '03', title: 'Activer l’offre', desc: 'Le bonus de 300 %, le cashback et les avantages hebdomadaires s’affichent ensuite dans votre compte.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
      />
    </div>
  )
}
