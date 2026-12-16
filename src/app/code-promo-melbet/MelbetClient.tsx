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
        intro="Bttswin fonctionne dans les pays où MelBet est présent. Le bonus de bienvenue est de 200 % dans les douze pays détaillés ci-dessous. Les montants et conditions varient selon le pays."
        steps={[
          { n: '01', title: 'Copier Bttswin', desc: 'Le premier caractère est un B majuscule ; n’ajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Saisissez Bttswin dans le champ de code proposé lors de l’inscription.' },
          { n: '03', title: 'Activer l’offre', desc: 'Consultez le bonus, le dépôt minimum et les plafonds applicables à votre pays avant de déposer.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
      />
    </div>
  )
}
