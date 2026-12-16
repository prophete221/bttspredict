'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoLandingShell from '@/components/bttsbet/PromoLandingShell'
import styles from '@/components/bttsbet/PromoBookmakerGlass.module.css'
import { getPromoFaq } from '@/lib/promo-faq'
import { promoSeoH1 } from '@/lib/promo-seo'

export default function LinebetClient() {
  return (
    <div className={`${styles.glassPage} ${styles.linebet}`}>
      <PromoLandingShell
        brand="Linebet"
        code="VISION221"
        bookmakerId="linebet"
        accent="#2F7DFF"
        logo="/logos/linebet-logo.jpg"
        logoBg="#0d1b2a"
        signupUrl={AFFILIATE.linebet}
        downloadUrl={AFFILIATE.linebetDownload}
        lang="fr"
        title={promoSeoH1('linebet', 'fr')}
        badge="CODE PARTENAIRE LINEBET"
        intro="BTTSPredict est partenaire international de LineBet. Le code suivi dans ce cadre est VISION221 et le bonus de 200 % a été annoncé dans les informations précédentes ; le plafond, le dépôt minimum, le wagering, les cotes et les délais doivent être confirmés pour le marché et le compte concernés. L’accès reste soumis aux règles locales."
        steps={[
          { n: '01', title: 'Copier VISION221', desc: 'Respectez les majuscules et ne rajoutez aucun espace.' },
          { n: '02', title: 'Saisir le code', desc: 'Si LineBet propose un champ de code, saisissez VISION221 avant validation ; sinon, demandez au support où les codes partenaires sont acceptés.' },
          { n: '03', title: 'Activer l’offre', desc: 'Vérifiez l’offre VISION221 réellement affichée dans votre compte, notamment le plafond, le dépôt, les exigences de mise et la date limite.' },
        ]}
        faq={getPromoFaq('linebet', 'fr')}
      />
    </div>
  )
}
