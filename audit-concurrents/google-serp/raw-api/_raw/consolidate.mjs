// Task 6 - Consolidation: rows-all.tsv + synthese-domaines.md (à partir des JSON collectés réellement)
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/home/z/my-project/work/bttspredict-audit/audit-concurrents/google-serp/raw-api';

const QUERIES = [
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
  { q: '1xbet promo code', l: 'EN' },
  { q: 'melbet promo code', l: 'EN' },
  { q: 'linebet promo code', l: 'EN' },
  { q: '888starz promo code', l: 'EN' },
  { q: '1xbet welcome bonus', l: 'EN' },
  { q: 'melbet welcome bonus', l: 'EN' },
  { q: 'linebet registration code', l: 'EN' },
  { q: '888starz bonus code', l: 'EN' },
  { q: 'برومو كود melbet', l: 'AR' },
  { q: 'رمز ترويجي melbet', l: 'AR' },
  { q: 'أفضل برومو كود melbet', l: 'AR' },
  { q: 'برومو كود 888starz', l: 'AR' },
  { q: 'رمز ترويجي 1xbet', l: 'AR' },
  { q: 'رمز ترويجي linebet', l: 'AR' },
  { q: 'site:bttspredict.com', l: 'XX-control' },
  { q: 'bttspredict code promo', l: 'XX-control' },
];

function slugify(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '');
}
function clean(s) {
  return String(s ?? '').replace(/[\t\r\n]+/g, ' ').trim();
}
function md(s) {
  return clean(s).replace(/\|/g, '\\|');
}

const PAY = 'non contrôlé (egress IP Hong Kong)';
const APP = 'n/a (API)';
const ADS = 'non détectable (API)';
const TYPE = 'organique';
const CAP = '';

const docs = [];
for (const { q, l } of QUERIES) {
  const f = path.join(BASE, l, `${slugify(q)}.json`);
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  docs.push(j);
}

// ---------- rows-all.tsv ----------
const header = ['requete','langue','pays','date_heure','appareil','position_organique','domaine','url','titre_affiche','description_affichee','annonce_sponsorisee','type_resultat','capture_correspondante'];
const lines = [header.join('\t')];
let rowTotal = 0;
for (const d of docs) {
  for (const r of d.resultats) {
    rowTotal++;
    lines.push([
      clean(d.requete), clean(d.langue), PAY, clean(d.date_heure), APP,
      r.position, clean(r.domaine), clean(r.url), clean(r.titre), clean(r.description),
      ADS, TYPE, CAP,
    ].join('\t'));
  }
}
fs.writeFileSync(path.join(BASE, 'rows-all.tsv'), lines.join('\n') + '\n', 'utf8');
console.log(`rows-all.tsv: ${rowTotal} lignes de resultats (+1 en-tete)`);

// ---------- synthese-domaines.md ----------
function aggregate(langDocs) {
  const byDomain = new Map(); // domain -> { occ, queries:Set, pos1:Set }
  for (const d of langDocs) {
    for (const r of d.resultats) {
      const dom = clean(r.domaine) || '(domaine vide)';
      if (!byDomain.has(dom)) byDomain.set(dom, { occ: 0, queries: new Set(), pos1: new Set() });
      const e = byDomain.get(dom);
      e.occ++;
      e.queries.add(d.requete);
      if (r.position === 1) e.pos1.add(d.requete);
    }
  }
  return byDomain;
}

function bttsOccurrences(langDocs) {
  const found = [];
  for (const d of langDocs) {
    for (const r of d.resultats) {
      const h = clean(r.domaine).toLowerCase().replace(/^www\./, '');
      if (h === 'bttspredict.com' || h.endsWith('.bttspredict.com')) {
        found.push({ requete: d.requete, position: r.position, titre: clean(r.titre), url: clean(r.url) });
      }
    }
  }
  return found;
}

const dates = docs.map((d) => d.date_heure).sort();
const L = [];
L.push('# Synthèse des domaines — collecte SERP via API recherche web (WebSearch)');
L.push('');
L.push('- **Moteur** : API recherche web (`web_search`), résultats organiques uniquement.');
L.push('- **Pays de recherche** : non contrôlé (IP de sortie du datacenter à Hong Kong).');
L.push('- **Annonces sponsorisées** : non détectables via cette API (aucune distinction ads/organique disponible).');
L.push(`- **Date de collecte** : ${dates[0]} → ${dates[dates.length - 1]} (UTC).`);
L.push(`- **Requêtes exécutées** : ${docs.length} (${docs.filter(d=>d.langue==='FR').length} FR, ${docs.filter(d=>d.langue==='EN').length} EN, ${docs.filter(d=>d.langue==='AR').length} AR, ${docs.filter(d=>d.langue==='XX-control').length} contrôle) — 0 échec d'appel API.`);
L.push(`- **Résultats organiques observés** : ${rowTotal} lignes (cf. \`rows-all.tsv\`).`);
L.push('- **Champ analysé** : uniquement les données réellement retournées par l\'API ; aucun résultat inventé.');
L.push('');

const langs = ['FR', 'EN', 'AR', 'XX-control'];
for (const lang of langs) {
  const langDocs = docs.filter((d) => d.langue === lang);
  L.push(`## Langue ${lang} (${langDocs.length} requêtes)`);
  L.push('');
  const agg = aggregate(langDocs);
  const ranked = [...agg.entries()].sort((a, b) => b[1].queries.size - a[1].queries.size || b[1].occ - a[1].occ);
  L.push('### Classement des domaines (par nombre de requêtes où le domaine apparaît)');
  L.push('');
  L.push('| Rang | Domaine | Requêtes couvertes | Occurrences totales |');
  L.push('|---:|---|---:|---:|');
  ranked.forEach(([dom, e], i) => L.push(`| ${i + 1} | ${md(dom)} | ${e.queries.size} | ${e.occ} |`));
  L.push('');
  L.push('### Domaines observés en position 1');
  L.push('');
  const pos1 = ranked.filter(([, e]) => e.pos1.size > 0);
  if (pos1.length === 0) {
    L.push('_Aucun (aucun résultat organique observé)._');
  } else {
    L.push('| Domaine | Nb de requêtes en position 1 | Requêtes |');
    L.push('|---|---:|---|');
    for (const [dom, e] of pos1) L.push(`| ${md(dom)} | ${e.pos1.size} | ${[...e.pos1].map((q) => `\`${q}\``).join(', ')} |`);
  }
  L.push('');
  const btts = bttsOccurrences(langDocs);
  L.push('### Présence de bttspredict.com');
  L.push('');
  if (btts.length === 0) {
    L.push('**bttspredict.com : absent** de tous les résultats observés pour cette langue.');
  } else {
    L.push('**bttspredict.com : présent** dans les résultats observés :');
    L.push('');
    L.push('| Requête | Position | Titre affiché | URL |');
    L.push('|---|---:|---|---|');
    for (const b of btts) L.push(`| \`${b.requete}\` | ${b.position} | ${md(b.titre)} | ${md(b.url)} |`);
  }
  L.push('');
}

// Global top 10 (toutes langues)
const allAgg = aggregate(docs);
const allRanked = [...allAgg.entries()].sort((a, b) => b[1].queries.size - a[1].queries.size || b[1].occ - a[1].occ);
L.push('## Vue globale (toutes langues confondues)');
L.push('');
L.push('### Top 10 des domaines toutes langues confondues');
L.push('');
L.push('| Rang | Domaine | Requêtes couvertes (sur 28) | Occurrences totales |');
L.push('|---:|---|---:|---:|');
allRanked.slice(0, 10).forEach(([dom, e], i) => L.push(`| ${i + 1} | ${md(dom)} | ${e.queries.size} | ${e.occ} |`));
L.push('');

// Anomalies
L.push('## Anomalies observées (données réelles)');
L.push('');
const low = docs.filter((d) => d.nombre_resultats_observés < 5);
if (low.length) {
  L.push('Requêtes ayant retourné moins de 5 résultats organiques :');
  L.push('');
  for (const d of low) L.push(`- \`${d.requete}\` (${d.langue}) : ${d.nombre_resultats_observés} résultat(s) le ${d.date_heure}.`);
} else {
  L.push('- Aucune requête avec moins de 5 résultats.');
}
const noRes = docs.filter((d) => d.nombre_resultats_observés === 0);
if (noRes.length) {
  L.push('');
  L.push('Requêtes sans résultat :');
  for (const d of noRes) L.push(`- \`${d.requete}\` (${d.langue})`);
}
L.push('');
L.push('- Les requêtes de contrôle `site:bttspredict.com` et `bttspredict code promo` ont bien été exécutées ; les résultats du `site:` sont à interpréter comme un inventaire d\'indexation, pas comme une concurrence.');
L.push('- Le nombre de résultats par requête varie (1 à 10) selon la réponse de l\'API au moment de l\'appel ; aucune pagination supplémentaire n\'a été demandée (num=10).');
L.push('');

fs.writeFileSync(path.join(BASE, 'synthese-domaines.md'), L.join('\n'), 'utf8');
console.log('synthese-domaines.md écrit.');
