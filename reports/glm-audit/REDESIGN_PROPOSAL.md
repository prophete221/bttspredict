# PROPOSITION DE REFONTE VISUELLE — BTTSPredict
## Phase 1 — Direction artistique et plan d'exécution (PROPOSITION — aucune implémentation)

> **Statut** : proposition soumise à validation. Aucune ligne de code, CSS ou contenu n'a été modifiée pendant la phase audit.
> **Contrat de non-régression** : mêmes routes, mêmes étapes, mêmes actions, mêmes données, mêmes règles, mêmes résultats. La refonte est strictement visuelle. Référence de préservation : `USER_JOURNEY_PRESERVATION.csv` (30 parcours) et `SEO_PROTECTED_URLS.csv` (426 pages protégées).

---

## 1. Vision

Transformer BTTSPredict d'un site à sept couches de CSS héritées (24 853 lignes) en **une plateforme sportive premium sombre**, comparable aux meilleures applications de football : fond noir/graphite, accents bleu glacier élégants, densité d'information maîtrisée, cartes de match compactes, hiérarchie évidente — en français, anglais et arabe (RTL réel) — sans jamais ressembler à un blog, un casino ou un site généré automatiquement.

Principes directeurs (issus des décisions propriétaires déjà consignées) :
1. **Mobile-first** : 91,7 % des clics GSC viennent du mobile à la position moyenne la meilleure (11,95). Tout est d'abord conçu à 390 px.
2. **Une seule source de vérité visuelle** : un système de tokens unique remplace la cascade actuelle.
3. **Zéro changement fonctionnel déguisé** : chaque élément visuel conserve son comportement, sa destination et ses données.
4. **Identité préservée** : « Plateforme N°1 Mondiale », « BTTS & Over 2.5 Master », codes partenaires exacts, slogans SEO — intouchables.

---

## 2. Système visuel global

### 2.1 Palette (tokens uniques)

| Token | Valeur proposée | Usage |
|---|---|---|
| `--bg-0` | `#0A0B0D` | fond racine (noir profond) |
| `--bg-1` | `#101216` | fond de section |
| `--surface-1` | `#14171C` | surface carte (dégradé vertical discret vers `--surface-2` `#181C22`) |
| `--surface-inset` | `#0E1115` | sous-panneaux (marchés, cotes) |
| `--line-1` | `#232A33` | bordures hairline |
| `--text-1` | `#E9EDF2` | texte primaire (contraste ≥ 12:1 sur `--surface-1`) |
| `--text-2` | `#A7B1BD` | texte secondaire (contraste ≥ 6:1) |
| `--accent` | `#4DA8DA` → dérivé glacier `#65B9E8` | accents bleus élégants, liens, marchés BTTS |
| `--accent-2` | `#8B8DD6` (lavande froide) | marchés Over 2.5, états secondaires |
| `--gold-vip` | `#D8B45A` | **uniquement** les surfaces VIP (continuité de l'identité VIP validée) |
| `--win` / `--loss` / `--pending` | verts/rouges/ambre sémantiques | résultats uniquement — jamais décoratifs |
| `--danger-cta` | rouge réservé aux symboles « Non »/cible (règle carte Concept C validée) | signification, pas de décoration |

Interdits : dégradés violets/rose « casino », or diffus hors VIP, néons, blocs multicolores, fonds de section concurrents.

### 2.2 Typographie

| Rôle | Police (déjà embarquée localement) | Taille mobile / desktop |
|---|---|---|
| Display (titres de page) | Anton (existant) | 28–34 px / 40–44 px, tracking serré, casse inchangée |
| Corps/UI | Inter variable (existant) | 15 px / 15–16 px, interlignage 1.5 |
| Données (cotes, horaires, probabilités) | JetBrains Mono (existant) | 13–14 px, chiffres tabulaires |
| Arabe | Noto Sans Arabic (existant) | mêmes échelles, interlignage 1.7 |

Aucune nouvelle police téléchargée : zéro impact réseau, zéro changement de rendu SEO.

### 2.3 Espacements, rayons, ombres

- Échelle d'espacement 4 px (`--sp-1` 4 → `--sp-8` 32) ; cartes 12–14 px de padding mobile, 16–18 desktop.
- Rayon unique 14 px (cartes), 10 px (sous-panneaux), 999 px (badges).
- Ombre unique `--shadow-card` (profondeur douce) + hover **sans** zoom ni perspective (décision carte premium validée).
- Cibles tactiles ≥ 44 px, focus visible systématique, `prefers-reduced-motion` respecté sur toute animation.

### 2.4 Carte de match maître (référence validée par le propriétaire)

Reprise de la carte **premium** validée (prototype BTTS Matchday Studio) et de l'adaptateur Concept C déjà en production :
1. En-tête : compétition + heure Dakar + statut (live/terminé) ;
2. Affiche : logos réels + noms (2 lignes max, sans troncature destructrice) ;
3. Deux panneaux de marché **strictement égaux** (BTTS / Over 2.5) — même hauteur, sélection + pourcentage ;
4. Bande de cotes si fournies (masquée sinon — jamais inventée) ;
5. Slot VIP discret (or), analyse repliable, partage, lien fiche ;
6. Marchés étendus (buts, corners, cartons, buteur) uniquement si présents dans le flux.

### 2.5 Icônes et graphique de marque

- Jeu d'icônes linéaire unique (traits 1,5 px, même grille) pour marchés, filtres, états.
- Conservation de l'emblème « Signal Core » (monogramme géométrique + tracé de signal) comme artefact de marque statique, avec version animée légère CSS respectant `prefers-reduced-motion` ; favicon/PWA/OG alignés.

---

## 3. Navigation

### 3.1 Mobile (≤ 767 px)
- Barre inférieure persistante 5 entrées max (Accueil · BTTS · Over 2.5 · Score Exact · VIP) — même destinations qu'aujourd'hui (BottomNavigation) ;
- Header 56 px : logo, langue, menu ; drawer pour le reste ;
- Aucun contenu masqué sous la barre (padding-bottom systématique) ;
- Le consentement devient un bandeau bas compact non masquant (constat UX §5).

### 3.2 Desktop/tablette
- Sidebar graphite fixe (repris du shell existant) + topbar sobre ; content max-width 1280 px ;
- Grilles de cartes : 1 colonne (mobile) / 2 (tablette ≥ 768) / 3 (desktop ≥ 1080) avec `container queries` (déjà en place sur Concept C — généraliser) ;
- Tableaux statistiques : scroll horizontal **interdit** ; réorganisation en cartes-lignes sur tablette.

---

## 4. Modèles de pages (famille par famille)

| Famille | Transformation visuelle | Ce qui reste identique |
|---|---|---|
| Accueil FR/EN | Hero compact (titre + phrase naturelle + 2 CTA + 2 historiques côte à côte), Match Center immédiatement visible sous le hero, plus de zone vide | H1, slogans, textes, CTA, destinations, données |
| Pronostics (BTTS/Over/combiné) | Dashboard unifié : hero compteur compact, filtres en pastilles, cartes maître, sections jour/terminés/à venir | Filtres, ordre des sections, données, teasers VIP |
| Fiches match | Entête affiche premium, blocs marchés/cotes/étendus hiérarchisés, partenaires en rail discret | Liens, analyse, partage, retours |
| Score Exact IA | Cartes uniformes 216–280 px (travail déjà validé), hero compact | Critères, flux compact, absence de pourcentages |
| Compétitions | Index en grille de dalles ligue, détail en cartes maître | Slugs, données, états vides honnêtes |
| Statistiques/historique/résultats | Tableaux en cartes-lignes lisibles mobile, bilans en tuiles | Chiffres, sources, mentions « données en préparation » |
| VIP | Continuité graphite/lavande→or : offres Diamond+/Gold/Découverte hiérarchisées, étapes compactes, historique en bas avec ancre, checkout crypto dans le même système | Ordre offres→étapes→note→historique, montants, API, parcours |
| Promos (hub + 19 pages) | Composition transactionnelle : H1 + fraîcheur + code en évidence + avantages confirmés + étapes + FAQ compacte ; cartes partenaires | Textes/titles protégés (aucune page promo éditable — voir SEO_GSC_AUDIT §5), codes, liens, tracking |
| Légales | Mise en page produit sobre (sommaire, blocs) | Textes intégraux |
| 404 / maintenance | Page 404 de marque avec recherche et liens de secours (contenu nouveau = hors index, autorisé) | Statut 404 conservé |

### 4.1 Traitement AR/RTL (première classe)
- `dir="rtl"` sur les 5 routes AR (déjà correct en sortie), miroir vérifié : grilles, badges, cotes en zone LTR chiffrée (déjà implémenté sur les cotes — généraliser), icônes directionnelles inversées, chiffres arabes occidentaux conservés ;
- Ne pas étendre l'AR à d'autres routes sans décision produit (voir D1 — décision opposable).

---

## 5. Défauts UX observés à corriger en priorité (preuves : UX_DESIGN_AUDIT.md)

1. Hero d'accueil : hiérarchie et zone vide (mobile/desktop) — recomposition prévue §4.
2. Consentement masquant le contenu au premier chargement mobile.
3. Densité éditoriale des pages longues (méthodologie, promos) : pagination visuelle par blocs, ancres, sommaire — **sans toucher au texte**.
4. États vides/chargement : skeletons courts et honnêtes (aucun faux pronostic).
5. Contrastes de texte secondaire sur fond graphite (audit contraste avant/après).
6. Cotes/probabilités : chiffres tabulaires, alignement LTR en RTL.

---

## 6. Architecture technique de la refonte (et dette consommée)

1. **Fusion des 7 couches CSS en 3 fichiers** : `tokens.css` (variables seules), `components.css` (cartes, nav, formulaires, tableaux), `pages.css` (compositions par famille). Les noms de classes consommés par les 89 composants sont conservés (aucun renommage massif) ; les couches `identity-2026`, `refonte-2026`, `art-2026`, `site-card-system`, `bttspredict-design-system` sont **résorbées** progressivement par famille.
2. Ordre de chargement final garanti et testé (test existant `art-system.test.ts` adapté).
3. Zéro nouvelle dépendance UI ; Tailwind conservé pour l'utilitaire, tokens CSS pour l'identité.
4. Performance : aucune police/image nouvelle ; flux compacts par usage (D3) **si autorisés séparément** ; images unoptimized inchangées en phase 1 (mesure avant décision D11).
5. SEO : les 8 tests de gel (`seo-preservation.test.ts`) doivent passer **sans mise à jour de hash** ; diff automatique des titles/descriptions/canonical/hreflang/JSON-LD sur les 5 pages protégées après chaque lot.

---

## 7. Ordre des lots et dépendances

| Lot | Contenu | Dépendance | Critère de sortie |
|---|---|---|---|
| L0 | Baseline captures avant (fait : 102 captures datées du 14/12/2026) + `tokens.css` | — | tokens chargés en dernier, tests verts |
| L1 | Shell de navigation (mobile + desktop) | L0 | Parcours J21/J22 intacts, 3 viewports × FR/EN |
| L2 | Carte maître (PredictionCardV2 + Concept C harmonisés) | L0 | J01–J06 intacts ; hauteurs égales des 2 panneaux ; capture avant/après |
| L3 | Accueil FR/EN | L1, L2 | Page protégée : diff SEO à zéro variation ; délai premier pronostic mesuré avant/après |
| L4 | Dashboards pronostics (BTTS, Over, combiné, Score Exact) | L2 | J02–J05 intacts |
| L5 | Fiches match + compétitions | L2 | J06, J26 intacts |
| L6 | Statistiques, historique, résultats, méthodologie, légales | L1 | J07–J10, J27 intacts |
| L7 | VIP (page, modales, checkout visuel) | L1 | J11–J14 intacts ; aucune donnée paiement modifiée |
| L8 | Promos hub + pages (visuel seul) | L1 | J15–J20 intacts ; codes/liens inchangés |
| L9 | AR/RTL revue complète des 5 routes | L2, L8 | RTL miroir vérifié 3 viewports |
| L10 | Consolidation CSS finale (résorption couches) + audit visuel exhaustif (toutes routes × 3 viewports, outil existant) | tous | 0 débordement, 0 erreur console, tests verts, diff SEO à zéro variation |

**Règle de lot** : chaque lot = branche dédiée issue de cette branche, PR brouillon, captures ciblées avant/après (règle périmètre des captures du 12/12), tests complets, puis validation du propriétaire. **Aucun merge ni déploiement sans autorisation explicite.**

---

## 8. Matrice de traçabilité comportement ↔ test (extraits)

| Élément visuel modifié | Parcours touchés | Preuve de non-changement comportemental | Test qui le vérifie |
|---|---|---|---|
| Carte maître (§2.4) | J01–J06 | Même composant, mêmes props/données ; visuel seul | `tests/concept-c-*.test.tsx`, `prediction-card-localization.test.tsx` |
| Nav mobile recomposée | J21, J22 | Mêmes hrefs et scrollTargets | `bottom-navigation.test.ts`, `tests navigation existants` |
| Bandeau consentement compact | J23 | Même gating GA4 | `analytics-security.test.ts` |
| Checkout crypto re-skin | J13 | Mêmes appels API, montants, adresses | `crypto-logos.test.ts`, revue diff (aucune chaîne API modifiée) |
| Hero accueil compact | J01 | H1/textes/CTA inchangés (test gel) | `seo-preservation.test.ts`, `homepage-structured-data*` |
| Promos re-skinnées | J16–J20 | Textes/titles protégés inchangés | `promo-seo-transactional.test.ts`, diff metadata avant/après |
| RTL revu | J19, J21 | Mêmes contenus AR | `ar-match-popup.test.ts`, `fix-html-lang` postbuild |

---

## 9. Risques et contrôles de non-régression

| Risque | Maîtrise |
|---|---|
| Régression SEO sur les 5 pages protégées | diff automatisé titles/desc/canonical/hreflang/JSON-LD/texte à chaque lot ; gel `seo-preservation` sans maj de hash ; captures avant/après |
| Perte de contenu indexable lors de la consolidation CSS | aucun texte supprimé ; revue diff HTML par famille (outil `visual-audit-all-pages.mjs` étendu au diff texte) |
| Casse des parcours VIP/crypto | aucun fichier `VipCryptoCheckout`/API modifié au-delà du CSS ; test contrat par parcours (J11–J14) |
| Régression mobile (91,7 % du trafic) | validation systématique 390/360/320 px avant tout lot |
| Effet « casino » | palette verrouillée par tests de tokens (interdiction des couleurs exclues) |
| Regressions de performance | budget : poids CSS final ≤ poids actuel (24 853 lignes → objectif < 15 000) ; aucune police/image ajoutée ; mesure LCP avant/après sur l'export |

## 10. Impact attendu et critères de succès mesurables

| Critère | Baseline mesurée (14/12/2026) | Cible après refonte |
|---|---|---|
| Débordements horizontaux (3 viewports × routes) | 0 sur l'échantillon audité | 0 sur toutes les routes |
| Erreurs console | 0 sur l'échantillon | 0 sur toutes les routes |
| Délai premier pronostic (structure) | dépend du flux 1,1 Mo (D3) | flux compact par usage si autorisé ; sinon inchangé |
| Lignes CSS | 24 853 / 9 fichiers | < 15 000 / 3 fichiers, tests verts |
| Cohérence visuelle (familles) | 7 couches concurrentes | 1 système de tokens |
| GSC après publication (à 28–56 j) | 2 510 clics/21 631 impr. (28 j) | **aucune perte de clics** sur les pages protégées ; vigilance `/en` (pos 18,34) |
| Parcours | 30 documentés intacts | 30 intacts (ré-exécution ciblée) |

**Non-objectifs explicites** : améliorer un classement par réécriture de contenu, modifier des parcours, étendre l'AR, toucher aux données/paiements. Ces sujets restent des décisions séparées du propriétaire.
