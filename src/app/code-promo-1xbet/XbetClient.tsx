'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'

const CODE = 'vipbtts'
const BRAND = '1xBet'
const SELF = '1xbet' as const
const ALL_LINKS = [
  { id: '1xbet', label: 'Guide 1xBet', href: '/code-promo-1xbet' },
  { id: 'linebet', label: 'Guide Linebet', href: '/code-promo-linebet-senegal' },
  { id: 'melbet', label: 'Guide Melbet', href: '/code-promo-melbet' },
  { id: '888starz', label: 'Guide 888Starz', href: '/bonus-888starz' },
]

export default function XbetClient(_props: { reviewDate?: string } = {}) {
  return (
    <div className={`${styles.glassPage} ${styles.oneXbet}`}>
      <PromoLandingShell
        brand={BRAND}
        code={CODE}
        bookmakerId="1xbet"
        accent="#1B6EF3"
        logo="/logos/1xbet-logo.png"
        logoBg="#1a237e"
        signupUrl={AFFILIATE.oneXbet}
        downloadUrl={AFFILIATE.oneXbetDownload}
        lang="fr"
        title="Code promo 1xBet vipbtts : jusqu’à 300 % de bonus en décembre 2026"
        badge="CODE PROMO 1XBET"
        intro="Le code 1xBet vipbtts est annoncé avec un bonus de dépôt jusqu’à 300 % pour l’ouverture du compte, du cashback et des bonus hebdomadaires. Code international, il s’applique dans les pays desservis par 1xBet : la fiche exacte (plafond, rollover, dépôt) s’affiche chez l’opérateur une fois le code reconnu."
        offerHeadline="Bonus d’ouverture 1xBet : les trois avantages annoncés"
        offerSub="Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires."
        benefits={['Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback sur les mises de la semaine', 'Bonus hebdomadaires reconduits', 'Code international : vipbtts']}
        steps={[
          { n: '01', title: 'Copier le code exact', desc: 'Recopiez vipbtts en minuscules, sans espace ni ajout.' },
          { n: '02', title: 'Choisir le mode d’inscription', desc: 'Un clic, téléphone, e-mail ou réseaux sociaux : les quatre parcours 1xBet aboutissent au même formulaire.' },
          { n: '03', title: 'Saisir le code et cocher les offres bonus', desc: 'Collez vipbtts dans le champ « Code promotionnel » et cochez « Participer aux offres bonus » : sans cette case, le bonus ne s’active pas.' },
          { n: '04', title: 'Effectuer le dépôt d’ouverture', desc: 'Choisissez le bonus sport ou casino, validez un dépôt Mobile Money ou carte, et contrôlez l’affichage du bonus sur votre solde.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
        crossLinks={ALL_LINKS.filter((link) => link.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
