import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import VipCryptoCheckout from '@/app/vip/VipCryptoCheckout'

/**
 * Parcours d'achat VIP crypto (brief §10.2) :
 * - le payload envoyé au Worker ne change pas (contrat client/serveur) ;
 * - chaque code d'erreur du Worker affiche un message utile, jamais
 *   uniquement « Impossible de traiter la demande. Réessaie. » ;
 * - une réponse non JSON (page edge) ne fait pas planter le formulaire ;
 * - un double-clic pendant la création ne déclenche pas deux requêtes.
 */

const API = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'

function jsonResponse(status: number, body: unknown) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }
}

function deferredResponse() {
  let resolve!: (value: unknown) => void
  const promise = new Promise<unknown>(done => { resolve = done })
  return { promise, resolve }
}

beforeEach(() => {
  window.sessionStorage.clear()
  vi.stubGlobal('fetch', vi.fn())
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

async function fillTelegramContact(value = 'testuser') {
  const input = screen.getByRole('textbox', { name: 'Telegram' })
  fireEvent.change(input, { target: { value } })
  const button = screen.getByRole('button', { name: 'Continuer' })
  expect(button).not.toBeDisabled()
  return button
}

describe('checkout crypto VIP', () => {
  it('affiche les logos officiels Telegram, WhatsApp et e-mail (visibles, accessibles)', () => {
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    expect(screen.getByRole('img', { name: 'Telegram' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'WhatsApp' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Email' })).toBeTruthy()
    expect(document.querySelectorAll('img[src*="cdn.simpleicons.org"]')).toHaveLength(0)
  })

  it('bloque « Continuer » tant que le contact est invalide', () => {
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    const button = screen.getByRole('button', { name: 'Continuer' })
    expect(button).toBeDisabled()
    fireEvent.change(screen.getByRole('textbox', { name: 'Telegram' }), { target: { value: 'abc' } })
    expect(button).toBeDisabled()
    fireEvent.change(screen.getByRole('textbox', { name: 'Telegram' }), { target: { value: 'testuser' } })
    expect(button).not.toBeDisabled()
  })

  it('envoie au Worker exactement le payload prévu (canal Telegram)', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(jsonResponse(201, { ok: true, order: { id: 'x' } }) as unknown as Response)
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    const button = await fillTelegramContact()
    fireEvent.click(button)
    await waitFor(() => expect(vi.mocked(fetch)).toHaveBeenCalledTimes(1))
    const [url, init] = vi.mocked(fetch).mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe(`${API}/crypto/orders`)
    expect(init.method).toBe('POST')
    expect(JSON.parse(String(init.body))).toEqual({
      plan: 'gold',
      asset: 'USDT_TRC20',
      contactChannel: 'telegram',
      telegramUsername: 'testuser',
      whatsappPhone: '',
      emailAddress: '',
    })
  })

  it('remplace le message générique par une consigne utile sur invalid_order', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(jsonResponse(422, { ok: false, error: 'invalid_order' }) as unknown as Response)
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    fireEvent.click(await fillTelegramContact())
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('La demande est incomplète ou invalide')
    expect(alert.textContent).not.toContain('Impossible de traiter la demande')
  })

  it('explique l’erreur d’origine non autorisée au lieu du message générique', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(jsonResponse(403, { ok: false, error: 'origin_not_allowed' }) as unknown as Response)
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    fireEvent.click(await fillTelegramContact())
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('domaine non autorisé')
    expect(alert.textContent).toContain('https://bttspredict.com')
  })

  it('traite une réponse non JSON (page edge) comme un service indisponible, sans planter', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false,
      status: 502,
      json: async () => { throw new Error('Unexpected token < in JSON') },
    } as unknown as Response)
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    fireEvent.click(await fillTelegramContact())
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('service de paiement est momentanément indisponible')
  })

  it('affiche la consigne d’attente sur rate_limited', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(jsonResponse(429, { ok: false, error: 'rate_limited' }) as unknown as Response)
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    fireEvent.click(await fillTelegramContact())
    await screen.findByRole('alert')
    expect(screen.getByRole('alert').textContent).toContain('Attends 15 minutes')
  })

  it('empêche un double-clic de créer deux demandes', async () => {
    const deferred = deferredResponse()
    vi.mocked(fetch).mockImplementationOnce(() => deferred.promise as Promise<Response>)
    render(<VipCryptoCheckout lang="fr" plan="gold" onClose={() => {}} />)
    const button = await fillTelegramContact()
    fireEvent.click(button)
    expect(screen.getByRole('button', { name: 'Préparation…' })).toBeDisabled()
    expect(vi.mocked(fetch)).toHaveBeenCalledTimes(1)
    deferred.resolve(jsonResponse(201, { ok: true, order: { id: 'order-1', receiptToken: 't', plan: 'gold', asset: 'USDT_TRC20', network: 'TRON', amount: '10.00', walletAddress: 'T', expiresAt: 1, status: 'awaiting_payment', contactChannel: 'telegram' } }))
    await waitFor(() => expect(screen.getByText(/Référence/)).toBeTruthy())
    expect(screen.queryByRole('button', { name: 'Continuer' })).toBeNull()
  })
})
