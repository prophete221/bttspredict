'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'

const CODE = 'Bttswin'

export default function MelbetClient() {
  return (
    <div className={`${styles.glassPage} ${styles.melbet}`}>
      <PromoLandingShell
        brand="Melbet"
        code="Bttswin"
        bookmakerId="melbet"
        accent="#F59E0B"
        logo="/logos/melbet-logo.jpg"
        logoBg="#1b1b1b"
        signupUrl={AFFILIATE.melbet}
        downloadUrl={AFFILIATE.melbetDownload}
        lang="fr"
        title="Code promo Melbet Bttswin : comment le vérifier"
        badge="CODE PARTENAIRE MELBET"
        intro="BTTSPredict présente Bttswin comme code partenaire Melbet. Nous n’avons pas confirmé qu’il active une promotion précise. Respectez le B majuscule initial et vérifiez l’acceptation ainsi que les conditions dans votre compte."
        offerHeadline="Statut du code partenaire"
        offerSub="Code présenté par BTTSPredict. Bonus associé et éligibilité non confirmés indépendamment."
        benefits={[]}
        steps={[
          { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
          { n: '02', title: 'Vérifier le champ de code', desc: 'Saisissez le code uniquement si Melbet affiche un champ promotionnel, puis confirmez son acceptation.' },
          { n: '03', title: 'Lire les conditions', desc: 'Consultez les règles de l’offre affichée pour votre pays et votre compte avant tout dépôt.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
      />
    </div>
  )
}
