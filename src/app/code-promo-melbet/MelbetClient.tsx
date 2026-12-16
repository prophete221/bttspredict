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
        intro="Le code partenaire MelBet Bttswin donne accès à un bonus sportif de 200 %, plafonné à 78 000 XOF au Sénégal. Dépôt minimum : 1 € ; mise requise : 5 fois le bonus ; combiné d’au moins 3 sélections à une cote minimale de 1,40 chacune ; délai : 30 jours après activation du bonus."
        steps={[
          { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Entrez Bttswin dans le champ partenaire ou promotionnel proposé pendant l’inscription.' },
          { n: '03', title: 'Profiter du bonus', desc: 'Le bonus est de 200 %, dans la limite du plafond applicable. Le wagering est de x5 sur des combinés d’au moins 3 sélections à 1,40 minimum chacune, à réaliser sous 30 jours après activation du bonus.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
      />
    </div>
  )
}
