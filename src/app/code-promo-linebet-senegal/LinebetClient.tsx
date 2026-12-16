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
        badge="CODE PARTENAIRE LINEBET · SÉNÉGAL"
        intro="BTTSPredict présente VISION221 comme code partenaire LineBet. Le formulaire public consulté comporte un champ promotionnel, mais cela ne garantit ni l’acceptation du code ni l’attribution d’un bonus."
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si le champ de code apparaît, saisissez VISION221 avant validation. S’il est absent, demandez au support comment enregistrer le code.' },
          { n: '03', title: 'Activer l’offre', desc: 'Confirmez le bonus de 200 % plafonné à 130 000 XOF, le dépôt de 1 €, le wagering x5, les 3 sélections à 1,40 minimum et les 30 jours dans votre compte.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
