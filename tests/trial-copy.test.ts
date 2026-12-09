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
    expect(plans).toContain("trialBody: 'Accès VIP pendant 72 heures. Le parcours bookmaker nécessite un dépôt de 3 $ auprès du bookmaker.'")
    expect(plans).toContain("trialBody: 'VIP access for 72 hours. The bookmaker route requires a $3 deposit with the bookmaker.'")
    expect(plans).toContain("trialBody: 'وصول VIP لمدة 72 ساعة. يتطلب مسار شركة المراهنات إيداع 3 دولارات لدى الشركة.'")
  })

  it('ne réintroduit pas la phrase « parcours bookmaker existant » dans la carte d’essai', () => {
    expect(plans).not.toContain('parcours bookmaker existant')
    expect(plans).not.toContain('existing bookmaker flow')
    expect(plans).not.toContain('مسار شركة المراهنات الحالي')
  })

  it('présente le dépôt de 3 $ comme une condition externe au bookmaker (§10.4)', () => {
    expect(plans).toContain('L’accès découverte de 72 heures suit le parcours bookmaker et nécessite un dépôt de 3 $ auprès du bookmaker, pas auprès de BTTSPredict.')
    expect(modal).toContain('Effectue le dépôt chez le bookmaker, pas auprès de BTTSPredict.')
    expect(modal).toContain('Ce dépôt concerne uniquement l’accès découverte de 72 heures et est effectué auprès du bookmaker, pas auprès de BTTSPredict.')
  })

  it('garde la promesse honnête : accès payant activé seulement après vérification du paiement', () => {
    expect(plans).toContain('L’accès payant est activé uniquement après vérification du paiement.')
    expect(plans).not.toContain('paiement instantané')
    expect(plans).not.toContain('accès activé immédiatement')
  })
})
