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
        intro="BTTSPredict présente vipbtts comme code partenaire 1xBet. Son acceptation et toute promotion associée doivent être confirmées dans le compte 1xBet avant un dépôt."
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si 1xBet propose un champ de code, saisissez vipbtts avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si 1xBet a accepté le code et lisez les conditions exactes affichées dans votre compte avant tout dépôt.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
