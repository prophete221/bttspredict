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
        intro="Avec vipbtts, l’offre sportive de bienvenue présentée par BTTSPredict est de 300 % du premier dépôt éligible. Le plafond dépend du pays ; les conditions communiquées sont un wagering x5, des combinés de 3 événements minimum à 1,40 ou plus et 30 jours après activation du bonus pour miser."
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de confirmer le formulaire.' },
          { n: '03', title: 'Contrôler le bonus', desc: 'Avant de miser, vérifiez le taux de 300 %, le plafond de votre pays, le dépôt pris en compte, le wagering x5 et le délai de 30 jours après activation du bonus.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
