'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'

const CODE = 'Bttswin'
const BRAND = 'Melbet'
const SELF = 'melbet' as const

const ALL_LINKS = [
  { id: '1xbet', label: 'Guide 1xBet', href: '/code-promo-1xbet' },
  { id: 'linebet', label: 'Guide Linebet', href: '/code-promo-linebet-senegal' },
  { id: 'melbet', label: 'Guide Melbet', href: '/code-promo-melbet' },
  { id: '888starz', label: 'Guide 888Starz', href: '/bonus-888starz' },
]

export default function MelbetClient(_props: { reviewDate?: string } = {}) {
  return (
    <div className={`${styles.glassPage} ${styles.melbet}`}>
      <PromoLandingShell
        brand={BRAND}
        code={CODE}
        bookmakerId="melbet"
        accent="#F59E0B"
        logo="/logos/melbet-logo.jpg"
        logoBg="#1b1b1b"
        signupUrl={AFFILIATE.melbet}
        downloadUrl={AFFILIATE.melbetDownload}
        lang="fr"
        title="Code promo Melbet Bttswin : jusqu’à 300 % de bonus en décembre 2026"
        badge="GUIDE MELBET"
        intro="Le code Melbet Bttswin (B majuscule) est annoncé avec un bonus de dépôt jusqu’à 300 %, du cashback et des bonus hebdomadaires. Code international, il s’applique dans les pays desservis par Melbet : recopiez-le exactement, puis contrôlez la fiche affichée par l’opérateur avant de déposer."
        offerHeadline="Bonus d’ouverture Melbet : les trois avantages annoncés"
        offerSub="Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires."
        benefits={['Code exact : Bttswin (B majuscule)', 'Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback et bonus hebdomadaires', 'Code international, pays desservis par Melbet']}
        steps={[
          { n: '01', title: 'Repérer le code exact', desc: 'Le code Melbet est Bttswin : un B majuscule initial, aucune espace.' },
          { n: '02', title: 'Cocher « Participer aux offres bonus »', desc: 'La case bonus à l’inscription est la première cause de refus : cochez-la avant de valider le compte.' },
          { n: '03', title: 'Saisir le code au bon endroit', desc: 'Le champ « Code promotionnel » apparaît à l’inscription ou au dépôt selon le parcours choisi.' },
          { n: '04', title: 'Déposer et contrôler', desc: 'Validez un dépôt Mobile Money ou carte, puis vérifiez que le bonus jusqu’à 300 % apparaît sur votre solde bonus.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
        crossLinks={ALL_LINKS.filter((l) => l.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
