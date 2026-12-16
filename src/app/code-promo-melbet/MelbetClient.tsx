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
        intro="BTTSPredict présente Bttswin dans le cadre de son partenariat international avec MelBet. Le responsable partenaire confirme que le code est actif dans les pays où MelBet est présent, sous réserve des restrictions et conditions propres à chaque marché."
        steps={[
          { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si MelBet propose un champ de code, saisissez Bttswin avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si MelBet a accepté Bttswin et quelle offre précise apparaît dans votre compte avant tout dépôt.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
      />
    </div>
  )
}
