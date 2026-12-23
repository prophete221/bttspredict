import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { frEnArAlternates } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Centre VIP — Intelligence match privée',
  description: 'Fiches VIP BTTS, Over 2.5 et score exact publiées avant le coup d’envoi, avec méthode documentée et accès vérifié.',
  alternates: { ...frEnArAlternates('/vip', 'fr'), languages: { ...frEnArAlternates('/vip', 'fr').languages, 'x-default': 'https://bttspredict.com/vip' } },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Centre VIP — Intelligence match privée | BTTSPredict',
    description: 'Fiches VIP BTTS, Over 2.5 et score exact publiées avant le coup d’envoi, avec méthode documentée et accès vérifié.',
    url: 'https://bttspredict.com/vip',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'BTTSPredict — Plateforme BTTS et Over 2,5' }],
  },
}

/* Anti-FOUC VIP (2026-12-21) — cause mesurée : 9 fichiers CSS externes
   (~1 009 Ko) + 15 JS (~860 Ko) + 6 polices préchargées avant le premier
   rendu correct sur mobile lent ; aucun style critique inline, fond par
   défaut du navigateur, et éléments qui apparaissent après hydratation.
   Correctif : CSS critique inline ci-dessous (peint juste dès le premier
   octet HTML, avant les chunks), thème Noël décidé par script pré-paint
   (aucun pop-in d'hydratation), disparition seule le 26 décembre 2026. */
const VIP_CRITICAL_CSS = `
html{background:#05090f}
body{background:#05090f;color:#f4f8fc;margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif}
a{color:inherit;text-decoration:none}
.fi-sidebar{display:none!important}
.vipx{background:linear-gradient(180deg,#08101a,#05090f 420px,#04070c);color:#f4f8fc;overflow-x:clip;min-height:100vh}
.vipx .vipx-shell{max-width:1080px;margin-inline:auto;padding-inline:16px}
.vip-plans{padding-top:16px;padding-bottom:8px}
.vip-plans__hero{position:relative;overflow:hidden;display:flex;align-items:center;gap:20px;padding:20px 22px;border-radius:16px;border:1px solid rgba(245,217,140,.24);background:radial-gradient(380px 200px at 92% -30%,rgba(245,217,140,.16),transparent 62%),linear-gradient(128deg,#0d1828,#0a1320 54%,#101c2e);box-shadow:0 14px 34px rgba(0,0,0,.4)}
.vip-plans__hero-copy{position:relative;z-index:1;flex:1 1 auto;min-width:0}
.vip-plans__hero .vipx-eyebrow{color:#f5d98c;font-size:.62rem;font-weight:850;letter-spacing:.15em;text-transform:uppercase}
.vip-plans__hero .vipx-eyebrow i{display:none}
.vip-plans__hero h1{margin:7px 0 6px;font-size:clamp(1.55rem,3.6vw,2.3rem);line-height:1.08;letter-spacing:-.035em;color:#f7fafc}
.vip-plans__subtitle{color:#c9d6e4;margin:0;font-size:.88rem;line-height:1.52}
.vip-plans__trust{display:flex;flex-wrap:wrap;gap:6px;margin-top:13px}
.vip-plans__trust span{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#0a141f;border:1px solid rgba(154,184,216,.2);color:#dbe7f2;font-size:.67rem;font-weight:700}
.vip-plans__trust svg{width:13px;height:13px;color:#f5d98c}
.vip-plans__hero-mark{position:relative;z-index:1;flex:0 0 auto;display:grid;justify-items:center;gap:7px;margin-inline-start:auto}
.vip-plans__hero-mark-ring{display:grid;place-items:center;width:78px;height:78px;border-radius:50%;border:1px solid rgba(245,217,140,.42);background:radial-gradient(circle at 34% 26%,#2a3a20,#16233a 46%,#0a1320 78%);color:#f5d98c}
.vip-plans__hero-mark-ring svg{width:38px;height:38px}
.vip-plans__hero-mark small{font-size:.56rem;font-weight:900;letter-spacing:.34em;color:#f5d98c}
.vip-plans__grid{display:grid;gap:13px;grid-template-columns:minmax(0,.92fr) minmax(0,1fr) minmax(0,1.08fr)}
html body .vipx .vip-plans__card{position:relative;display:flex;flex-direction:column;padding:17px;border-radius:20px!important;border:1px solid rgba(220,238,255,.17);background:linear-gradient(165deg,#16263c,#0d1828 46%,#0a1320)!important;color:#f4f8fc;overflow:hidden}
.vipx .vip-plans__card--diamond{order:1!important}.vipx .vip-plans__card--gold{order:2!important}.vipx .vip-plans__card--trial{order:3!important}
.vip-plans__popular{position:static!important;display:inline-flex;align-items:center;gap:5px;margin-inline-start:auto;padding:5px 11px;border-radius:999px;background:linear-gradient(110deg,#f5d98c,#e3b959)!important;color:#1a1405!important;font-size:.58rem;font-weight:900;letter-spacing:.1em;white-space:nowrap}
.vip-plans__card-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.vip-plans__identity{display:flex;align-items:center;gap:13px;margin-top:15px}
.vip-plans__emblem{flex:0 0 auto;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;position:relative}
.vip-plans__identity h3{margin:0;font-size:1.22rem;color:#fff}
.vip-plans__pitch{margin:3px 0 0;color:#c9d6e4;font-size:.8rem}
.vip-plans__price{display:flex;align-items:baseline;gap:8px;font-size:2.15rem;font-weight:880;color:#fff}
.vip-plans__features{list-style:none;display:grid;gap:7px;margin:0;padding:0}
.vip-plans__features li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid rgba(154,184,216,.12);background:#070d16;color:#dde8f3;font-size:.8rem}
.vip-plans__button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:47px;margin-top:12px;padding:10px 15px;border-radius:999px;border:1px solid rgba(245,217,140,.85);background:linear-gradient(110deg,#f5d98c,#e3b959);color:#1a1405;font-weight:880;cursor:pointer}
.vip-plans__button--outline{background:linear-gradient(150deg,#182a42,#101e31);border-color:rgba(169,205,240,.5);color:#eaf3fd}
.vip-plans__noel-garland{display:none;position:absolute;top:-2px;inset-inline:0;width:100%;height:15px;opacity:.38;pointer-events:none}
.vip-plans__noel-star{display:none}
html[data-vip-noel="1"] .vip-plans__noel-garland{display:block}
html[data-vip-noel="1"] .vip-plans__noel-star{display:block}
@media(max-width:980px){.vip-plans__grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.fi-navigation{display:none!important}.vipx .vipx-shell{padding-inline:12px}.vip-plans__grid{grid-template-columns:minmax(0,1fr)}.vip-plans__hero{display:block;padding:15px 15px 14px;border-radius:15px}.vip-plans__hero .vipx-eyebrow{max-width:calc(100% - 58px)}.vip-plans__hero h1{font-size:1.42rem;margin:6px 0 5px;max-width:calc(100% - 54px)}.vip-plans__subtitle{font-size:.79rem}.vip-plans__trust{margin-top:10px}.vip-plans__trust span{padding:4px 8px;font-size:.61rem;white-space:nowrap}.vip-plans__hero-mark{position:absolute;top:14px;inset-inline-end:14px;margin:0}.vip-plans__hero-mark-ring{width:46px;height:46px;border-radius:50%}.vip-plans__hero-mark-ring svg{width:24px;height:24px}.vip-plans__hero-mark small{display:none}.vip-plans__card{padding:13px}}
`

const VIP_NOEL_SCRIPT = `(function(){try{var n=new Date();var s=new Date(2026,11,21);var e=new Date(2026,11,26);if(n>=s&&n<e){document.documentElement.dataset.vipNoel='1';}}catch(_){}})();`

export default function VipLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: VIP_CRITICAL_CSS }} />
      <script dangerouslySetInnerHTML={{ __html: VIP_NOEL_SCRIPT }} />
      {children}
    </>
  )
}
