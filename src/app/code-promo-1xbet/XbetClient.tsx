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
  { id: 'linebet', label: 'Guide Linebet', href: '/code-promo-linebet' },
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
        intro="Le code 1xBet vipbtts est annoncé avec un bonus de dépôt jusqu’à 300 % pour l’ouverture du compte, du cashback et des bonus hebdomadaires. La disponibilité dépend du pays et du compte. Vérifiez que 1xBet accepte le code et affiche les conditions de l’offre dans votre espace avant tout dépôt."
        offerHeadline="Bonus d’ouverture 1xBet : les trois avantages annoncés"
        offerSub="Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires."
        benefits={['Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback sur les mises de la semaine', 'Bonus hebdomadaires annoncés', 'Code présenté : vipbtts']}
        steps={[
          { n: '01', title: 'Copier le code exact', desc: 'Recopiez vipbtts en minuscules, sans espace ni ajout.' },
          { n: '02', title: 'Choisir le mode d’inscription', desc: 'Choisissez l’un des modes proposés par 1xBet dans votre pays.' },
          { n: '03', title: 'Saisir le code et vérifier les options', desc: 'Saisissez vipbtts uniquement si un champ promotionnel est proposé. Suivez les options réellement affichées, puis vérifiez que le code et les conditions sont confirmés sur votre compte.' },
          { n: '04', title: 'Effectuer le dépôt d’ouverture', desc: 'Ne déposez qu’après avoir lu les conditions exactes et vérifié l’offre affichée par l’opérateur.' },
        ]}
        faq={getPromoFaq('1xbet', 'fr')}
        crossLinks={ALL_LINKS.filter((link) => link.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
