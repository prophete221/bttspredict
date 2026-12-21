type IconProps = { className?: string; size?: number }

function Base({ className, size = 17, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.38))' }}>
      <circle cx="12" cy="12" r="10.6" fill="currentColor" opacity="0.07" stroke="none" />
      <ellipse cx="8.6" cy="6.8" rx="4.6" ry="2.1" fill="#fff" opacity="0.13" stroke="none" transform="rotate(-24 8.6 6.8)" />
      {children}
    </svg>
  )
}

export function CrownIcon(props: IconProps) {
  return <Base {...props}><path d="M4.2 17.2 3 7.8l5.1 3.4L12 5.7l3.9 5.5L21 7.8l-1.2 9.4H4.2Z" /><path d="M5 20h14" /><circle cx="12" cy="14.2" r="1" fill="currentColor" stroke="none" /></Base>
}

export function MedalIcon(props: IconProps) {
  return <Base {...props}><path d="m8.2 3.8 2 5.2M15.8 3.8l-2 5.2" /><circle cx="12" cy="14.6" r="5.2" /><path d="m9.7 14.7 1.6 1.6 3.2-3.4" /></Base>
}

export function GemIcon(props: IconProps) {
  return <Base {...props}><path d="M7.2 4.5h9.6L20 9l-8 10.5L4 9l3.2-4.5Z" /><path d="M4 9h16M9.2 4.5 12 9l2.8-4.5M12 9v10.5" /></Base>
}

export function BallIcon(props: IconProps) {
  return <Base {...props}><circle cx="12" cy="12" r="8.4" /><path d="m12 8.2 2.9 2.1-1.1 3.4h-3.6l-1.1-3.4L12 8.2Z" /><path d="M12 3.6v4.6M19.7 9.2l-4.8 1.1M16.8 18.5l-3-4.8M7.2 18.5l3-4.8M4.3 9.2l4.8 1.1" /></Base>
}

export function LockIcon(props: IconProps) {
  return <Base {...props}><rect x="5.2" y="10.2" width="13.6" height="9.3" rx="2.4" /><path d="M8.2 10.2V8a3.8 3.8 0 0 1 7.6 0v2.2" /><circle cx="12" cy="14.3" r="1.15" fill="currentColor" stroke="none" /><path d="M12 15.2v1.5" /></Base>
}

export function CalendarIcon(props: IconProps) {
  return <Base {...props}><rect x="4" y="5.4" width="16" height="14.6" rx="2.6" /><path d="M4 10h16M8.2 3.8v3.4M15.8 3.8v3.4" /><circle cx="8.4" cy="14" r=".75" fill="currentColor" stroke="none" /><circle cx="12" cy="14" r=".75" fill="currentColor" stroke="none" /><circle cx="15.6" cy="14" r=".75" fill="currentColor" stroke="none" /></Base>
}

export function MessageIcon(props: IconProps) {
  return <Base {...props}><path d="M5 5.2h14a1.8 1.8 0 0 1 1.8 1.8v8.2A1.8 1.8 0 0 1 19 17H9.2L4.6 20.4V7A1.8 1.8 0 0 1 5 5.2Z" /><path d="M8.2 10h7.6M8.2 13.2h4.8" /></Base>
}

export function CheckBadgeIcon(props: IconProps) {
  return <Base {...props}><circle cx="12" cy="12" r="8.4" /><path d="m8.4 12.3 2.4 2.4 4.9-5.2" /></Base>
}

export function AgentIcon(props: IconProps) {
  return <Base {...props}><rect x="5" y="8" width="14" height="10.5" rx="3" /><path d="M12 8V4.8M9.2 4.8h5.6" /><circle cx="9.4" cy="12.5" r=".9" fill="currentColor" stroke="none" /><circle cx="14.6" cy="12.5" r=".9" fill="currentColor" stroke="none" /><path d="M9.6 15.8h4.8" /></Base>
}

export function CompassIcon(props: IconProps) {
  return <Base {...props}><circle cx="12" cy="12" r="8.4" /><path d="m15.4 8.6-1.8 4.9-4.9 1.8 1.8-4.9 4.9-1.8Z" /><circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none" /></Base>
}

export function ShieldIcon(props: IconProps) {
  return <Base {...props}><path d="M12 3.8 19 6v5.4c0 4.4-2.8 7.3-7 8.8-4.2-1.5-7-4.4-7-8.8V6l7-2.2Z" /><path d="m9.2 12 1.9 1.9 3.8-4" /></Base>
}

export function InfoIcon(props: IconProps) {
  return <Base {...props}><circle cx="12" cy="12" r="8.4" /><path d="M12 10.8v5" /><circle cx="12" cy="7.7" r=".9" fill="currentColor" stroke="none" /></Base>
}

export type VipFeatureIconName = 'crown' | 'ball' | 'lock' | 'message' | 'check' | 'calendar' | 'agent' | 'compass' | 'shield'

export function VipFeatureIcon({ name, className }: { name: VipFeatureIconName; className?: string }) {
  const props = { className }
  if (name === 'crown') return <CrownIcon {...props} />
  if (name === 'ball') return <BallIcon {...props} />
  if (name === 'lock') return <LockIcon {...props} />
  if (name === 'message') return <MessageIcon {...props} />
  if (name === 'calendar') return <CalendarIcon {...props} />
  if (name === 'agent') return <AgentIcon {...props} />
  if (name === 'compass') return <CompassIcon {...props} />
  if (name === 'shield') return <ShieldIcon {...props} />
  return <CheckBadgeIcon {...props} />
}

/* ── Emblèmes réalistes des cartes formules (2026-12-21) ──────────────────
   Médaillons pleins à matière : dégradés, facettes, reflet haut-gauche,
   ombre portée fine. Aucun emoji, aucun caractère Unicode substitut. */

export function CompassEmblem({ size = 46 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))' }}>
      <defs>
        <radialGradient id="vip-compass-face" cx="34%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#dff1ff" /><stop offset="38%" stopColor="#8fc6ef" />
          <stop offset="78%" stopColor="#3e7fb8" /><stop offset="100%" stopColor="#24507c" />
        </radialGradient>
        <linearGradient id="vip-compass-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4fbff" /><stop offset="45%" stopColor="#9cc9ec" />
          <stop offset="100%" stopColor="#4a7ca6" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#vip-compass-rim)" />
      <circle cx="24" cy="24" r="17.6" fill="url(#vip-compass-face)" />
      <circle cx="24" cy="24" r="17.6" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6
        const long = i % 3 === 0
        const r1 = long ? 13.4 : 14.8
        const round3 = (value: number) => Math.round(value * 1000) / 1000
        return <line key={i} x1={round3(24 + r1 * Math.sin(a))} y1={round3(24 - r1 * Math.cos(a))} x2={round3(24 + 16.2 * Math.sin(a))} y2={round3(24 - 16.2 * Math.cos(a))} stroke="#eaf6ff" strokeWidth={long ? 1.7 : 1} strokeLinecap="round" opacity=".9" />
      })}
      <path d="M24 10.5 28.6 24 24 37.5 19.4 24Z" fill="#f7fbff" opacity=".95" />
      <path d="M24 10.5 28.6 24H24Z" fill="#e3b959" />
      <path d="M24 37.5 19.4 24H24Z" fill="#b9d9f2" />
      <circle cx="24" cy="24" r="3.1" fill="#12314f" stroke="#eaf6ff" strokeWidth="1.1" />
      <ellipse cx="17" cy="13.5" rx="8.5" ry="4" fill="#fff" opacity=".28" transform="rotate(-28 17 13.5)" />
    </svg>
  )
}

export function MedalEmblem({ size = 46 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))' }}>
      <defs>
        <radialGradient id="vip-medal-face" cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#fff6d8" /><stop offset="36%" stopColor="#f5d98c" />
          <stop offset="74%" stopColor="#dfa93e" /><stop offset="100%" stopColor="#a9781d" />
        </radialGradient>
        <linearGradient id="vip-medal-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2c5d8f" /><stop offset="50%" stopColor="#7fb6e4" /><stop offset="100%" stopColor="#2c5d8f" />
        </linearGradient>
      </defs>
      <path d="M15 3h8l4 13-6.5 3.4L14 8Z" fill="url(#vip-medal-ribbon)" />
      <path d="M33 3h-8l-4 13 6.5 3.4L34 8Z" fill="url(#vip-medal-ribbon)" opacity=".82" />
      <circle cx="24" cy="31" r="14.6" fill="url(#vip-medal-face)" stroke="#8a5f14" strokeWidth="1" />
      <circle cx="24" cy="31" r="11.4" fill="none" stroke="rgba(122,84,16,.55)" strokeWidth="1.2" strokeDasharray="2.4 2" />
      <path d="m24 23.4 2.35 4.9 5.35.7-3.9 3.75.97 5.3L24 35.45l-4.77 2.6.97-5.3-3.9-3.75 5.35-.7Z" fill="#fff3cf" stroke="#9a6d1c" strokeWidth=".9" strokeLinejoin="round" />
      <ellipse cx="17.5" cy="22.5" rx="7" ry="3.4" fill="#fff" opacity=".34" transform="rotate(-26 17.5 22.5)" />
    </svg>
  )
}

export function GemEmblem({ size = 46 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))' }}>
      <defs>
        <linearGradient id="vip-gem-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" /><stop offset="45%" stopColor="#d9d2ff" /><stop offset="100%" stopColor="#9d8fe8" />
        </linearGradient>
        <linearGradient id="vip-gem-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b7aef2" /><stop offset="100%" stopColor="#5f4fb8" />
        </linearGradient>
        <linearGradient id="vip-gem-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6e1ff" /><stop offset="100%" stopColor="#7d6cd6" />
        </linearGradient>
        <linearGradient id="vip-gem-center" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfc6ff" /><stop offset="100%" stopColor="#4c3fa3" />
        </linearGradient>
      </defs>
      <path d="M14 6h20l8 11H6Z" fill="url(#vip-gem-top)" stroke="rgba(255,255,255,.65)" strokeWidth=".8" strokeLinejoin="round" />
      <path d="M14 6l6 11H6Z" fill="#a99beb" opacity=".85" />
      <path d="M34 6l-6 11h14Z" fill="#cfc6ff" opacity=".9" />
      <path d="M20 6h8l0 11h-8Z" fill="#f2efff" />
      <path d="M6 17h14l4 25Z" fill="url(#vip-gem-left)" strokeLinejoin="round" />
      <path d="M42 17H28l-4 25Z" fill="url(#vip-gem-right)" strokeLinejoin="round" />
      <path d="M20 17h8l-4 25Z" fill="url(#vip-gem-center)" strokeLinejoin="round" />
      <path d="M6 17h36" stroke="rgba(255,255,255,.8)" strokeWidth="1" />
      <path d="m36.5 3.5.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z" fill="#fff" />
      <ellipse cx="16" cy="10.5" rx="6.5" ry="2.4" fill="#fff" opacity=".5" transform="rotate(-18 16 10.5)" />
    </svg>
  )
}
