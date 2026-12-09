import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * Brief §10.1 — accès découverte de 72 h :
 * la carte doit présenter clairement la durée et le dépôt externe de 3 $.
 * Brief §10.4 — le dépôt est effectué chez le bookmaker, jamais auprès de
 * BTTSPredict, et doit être annoncé avant l'activation.
 */

const plans = readFileSync('src/app/vip/VipPlans.tsx', 'utf8')
const modal = readFileSync('src/app/vip/VipJourneyModal.tsx', 'utf8')

describe('texte du parcours d’essai VIP', () => {
  it('affiche l’accès découverte de 72 heures avec le dépôt externe annoncé avant activation', () => {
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
