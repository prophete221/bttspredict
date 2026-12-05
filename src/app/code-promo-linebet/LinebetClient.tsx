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

export default function LinebetClient() {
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
        title="Code promo Linebet VISION221 : inscription et bonus"
        badge="CODE PROMO LINEBET · VISION221"
        intro="Vous cherchez un code promo Linebet ? BTTSPredict présente VISION221, annoncé avec un bonus de dépôt jusqu’à 300 %, du cashback et des bonus hebdomadaires. L’offre n’est pas automatiquement disponible dans tous les pays : vérifiez que Linebet accepte le code et affiche ses conditions pour votre pays et votre compte avant tout dépôt."
        offerHeadline="Code promo Linebet VISION221 : bonus annoncés et conditions à vérifier"
        offerSub="Bonus de dépôt annoncé jusqu’à 300 % · cashback · bonus hebdomadaires. Les conditions exactes dépendent de l’offre affichée par Linebet."
        benefits={['Code promo présenté : VISION221', 'Bonus de dépôt annoncé jusqu’à 300 %', 'Cashback annoncé', 'Bonus hebdomadaires annoncés']}
        steps={[
          { n: '01', title: 'Copier le code promo Linebet', desc: 'Recopiez VISION221 en respectant les majuscules, sans espace.' },
          { n: '02', title: 'Ouvrir le formulaire d’inscription Linebet', desc: 'Choisissez uniquement un mode d’inscription et un pays proposés directement par Linebet.' },
          { n: '03', title: 'Saisir le code promo Linebet', desc: 'Entrez VISION221 dans le champ de code promo s’il est proposé, puis vérifiez que l’offre correspondante apparaît sur votre compte.' },
          { n: '04', title: 'Vérifier les conditions avant tout dépôt', desc: 'Les moyens de paiement, les montants et les conditions varient selon le pays et le compte. Ne déposez que si l’offre et ses règles sont clairement affichées.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
        crossLinks={ALL_LINKS.filter((l) => l.id !== SELF).map(({ label, href }) => ({ label, href }))}
      />
    </div>
  )
}
