'use client'

import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/i18n'

type Plan = 'gold' | 'diamond'
type Asset = 'USDT_TRC20' | 'TRX' | 'BTC' | 'SOL' | 'DOGE'
type Order = { id: string; receiptToken: string; asset: Asset; network: string; amount: string; walletAddress: string; expiresAt: number; status: string; paidUntil?: number | null; inviteLink?: string | null }

const API = 'https://bttspredict-vip-production-api.luxxdii.workers.dev'
const COPY: Record<Locale, Record<string, string>> = {
  fr: {
    title: 'Paiement VIP par crypto', intro: 'Choisis le réseau exact, crée ta facture, puis envoie le montant affiché.',
    telegram: 'Identifiant Telegram', telegramHint: 'Exemple : @utilisateur', asset: 'Actif et réseau',
    create: 'Créer la facture', creating: 'Création…', amount: 'Montant exact à envoyer',
    wallet: 'Adresse de réception', copy: 'Copier', copied: 'Copié', expiry: 'Facture valable jusqu’au',
    txid: 'Hash de transaction (TXID)', submit: 'Confirmer le paiement envoyé', submitting: 'Envoi…',
    warning: 'N’envoie que l’actif et le réseau sélectionnés. Un transfert sur un autre réseau peut être définitivement perdu.',
    usdtWarning: 'Envoyez uniquement de l’USDT sur le réseau TRON (TRC20) à cette adresse. Tout envoi depuis un autre réseau peut être définitivement perdu.',
    trxWarning: 'Envoyez uniquement du TRX sur le réseau TRON. N’envoyez pas de TRX depuis une autre blockchain.',
    btcWarning: 'Bitcoin mainnet uniquement. Les BTC wrapped ou bridgés sur un autre réseau ne sont pas acceptés.',
    usdt: 'USDT — TRC20 (TRON)', trx: 'TRX — TRON', btc: 'Bitcoin — BTC mainnet', sol: 'Solana — SOL mainnet', doge: 'Dogecoin — DOGE mainnet', sol: 'Solana — SOL mainnet', doge: 'Dogecoin — DOGE mainnet', sol: 'Solana — SOL mainnet', doge: 'Dogecoin — DOGE mainnet',
    pending: 'Paiement en attente de vérification. Ton accès n’est pas encore actif.',
    active: 'Paiement validé. Voici ton invitation VIP personnelle :', rejected: 'Paiement refusé. Contacte le support avec la référence de commande.',
    submitted: 'TXID reçu. Vérification en cours par l’administration.', expired: 'Facture ou abonnement expiré. Crée une nouvelle facture si tu souhaites continuer.', error: 'Impossible de traiter la demande. Réessaie.',
    refresh: 'Actualiser le statut', restart: 'Créer une nouvelle facture', close: 'Fermer', ref: 'Référence', manual: 'L’accès est activé après vérification du transfert sur la blockchain.',
  },
  en: {
    title: 'VIP crypto payment', intro: 'Choose the exact network, create your invoice, then send the displayed amount.',
    telegram: 'Telegram username', telegramHint: 'Example: @username', asset: 'Asset and network',
    create: 'Create invoice', creating: 'Creating…', amount: 'Exact amount to send',
    wallet: 'Receiving address', copy: 'Copy', copied: 'Copied', expiry: 'Invoice valid until',
    txid: 'Transaction hash (TXID)', submit: 'Confirm sent payment', submitting: 'Submitting…',
    warning: 'Send only the selected asset on the selected network. Transfers on another network may be permanently lost.',
    usdtWarning: 'Send USDT to this address on the TRON (TRC20) network only. Any transfer from another network may be permanently lost.',
    trxWarning: 'Send TRX on the TRON network only. Do not send TRX from another blockchain.',
    btcWarning: 'Bitcoin mainnet only. Wrapped or bridged BTC on another network is not accepted.',
    usdt: 'USDT — TRC20 (TRON)', trx: 'TRX — TRON', btc: 'Bitcoin — BTC mainnet',
    pending: 'Payment is awaiting verification. Your access is not active yet.',
    active: 'Payment approved. Your personal VIP invitation:', rejected: 'Payment rejected. Contact support with your order reference.',
    submitted: 'TXID received. The administrator is reviewing the transfer.', expired: 'Invoice or subscription expired. Create a new invoice to continue.', error: 'Could not process the request. Try again.',
    refresh: 'Refresh status', restart: 'Create a new invoice', close: 'Close', ref: 'Reference', manual: 'Access is activated only after the transfer is verified on the blockchain.',
  },
  ar: {
    title: 'الدفع عبر العملات الرقمية', intro: 'اختر الأصل والشبكة الصحيحة، ثم أنشئ الفاتورة وأرسل المبلغ المحدد.',
    telegram: 'اسم مستخدم تيليجرام', telegramHint: 'مثال: @username', asset: 'الأصل والشبكة',
    create: 'إنشاء الفاتورة', creating: 'جارٍ الإنشاء…', amount: 'المبلغ الدقيق للإرسال',
    wallet: 'عنوان الاستلام', copy: 'نسخ', copied: 'تم النسخ', expiry: 'تنتهي صلاحية الفاتورة في',
    txid: 'معرّف المعاملة (TXID)', submit: 'تأكيد إرسال الدفع', submitting: 'جارٍ الإرسال…',
    warning: 'أرسل الأصل المحدد على الشبكة المحددة فقط. قد تضيع التحويلات على شبكة أخرى نهائياً.',
    usdtWarning: 'أرسل USDT إلى هذا العنوان عبر شبكة TRON (TRC20) فقط. قد تضيع أي حوالة من شبكة أخرى نهائياً.',
    trxWarning: 'أرسل TRX عبر شبكة TRON فقط. لا ترسل TRX من سلسلة كتل أخرى.',
    btcWarning: 'شبكة Bitcoin mainnet فقط. لا يتم قبول BTC المغلف أو المنقول عبر شبكة أخرى.',
    usdt: 'USDT — TRC20 (TRON)', trx: 'TRX — TRON', btc: 'Bitcoin — BTC mainnet',
    pending: 'الدفع قيد التحقق. لم يتم تفعيل الوصول بعد.',
    active: 'تمت الموافقة على الدفع. رابط دعوة VIP الخاص بك:',
    rejected: 'تم رفض الدفع. تواصل مع الدعم باستخدام رقم الطلب.',
    submitted: 'تم استلام TXID. الإدارة تتحقق من التحويل.', expired: 'انتهت صلاحية الفاتورة أو الاشتراك. أنشئ فاتورة جديدة للمتابعة.', error: 'تعذرت معالجة الطلب. حاول مرة أخرى.',
    refresh: 'تحديث الحالة', restart: 'إنشاء فاتورة جديدة', close: 'إغلاق', ref: 'المرجع', manual: 'يتم تفعيل الوصول فقط بعد التحقق من التحويل على البلوكشين.',
  },
}

export default function VipCryptoCheckout({ lang, plan, onClose }: { lang: Locale; plan: Plan; onClose: () => void }) {
  const t = COPY[lang]
  const [asset, setAsset] = useState<Asset>('USDT_TRC20')
  const [telegram, setTelegram] = useState('')
  const [txid, setTxid] = useState('')
  const [order, setOrder] = useState<Order | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      const saved = window.sessionStorage.getItem(`bttspredict.vip.crypto.${plan}.v1`)
      return saved ? JSON.parse(saved) as Order : null
    } catch { return null }
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')

  useEffect(() => {
    try {
      const key = `bttspredict.vip.crypto.${plan}.v1`
      if (order) sessionStorage.setItem(key, JSON.stringify(order))
      else sessionStorage.removeItem(key)
    } catch { /* The order remains available in the current view. */ }
  }, [order, plan])

  async function createOrder() {
    setBusy(true); setError('')
    try {
      const response = await fetch(`${API}/crypto/orders`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, asset, telegramUsername: telegram.trim().replace(/^@/, '') }),
        cache: 'no-store',
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.error || 'order_failed')
      setOrder(result.order)
    } catch { setError(t.error) } finally { setBusy(false) }
  }

  async function submitTx() {
    if (!order) return
    setBusy(true); setError('')
    try {
      const response = await fetch(`${API}/crypto/orders/${encodeURIComponent(order.id)}/tx`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${order.receiptToken}` },
        body: JSON.stringify({ txid: txid.trim() }), cache: 'no-store',
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.error || 'tx_failed')
      setOrder({ ...order, status: result.status })
    } catch { setError(t.error) } finally { setBusy(false) }
  }

  async function refreshOrder() {
    if (!order) return
    setBusy(true); setError('')
    try {
      const response = await fetch(`${API}/crypto/orders/${encodeURIComponent(order.id)}/status`, { headers: { Authorization: `Bearer ${order.receiptToken}` }, cache: 'no-store' })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error('status_failed')
      setOrder({ ...order, ...result.order, receiptToken: order.receiptToken })
    } catch { setError(t.error) } finally { setBusy(false) }
  }

  async function copy(value: string, kind: string) {
    await navigator.clipboard.writeText(value)
    setCopied(kind)
  }

  const statusText = order?.status === 'active' ? t.active
    : order?.status === 'rejected' ? t.rejected
      : order?.status === 'submitted' ? t.submitted : order?.status === 'expired' ? t.expired : t.pending

  return (
    <div className="vip-crypto-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
      <section className="vip-crypto-dialog" role="dialog" aria-modal="true" aria-labelledby="vip-crypto-title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <button className="vip-crypto-close" type="button" onClick={onClose} aria-label={t.close}>×</button>
        <span className="vipx-eyebrow">BTTSPredict · {plan === 'gold' ? 'VIP Gold · $10' : 'VIP Diamond+ · $30'} · 30 days</span>
        <h2 id="vip-crypto-title">{t.title}</h2>
        <p>{t.intro}</p>
        {!order ? (
          <div className="vip-crypto-form">
            <label>{t.telegram}<input value={telegram} onChange={event => setTelegram(event.target.value)} placeholder={t.telegramHint} autoComplete="username" /></label>
            <label>{t.asset}</label>
            <div className="vip-crypto-assets" role="group" aria-label={t.asset}>
              {([{ id: 'USDT_TRC20', label: t.usdt, icon: 'tether', color: '26A17B' }, { id: 'TRX', label: t.trx, icon: 'tron', color: 'EF0027' }, { id: 'BTC', label: t.btc, icon: 'bitcoin', color: 'F7931A' }, { id: 'SOL', label: t.sol, icon: 'solana', color: '9945FF' }, { id: 'DOGE', label: t.doge, icon: 'dogecoin', color: 'C2A633' }] as const).map(item => <button key={item.id} type="button" className={`vip-crypto-asset${asset === item.id ? ' selected' : ''}`} aria-pressed={asset === item.id} onClick={() => setAsset(item.id)}><img src={`https://cdn.simpleicons.org/${item.icon}/${item.color}`} alt="" width="25" height="25" /><span>{item.label}</span></button>)}
            </div>
            {asset === 'USDT_TRC20' && <p className="vip-crypto-warning">{t.usdtWarning}</p>}
            {asset === 'TRX' && <p className="vip-crypto-warning">{t.trxWarning}</p>}
            {asset === 'BTC' && <p className="vip-crypto-warning">{t.btcWarning}</p>
            <button type="button" disabled={busy || telegram.trim().replace(/^@/, '').length < 5} onClick={createOrder}>{busy ? t.creating : t.create}</button>
          </div>
        ) : (
          <div className="vip-crypto-order">
            <p><strong>{t.ref} :</strong> {order.id}</p>
            <p><strong>{t.amount} :</strong> <code>{order.amount} {order.asset === 'USDT_TRC20' ? 'USDT' : order.asset}</code></p>
            <p><strong>{t.wallet} :</strong></p>
            <div className="vip-crypto-address"><code>{order.walletAddress}</code><button type="button" onClick={() => copy(order.walletAddress, 'wallet')}>{copied === 'wallet' ? t.copied : t.copy}</button></div>
            <p className="vip-crypto-warning">{t.warning}</p>
            <p><strong>{t.expiry} :</strong> {new Date(order.expiresAt * 1000).toLocaleString(lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar' : 'en-US')}</p>
            {order.status === 'awaiting_payment' && <>
              <label>{t.txid}<input value={txid} onChange={event => setTxid(event.target.value)} autoComplete="off" /></label>
              <button type="button" disabled={busy || txid.trim().length < 20} onClick={submitTx}>{busy ? t.submitting : t.submit}</button>
            </>}
            <p className="vip-crypto-status" aria-live="polite">{statusText}</p>
            <button type="button" disabled={busy} onClick={refreshOrder}>{t.refresh}</button>
            {order.status === 'active' && order.paidUntil && <p>{t.expiry} : {new Date(order.paidUntil * 1000).toLocaleString(lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar' : 'en-US')}</p>}
            {order.status === 'active' && order.inviteLink && <a className="vip-crypto-invite" href={order.inviteLink} target="_blank" rel="noreferrer">{order.inviteLink}</a>}
            {(order.status === 'expired' || order.status === 'rejected') && <button type="button" onClick={() => { setOrder(null); setTxid('') }}>{t.restart}</button>}
            <p className="vip-crypto-muted">{t.manual}</p>
          </div>
        )}
        {error && <p className="vip-crypto-error" role="alert">{error}</p>}
        <style jsx>{`
          .vip-crypto-backdrop{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.78);display:grid;place-items:center;padding:16px}
          .vip-crypto-dialog{position:relative;width:min(100%,560px);max-height:90vh;overflow:auto;background:#10151d;border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:26px;color:#f4f6fa;box-shadow:0 24px 80px #000}
          .vip-crypto-close{position:absolute;right:14px;top:10px;background:transparent;border:0;color:#fff;font-size:28px;cursor:pointer}
          .vip-crypto-dialog h2{font-size:1.55rem;font-weight:800;margin:12px 0 8px}.vip-crypto-dialog p{color:#b7c0ce;line-height:1.5}
          .vip-crypto-form,.vip-crypto-order{display:grid;gap:14px;margin-top:18px}.vip-crypto-form label,.vip-crypto-order label{display:grid;gap:7px;font-weight:700}
          .vip-crypto-form input,.vip-crypto-form select,.vip-crypto-order input{width:100%;padding:12px;border-radius:10px;background:#080d14;color:#fff;border:1px solid #394454}
          .vip-crypto-assets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.vip-crypto-asset{display:flex;align-items:center;gap:9px;text-align:left;padding:11px;border:1px solid #394454;border-radius:11px;background:#080d14;color:#f4f6fa;font-size:.85rem}.vip-crypto-asset img{flex:0 0 25px}.vip-crypto-asset.selected{border-color:#d7b75a;background:#282316;box-shadow:0 0 0 1px #d7b75a}
          .vip-crypto-form>button,.vip-crypto-order>button{padding:13px;border:0;border-radius:10px;background:#d7b75a;color:#111;font-weight:800;cursor:pointer}
          button:disabled{opacity:.5;cursor:not-allowed}.vip-crypto-warning{padding:12px;border-radius:10px;background:#3a2b16;color:#ffe0a0!important;font-size:.86rem}
          .vip-crypto-address{display:flex;gap:8px;align-items:center;background:#080d14;border:1px solid #394454;padding:10px;border-radius:10px;overflow-wrap:anywhere}
          .vip-crypto-address code{flex:1;overflow-wrap:anywhere;font-size:.8rem}.vip-crypto-address button{padding:8px;border:1px solid #566174;border-radius:8px;background:#202a38;color:white}
          .vip-crypto-status{padding:12px;background:#18283a;border-radius:10px;color:#d9e8ff!important}.vip-crypto-invite{overflow-wrap:anywhere;color:#e7c96c}
          .vip-crypto-muted,.vip-crypto-error{font-size:.85rem}.vip-crypto-error{color:#ff9b9b!important}
          @media(max-width:480px){.vip-crypto-dialog{padding:22px 16px}.vip-crypto-address{align-items:stretch;flex-direction:column}}
        `}</style>
      </section>
    </div>
  )
}
