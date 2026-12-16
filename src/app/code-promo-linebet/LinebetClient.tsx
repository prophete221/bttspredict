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
        title={promoSeoH1('linebet', 'fr')}
        badge="CODE PARTENAIRE LINEBET"
        intro="BTTSPredict présente VISION221 comme code partenaire LineBet. Son acceptation et les conditions de toute offre associée doivent être confirmées dans le compte LineBet avant un dépôt."
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si LineBet propose un champ de code, saisissez VISION221 avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez si LineBet a accepté VISION221 et quelles conditions exactes sont associées à l’offre avant tout dépôt.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
