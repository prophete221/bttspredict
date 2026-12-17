'use client'

import { AFFILIATE } from '@/lib/constants'
import PromoRefonte from '@/components/bttsbet/PromoRefonte'

export default function Star888Client(_props: { reviewDate?: string } = {}) {
  return (
    <PromoRefonte
      brand="888starz"
      lang="fr"
      code={'btts221'}
      logo="/logos/888starz-logo.jpg"
      signupUrl={AFFILIATE.star888}
      downloadUrl={AFFILIATE.star888Download}
    />
  )
}
