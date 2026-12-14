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
        intro="BTTSPredict présente VISION221 comme code partenaire Linebet pour les recherches liées au Sénégal. L’offre annoncée mentionne un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Le code est communiqué pour un usage international ; l’éligibilité et les conditions dépendent du pays et du compte."
        offerHeadline="Avantages partenaires annoncés"
        offerSub="Bonus 300 % annoncé, cashback et avantages hebdomadaires. Vérifiez les conditions selon le pays et le compte."
        benefits={['Bonus 300 % annoncé', 'Cashback annoncé', 'Bonus hebdomadaires', 'Free spins chaque semaine']}
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si Linebet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y VISION221.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si l’offre apparaît dans votre compte et lisez ses conditions avant validation. Le code seul ne garantit pas son activation.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
