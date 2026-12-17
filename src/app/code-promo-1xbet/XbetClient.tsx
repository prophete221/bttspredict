'use client'

import { AFFILIATE } from '@/lib/constants'
import OneXbetRefonte from '@/components/bttsbet/OneXbetRefonte'

const CODE = 'vipbtts'

/**
 * Page 1xBet FR — code promo : vipbtts
 * La refonte 1xBet est isolée dans OneXbetRefonte pour ne pas affecter
 * les autres pages promotionnelles. Code, logo et liens affiliés sont
 * transmis ici à l'identique, sans aucune modification de destination.
 */
export default function XbetClient() {
  return (
    <OneXbetRefonte
      lang="fr"
      code={CODE}
      logo="/logos/1xbet-logo.png"
      signupUrl={AFFILIATE.oneXbet}
      downloadUrl={AFFILIATE.oneXbetDownload}
    />
  )
}
