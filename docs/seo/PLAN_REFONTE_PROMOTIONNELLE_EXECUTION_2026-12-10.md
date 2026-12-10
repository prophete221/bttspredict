# Feuille de route d'exécution — refonte promotionnelle BTTSPredict
Date de validation : 2026-12-10
Branche de travail : refonte/promo-bookmakers-complete-2026-12-10
Dépôt : prophete221/bttspredict
Périmètre strict : pages promotionnelles Linebet, 1xBet, Melbet et 888Starz, leurs variantes FR/EN/AR, leurs métadonnées, FAQ, liens internes, sitemap/IndexNow et composants exclusivement promotionnels.

## Règles non négociables
- Ne pas modifier les pronostics, les pages VIP, l'accueil global, le footer global, les paiements, ni les autres projets/dépôts.
- Conserver les URL existantes, les codes et les liens affiliés exacts. Aucune redirection/fusion sans preuve GSC, backlinks, canonicals, crawl et validation dédiée.
- Codes : Linebet VISION221 ; 1xBet vipbtts ; Melbet Bttswin ; 888Starz btts221.
- Ne jamais inventer dépôt minimum, plafond, freebet, conditions de mise, disponibilité par pays, date d'expiration ou paiement.
- Conserver les mots-clés qui apportent déjà des impressions/clics après examen des données.
- Travail sur cette branche. Pas de merge ni de production sans autorisation explicite séparée.
- Un clic ou une inscription ne peut pas être garanti. Mesurer séparément visibilité, CTR, clic affilié et inscription confirmée.

## État initial vérifié dans main (86b2768c)
Le dépôt contient déjà une première vague de travail promotionnel datée du 5 décembre :
- titles/descriptions différenciés FR/EN/AR ;
- composant PromoValueContent (offre annoncée vs vérifications, comparatif des 4 codes, liens confiance) ;
- FAQ partagées visibles + JSON-LD dans src/lib/promo-faq.ts ;
- PromoVerificationGuide et maillage croisé ;
- pages FR et variantes localisées EN/AR pour les 4 opérateurs ;
- sitemap et IndexNow listent les pages promotionnelles.
Cette base existe dans le code source. Ne pas la réécrire à l'aveugle ni présenter ces éléments comme nouveaux changements de cette branche.
L'audit SEO_PROMO_AUDIT_2026-12-05.md rapporte 750 tests, lint, typecheck et build réussis à cette date. Ces résultats doivent être relancés sur la branche actuelle.

## Phase 0 — inventaire et état de référence
- [x] Confirmer le dépôt et la branche main.
- [x] Inventorier les routes promotionnelles FR/EN/AR présentes dans src/app et src/app/[locale].
- [x] Lire l'audit SEO du 5 décembre et l'analyse GSC Linebet.
- [ ] Lire intégralement les rapports Meta, Grok, Gemini et GLM, et rapprocher les chiffres des exports bruts.
- [ ] Vérifier les réponses HTTP, HTML, canonical, hreflang, title, description, H1, robots et sitemap en production.
- [ ] Établir un tableau URL → requêtes GSC → impressions/clics/CTR/position → backlinks → action retenue.

## Phase 1 — qualité éditoriale et conversion par opérateur
- [x] Première correction : supprimer les formulations affirmant que les codes 1xBet et Melbet s'appliquent automatiquement dans tous les pays desservis ; l'acceptation est explicitement conditionnée au pays et au compte dans les versions FR/EN/AR. Test de non-régression ajouté.
- [ ] Linebet : contrôler le HTML en production (consultation non accessible à cette passe) ; corriger les incohérences historiques Sénégal/international ; répondre à code promo, inscription, coupon sans prétendre à une disponibilité universelle ; contrôler toutes les CTA et le code VISION221.
- [x] 1xBet : première correction des formulations d'éligibilité et d'activation non confirmées dans les FAQ FR/EN/AR ; validation complète de la page FR/EN et de son parcours encore ouverte.
- [ ] Melbet : priorité à la page AR (fortes impressions signalées dans l'audit) ; réviser l'arabe natif/RTL, l'intention code promo, l'activation Bttswin et les variantes FR/EN.
- [ ] 888Starz : première correction des affirmations d'activation automatique et d'éligibilité mondiale dans la FAQ ; audit de duplication entre la page offre et le tutoriel encore ouvert.
- [ ] Vérifier la qualité des 12 combinaisons opérateur/langue ; FAQ spécifique et naturelle, sans keyword stuffing. Première passe FAQ corrigée sur les quatre codes.
- [ ] Vérifier le code copiable, les CTA, les liens affiliés, le disclosure et le rendu mobile. Les pages 1xBet, MelBet et 888Starz ont été inspectées en HTML public ; vérification fonctionnelle complète à faire.

## Phase 2 — SEO technique
- [ ] Vérifier chaque canonical et hreflang réciproque FR/EN/AR.
- [ ] Vérifier que chaque URL déclarée dans sitemap existe, est indexable et renvoie 200.
- [ ] Vérifier les titres et descriptions réellement rendus dans l'export HTML, pas seulement les composants React.
- [ ] Vérifier JSON-LD Article/Breadcrumb/FAQ contre le contenu visible et éviter les données structurées trompeuses.
- [ ] Vérifier liens internes, ancres, images/alt, redirections et pages orphelines.
- [ ] IndexNow : ne soumettre que les URL canoniques réellement en ligne et accessibles.

## Phase 3 — hubs et architecture
- [ ] Examiner les hubs FR/EN proposés et leur valeur réelle avant création ; ne pas ajouter de pages faibles.
- [ ] Comparer doublons 888Starz et anciennes URL Linebet avec GSC, backlinks, canonical et logs/crawl.
- [ ] Toute fusion/301 doit être une décision documentée et testée, pas une hypothèse.
- [ ] Pas de pages pays générées artificiellement ; traiter les pays dans des FAQ prudentes quand les preuves manquent.

## Phase 4 — validation
- [ ] Tests ciblés promotionnels.
- [ ] Suite Vitest complète.
- [ ] ESLint, TypeScript, build statique.
- [ ] Contrôle du contenu généré dans out/ pour toutes les routes promotionnelles.
- [ ] Comparaison des codes/liens affiliés avec les valeurs de référence.
- [ ] Contrôle des URL, canonicals, hreflang, JSON-LD, sitemap et IndexNow.
- [ ] Captures et rapport de preuves par page/langue.

## Phase 5 — publication et suivi (après autorisation distincte)
- [ ] Ouvrir une PR avec périmètre et preuves.
- [ ] Ne pas merger/déployer sans autorisation explicite.
- [ ] Après autorisation : suivre GitHub Actions jusqu'au succès complet et vérifier les pages en direct.
- [ ] Soumettre le sitemap dans GSC si nécessaire ; IndexNow pour Bing.
- [ ] Mesurer à J+7/J+14/J+28/J+56 : impressions, clics, CTR, position, requêtes, clics CTA affiliés et inscriptions confirmées par bookmaker.
- [ ] Comparer aux valeurs de référence, expliquer les écarts et corriger les régressions.

## Critère de fin
Aucune phase n'est déclarée terminée sans preuve. « Code écrit », « tests verts », « PR fusionnée », « FTP terminé » et « page vérifiée en ligne » sont des états distincts.
