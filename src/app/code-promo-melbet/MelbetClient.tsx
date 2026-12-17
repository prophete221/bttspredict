'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoRefonte from '@/components/bttsbet/PromoRefonte'

export default function MelbetClient() {
  return (
    <PromoRefonte
      brand="melbet"
      lang="fr"
      code={'Bttswin'}
      logo="/logos/melbet-logo.jpg"
      signupUrl={AFFILIATE.melbet}
      downloadUrl={AFFILIATE.melbetDownload}
    />
  )
}
