/**
 * Rendu CI des maquettes Concept C.
 * Bundle avec esbuild puis exécution node : produit 3 pages HTML autonomes
 * (fr / ar / all) à partir du composant RÉEL de la branche
 * (src/components/design/ConceptC) — le même que celui rendu par le site.
 * Sortie : docs/design-proposals/concept-c/ci/.out/{fr,ar,all}.html
 *
 * ⚠️ Données 100 % fictives (équipes, probabilités, cotes inventées).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import {
  PredictionCardCompact,
  type ConceptCLabels,
  type ConceptCPrediction,
} from "../../../../src/components/design/ConceptC/PredictionCardCompact";

/* Compatible bundle CJS (esbuild, __dirname = ci/.out) et ESM (ci/) : */
const RAW = typeof __dirname !== "undefined" ? __dirname : dirname(fileURLToPath(import.meta.url));
const HERE = basename(RAW) === ".out" ? dirname(RAW) : RAW;
const OUT = resolve(HERE, ".out");

/* ── Données de démonstration FICTIVES (variantes FR) ── */
const demoCards: ConceptCPrediction[] = [
  {
    id: "014",
    league: "Premier League",
    kickoff: "Sam 14.12 · 18:30",
    status: "upcoming",
    home: "Arsenal",
    away: "Chelsea",
    homeLogo: { initials: "ARS", from: "#E0313A", to: "#8C1F27" },
    awayLogo: { initials: "CHE", from: "#2563EB", to: "#1E40AF" },
    markets: [
      { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 68, probOther: 32 },
      { id: "over", name: "🎯 Over 2.5", pick: "oui", prob: 71, probOther: 29 },
    ],
    oddsLabel: "💰 Cotes · Pinnacle",
    oddsUpdatedAt: "MAJ 18:02",
    odds: [
      { label: "BTTS Oui", value: "1.85" },
      { label: "Over 2.5 Oui", value: "2.10", hot: true },
    ],
    chips: ["+1.5 buts", "Corners 9.5", "Cartons 4.5", "Score exact"],
    matchUrl: "/match/demo-arsenal-chelsea",
    analysisUrl: "/match/demo-arsenal-chelsea#analyse",
  },
  {
    id: "015",
    league: "Liga",
    kickoff: "Sam 14.12 · 21:00",
    status: "upcoming",
    home: "Barcelone",
    away: "Séville",
    homeLogo: { initials: "BAR", from: "#A50044", to: "#004D98" },
    awayLogo: { initials: "SEV", from: "#D81920", to: "#7A1015" },
    markets: [
      { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 62, probOther: 38 },
      { id: "over", name: "🎯 Over 2.5", pick: "oui", prob: 66, probOther: 34 },
    ],
    oddsLabel: "💰 Cotes · Bet365",
    oddsUpdatedAt: "MAJ 17:45",
    vipLocked: true,
    unlockUrl: "/vip",
    odds: [
      { label: "BTTS Oui", value: "1.90" },
      { label: "Over 2.5 Oui", value: "1.75" },
    ],
    chips: ["2e leg Cubo", "Sans faute"],
  },
  {
    id: "016",
    league: "Bundesliga",
    kickoff: "Sam 14.12 · 15:30",
    status: "live",
    minute: "67'",
    home: "Bayern",
    away: "Dortmund",
    homeLogo: { initials: "FCB", from: "#DC052D", to: "#A30F22" },
    awayLogo: { initials: "BVB", from: "#FDE100", to: "#C9B800", light: true },
    homeScore: 2,
    awayScore: 1,
    markets: [
      { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 78, probOther: 22 },
      { id: "over", name: "🎯 Over 3.5", pick: "oui", prob: 74, probOther: 26 },
    ],
    oddsLabel: "💰 Cotes · Live",
    oddsUpdatedAt: "MAJ 67'",
    odds: [
      { label: "BTTS Oui", value: "1.45" },
      { label: "Over 3.5 Oui", value: "1.62", hot: true },
    ],
    chips: ["Der Klassiker", "3 buts"],
  },
  {
    id: "017",
    league: "Ligue 1",
    kickoff: "Dim 15.12 · 20:45",
    status: "finished",
    home: "Marseille",
    away: "Lyon",
    homeLogo: { initials: "OM", from: "#2FAEE0", to: "#1D7FA8" },
    awayLogo: { initials: "OL", from: "#1B1F45", to: "#DA001A" },
    homeScore: 2,
    awayScore: 1,
    markets: [],
    results: [
      { name: "🎯 BTTS", ok: true, note: "✅ Oui · 2 équipes ont marqué" },
      { name: "🎯 Over 2.5", ok: true, note: "✅ Oui · 3 buts" },
      { name: "🎯 1X2 Marseille", ok: false, note: "❌ Non · match nul prévu" },
    ],
    verdict: { label: "2 gagnés sur 3", note: "Bilan du modèle sur ce match (données fictives)" },
  },
  {
    id: "018",
    league: "Serie A",
    kickoff: "Dim 15.12 · 17:00",
    status: "upcoming",
    home: "Inter",
    away: "Milan",
    homeLogo: { initials: "INT", from: "#0B1560", to: "#060D33" },
    awayLogo: { initials: "MIL", from: "#FB090B", to: "#B00505" },
    markets: [
      { id: "btts", name: "🎯 BTTS", pick: "non", prob: 55, probOther: 45 },
      { id: "over", name: "🎯 Over 2.5", pick: "oui", prob: 61, probOther: 39 },
    ],
    oddsLabel: "💰 Cotes · Pinnacle",
    oddsUpdatedAt: "MAJ 16:20",
    oddsSources: [
      { book: "Pinnacle", value: "1.92", best: true },
      { book: "Bet365", value: "1.88" },
      { book: "1xBet", value: "1.86" },
    ],
    oddsSourcesNote: "Comparées il y a 12 min · marges incluses",
    oddsBestLabel: "Meilleure cote ⭐",
    oddsBestTiles: [{ label: "BTTS Non", value: "1.92" }],
    topPick: true,
    stats: ["xG 2.1 · 1.4", "Poss. 58%"],
    confidenceLabel: "Confiance modèle",
    confidenceValue: "84%",
    matchUrl: "/match/demo-inter-milan",
    analysisUrl: "/match/demo-inter-milan#analyse",
  },
  {
    id: "019",
    league: "Premier League",
    kickoff: "Dim 15.12 · 14:00",
    status: "upcoming",
    home: "Liverpool",
    away: "Everton",
    homeLogo: { initials: "LFC", from: "#C8102E", to: "#8A0B20" },
    awayLogo: { initials: "EVE", from: "#003399", to: "#00215E" },
    markets: [],
    vipUnlocked: true,
    odds: [
      { label: "BTTS Oui", value: "1.70" },
      { label: "Over 2.5 Oui", value: "1.66", hot: true },
    ],
    oddsLabel: "💰 Cotes · VIP",
    oddsUpdatedAt: "MAJ 15:58",
    chips: ["Derby", "Forme 4/5"],
    matchUrl: "/match/demo-liverpool-everton",
    analysisUrl: "/match/demo-liverpool-everton#analyse-vip",
  },
  {
    id: "020",
    league: "Eredivisie",
    kickoff: "Dim 15.12 · 12:15",
    status: "upcoming",
    home: "Ajax",
    away: "PSV",
    markets: [],
    odds: undefined,
    /* Aucune URL fournie → actions explicitement indisponibles. */
  },
];

/* ── Libellés AR (RTL) — démo i18n ── */
const AR_LABELS = {
  analyse: "🧠 التحليل",
  analyseVip: "🧠 تحليل VIP المفصل",
  matchSheet: "📋 بطاقة المباراة",
  unlock: "فتح",
  unavailable: "الإجراء غير متوفر — لم يتم تكوين الرابط",
  noMarkets: "الأسواق قيد الإعداد — لا توجد بيانات متاحة",
  vipLockedOdds: "💎 نسب محفوظة لأعضاء VIP 🔒",
  vipBadge: "💎 VIP 🔒",
  vipUnlockedBadge: "💎 VIP · مفتوح",
  topPickBadge: "🔥 اختيار مميز",
  soon: "قادمة",
  live: "⚡ مباشر",
  done: "🏁 انتهت",
  yes: "نعم",
  no: "لا",
};

const demoCardsAr: { data: ConceptCPrediction; labels: Partial<ConceptCLabels> }[] = [
  {
    data: {
      id: "014",
      league: "الدوري الإنجليزي",
      kickoff: "السبت 14.12 · 18:30",
      status: "upcoming",
      home: "أرسنال",
      away: "تشيلسي",
      homeLogo: { initials: "ARS", from: "#E0313A", to: "#8C1F27" },
      awayLogo: { initials: "CHE", from: "#2563EB", to: "#1E40AF" },
      markets: [
        { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 68, probOther: 32, otherLabel: "لا" },
        { id: "over", name: "🎯 Over 2.5", pick: "oui", prob: 71, probOther: 29, otherLabel: "لا" },
      ],
      oddsLabel: "💰 النسب · Pinnacle",
      oddsUpdatedAt: "تحديث 18:02",
      odds: [
        { label: "BTTS نعم", value: "1.85" },
        { label: "Over 2.5 نعم", value: "2.10", hot: true },
      ],
      chips: ["+1.5 أهداف", "ركنيات 9.5"],
      matchUrl: "/match/demo-arsenal-chelsea",
      analysisUrl: "/match/demo-arsenal-chelsea#analyse",
    },
    labels: AR_LABELS,
  },
  {
    data: {
      id: "015",
      league: "الدوري الإسباني",
      kickoff: "السبت 14.12 · 21:00",
      status: "upcoming",
      home: "برشلونة",
      away: "إشبيلية",
      homeLogo: { initials: "BAR", from: "#A50044", to: "#004D98" },
      awayLogo: { initials: "SEV", from: "#D81920", to: "#7A1015" },
      markets: [
        { id: "btts", name: "🎯 BTTS", pick: "oui", prob: 62, probOther: 38, otherLabel: "لا" },
      ],
      oddsLabel: "💰 النسب · Bet365",
      oddsUpdatedAt: "تحديث 17:45",
      vipLocked: true,
      unlockUrl: "/vip",
      odds: [
        { label: "BTTS نعم", value: "1.90" },
        { label: "Over 2.5 نعم", value: "1.75" },
      ],
      chips: ["دوري الأبطال"],
    },
    labels: AR_LABELS,
  },
  {
    data: {
      id: "017",
      league: "الدوري الفرنسي",
      kickoff: "الأحد 15.12 · 20:45",
      status: "finished",
      home: "مارسيليا",
      away: "ليون",
      homeLogo: { initials: "OM", from: "#2FAEE0", to: "#1D7FA8" },
      awayLogo: { initials: "OL", from: "#1B1F45", to: "#DA001A" },
      homeScore: 2,
      awayScore: 1,
      markets: [],
      results: [
        { name: "🎯 BTTS", ok: true, note: "✅ نعم · سجلت كل الفريقين" },
        { name: "🎯 Over 2.5", ok: true, note: "✅ نعم · 3 أهداف" },
      ],
      verdict: { label: "2 من 3 ربحت", note: "حصيلة النموذج (بيانات وهمية)" },
    },
    labels: AR_LABELS,
  },
];

const BANNER =
  "⚠️ PROTOTYPE DESIGN — toutes les données affichées (équipes, probabilités, cotes) sont FICTIVES.";

const css = readFileSync(
  resolve(HERE, "../../../../src/components/design/ConceptC/concept-c.css"),
  "utf8"
);

const demoCss = `
html,body{margin:0;padding:0;background:#0a111a;color:#f1efe8;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Arabic",Arial,sans-serif}
.demo-wrap{max-width:1240px;margin:0 auto;padding:28px 20px 48px}
.demo-banner{display:flex;align-items:center;gap:10px;background:rgba(255,184,107,.1);border:1px dashed rgba(255,184,107,.5);color:#ffb86b;border-radius:10px;padding:10px 16px;font-size:13px;font-weight:700;margin-bottom:22px}
.demo-h1{font-size:20px;font-weight:800;letter-spacing:-.02em;margin:26px 0 12px;color:#f1efe8}
.demo-note{font-size:12px;color:#aeb7bb;margin:0 0 16px}
.demo-section-rtl{border-top:1px solid rgba(219,230,234,.13);margin-top:40px;padding-top:8px}
`;

function page(title, inner, lang = "fr") {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>${css}${demoCss}</style>
</head>
<body>${renderToStaticMarkup(inner)}</body>
</html>`;
}

function frSection() {
  return (
    <section>
      <h1 className="demo-h1">Concept C — PredictionCardCompact · variantes (FR)</h1>
      <p className="demo-note">
        1 · standard à venir — 2 · VIP verrouillé — 3 · LIVE — 4 · terminé — 5 · top pick +
        comparateur — 6 · VIP débloqué — 7 · actions sans URL (indisponibles).
      </p>
      {demoCards.map((d) => (
        <PredictionCardCompact key={d.id} data={d} />
      ))}
    </section>
  );
}

function arSection() {
  return (
    <section className="demo-section-rtl" dir="rtl" lang="ar">
      <h1 className="demo-h1">المفهوم C — عرض RTL بالعربية (données fictives)</h1>
      <p className="demo-note">
        نفس البطاقات مع dir=&quot;rtl&quot; — الخصائص المنطقية تعكس الحدود والمحاذاة تلقائيًا.
      </p>
      {demoCardsAr.map(({ data, labels }) => (
        <PredictionCardCompact key={data.id} data={data} labels={labels} />
      ))}
    </section>
  );
}

function wrap(children) {
  return (
    <div className="demo-wrap">
      <div className="demo-banner">{BANNER}</div>
      {children}
    </div>
  );
}

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "fr.html"), page("Concept C — variantes (FR)", wrap(frSection())));
writeFileSync(join(OUT, "ar.html"), page("Concept C — RTL arabe", wrap(arSection()), "ar"));
writeFileSync(
  join(OUT, "all.html"),
  page(
    "Concept C — maquette PredictionCardCompact (données fictives)",
    wrap(
      <>
        {frSection()}
        {arSection()}
      </>
    )
  )
);
console.log("HTML générés dans", OUT);
