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
        intro="BTTSPredict présente Bttswin comme code partenaire Melbet. L’offre annoncée mentionne un bonus de 300 %, du cashback, des bonus hebdomadaires et des free spins chaque semaine. Le code est communiqué pour un usage international ; l’éligibilité et les conditions dépendent du pays et du compte."
        offerHeadline="Avantages partenaires annoncés"
        offerSub="Bonus 300 % annoncé, cashback et avantages hebdomadaires. Vérifiez les conditions selon le pays et le compte."
        benefits={['Bonus 300 % annoncé', 'Cashback annoncé', 'Bonus hebdomadaires', 'Free spins chaque semaine']}
        steps={[
          { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si Melbet propose un champ promotionnel lors de l’inscription ou du dépôt, saisissez-y Bttswin.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si l’offre apparaît dans votre compte et lisez ses conditions avant validation. Le code seul ne garantit pas son activation.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
      />
    </div>
  )
}
