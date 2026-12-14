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
        intro="BTTSPredict présente vipbtts comme code partenaire 1xBet. L’offre annoncée mentionne un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Le code est communiqué pour un usage international ; l’éligibilité et les conditions dépendent du pays et du compte."
        offerHeadline="Avantages partenaires annoncés"
        offerSub="Bonus 300 % annoncé, cashback et avantages hebdomadaires. Vérifiez les conditions selon le pays et le compte."
        benefits={['Bonus 300 % annoncé', 'Cashback annoncé', 'Bonus hebdomadaires', 'Free spins chaque semaine']}
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si 1xBet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y vipbtts.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si l’offre apparaît dans votre compte et lisez ses conditions avant validation. Le code seul ne garantit pas son activation.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
