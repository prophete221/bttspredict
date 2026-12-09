# Analyse SEO concurrentielle — Code promo LineBet (FR/EN/AR)

Collecte : 2026-12-09 · Limites : voir `../google-serp/blocages/BLOCAGE-SERP-NAVIGATEUR.md`

## 1. Pages concurrentes collectées

| Page | HTTP | Mots | Code affiché | Occ. | Pos. code | Copie | FAQ | CTA | Tableaux | Sommaire | Breadcrumb |
|---|---|---|---|---|---|---|---|---|---|---|---|
| basketusa.com/paris-sportifs/afrique/linebet/codepromo | 200 | 4 684 | **LINEGAIN** | 32 | ~0,1 % | ✅ | ✅ 7 q. (FAQPage JSON-LD) | 4 | 10 | ✓ | ✓ |
| m.johnnybetru.com/www/linebet-promo-code-b | 200 | 2 543 | **JVIP** | 28 | ~0,17 % | ✅ ×8 boutons | ✅ 4 q. (JSON-LD) | ~20 | 3 | ✓ (« Contents ») | ✓ |
| afrik-foot.com/afrik-foot-com-code-promo-linebet | 200 | 4 879 | **AFRIKBET** | 51 | ~0,09 % | ✅ | ✅ 6 q. (section FAQ visible) | 8 | 12 | ✓ | microdata ✓ |
| sportytrader.com/bookmakers/linebet/code-promo | 200 | 3 630 | **SPORTYVIP** | 43 | ~0,09 % | ❌ | ❌ aucune | 2 | 2 | ✓ (data-scroll) | BreadcrumbList |
| wincomparator.com / eaglepredict.com | 403 | — | — | — | — | — | — | — | — | — | — |

- wincomparator et eaglepredict : **Cloudflare WAF dur** (« Sorry, you have been blocked » / challenge non résolu) — positions #10 et #5 SERP non collectables depuis cet environnement ; preuves archivées.
- johnnybetru (EN, canonical vers www.johnnybet.com) : **8 boutons copier**, ~20 CTA « Go to Linebet / Register now », tracker `#goto?name=linebet` (gtm-gtp), New Relic + GA/GTM — la page la plus « conversion-driven » du dossier.
- afrik-foot : le plus gros maillage interne (12 tableaux, JSON-LD @graph NewsArticle/Review, breadcrumb microdata), widget coupon identique à basketusa (même plugin — les deux sites partagent l'infrastructure éditoriale).
- Auteurs + fraîcheur : « Vérifié aujourd'hui » (basketusa), « 09/12/26 » (johnnybetru), « 10/12/2026 » (sportytrader) — signal de fraîcheur universel (4/4).
- Codes promo LineBet observés sur le marché : LINEGAIN, JVIP, AFRIKBET, SPORTYVIP — **le code BTTSPredict VISION221 est préservé et non modifié** (consigne respectée).

## 2. Positions observées (API recherche web, 2026-12-09, pays non contrôlé)

- `code promo linebet` : **linebet.com (officiel) #1–3** dans le top 10 (10 occurrences), wincomparator #10.
- `bonus linebet` : linebet.com, eaglepredict #5 (« How to Claim Linebet Welcome Bonus »).
- `code promo linebet Sénégal` : linebet.com + dailysports #10 (« Code promo Linebet: lin_160003 🎁 »).
- `linebet registration code` (EN) : linebet.com officiel dominant.
- AR (`رمز ترويجي linebet`) : dominante = **linebet.com officiel** ; peu d'éditeurs FR/AR structurés → ouverture.
- **bttspredict.com : absent de toutes les requêtes linebet** (alors que le site possède /code-promo-linebet + /code-promo-linebet-senegal + 3 locales).

## 3. Modèles communs aux mieux positionnés

1. Code en tête de page (**0,09–0,17 %** — les plus en tête du dossier complet) + copier (3/4).
2. FAQ systématique (3/4, FAQPage JSON-LD ou section visible).
3. Tableaux nombreux (10–12 chez basketusa/afrik-foot) : paliers de bonus, comparatifs bookmakers, modes de dépôt.
4. Sommaire ancré 4/4, breadcrumb 4/4.
5. CTA répétés tout au long de la page (2–20) + redirecteurs trackés internes.
6. Dates de vérification affichées « aujourd'hui / hier » — très fraîches.

## 4. Comparaison avec BTTSPredict (`/code-promo-linebet` + `/code-promo-linebet-senegal`, live 2026-12-09)

| Critère | Concurrents (FR) | BTTSPredict FR | Verdict |
|---|---|---|---|
| Mots | 2 543–4 879 (≈ 3 600) | **1 785** | ❌ écart ×2 |
| Code dans title | 4/4 | oui — « Code promo Linebet VISION221 : inscription et bonus » | ✅ (mais sans montant/année : les concurrents affichent « 100 €/100 % ») |
| Copier | 3/4 | ✅ | ✅ |
| FAQPage JSON-LD | 3/4 | ✅ | ✅ |
| Tableaux | 2–12 (médiane 7,5) | limités | ⚠️ |
| Date de vérification affichée | 4/4 | non détectée | ❌ |
| **Page Sénégal** | dailysports et linebet.com présents sur la requête | **⚠️ en production, `/code-promo-linebet-senegal` sert le contenu dupliqué de `/code-promo-linebet` (même title « inscription et bonus », canonical → /code-promo-linebet)** alors que le code du dépôt (main) contient une version Sénégal distincte (« jusqu'à 300 % … décembre 2026 ») | ❌ écart code ↔ production (déploiement non à jour) + auto-cannibalisation |

**Point critique** : en production la page Sénégal canonicalise vers la page générique → Google ne peut pas l'indexer séparément alors qu'une requête dédiée (« code promo linebet Sénégal ») existe avec une concurrence faible. La version du dépôt corrige déjà le contenu ; **le déploiement reste à faire côté production (hors périmètre de cet audit — aucune modification ni déploiement effectués)**.

**Recommandations LineBet** : déployer la version Sénégal distincte (titre + contenu géolocalisé), enrichir title avec montant (« jusqu'à 100 €/100 % »), profondeur ×2, « code refusé / où saisir le code », redirecteur tracké + rel=sponsored, viser les variantes AR où l'officiel seul domine.
