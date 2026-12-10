'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'

const CODE = 'VISION221'
const BRAND = 'Linebet'
const SELF = 'linebet' as const

const ALL_LINKS = [
  { id: '1xbet', label: 'Guide 1xBet', href: '/code-promo-1xbet' },
  { id: 'linebet', label: 'Guide Linebet', href: '/code-promo-linebet' },
  { id: 'melbet', label: 'Guide Melbet', href: '/code-promo-melbet' },
  { id: '888starz', label: 'Guide 888Starz', href: '/bonus-888starz' },
]

export default function LinebetClient(_props: { reviewDate?: string } = {}) {
  return (
    <div className={`${styles.glassPage} ${styles.linebet}`}>
      <PromoLandingShell
        brand={BRAND}
        code={CODE}
        bookmakerId="linebet"
        accent="#2F7DFF"
        logo="/logos/linebet-logo.jpg"
        logoBg="#0d1b2a"
        signupUrl={AFFILIATE.linebet}
        downloadUrl={AFFILIATE.linebetDownload}
        lang="fr"
        title="Code promo Linebet Sénégal VISION221 : inscription et conditions"
        badge="CODE PROMO LINEBET · VISION221"
        intro="Vous recherchez le code promo Linebet au Sénégal ? BTTSPredict présente VISION221 avec un bonus de dépôt annoncé jusqu’à 300 %, du cashback et des bonus hebdomadaires. Cette page conserve son ciblage Sénégal, mais ne présume ni de l’ouverture des inscriptions ni de l’éligibilité du code : vérifiez directement auprès de Linebet que le service est accessible depuis votre pays et que l’offre apparaît sur votre compte avant tout dépôt."
        offerHeadline="Bonus d’ouverture Linebet : les trois avantages annoncés"
        offerSub="Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires."
        benefits={['Code présenté : VISION221', 'Bonus de dépôt annoncé jusqu’à 300 %', 'Cashback annoncé', 'Bonus hebdomadaires annoncés']}
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Recopiez le code en respectant les majuscules, sans espace.' },
          { n: '02', title: 'Vérifier l’accès depuis le Sénégal', desc: 'Consultez les règles et options d’inscription réellement proposées par Linebet pour votre pays. N’utilisez pas de méthode de contournement si le service n’est pas autorisé.' },
          { n: '03', title: 'Saisir le code si un champ existe', desc: 'Entrez VISION221 uniquement si Linebet affiche un champ promotionnel. Vérifiez que le code est accepté et que les conditions de l’offre sont visibles sur votre compte.' },
          { n: '04', title: 'Vérifier les moyens de paiement', desc: 'Les options dépendent du pays et du compte. Vérifiez les moyens de paiement et les conditions affichés directement par Linebet avant tout dépôt.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
        crossLinks={ALL_LINKS.filter((l) => l.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
