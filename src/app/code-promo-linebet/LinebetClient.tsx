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
        title="Code promo Linebet VISION221 : où le saisir et le vérifier"
        badge="CODE PARTENAIRE LINEBET"
        intro="BTTSPredict présente VISION221 comme code partenaire Linebet. Son acceptation et l’offre éventuellement associée n’ont pas été confirmées indépendamment. L’accès au service et l’éligibilité dépendent du pays et du compte."
        offerHeadline="Statut du code partenaire"
        offerSub="Code présenté par BTTSPredict. Aucune promotion précise n’est confirmée."
        benefits={[]}
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Vérifier le champ de code', desc: 'Saisissez-le uniquement si Linebet affiche un champ promotionnel, puis vérifiez qu’il est accepté.' },
          { n: '03', title: 'Consulter les conditions', desc: 'Vérifiez la disponibilité et les règles affichées pour votre pays et votre compte avant tout dépôt.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
