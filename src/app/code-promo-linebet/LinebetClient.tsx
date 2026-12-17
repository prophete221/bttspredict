'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoRefonte from '@/components/bttsbet/PromoRefonte'

export default function LinebetClient() {
  return (
    <PromoRefonte
      brand="linebet"
      lang="fr"
      code={'VISION221'}
      logo="/logos/linebet-logo.jpg"
      signupUrl={AFFILIATE.linebet}
      downloadUrl={AFFILIATE.linebetDownload}
    />
  )
}
