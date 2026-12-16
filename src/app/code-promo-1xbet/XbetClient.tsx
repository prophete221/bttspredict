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
        intro="vipbtts est le code partenaire BTTSPredict pour 1xBet. Consultez les offres disponibles dans votre pays et les conditions affichées dans votre compte avant de déposer."
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez vipbtts dans le champ partenaire ou promotionnel proposé pendant l’inscription, avant de confirmer le formulaire.' },
          { n: '03', title: 'Contrôler le bonus', desc: 'Avant de déposer, consultez le bonus, le dépôt minimum et les conditions de mise affichés dans votre compte 1xBet.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
