'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import type { Locale } from '@/lib/i18n'

type Plan = 'gold' | 'diamond'
type Asset = 'USDT_TRC20' | 'TRX' | 'BTC' | 'SOL' | 'DOGE'
type Channel = 'telegram' | 'whatsapp'
type Order = {
  id: string; receiptToken: string; plan: Plan; asset: Asset; network: string; amount: string
  walletAddress: string; expiresAt: number; status: string; contactChannel: Channel
  telegramUsername?: string | null; whatsappPhone?: string | null
  paidUntil?: number | null; inviteLink?: string | null; whatsappChannelUrl?: string | null
}

const API = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'
const COPY: Record<Locale, Record<string, string>> = {
  fr: {
    title: 'Abonnement VIP', intro: 'Choisis où recevoir tes pronostics, puis ta cryptomonnaie.',
    delivery: 'Où souhaites-tu recevoir tes pronostics VIP ?', telegram: 'Telegram', whatsapp: 'WhatsApp',
    telegramHint: 'Ton nom Telegram, par exemple @utilisateur', whatsappHint: 'Numéro avec indicatif pays, par exemple +221771234567',
    asset: 'Choisis ta cryptomonnaie', create: 'Continuer', creating: 'Préparation…',
    amount: 'Montant exact', wallet: 'Adresse de paiement', copy: 'Copier', copied: 'Copié !',
    expiry: 'Adresse réservée jusqu’au', warning: 'Vérifie bien la cryptomonnaie et le réseau avant d’envoyer. Un transfert sur le mauvais réseau peut être perdu.',
    sent: 'J’ai effectué le paiement', sending: 'Confirmation…', pending: 'Merci ! Ta demande a bien été reçue. Tu recevras une confirmation dès que ton accès sera prêt.',
    active: 'Ton abonnement VIP est actif.', rejected: 'La demande n’a pas pu être acceptée. Contacte le support avec ta référence.',
    expired: 'Cette demande a expiré. Tu peux recommencer.', refresh: 'Actualiser', reference: 'Référence',
    telegramJoin: 'Rejoindre le canal Telegram', whatsappJoin: 'Rejoindre le canal WhatsApp',
    error: 'Impossible de traiter la demande. Réessaie.', close: 'Fermer', startAgain: 'Recommencer',
    usdt: 'USDT · TRON (TRC20)', trx: 'TRX · TRON', btc: 'Bitcoin · BTC', sol: 'Solana · SOL', doge: 'Dogecoin · DOGE',
    network: 'Réseau', price: 'Forfait',
  },
  en: {
    title: 'VIP subscription', intro: 'Choose where you want to receive your VIP picks, then select your cryptocurrency.',
    delivery: 'Where would you like to receive your VIP picks?', telegram: 'Telegram', whatsapp: 'WhatsApp',
    telegramHint: 'Your Telegram username, e.g. @username', whatsappHint: 'Phone with country code, e.g. +221771234567',
    asset: 'Choose your cryptocurrency', create: 'Continue', creating: 'Preparing…',
    amount: 'Exact amount', wallet: 'Payment address', copy: 'Copy', copied: 'Copied!',
    expiry: 'Address reserved until', warning: 'Check the cryptocurrency and network before sending. A transfer on the wrong network may be lost.',
    sent: 'I have made the payment', sending: 'Confirming…', pending: 'Thank you! Your request has been received. You will get a confirmation when your access is ready.',
    active: 'Your VIP subscription is active.', rejected: 'The request could not be approved. Contact support with your reference.',
    expired: 'This request has expired. You can start again.', refresh: 'Refresh', reference: 'Reference',
    telegramJoin: 'Join the Telegram channel', whatsappJoin: 'Join the WhatsApp channel',
    error: 'Could not process your request. Please try again.', close: 'Close', startAgain: 'Start again',
    usdt: 'USDT · TRON (TRC20)', trx: 'TRX · TRON', btc: 'Bitcoin · BTC', sol: 'Solana · SOL', doge: 'Dogecoin · DOGE',
    network: 'Network', price: 'Plan',
  },
  ar: {
    title: 'اشتراك VIP', intro: 'اختر أين تريد استلام توقعات VIP ثم اختر العملة الرقمية.',
    delivery: 'أين تريد استلام توقعات VIP؟', telegram: 'تيليجرام', whatsapp: 'واتساب',
    telegramHint: 'اسم المستخدم في تيليجرام، مثال @username', whatsappHint: 'رقم الهاتف مع رمز الدولة، مثال +221771234567',
    asset: 'اختر العملة الرقمية', create: 'متابعة', creating: 'جارٍ التجهيز…',
    amount: 'المبلغ المحدد', wallet: 'عنوان الدفع', copy: 'نسخ', copied: 'تم النسخ!',
    expiry: 'العنوان صالح حتى', warning: 'تحقق من العملة والشبكة قبل الإرسال. قد تضيع الحوالة إذا استخدمت شبكة خاطئة.',
    sent: 'لقد أتممت الدفع', sending: 'جارٍ التأكيد…', pending: 'شكراً! تم استلام طلبك. ستتلقى تأكيداً عندما يصبح وصولك جاهزاً.',
    active: 'اشتراك VIP الخاص بك نشط.', rejected: 'تعذرت الموافقة على الطلب. تواصل مع الدعم باستخدام رقم الطلب.',
    expired: 'انتهت صلاحية هذا الطلب. يمكنك البدء من جديد.', refresh: 'تحديث', reference: 'رقم الطلب',
    telegramJoin: 'الانضمام إلى قناة تيليجرام', whatsappJoin: 'الانضمام إلى قناة واتساب',
    error: 'تعذرت معالجة طلبك. حاول مرة أخرى.', close: 'إغلاق', startAgain: 'ابدأ من جديد',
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

export default function VipCryptoCheckout({ lang, plan, onClose }: { lang: Locale; plan: Plan; onClose: () => void }) {
  const t = COPY[lang]
  const [asset, setAsset] = useState<Asset>('USDT_TRC20')
  const [channel, setChannel] = useState<Channel>('telegram')
  const [telegram, setTelegram] = useState('')
  const [phone, setPhone] = useState('')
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
        }),
        cache: 'no-store',
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.error || 'order_failed')
      setOrder(result.order)
    } catch { setError(t.error) } finally { setBusy(false) }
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
    : /^\+[1-9][0-9]{7,14}$/.test(phone.trim().replace(/[\s().-]/g, ''))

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
                <img src="https://cdn.simpleicons.org/telegram/26A5E4" alt="" width="34" height="34" />
                <span>{t.telegram}</span>
              </button>
              <button type="button" className={channel === 'whatsapp' ? 'selected' : ''} aria-pressed={channel === 'whatsapp'} onClick={() => setChannel('whatsapp')}>
                <img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="" width="34" height="34" />
                <span>{t.whatsapp}</span>
              </button>
            </div>
            <label>{channel === 'telegram' ? t.telegram : t.whatsapp}
              <input value={channel === 'telegram' ? telegram : phone} onChange={event => channel === 'telegram' ? setTelegram(event.target.value) : setPhone(event.target.value)} placeholder={channel === 'telegram' ? t.telegramHint : t.whatsappHint} autoComplete="off" inputMode={channel === 'whatsapp' ? 'tel' : 'text'} />
            </label>
            <strong>{t.asset}</strong>
            <div className="vip-crypto-assets" role="group" aria-label={t.asset}>
              {ASSETS.map(item => <button key={item.id} type="button" className={`vip-crypto-asset${asset === item.id ? ' selected' : ''}`} aria-pressed={asset === item.id} onClick={() => setAsset(item.id)}>
                <img src={`https://cdn.simpleicons.org/${item.icon}/${item.color}`} alt="" width="25" height="25" /><span>{t[item.label]}</span>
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
            {order.status === 'active' && order.contactChannel === 'telegram' && order.inviteLink && <a className="vip-crypto-invite" href={order.inviteLink} target="_blank" rel="noreferrer"><img src="https://cdn.simpleicons.org/telegram/26A5E4" alt="" width="20" height="20" />{t.telegramJoin}</a>}
            {order.status === 'active' && order.contactChannel === 'whatsapp' && order.whatsappChannelUrl && <a className="vip-crypto-invite" href={order.whatsappChannelUrl} target="_blank" rel="noreferrer"><img src="https://cdn.simpleicons.org/whatsapp/25D366" alt="" width="20" height="20" />{t.whatsappJoin}</a>}
            {order.status === 'active' && order.paidUntil && <p>{t.expiry} : {new Date(order.paidUntil * 1000).toLocaleString(lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar' : 'en-US')}</p>}
            {order.status === 'expired' || order.status === 'rejected' ? <button type="button" onClick={() => setOrder(null)}>{t.startAgain}</button> : null}
          </div>
        )}
        {error && <p className="vip-crypto-error" role="alert">{error}</p>}
        <style jsx>{`
          .vip-crypto-backdrop{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.82);display:grid;place-items:center;padding:16px;isolation:isolate}
          .vip-crypto-dialog{position:relative;align-self:center;justify-self:center;width:min(100%,560px);max-height:min(90dvh,820px);overflow:auto;background:#10151d;border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:26px;color:#f4f6fa;box-shadow:0 24px 80px #000}
          .vip-crypto-close{position:absolute;right:14px;top:10px;background:transparent;border:0;color:#fff;font-size:28px;cursor:pointer}
          .vip-crypto-dialog h2{font-size:1.55rem;font-weight:800;margin:12px 0 8px}.vip-crypto-dialog p{color:#b7c0ce;line-height:1.5}
          .vip-crypto-form,.vip-crypto-order{display:grid;gap:14px;margin-top:18px}.vip-crypto-form label{display:grid;gap:7px;font-weight:700}
          .vip-crypto-form input{width:100%;padding:12px;border-radius:10px;background:#080d14;color:#fff;border:1px solid #394454}
          .vip-crypto-channels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
          .vip-crypto-channels button{display:flex;align-items:center;justify-content:center;gap:10px;padding:14px;border:1px solid #394454;border-radius:12px;background:#080d14;color:#fff;font-weight:800}
          .vip-crypto-channels button.selected{border-color:#d7b75a;background:#282316;box-shadow:0 0 0 1px #d7b75a}
          .vip-crypto-assets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
          .vip-crypto-asset{display:flex;align-items:center;gap:9px;text-align:left;padding:11px;border:1px solid #394454;border-radius:11px;background:#080d14;color:#f4f6fa;font-size:.85rem}
          .vip-crypto-asset.selected{border-color:#d7b75a;background:#282316;box-shadow:0 0 0 1px #d7b75a}
          .vip-crypto-form>button,.vip-crypto-order>button{padding:13px;border:0;border-radius:10px;background:#d7b75a;color:#111;font-weight:800;cursor:pointer}
          button:disabled{opacity:.5;cursor:not-allowed}.vip-crypto-warning{padding:12px;border-radius:10px;background:#3a2b16;color:#ffe0a0!important;font-size:.86rem}
          .vip-crypto-address{display:flex;gap:8px;align-items:center;background:#080d14;border:1px solid #394454;padding:10px;border-radius:10px;overflow-wrap:anywhere}
          .vip-crypto-address code{flex:1;overflow-wrap:anywhere;font-size:.8rem}.vip-crypto-address button{padding:8px;border:1px solid #566174;border-radius:8px;background:#202a38;color:white}
          .vip-crypto-status{padding:12px;background:#18283a;border-radius:10px;color:#d9e8ff!important}.vip-crypto-invite{display:flex;align-items:center;justify-content:center;gap:9px;padding:13px;border-radius:10px;background:#202a38;color:#fff;font-weight:800}
          .vip-crypto-error{font-size:.85rem;color:#ff9b9b!important}
          @media(max-width:480px){.vip-crypto-dialog{padding:22px 16px}.vip-crypto-address{align-items:stretch;flex-direction:column}}
        `}</style>
      </section>
    </div>
  ), document.body)
}
