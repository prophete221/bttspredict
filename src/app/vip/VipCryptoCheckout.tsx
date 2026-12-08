'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import type { Locale } from '@/lib/i18n'

type Plan = 'gold' | 'diamond'
type Asset = 'USDT_TRC20' | 'TRX' | 'BTC' | 'SOL' | 'DOGE'
type Channel = 'telegram' | 'whatsapp' | 'email'
type Order = {
  id: string; receiptToken: string; plan: Plan; asset: Asset; network: string; amount: string
  walletAddress: string; expiresAt: number; status: string; contactChannel: Channel
  telegramUsername?: string | null; whatsappPhone?: string | null; emailAddress?: string | null
  paidUntil?: number | null; inviteLink?: string | null; whatsappChannelUrl?: string | null
}

const API = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'
const COPY: Record<Locale, Record<string, string>> = {
  fr: {
    title: 'Abonnement VIP', intro: 'Choisis où recevoir tes pronostics, puis ta cryptomonnaie.',
    delivery: 'Où souhaites-tu recevoir tes pronostics VIP ?', telegram: 'Telegram', whatsapp: 'WhatsApp', email: 'E-mail',
    telegramHint: 'Ton nom Telegram, par exemple @utilisateur', whatsappHint: 'Numéro avec indicatif pays, par exemple +221771234567', emailHint: 'Ton adresse e-mail',
    asset: 'Choisis ta cryptomonnaie', create: 'Continuer', creating: 'Préparation…',
    amount: 'Montant exact', wallet: 'Adresse de paiement', copy: 'Copier', copied: 'Copié !',
    expiry: 'Adresse réservée jusqu’au', warning: 'Vérifie bien la cryptomonnaie et le réseau avant d’envoyer. Un transfert sur le mauvais réseau peut être perdu.',
    sent: 'J’ai effectué le paiement', sending: 'Confirmation…', pending: 'Merci ! Ta demande a bien été reçue. Tu recevras une confirmation dès que ton accès sera prêt.',
    active: 'Ton abonnement VIP est actif.', rejected: 'La demande n’a pas pu être acceptée. Contacte le support avec ta référence.',
    expired: 'Cette demande a expiré. Tu peux recommencer.', refresh: 'Actualiser', reference: 'Référence',
    telegramJoin: 'Rejoindre le canal Telegram', whatsappJoin: 'Rejoindre le canal WhatsApp',
    error: 'Impossible de traiter la demande. Réessaie.', rateLimited: 'Trop de tentatives en peu de temps. Attends 15 minutes avant de réessayer.', quoteUnavailable: 'Le cours de cette cryptomonnaie est momentanément indisponible. Réessaie ou choisis USDT.', walletUnavailable: 'Cette cryptomonnaie n’est pas configurée pour le paiement. Choisis un autre actif.', orderUnavailable: 'Le service de paiement est momentanément indisponible. Réessaie dans quelques instants.', close: 'Fermer', startAgain: 'Recommencer',
    usdt: 'USDT · TRON (TRC20)', trx: 'TRX · TRON', btc: 'Bitcoin · BTC', sol: 'Solana · SOL', doge: 'Dogecoin · DOGE',
    network: 'Réseau', price: 'Forfait',
  },
  en: {
    title: 'VIP subscription', intro: 'Choose where you want to receive your VIP picks, then select your cryptocurrency.',
    delivery: 'Where would you like to receive your VIP picks?', telegram: 'Telegram', whatsapp: 'WhatsApp', email: 'Email',
    telegramHint: 'Your Telegram username, e.g. @username', whatsappHint: 'Phone with country code, e.g. +221771234567', emailHint: 'Your email address',
    asset: 'Choose your cryptocurrency', create: 'Continue', creating: 'Preparing…',
    amount: 'Exact amount', wallet: 'Payment address', copy: 'Copy', copied: 'Copied!',
    expiry: 'Address reserved until', warning: 'Check the cryptocurrency and network before sending. A transfer on the wrong network may be lost.',
    sent: 'I have made the payment', sending: 'Confirming…', pending: 'Thank you! Your request has been received. You will get a confirmation when your access is ready.',
    active: 'Your VIP subscription is active.', rejected: 'The request could not be approved. Contact support with your reference.',
    expired: 'This request has expired. You can start again.', refresh: 'Refresh', reference: 'Reference',
    telegramJoin: 'Join the Telegram channel', whatsappJoin: 'Join the WhatsApp channel',
    error: 'Could not process your request. Please try again.', rateLimited: 'Too many attempts in a short period. Wait 15 minutes before trying again.', quoteUnavailable: 'The price quote for this cryptocurrency is temporarily unavailable. Try again or choose USDT.', walletUnavailable: 'This cryptocurrency is not configured for payment. Choose another asset.', orderUnavailable: 'The payment service is temporarily unavailable. Please try again shortly.', close: 'Close', startAgain: 'Start again',
    usdt: 'USDT · TRON (TRC20)', trx: 'TRX · TRON', btc: 'Bitcoin · BTC', sol: 'Solana · SOL', doge: 'Dogecoin · DOGE',
    network: 'Network', price: 'Plan',
  },
  ar: {
    title: 'اشتراك VIP', intro: 'اختر أين تريد استلام توقعات VIP ثم اختر العملة الرقمية.',
    delivery: 'أين تريد استلام توقعات VIP؟', telegram: 'تيليجرام', whatsapp: 'واتساب', email: 'البريد الإلكتروني',
    telegramHint: 'اسم المستخدم في تيليجرام، مثال @username', whatsappHint: 'رقم الهاتف مع رمز الدولة، مثال +221771234567', emailHint: 'عنوان بريدك الإلكتروني',
    asset: 'اختر العملة الرقمية', create: 'متابعة', creating: 'جارٍ التجهيز…',
    amount: 'المبلغ المحدد', wallet: 'عنوان الدفع', copy: 'نسخ', copied: 'تم النسخ!',
    expiry: 'العنوان صالح حتى', warning: 'تحقق من العملة والشبكة قبل الإرسال. قد تضيع الحوالة إذا استخدمت شبكة خاطئة.',
    sent: 'لقد أتممت الدفع', sending: 'جارٍ التأكيد…', pending: 'شكراً! تم استلام طلبك. ستتلقى تأكيداً عندما يصبح وصولك جاهزاً.',
    active: 'اشتراك VIP الخاص بك نشط.', rejected: 'تعذرت الموافقة على الطلب. تواصل مع الدعم باستخدام رقم الطلب.',
    expired: 'انتهت صلاحية هذا الطلب. يمكنك البدء من جديد.', refresh: 'تحديث', reference: 'رقم الطلب',
    telegramJoin: 'الانضمام إلى قناة تيليجرام', whatsappJoin: 'الانضمام إلى قناة واتساب',
    error: 'تعذرت معالجة طلبك. حاول مرة أخرى.', rateLimited: 'محاولات كثيرة خلال وقت قصير. انتظر 15 دقيقة ثم أعد المحاولة.', quoteUnavailable: 'سعر هذه العملة غير متاح مؤقتاً. حاول مجدداً أو اختر USDT.', walletUnavailable: 'هذه العملة غير مهيأة للدفع. اختر عملة أخرى.', orderUnavailable: 'خدمة الدفع غير متاحة مؤقتاً. حاول بعد قليل.', close: 'إغلاق', startAgain: 'ابدأ من جديد',
    usdt: 'USDT · TRON (TRC20)', trx: 'TRX · TRON', btc: 'Bitcoin · BTC', sol: 'Solana · SOL', doge: 'Dogecoin · DOGE',
    network: 'الشبكة', price: 'الباقة',
  },
}

const ASSETS: { id: Asset; label: keyof typeof COPY.fr; icon: string; color: string }[] = [
  { id: 'USDT_TRC20', label: 'usdt', icon: 'tether', color: '26A17B' },
  { id: 'TRX', label: 'trx', icon: 'tron', color: 'EF0027' },
  { id: 'BTC', label: 'btc', icon: 'bitcoin', color: 'F7931A' },
  { id: 'SOL', label: 'sol', icon: 'solana', color: '9945FF' },
  { id: 'DOGE', label: 'doge', icon: 'dogecoin', color: 'C2A633' },
]


function ContactMark({ channel }: { channel: Channel }) {
  if (channel === 'email') return <svg className="vip-contact-mark vip-contact-mark--email" viewBox="0 0 24 24" role="img" aria-label="Email"><path fill="currentColor" d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 8.1L3.8 7h16.4L12 13.1Zm-9 4.4V8.7l8.4 6.2a1 1 0 0 0 1.2 0L21 8.7v8.8H3Z"/></svg>
  return channel === 'telegram'
    ? <svg className="vip-contact-mark vip-contact-mark--telegram" viewBox="0 0 24 24" role="img" aria-label="Telegram"><path fill="currentColor" d="M21.7 3.3 18.4 20c-.25 1.18-.9 1.47-1.82.92l-5.03-3.7-2.43 2.34c-.27.27-.5.5-1.02.5l.36-5.12 9.32-8.42c.4-.36-.09-.56-.62-.2L5.64 13.6.68 12.05c-1.08-.34-1.1-1.08.23-1.6L20.3 2.9c.9-.33 1.68.22 1.4.4Z"/></svg>
    : <svg className="vip-contact-mark vip-contact-mark--whatsapp" viewBox="0 0 24 24" role="img" aria-label="WhatsApp"><path fill="currentColor" d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.2 22l5.32-1.39A9.9 9.9 0 1 0 12.04 2Zm0 17.9a8.1 8.1 0 0 1-4.12-1.12l-.3-.18-3.16.83.84-3.08-.2-.32A8.1 8.1 0 1 1 12.04 19.9Zm4.45-6.07c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.3.98 2.46c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>
}
function CryptoMark({ asset }: { asset: Asset }) {
  const symbols: Record<Asset, string> = { USDT_TRC20: '₮', TRX: 'TRX', BTC: '₿', SOL: '◎', DOGE: 'Ð' }
  return <span className={`vip-crypto-mark vip-crypto-mark--${asset.toLowerCase()}`} aria-hidden="true">{symbols[asset]}</span>
}

export default function VipCryptoCheckout({ lang, plan, onClose }: { lang: Locale; plan: Plan; onClose: () => void }) {
  const t = COPY[lang]
  const [asset, setAsset] = useState<Asset>('USDT_TRC20')
  const [channel, setChannel] = useState<Channel>('telegram')
  const [telegram, setTelegram] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState<Order | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      const saved = window.sessionStorage.getItem(`bttspredict.vip.crypto.${plan}.v2`)
      return saved ? JSON.parse(saved) as Order : null
    } catch { return null }
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false)

  useEffect(() => {
    try {
      const key = `bttspredict.vip.crypto.${plan}.v2`
      if (order) sessionStorage.setItem(key, JSON.stringify(order))
      else sessionStorage.removeItem(key)
    } catch { /* Current checkout remains available in this view. */ }
  }, [order, plan])

  async function createOrder() {
    setBusy(true); setError('')
    try {
      const response = await fetch(`${API}/crypto/orders`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan, asset, contactChannel: channel,
          telegramUsername: channel === 'telegram' ? telegram.trim().replace(/^@/, '') : '',
          whatsappPhone: channel === 'whatsapp' ? phone.trim() : '',
          emailAddress: channel === 'email' ? email.trim().toLowerCase() : '',
        }),
        cache: 'no-store',
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.error || 'order_failed')
      setOrder(result.order)
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : ''
      const messages: Record<string, string> = {
        rate_limited: t.rateLimited,
        price_quote_unavailable: t.quoteUnavailable,
        wallet_not_configured: t.walletUnavailable,
        order_storage_unavailable: t.orderUnavailable,
        service_unavailable: t.orderUnavailable,
      }
      setError(messages[code] || t.error)
    } finally { setBusy(false) }
  }

  async function confirmPayment() {
    if (!order) return
    setBusy(true); setError('')
    try {
      const response = await fetch(`${API}/crypto/orders/${encodeURIComponent(order.id)}/confirm`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${order.receiptToken}` },
        cache: 'no-store',
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.error || 'confirm_failed')
      setOrder({ ...order, status: result.status })
    } catch { setError(t.error) } finally { setBusy(false) }
  }

  async function refreshOrder() {
    if (!order) return
    setBusy(true); setError('')
    try {
      const response = await fetch(`${API}/crypto/orders/${encodeURIComponent(order.id)}/status`, {
        headers: { Authorization: `Bearer ${order.receiptToken}` }, cache: 'no-store',
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error('status_failed')
      setOrder({ ...order, ...result.order, receiptToken: order.receiptToken })
    } catch { setError(t.error) } finally { setBusy(false) }
  }

  async function copyAddress() {
    if (!order) return
    try {
      await navigator.clipboard.writeText(order.walletAddress)
      setCopied(true)
    } catch { setError(t.error) }
  }

  const statusText = order?.status === 'active' ? t.active
    : order?.status === 'rejected' ? t.rejected
      : order?.status === 'expired' ? t.expired : t.pending
  const contactValid = channel === 'telegram'
    ? /^[A-Za-z0-9_]{5,32}$/.test(telegram.trim().replace(/^@/, ''))
    : channel === 'whatsapp'
      ? /^\+[1-9][0-9]{7,14}$/.test(phone.trim().replace(/[\s().-]/g, ''))
      : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())

  if (!mounted) return null

  return createPortal((
    <div className="vip-crypto-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
      <section className="vip-crypto-dialog" role="dialog" aria-modal="true" aria-labelledby="vip-crypto-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <button className="vip-crypto-close" type="button" onClick={onClose} aria-label={t.close}>×</button>
        <span className="vipx-eyebrow">BTTSPredict · {plan === 'gold' ? 'VIP Gold · $10' : 'VIP Diamond+ · $30'} · 30 days</span>
        <h2 id="vip-crypto-title">{t.title}</h2>
        <p>{t.intro}</p>
        {!order ? (
          <div className="vip-crypto-form">
            <strong>{t.delivery}</strong>
            <div className="vip-crypto-channels">
              <button type="button" className={channel === 'telegram' ? 'selected' : ''} aria-pressed={channel === 'telegram'} onClick={() => setChannel('telegram')}>
                <ContactMark channel="telegram" />
                <span>{t.telegram}</span>
              </button>
              <button type="button" className={channel === 'whatsapp' ? 'selected' : ''} aria-pressed={channel === 'whatsapp'} onClick={() => setChannel('whatsapp')}>
                <ContactMark channel="whatsapp" />
                <span>{t.whatsapp}</span>
              </button>
              <button type="button" className={channel === 'email' ? 'selected' : ''} aria-pressed={channel === 'email'} onClick={() => setChannel('email')}>
                <ContactMark channel="email" />
                <span>{t.email}</span>
              </button>
            </div>
            <label>{channel === 'telegram' ? t.telegram : channel === 'whatsapp' ? t.whatsapp : t.email}
              <input value={channel === 'telegram' ? telegram : channel === 'whatsapp' ? phone : email} onChange={event => channel === 'telegram' ? setTelegram(event.target.value) : channel === 'whatsapp' ? setPhone(event.target.value) : setEmail(event.target.value)} placeholder={channel === 'telegram' ? t.telegramHint : channel === 'whatsapp' ? t.whatsappHint : t.emailHint} autoComplete="off" inputMode={channel === 'whatsapp' ? 'tel' : channel === 'email' ? 'email' : 'text'} type={channel === 'email' ? 'email' : 'text'} />
            </label>
            <strong>{t.asset}</strong>
            <div className="vip-crypto-assets" role="group" aria-label={t.asset}>
              {ASSETS.map(item => <button key={item.id} type="button" className={`vip-crypto-asset${asset === item.id ? ' selected' : ''}`} aria-pressed={asset === item.id} onClick={() => setAsset(item.id)}>
                <CryptoMark asset={item.id} /><span>{t[item.label]}</span>
              </button>)}
            </div>
            <button type="button" disabled={busy || !contactValid} onClick={createOrder}>{busy ? t.creating : t.create}</button>
          </div>
        ) : (
          <div className="vip-crypto-order">
            <p><strong>{t.reference} :</strong> <code>{order.id}</code></p>
            <p><strong>{t.price} :</strong> {order.plan === 'gold' ? 'VIP Gold — $10' : 'VIP Diamond+ — $30'}</p>
            <p><strong>{t.network} :</strong> {order.network}</p>
            <p><strong>{t.amount} :</strong> <code>{order.amount} {order.asset === 'USDT_TRC20' ? 'USDT' : order.asset}</code></p>
            <p><strong>{t.wallet} :</strong></p>
            <div className="vip-crypto-address"><code>{order.walletAddress}</code><button type="button" onClick={copyAddress}>{copied ? t.copied : t.copy}</button></div>
            <p className="vip-crypto-warning">{t.warning}</p>
            <p><strong>{t.expiry} :</strong> {new Date(order.expiresAt * 1000).toLocaleString(lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar' : 'en-US')}</p>
            {order.status === 'awaiting_payment' && <button type="button" disabled={busy} onClick={confirmPayment}>{busy ? t.sending : t.sent}</button>}
            {order.status !== 'awaiting_payment' && <p className="vip-crypto-status" aria-live="polite">{statusText}</p>}
            {order.status === 'submitted' && <button type="button" disabled={busy} onClick={refreshOrder}>{busy ? t.sending : t.refresh}</button>}
            {order.status === 'active' && order.contactChannel === 'telegram' && order.inviteLink && <a className="vip-crypto-invite" href={order.inviteLink} target="_blank" rel="noreferrer"><ContactMark channel="telegram" />{t.telegramJoin}</a>}
            {order.status === 'active' && order.contactChannel === 'whatsapp' && order.whatsappChannelUrl && <a className="vip-crypto-invite" href={order.whatsappChannelUrl} target="_blank" rel="noreferrer"><ContactMark channel="whatsapp" />{t.whatsappJoin}</a>}
            {order.status === 'active' && order.paidUntil && <p>{t.expiry} : {new Date(order.paidUntil * 1000).toLocaleString(lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar' : 'en-US')}</p>}
            {order.status === 'expired' || order.status === 'rejected' ? <button type="button" onClick={() => setOrder(null)}>{t.startAgain}</button> : null}
          </div>
        )}
        {error && <p className="vip-crypto-error" role="alert">{error}</p>}
      </section>
    </div>
  ), document.body)
}
