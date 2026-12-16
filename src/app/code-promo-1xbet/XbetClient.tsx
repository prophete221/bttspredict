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
        brand="1xBet Global"
        code={CODE}
        bookmakerId="1xbet"
        accent="#1B6EF3"
        logo="/logos/1xbet-logo.png"
        logoBg="#1a237e"
        signupUrl={AFFILIATE.oneXbet}
        downloadUrl={AFFILIATE.oneXbetDownload}
        lang="fr"
        title="Code promo 1xBet Global : vipbtts"
        badge="CODE PARTENAIRE 1XBET"
        intro="BTTSPredict est partenaire de 1xBet Global dans le cadre de son programme international, et non d’un programme national sénégalais. Le code vipbtts est associé à une offre sportive annoncée à 300 % du premier dépôt éligible. Les plafonds et conditions dépendent du marché et doivent être vérifiés dans l’offre Global."
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de confirmer le formulaire.' },
          { n: '03', title: 'Contrôler le bonus', desc: 'Avant de miser, vérifiez l’offre 1xBet Global affichée pour votre marché, notamment le plafond, le dépôt éligible, le wagering et le délai.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
