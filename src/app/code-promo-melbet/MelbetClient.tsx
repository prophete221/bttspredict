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
  { id: 'linebet', label: 'Guide Linebet', href: '/code-promo-linebet' },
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
        intro="Le code Melbet Bttswin (B majuscule) est annoncé avec un bonus de dépôt jusqu’à 300 %, du cashback et des bonus hebdomadaires. La disponibilité dépend du pays et du compte. Vérifiez que Melbet accepte le code et affiche les conditions de l’offre dans votre espace avant tout dépôt."
        offerHeadline="Bonus d’ouverture Melbet : les trois avantages annoncés"
        offerSub="Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires."
        benefits={['Code exact : Bttswin (B majuscule)', 'Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback et bonus hebdomadaires annoncés', 'Code présenté : Bttswin']}
        steps={[
          { n: '01', title: 'Repérer le code exact', desc: 'Le code Melbet est Bttswin : un B majuscule initial, aucune espace.' },
          { n: '02', title: 'Vérifier les options proposées', desc: 'Suivez uniquement les indications réellement affichées par Melbet ; aucune case précise n’est présentée ici comme obligatoire.' },
          { n: '03', title: 'Saisir le code au bon endroit', desc: 'Saisissez le code uniquement si un champ promotionnel est proposé.' },
          { n: '04', title: 'Déposer et contrôler', desc: 'Avant tout dépôt, vérifiez que l’offre et ses conditions sont clairement confirmées dans votre compte.' },
        ]}
        faq={getPromoFaq('melbet', 'fr')}
        crossLinks={ALL_LINKS.filter((l) => l.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
