'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'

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
        title="Code promo Linebet Sénégal VISION221 : où le saisir et vérifier son acceptation"
        badge="CODE PARTENAIRE LINEBET · SÉNÉGAL"
        intro="BTTSPredict présente VISION221 comme code partenaire Linebet. Cette page cible les recherches liées au Sénégal, mais ne confirme ni l’accès au service depuis le pays ni l’acceptation du code. Vérifiez directement auprès de Linebet la disponibilité, l’éligibilité de votre compte et les conditions avant tout dépôt."
        offerHeadline="Statut du code pour le Sénégal"
        offerSub="Code présenté par BTTSPredict. Disponibilité au Sénégal et promotion associée non confirmées indépendamment."
        benefits={[]}
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Vérifier l’accès et le champ de code', desc: 'Consultez les options proposées par Linebet pour le Sénégal. Saisissez le code uniquement si un champ promotionnel est affiché.' },
          { n: '03', title: 'Confirmer les conditions', desc: 'Vérifiez l’acceptation du code, les conditions et les moyens de paiement réellement proposés avant tout dépôt.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
