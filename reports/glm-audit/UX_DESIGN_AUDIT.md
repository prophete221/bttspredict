# AUDIT UX & DESIGN — BTTSPredict
## Phase 1 — Audit visuel avant refonte (aucune modification)

| Item | Valeur |
|---|---|
| Périmètre inspecté | 17 routes représentatives × 3 viewports (390×844, 768×1024, 1440×900) : accueil FR/EN, BTTS du jour, combiné EN, Over 2.5 EN, VIP FR/EN, hubs promo FR/EN, 4 pages promo (Linebet Sénégal FR, 1xBet EN, Melbet AR), historique, résultats, statistiques, compétitions, Score Exact, contrôle 404 AR |
| Preuves | 102 captures datées 2026-12-14 dans `screenshots/` (pleine page + premier écran, JPEG) + `audit_browser_manifest.json` (débordements, console) |
| Contexte horaire | captures prises ~21–22 h UTC (~22–23 h Dakar) le 14/12 : les listes « à venir » du jour sont vides après les coups d'envoi du soir — les états vides sont donc **réellement exercés** lors de cette campagne |
| Méthode | inspection visuelle des captures + lecture du code des composants + mesures navigateur (débordements) |

---

## 1. Verdict global

**Base saine, défauts localisés.** Le thème sombre graphite/bleu glacier est cohérent sur les pages auditées, la typographie est lisible, les cartes Concept C et les tableaux respectent la grille mobile sans débordement horizontal (0 débordement mesuré sur 51 combinaisons route × viewport). Les problèmes observés sont de **hiérarchie, de superposition d'éléments décoratifs, d'états vides/chargement et de cohérence inter-familles** — pas de casse fonctionnelle ni de texte coupé bloquant.

Qualité observée page par page (première impression, premier écran) :

| Page / viewport | Observation | Gravité |
|---|---|---|
| `/` mobile 390 | Hero propre (logos clubs, H1 protégé intact, CTA hiérarchisés : primaire crème, secondaires sombres). Compteur « 0 matchs affichés » honnête à cette heure. Bandeau consentement recouvre le début des cartes | P2 (consentement) |
| `/` desktop 1440 | À compléter après campagne desktop (voir §6) | — |
| `/btts/predictions/today` mobile | Hero compact correct (badge, titre, compteur 22, deux chips marchés). **Grille de filtres irrégulière** (6 boutons répartis 2-1-2-1, rangées déséquilibrées). État vide « Aucun pronostic disponible aujourd'hui » propre | P3 |
| `/vip` mobile 390 | **Défaut visible n°1** : le trophée décoratif doré **chevauche les titres** (« BTTS…VIP », « Les formules », « Choisis ton accès. ») — collision z-index/positionnement ; « 30 jours par paiement » tronqué au bord droit | **P1** |
| `/en/vip` mobile | Même composition (même composant partagé) — même collision attendue | **P1** |
| `/code-promo-linebet-senegal` mobile | Structure transactionnelle correcte : badge partenaire, fil de fraîcheur, H1 avec code, paragraphe avantages confirmés, bloc « VOTRE CODE PROMO » immédiatement visible. CTA sous la ligne de flottaison mais code visible | OK |
| `/en/code-promo-1xbet` mobile | Même modèle, hiérarchie équivalente | OK |
| `/ar/code-promo-melbet` mobile | **RTL réel fonctionnel** : en-tête miroir, flux texte arabe correct, code « Bttswin » centré avec bouton copie, CTA bleu contrasté, consentement en arabe. Défaut mineur : **ordre bidi du H1** (le titre mixte arabe/latin affiche « 2026 :Bttswin » avec placement de deux-points désordonné) | P3 |
| `/codes-promo` mobile | Hub répertoire partenaires : cartes lisibles, codes visibles | OK |
| `/historique`, `/resultats-verifies`, `/statistiques`, `/competitions` mobile | Tableaux/cartes-lignes sans débordement ; états « données en préparation » conservés | OK |
| `/ai-correct-score-predictions` mobile | Cartes uniformes, score prévu seul (aucun pourcentage — conforme au HEAD) | OK |
| `/en/btts-and-over-2-5-predictions-today` mobile | Page n°1 du site : dashboard cohérent, filtres, cartes — page protégée, contenu intact | OK |
| `/ar/vip` (contrôle) | 404 rendu correctement (statut réel 404 vérifié) | conforme |

---

## 2. Défauts classés (avec preuve)

### U1 (P1, confirmé) — Collision du trophée VIP avec les titres sur mobile
- **Preuve** : `screenshots/2026-12-14_vip_mobile_top.jpg` (et tablette) — deux rubans dorés recouvrent « Les formules » / « Choisis ton accès. » et le titre du hero VIP ; le texte « 30 jours par paiement » est coupé à droite.
- **Cause probable** : le trophée 3D (Motion, `VipPlans.tsx`) et ses décorations dorées positionnées en absolu sans contrainte de z-index ni de conteneur sur 390 px ; la note du 14/12 dans le journal signalait déjà que l'audit navigateur n'avait pas pu capturer de vrais viewports mobiles pour /vip (évalué par DOM/CSS uniquement) — **la capture réelle révèle ce que le DOM n'a pas montré**.
- **Risque** : crédibilité de la page VIP (page de conversion) ; lisibilité du titre sur le premier écran.
- **Recommandation** : réserver une zone dédiée au trophée (pas de chevauchement avec le texte), réduire les rubans à des accents latéraux, garantir `min-width` du bloc texte — correction visuelle pure, parcours inchangés.

### U2 (P2, confirmé) — Bandeau de consentement masquant le début du contenu mobile
- **Preuve** : `2026-12-14_home_mobile_top.jpg`, `2026-12-14_btts__predictions__today_mobile_top.jpg` — le panneau « Préférences de mesure d'audience » couvre la première carte de pronostics au chargement.
- **Cause probable** : panneau ancré bas avec hauteur ~180 px + recouvrement (position fixe) sans décalage du contenu.
- **Recommandation** : bandeau compact (2 lignes + 2 boutons) ou drawer discret ; jamais de recouvrement du premier écran sans action utilisateur. Comportement de consentement inchangé (J23).

### U3 (P3, confirmé) — Grille de filtres irrégulière sur les dashboards
- **Preuve** : `2026-12-14_btts__predictions__today_mobile_top.jpg` — 6 filtres répartis en rangées 2-1-2-1 avec cellules vides ; déséquilibre visuel.
- **Recommandation** : grille 2 colonnes fixe ou chips wrap uniformes ; aucune logique de filtre modifiée.

### U4 (P3, confirmé) — Ordre bidi du H1 arabe mixte
- **Preuve** : `2026-12-14_ar__code-promo-melbet_mobile_top.jpg` — « برومو كود Melbet 2026: Bttswin » affiche « 2026 :Bttswin » avec placement de deux-points dérangé (bidi du mélange arabe + latin + année).
- **Recommandation** : envelopper les segments latins (`<bdi>`/`dir="ltr"` sur le code) sans changer le texte ni le SEO (correction de rendu uniquement).

### U5 (P2, confirmé par le code, à vérifier en production) — Délai d'apparition des pronostics
- **Preuve code** : 7 composants chargent `/predictions.json` (1,1 Mo) côté client ; cartes rendues seulement après réponse + filtrage. Mesures locales dans `audit_browser_manifest.json` (champ `first_prediction_visible_ms`), latence locale ≠ production.
- **Risque UX** : la page « semble » chargée mais le contenu principal attend le flux ; sur connexion mobile 3G/4G africaine (cœur de l'audience), l'attente peut être longue.
- **Recommandation** : flux compact par usage (comme `/correct-score-feed.json`) — correction technique autorisable séparément (D3).

### U6 (P3, confirmé) — Incohérences résiduelles inter-familles
- **Preuve** : comparaison des captures — boutons primaires tantôt crème/blanc (accueil), tantôt bleu (promos, VIP), bordures et rayons homogènes mais accents variés ; 7 couches CSS concurrentes documentées (D6).
- **Recommandation** : consolidation tokens (REDESIGN_PROPOSAL §6) ; un seul style de CTA primaire/secondaire.

### U7 (P3, confirmé) — États vides honnêtes mais peu orientés
- **Preuve** : compteurs « 0 matchs affichés » / « Aucun pronostic disponible aujourd'hui » (23 h Dakar) — corrects, sans faux contenu, mais sans suggestion d'action claire (ex. lien vers demain/compétitions).
- **Recommandation** : ajouter un lien contextuel vers les sections déjà existantes (aucune nouvelle route).

---

## 3. Accessibilité (audit statique + captures)

| Contrôle | Observation |
|---|---|
| Attributs alt | 1 882 images, 0 sans alt (postbuild) |
| Contraste texte secondaire | correct sur les captures inspectées ; certains libellés tertiaires gris sur graphite proches du seuil — à mesurer (WCAG AA) pendant la refonte |
| Focus clavier | styles de focus présents dans le système (art-2026) ; à re-vérifier après consolidation |
| Cibles tactiles | ≥ 44 px sur les CTA mesurés ; la barre mobile est conforme |
| RTL | réel et fonctionnel sur les 5 routes AR (captures) ; défaut bidi mineur U4 |
| Langues | `lang`/`dir` corrects en sortie de build (postbuild `fix-html-lang`) |

---

## 4. Cohérence de l'identité

- Marque : logo, « BTTSPREDICT », slogans protégés présents et intacts sur toutes les captures.
- Palette : graphite + bleu glacier dominants ; l'or est réservé au VIP (avec le défaut U1) ; les rouges verts/rouges restent sémantiques.
- Ton éditorial : aucun bloc « blog » détecté sur les pages produit ; les pages longues (méthodologie) restent denses mais structurées — amélioration de présentation possible sans toucher au texte.

## 5. Ce que les captures ne prouvent pas

- Interactions dynamiques (filtres, modales, checkout) : audités par les tests du dépôt et le code, pas par capture statique.
- Production réelle (latence, logos ESPN, CDN) : l'export local n'a pas de réseau sortant complet ; les échecs DNS ESPN locaux sont des artefacts d'environnement déjà documentés.
- Comportement à 320 px et 430 px : non capturé dans cette campagne (généralisation à venir via l'outil `visual-audit-all-pages.mjs` lors de l'implémentation).

## 6. Complément campagne desktop (1440×900)

La campagne desktop de l'audit local complète ce document ; les fichiers `*_desktop_*.jpg` datés du 14/12/2026 sont dans `screenshots/` et le manifeste associe chaque route à son résultat de débordement/console. Les conclusions ci-dessus (U1–U7) portent sur les défauts confirmés au premier écran mobile/tablette ; la revue desktop détaillée figure dans le manifeste.
