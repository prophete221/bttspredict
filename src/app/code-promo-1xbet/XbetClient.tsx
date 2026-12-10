'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'

const CODE = 'vipbtts'

export default function XbetClient() {
  return (
    <div className={`${styles.glassPage} ${styles.oneXbet}`}>
      <PromoLandingShell
        brand="1xBet"
        code="vipbtts"
        bookmakerId="1xbet"
        accent="#1B6EF3"
        logo="/logos/1xbet-logo.png"
        logoBg="#1a237e"
        signupUrl={AFFILIATE.oneXbet}
        downloadUrl={AFFILIATE.oneXbetDownload}
        lang="fr"
        title="Code promo 1xBet vipbtts : où le saisir et le vérifier"
        badge="CODE PARTENAIRE 1XBET"
        intro="BTTSPredict présente vipbtts comme code partenaire 1xBet. Nous n’avons pas confirmé qu’il active une promotion précise. La disponibilité dépend du pays et du compte : vérifiez que 1xBet reconnaît le code et affiche les conditions applicables avant tout dépôt."
        offerHeadline="Statut du code partenaire"
        offerSub="Code présenté par BTTSPredict. Bonus associé et éligibilité non confirmés indépendamment."
        benefits={[]}
        steps={[
          { n: '01', title: 'Copier vipbtts', desc: 'Recopiez le code en minuscules, sans espace.' },
          { n: '02', title: 'Vérifier le champ de code', desc: 'Saisissez-le uniquement si 1xBet affiche un champ promotionnel, puis vérifiez qu’il est accepté.' },
          { n: '03', title: 'Lire les conditions', desc: 'Consultez les règles de l’offre affichée pour votre pays et votre compte avant tout dépôt.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
      />
    </div>
  )
}
