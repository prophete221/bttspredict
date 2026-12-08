import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Brief §7 / §10.4 — crédibilité éditoriale : plus aucun texte visible ne
 * prétend que le paiement VIP n'est pas ouvert alors que le checkout crypto
 * est en production (worker + portefeuilles configurés, vérifié /health).
 * Les formululations interdites ci-dessous sont des affirmations périmées.
 */

const STALE_PHRASES = [
  'n’est pas encore ouvert',
  'Le paiement des abonnements payants n’est pas encore disponible',
  'Le paiement VIP n’est pas encore ouvert',
  'checkout is not available yet',
  'VIP checkout is not available yet',
  'دفع اشتراكات VIP غير متاح حالياً',
  'والدفع غير متاح حالياً',
  'aucun paiement ne doit être envoyé avant l’ouverture',
  'ne sont pas encore ouverts au paiement',
]

function collectSourceFiles(root: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const full = join(root, entry.name)
    if (entry.isDirectory()) out.push(...collectSourceFiles(full))
    else if (/\.(tsx?|jsx?|css)$/.test(entry.name)) out.push(full)
  }
  return out
}

describe('aucune mention périmée « paiement VIP pas encore ouvert »', () => {
  it('n’apparaît plus dans aucun fichier utilisateur du frontend', () => {
    const files = collectSourceFiles('src')
    expect(files.length).toBeGreaterThan(50)
    const offenders: string[] = []
    for (const file of files) {
      const text = readFileSync(file, 'utf8')
      for (const phrase of STALE_PHRASES) {
        if (text.includes(phrase)) offenders.push(`${file} → « ${phrase} »`)
      }
    }
    expect(offenders).toEqual([])
  })

  it('garde les mentions honnêtes d’activation après vérification', () => {
    const footerLike = readFileSync('src/lib/i18n.ts', 'utf8')
    expect(footerLike).toContain('l’accès est activé après vérification du paiement')
    expect(footerLike).toContain('access is activated after payment verification')
  })
})
