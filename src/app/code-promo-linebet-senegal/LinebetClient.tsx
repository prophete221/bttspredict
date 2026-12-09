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
        title="Code promo Linebet VISION221 : jusqu’à 300 % de bonus en décembre 2026"
        badge="CODE PROMO LINEBET · VISION221"
        intro="Le code Linebet VISION221 est proposé à l’international, du Sénégal à la Côte d’Ivoire en passant par le Kenya et le Maroc. L’annonce associe au code un bonus de dépôt jusqu’à 300 %, du cashback et des bonus hebdomadaires : la fiche exacte (plafond en devise locale, rollover) s’affiche chez Linebet une fois le code reconnu sur le compte."
        offerHeadline="Bonus d’ouverture Linebet : les trois avantages annoncés"
        offerSub="Jusqu’à 300 % sur le dépôt d’ouverture · cashback · bonus hebdomadaires."
        benefits={['Code international : VISION221', 'Bonus de dépôt jusqu’à 300 % (annonce)', 'Cashback sur les mises de la semaine', 'Bonus hebdomadaires reconduits']}
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Recopiez le code en respectant les majuscules, sans espace.' },
          { n: '02', title: 'Choisir le mode d’inscription', desc: 'Un clic, téléphone, e-mail ou réseaux sociaux : tous mènent au même formulaire Linebet.' },
          { n: '03', title: 'Cocher les offres bonus et coller le code', desc: 'Tapez VISION221 dans le champ « Code promotionnel » et cochez « Participer aux offres bonus » avant de valider.' },
          { n: '04', title: 'Vérifier les moyens de paiement', desc: 'Les options dépendent du pays et du compte. Vérifiez les moyens de paiement et les conditions affichés directement par Linebet avant tout dépôt.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
        crossLinks={ALL_LINKS.filter((l) => l.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
