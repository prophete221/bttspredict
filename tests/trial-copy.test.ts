import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * Brief §10.1 — parcours d'essai de 72 h :
 * le texte doit être exactement « Découvre l'expérience VIP » et la phrase
 * « avec le parcours bookmaker existant » ne doit pas être réintroduite.
 * Brief §10.4 — la condition externe (dépôt 3 $ chez le bookmaker, hors
 * BTTSPredict) reste explicitement documentée.
 */

const plans = readFileSync('src/app/vip/VipPlans.tsx', 'utf8')
const modal = readFileSync('src/app/vip/VipJourneyModal.tsx', 'utf8')

describe('texte du parcours d’essai VIP', () => {
  it('affiche « Découvre l’expérience VIP » en FR, et son équivalent strict en EN/AR', () => {
    expect(plans).toContain("trialBody: 'Découvre l’expérience VIP.'")
    expect(plans).toContain("trialBody: 'Discover the VIP experience.'")
    expect(plans).toContain("trialBody: 'اكتشف تجربة VIP.'")
  })

  it('ne réintroduit pas la phrase « parcours bookmaker existant » dans la carte d’essai', () => {
    expect(plans).not.toContain('parcours bookmaker existant')
    expect(plans).not.toContain('existing bookmaker flow')
    expect(plans).not.toContain('مسار شركة المراهنات الحالي')
  })

  it('présente le dépôt de 3 $ comme une condition externe au bookmaker (§10.4)', () => {
    expect(plans).toContain('Le parcours bookmaker avec dépôt de 3 $ reste réservé à l’essai gratuit de 72 heures.')
    expect(modal).toContain('Effectue le dépôt chez le bookmaker, pas auprès de BTTSPredict.')
    expect(modal).toContain('Ce dépôt concerne uniquement l’essai gratuit de 72 heures et est effectué auprès du bookmaker, pas auprès de BTTSPredict.')
  })

  it('garde la promesse honnête : accès payant activé seulement après vérification du paiement', () => {
    expect(plans).toContain('L’accès payant est activé uniquement après vérification réelle du paiement.')
    expect(plans).not.toContain('paiement instantané')
    expect(plans).not.toContain('accès activé immédiatement')
  })
})
