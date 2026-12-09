// Task 6 - Collecte SERP via API recherche web (WebSearch / z-ai-web-dev-sdk `web_search`)
// Exécute UN lot de 5 requêtes max. Usage: node run-batch.mjs <batchNo 1..6>
// Écriture UNIQUEMENT dans /home/z/my-project/work/bttspredict-audit/audit-concurrents/google-serp/raw-api/
import ZAI from '/home/z/.bun/install/global/node_modules/z-ai-web-dev-sdk/dist/index.js';
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/home/z/my-project/work/bttspredict-audit/audit-concurrents/google-serp/raw-api';

const QUERIES = [
  // FR (12)
  { q: 'code promo 1xbet', l: 'FR' },
  { q: 'code promo melbet', l: 'FR' },
  { q: 'code promo linebet', l: 'FR' },
  { q: 'code promo 888starz', l: 'FR' },
  { q: 'bonus 1xbet', l: 'FR' },
  { q: 'bonus melbet', l: 'FR' },
  { q: 'bonus linebet', l: 'FR' },
  { q: 'bonus 888starz', l: 'FR' },
  { q: 'code promo 1xbet Sénégal', l: 'FR' },
  { q: 'code promo linebet Sénégal', l: 'FR' },
  { q: "code promo 888starz Côte d'Ivoire", l: 'FR' },
  { q: 'bonus de bienvenue', l: 'FR' },
  // EN (8)
  { q: '1xbet promo code', l: 'EN' },
  { q: 'melbet promo code', l: 'EN' },
  { q: 'linebet promo code', l: 'EN' },
  { q: '888starz promo code', l: 'EN' },
  { q: '1xbet welcome bonus', l: 'EN' },
  { q: 'melbet welcome bonus', l: 'EN' },
  { q: 'linebet registration code', l: 'EN' },
  { q: '888starz bonus code', l: 'EN' },
  // AR (6)
  { q: 'برومو كود melbet', l: 'AR' },
  { q: 'رمز ترويجي melbet', l: 'AR' },
  { q: 'أفضل برومو كود melbet', l: 'AR' },
  { q: 'برومو كود 888starz', l: 'AR' },
  { q: 'رمز ترويجي 1xbet', l: 'AR' },
  { q: 'رمز ترويجي linebet', l: 'AR' },
  // Contrôle BTTSPredict (2)
  { q: 'site:bttspredict.com', l: 'XX-control' },
  { q: 'bttspredict code promo', l: 'XX-control' },
];

function slugify(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function hostFromItem(item) {
  if (item.host_name && typeof item.host_name === 'string' && item.host_name.trim()) {
    return item.host_name.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  }
  try {
    return new URL(item.url).hostname;
  } catch {
    return '';
  }
}

function isBtts(host) {
  const h = (host || '').toLowerCase().replace(/^www\./, '');
  return h === 'bttspredict.com' || h.endsWith('.bttspredict.com');
}

async function runOne(zai, entry) {
  const { q, l } = entry;
  const slug = slugify(q);
  const outFile = path.join(BASE, l, `${slug}.json`);
  const rawFile = path.join(BASE, '_raw', `${l}--${slug}.json`);
  let dateHeure;
  let payload = null;
  let erreur = null;
  try {
    const res = await zai.functions.invoke('web_search', { query: q, num: 10 });
    dateHeure = new Date().toISOString();
    payload = res;
  } catch (e) {
    dateHeure = new Date().toISOString();
    erreur = String(e && e.message ? e.message : e);
  }

  const items = Array.isArray(payload) ? payload : [];
  const resultats = items.map((item, i) => {
    const domaine = hostFromItem(item);
    return {
      position: i + 1,
      domaine,
      url: item.url ?? '',
      titre: item.name ?? '',
      description: item.snippet ?? '',
    };
  });

  const bttsIdx = resultats.findIndex((r) => isBtts(r.domaine) || isBtts(tryHost(r.url)));
  function tryHost(u) {
    try { return new URL(u).hostname; } catch { return ''; }
  }

  const doc = {
    requete: q,
    langue: l,
    moteur: 'API recherche web (WebSearch)',
    pays_recherche: 'non contrôlé (egress IP Hong Kong)',
    date_heure: dateHeure,
    appareil: 'n/a (API)',
    annonce_sponsorisee: 'non détectable via API',
    nombre_resultats_observés: resultats.length,
    resultats,
    bttspredict_present: resultats.length === 0 ? null : bttsIdx !== -1,
    bttspredict_position: bttsIdx !== -1 ? resultats[bttsIdx].position : null,
    bttspredict_titre: bttsIdx !== -1 ? resultats[bttsIdx].titre : null,
  };
  if (erreur) doc.erreur = erreur;

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(doc, null, 2), 'utf8');
  if (payload !== null) {
    fs.mkdirSync(path.dirname(rawFile), { recursive: true });
    fs.writeFileSync(rawFile, JSON.stringify(payload, null, 2), 'utf8');
  }
  const status = erreur ? `ERREUR: ${erreur}` : `${resultats.length} resultats`;
  const btts = bttsIdx !== -1 ? ` [BTTSPREDICT pos ${bttsIdx + 1}]` : '';
  console.log(`${l} | "${q}" -> ${status}${btts} | ${path.relative(BASE, outFile)}`);
  return { ok: !erreur, n: resultats.length };
}

async function main() {
  const batchNo = parseInt(process.argv[2] || '0', 10);
  if (!batchNo || batchNo < 1 || batchNo > 6) {
    console.error('Usage: node run-batch.mjs <1..6>');
    process.exit(1);
  }
  const batch = QUERIES.slice((batchNo - 1) * 5, batchNo * 5);
  console.log(`=== LOT ${batchNo} : ${batch.length} requetes ===`);
  const zai = await ZAI.create();
  let okCount = 0;
  let failCount = 0;
  for (const entry of batch) {
    try {
      const r = await runOne(zai, entry);
      r.ok ? okCount++ : failCount++;
    } catch (e) {
      failCount++;
      console.log(`${entry.l} | "${entry.q}" -> ERREUR FATALE: ${e && e.message ? e.message : e}`);
    }
  }
  console.log(`=== LOT ${batchNo} termine: ${okCount} OK, ${failCount} echecs ===`);
}

await main();
