type IconName = 'ball' | 'target' | 'brain' | 'clipboard' | 'lock' | 'flag' | 'card' | 'goal' | 'money' | 'chart' | 'trend' | 'bandage' | 'warning' | 'check' | 'x' | 'crown' | 'spark' | 'live'

const paths: Record<IconName, React.ReactNode> = {
  ball: <><circle cx="12" cy="12" r="8.5"/><path d="m12 7.2 3.1 2.25-1.18 3.65h-3.84L8.9 9.45 12 7.2Z"/><path d="M12 3.5v3.7M20.1 9.4l-3.2.05M17.2 18.8l-3.28-5.7M6.8 18.8l3.28-5.7M3.9 9.4l3.2.05"/></>,
  target: <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none"/></>,
  brain: <><path d="M9.2 4.8a3.4 3.4 0 0 0-3.5 3.4c-1.7.7-2.5 2.2-2.2 4 .2 1.4 1.1 2.4 2.4 2.8.2 2 1.7 3.5 3.7 3.5.5 0 1-.1 1.4-.3V6.1c-.5-.8-1.1-1.3-1.8-1.3Z"/><path d="M14.8 4.8a3.4 3.4 0 0 1 3.5 3.4c1.7.7 2.5 2.2 2.2 4-.2 1.4-1.1 2.4-2.4 2.8-.2 2-1.7 3.5-3.7 3.5-.5 0-1-.1-1.4-.3V6.1c.5-.8 1.1-1.3 1.8-1.3Z"/></>,
  clipboard: <><rect x="6" y="4.5" width="12" height="16" rx="2"/><path d="M9 4.5h6M9.5 10h5M9.5 14h5M9.5 18h3"/></>,
  lock: <><rect x="5.5" y="10" width="13" height="10" rx="2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none"/></>,
  flag: <><path d="M6 21V4"/><path d="M6 5c3-1.6 5.5 1.4 9 0v7c-3.5 1.4-6-1.6-9 0"/></>,
  card: <><rect x="7" y="3.5" width="10" height="17" rx="1.6"/><path d="M10 7.5h4"/></>,
  goal: <><path d="M4 20V7l8-3 8 3v13"/><path d="M4 7h16M8 20v-7h8v7M8 13l4-3 4 3"/></>,
  money: <><rect x="3.5" y="6.5" width="17" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/></>,
  chart: <><path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/></>,
  trend: <><path d="m4 16 5-5 4 3 7-8"/><path d="M15 6h5v5"/></>,
  bandage: <><path d="m8.2 3.8 12 12a2.8 2.8 0 0 1-4 4l-12-12a2.8 2.8 0 0 1 4-4Z"/><path d="m9.5 9.5 5 5M12 10h.01M10 12h.01M14 12h.01M12 14h.01"/></>,
  warning: <><path d="M12 4 21 20H3L12 4Z"/><path d="M12 10v4.5M12 17.4h.01"/></>,
  check: <path d="m5 12.5 4.2 4.2L19 7"/>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  crown: <><path d="m4 8 4.2 3.2L12 5l3.8 6.2L20 8l-1.4 9H5.4L4 8Z"/><path d="M5.5 20h13"/></>,
  spark: <path d="M12 3.5 13.7 9l5.8 3-5.8 3L12 20.5 10.3 15l-5.8-3 5.8-3L12 3.5Z"/>,
  live: <><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/><path d="M6.8 6.8a7.4 7.4 0 0 0 0 10.4M17.2 6.8a7.4 7.4 0 0 1 0 10.4"/></>,
}

export default function PremiumIcon({ name, size = 15, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={`premium-icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ display: 'inline-block', flex: '0 0 auto', verticalAlign: '-0.14em', filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.38))' }}>
      <circle cx="12" cy="12" r="10.6" fill="currentColor" opacity="0.07" stroke="none" />
      <ellipse cx="8.6" cy="6.8" rx="4.6" ry="2.1" fill="#fff" opacity="0.13" stroke="none" transform="rotate(-24 8.6 6.8)" />
      {paths[name]}
    </svg>
  )
}

export function PremiumFlag({ locale, size = 18 }: { locale: 'fr' | 'en' | 'ar'; size?: number }) {
  const common = { width: size, height: Math.round(size * 0.72), viewBox: '0 0 24 17', 'aria-hidden': true, focusable: false, style: { display: 'inline-block', flex: '0 0 auto', borderRadius: 3, verticalAlign: '-0.08em' } } as const
  if (locale === 'fr') return <svg {...common}><rect width="8" height="17" fill="#23408e"/><rect x="8" width="8" height="17" fill="#f4f6f8"/><rect x="16" width="8" height="17" fill="#c8102e"/></svg>
  if (locale === 'en') return <svg {...common}><rect width="24" height="17" fill="#23408e"/><path d="M0 0l24 17M24 0L0 17" stroke="#fff" strokeWidth="3"/><path d="M0 0l24 17M24 0L0 17" stroke="#c8102e" strokeWidth="1.2"/><path d="M12 0v17M0 8.5h24" stroke="#fff" strokeWidth="5"/><path d="M12 0v17M0 8.5h24" stroke="#c8102e" strokeWidth="3"/></svg>
  return <svg {...common}><rect width="24" height="17" fill="#147a4d"/><path d="M5 6.2c3.2-1.5 6.8-1.5 10 0M6 10.8h11" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>
}
