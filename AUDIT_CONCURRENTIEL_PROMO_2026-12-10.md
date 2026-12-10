# Audit concurrentiel des pages promotionnelles BTTSPredict — 10 décembre 2026

## 1. Objectif et périmètre

Comprendre pourquoi les pages promotionnelles BTTSPredict reçoivent des impressions Google mais très peu ou pas de clics, avant toute modification de design ou de contenu.

Captures Google mobile réalisées pour les recherches :
- `code promo linebet` — français, Sénégal ;
- `code promo 888starz` — français, Sénégal ;
- `1xbet promo code` — anglais, Sénégal ;
- `برومو كود melbet` — arabe, Sénégal.

Pages concurrentes lues et capturées sur mobile :
- SportyTrader — Linebet : https://www.sportytrader.com/bookmakers/linebet/code-promo/
- TopMercato — 1xBet : https://www.topmercato.com/paris-sportifs/code-promo-1xbet
- Bookmakers.sn — MelBet : https://bookmakers.sn/utilise-le-code-promo-melbet-au-senegal/
- SportyTrader — 888Starz : https://www.sportytrader.com/en/betting-sites/888starz/promo-code/

Pages BTTSPredict contrôlées :
- https://bttspredict.com/code-promo-linebet-senegal
- https://bttspredict.com/en/code-promo-1xbet
- https://bttspredict.com/ar/code-promo-melbet
- https://bttspredict.com/bonus-888starz

Les recherches et captures correspondent à un instant donné, avec paramètres `gl=sn` et langue indiquée. Elles ne remplacent pas les positions moyennes historiques de Search Console.

## 2. Diagnostic principal : la position explique déjà une grande partie du zéro clic

Les rapports secondaires réunis dans le plan de travail du 9 décembre rapportent, pour la fenêtre annoncée du 10 novembre au 7 décembre 2026 :
- `/code-promo-linebet-senegal` : 0 clic / 388 impressions / position moyenne 25,73 ;
- `/bonus-888starz` : 0 clic / 299 impressions / position moyenne 22,73 ;
- `/en/code-promo-1xbet` : 0 clic / 202 impressions / position moyenne 26,49 ;
- `/ar/code-promo-melbet` : 4 clics / 3 024 impressions / CTR 0,13 % / position moyenne 25,25.

Ces valeurs sont rapportées par des audits secondaires et doivent être rapprochées de l'export GSC brut avant toute décision opérationnelle. Elles ne doivent pas être présentées comme une extraction directe de la propriété GSC.

**Interprétation :** les pages se situent en moyenne autour des positions 20 à 26, donc principalement sur les pages 2 et 3. À ces positions, un CTR très faible est attendu. Le problème prioritaire n'est donc pas seulement le texte du titre ou de la description : il faut d'abord faire progresser les pages dans les résultats. Une retouche de snippet seule ne corrigera pas une visibilité qui reste en deuxième ou troisième page.

## 3. Ce que Google affiche dans les captures

### Linebet — `code promo linebet` (FR, Sénégal)
- Le résultat organique visible en tête est TopMercato.
- Son titre met le code LINELORD, l'année 2026 et un montant de bonus en évidence.
- L'extrait annonce le bonus et les zones géographiques couvertes.
- BTTSPredict n'apparaît pas dans les résultats visibles de cette capture mobile.

### 1xBet — `1xbet promo code` (EN, Sénégal)
- Le premier résultat visible est la page officielle 1xBet Sénégal `/promo`, avec une promesse de code promo « pour aujourd'hui » et une localisation Sénégal.
- D'autres résultats visibles sont également des pages officielles 1xBet / magasin de codes.
- BTTSPredict n'apparaît pas dans les résultats visibles de cette capture.
- Signal à étudier : une requête en anglais renvoie des pages officielles localisées en français pour le Sénégal. L'alignement langue/pays peut compter dans la concurrence réelle.

### 888Starz — `code promo 888starz` (FR, Sénégal)
- Les premiers résultats visibles comprennent 888starz.bi, qui cible la vérification du coupon, puis ParierFacile avec un code et une offre présentés dans le titre.
- Un aperçu IA apparaît également dans la page de résultats.
- BTTSPredict n'apparaît pas dans les résultats visibles de cette capture.

### MelBet — `برومو كود melbet` (AR, Sénégal)
- Les premiers résultats visibles comprennent plusieurs vidéos YouTube récentes autour du code promo et du bonus MelBet.
- Une page MelBet.org consacrée aux codes promo apparaît aussi.
- L'intention observée est donc mixte : code, bonus et tutoriel vidéo.
- BTTSPredict n'apparaît pas dans les résultats visibles de cette capture mobile.

Ces constats sont des observations ponctuelles de SERP. Les résultats peuvent varier selon le compte, l'appareil, la localisation, la langue et le moment.

## 4. Ce que font les concurrents sur leurs pages

### Linebet — SportyTrader
- H1 daté : code promo Linebet en décembre 2026, bonus annoncé et code SPORTYVIP.
- Le code est placé dans le bloc d'ouverture avec un CTA d'inscription.
- Note affichée, date de vérification et auteur identifiés.
- Tableaux d'offres par pays, dont Sénégal, Côte d'Ivoire et Cameroun.
- Plusieurs CTA et blocs de copie du code.
- La page rend l'offre et sa cible géographique très explicites dès le début.

### 1xBet — TopMercato
- H1 daté, code TM1BET et bonus annoncés dès le haut de page.
- Bouton d'activation et mention « vérifié aujourd'hui ».
- Tableaux détaillés par pays : code, montant, dépôt minimum, exigences de mise, délai et âge minimum.
- Le contenu est beaucoup plus spécifique au pays et à l'offre.
- Les montants et conditions sont les affirmations de cette page concurrente ; ils n'ont pas été validés indépendamment et ne doivent pas être copiés.

### MelBet — Bookmakers.sn
- Article spécifiquement ciblé Sénégal, publié en juillet 2024 et modifié en août 2024.
- Code, pourcentage et montant en CFA sont annoncés dès l'introduction.
- Étapes d'inscription concrètes et exemples chiffrés.
- L'article est ancien et comporte des affirmations promotionnelles non confirmées pendant cet audit. Il montre une forte localisation éditoriale, mais pas une preuve de fiabilité de l'offre.

### 888Starz — SportyTrader
- H1 daté, code STYVIP8 et montant du bonus dans le titre.
- Code et CTA d'inscription visibles au premier écran.
- Date de vérification et auteur affichés.
- Tableaux d'offres par pays (notamment Pologne, Égypte, Kenya et offre globale).
- Le contenu distingue les offres sport et casino et expose les modalités annoncées.
- Les montants restent des affirmations concurrentes non vérifiées indépendamment.

## 5. Écart constaté avec BTTSPredict

### Points déjà présents
- Les quatre pages BTTSPredict affichent le code partenaire exact et un lien affilié principal.
- Les titres contiennent la marque, le code ou l'intention promo et une indication de bonus.
- Les pages ont une structure mobile et les codes sont présents dans le HTML récupéré.
- La page Linebet présente VISION221 et le CTA Linebet dans la partie initiale.
- La page 1xBet EN présente vipbtts, l'offre annoncée et le CTA dans la partie initiale.
- La page MelBet AR présente Bttswin, l'offre annoncée et les instructions en arabe.
- La page 888Starz présente btts221, le bonus annoncé et les CTA.

### Écarts probables à approfondir
1. **Preuve de vérification :** les concurrents affichent souvent une date de vérification, un auteur, une note ou des détails d'offre par pays. BTTSPredict indique surtout que le code est publié par le site et doit être vérifié par l'utilisateur auprès de l'opérateur. C'est plus prudent, mais cela apporte moins de preuve visible.
2. **Localisation :** les concurrents détaillent le Sénégal, les devises et parfois les conditions locales. BTTSPredict présente davantage une portée internationale annoncée, avec peu de détails vérifiables par pays.
3. **Valeur spécifique :** les pages concurrentes ajoutent des tableaux comparatifs et des conditions concrètes. BTTSPredict répète plusieurs fois les mêmes précautions, les étapes de vérification et les limites de disponibilité.
4. **Extraits :** les concurrents exposent un code, un bonus et un angle géographique dans le titre et l'extrait. BTTSPredict mentionne également le code et le bonus, mais ses descriptions mettent beaucoup l'accent sur les vérifications, l'accès au service et les conditions à contrôler.
5. **Langue/intention :** pour 1xBet, Google affiche la page officielle Sénégal en français sur une requête anglaise ; pour MelBet arabe, les vidéos occupent une place visible. Il faut étudier l'intention exacte par requête et ne pas supposer qu'une traduction littérale suffit.

## 6. Causes classées par niveau de preuve

### Confirmé par les captures / HTML récupéré
- Les concurrents visibles sur les captures occupent les premiers résultats, alors que BTTSPredict n'est pas visible dans les premiers résultats extraits pour ces quatre requêtes.
- Plusieurs concurrents affichent code + bonus + pays + CTA dans le titre, l'extrait ou le premier écran.
- Les pages concurrentes accessibles ajoutent des éléments localisés, tableaux et dates de vérification.
- Les pages BTTSPredict contiennent déjà les codes et les CTA dans leur HTML.

### Probable, à confirmer
- Le faible CTR provient d'abord des positions moyennes autour de 20–26, plus que d'un mauvais titre seul.
- Le manque de preuves vérifiables et de détails spécifiques au pays réduit la compétitivité face aux pages concurrentes.
- Les répétitions génériques peuvent affaiblir la valeur ajoutée perçue.
- Le ciblage « Sénégal » de la page Linebet peut limiter l'adéquation à une demande internationale plus large, mais cela doit être vérifié avec les requêtes/pays GSC avant toute modification.

### Non vérifié
- Autorité de domaine et profil de backlinks des concurrents.
- Taux de clic réel des concurrents.
- Conversions et inscriptions des concurrents.
- Validité réelle des codes, bonus et conditions affichés par les concurrents.
- Effet exact des aperçus IA sur le CTR de BTTSPredict.
- Positionnement SERP stable dans plusieurs comptes et localisations.

## 7. Limites de capture

- Les captures Google et pages ont été demandées en pleine page sur viewport mobile 390 px.
- Les captures desktop n'ont pas pu être produites dans cette session : les moteurs de capture ont échoué sur les tentatives desktop.
- Les pages officielles Linebet, 1xBet, MelBet et 888Starz ont renvoyé un blocage géographique HTTP 203 depuis le proxy de capture (adresse de sortie hors Sénégal). Leur interface officielle n'a donc pas pu être inspectée directement ; les SERP et les pages tierces restent exploitables.
- Les URL de captures Firecrawl sont temporaires et peuvent expirer. Elles sont jointes ci-dessous comme aperçus.
- Les captures ont été générées, mais l'ouverture manuelle de chaque image n'a pas pu être réalisée dans cet environnement. Les constats de structure reposent sur le texte/HTML extrait. Ne pas déclarer l'inspection pixel par pixel terminée.

## 8. Aperçus des captures mobiles

### Google
- [SERP Google — Linebet FR / Sénégal](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-70ef784a-8c5a-45f3-89dd-e3119768baa5.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518534&Signature=eSbRYk7fED3AD%2FTBVfKohjRhGw%2BA8Wm9x0IsV8eLYwsQ2FBd%2FDOBKMj5DNQgyCk9DYsj1bR4XfcylOwm0hE6sovds6FPxf5w1xx%2FyfjGt8eQ4XpkoQcTmwfpXIro7sCDdDQGxWsMD5spiLzl54dzcdk%2By541VNGS4MOhDm7a71%2BLnxS7dj2AsKH5mGV%2BmCK0AORkwdMtedI%2BYUowtjHmq19Md4%2BAeRR%2B%2BvKHt2%2BfkVLEvtnbMVCptupYtPMDsW3nX9jx8dFwG9QWYVBU1tGAEMAH0oOcsOZMe3y9Ow2wQ7zXNXKSEyeerbZWmsxjwe2jqthIw6XlWcEqKTUpgh%2BIkw%3D%3D)
- [SERP Google — 888Starz FR / Sénégal](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-a88416da-b27f-4107-80c9-b7b5b45a16cb.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518534&Signature=iyIU6y2DnyU29oUY4w4IpvU27felxrZRWJB%2BrKAMH01wuNg%2B%2FCO1E%2BMQrbVhD2cRAKWLuy1Cd5qmmiIenWokpte%2F5UwC0wa9%2FzCBSnwW7MSwQ%2FCZMKhh9NP%2BD8KT0pgNBFzc%2F%2FsCOCkjlFCrMMyfkz5QB5%2FoeKyUcoGbXt56AlhnVhToTahn%2BKljm1pJ%2F%2Bw8HYQsN%2FptlSzRzm8qL8qYUMf8F4qel7WgQ65tu5EiVDnWGL85lvKVcnzQBSEWFDdtjOr6zqs%2Bm8Y1aay%2B4xFuIe5CdCy%2BDR928UzA%2FVgn026QEiXPbBjOHVDvGZuDCCxsvsj2i%2FZW5mQYbNLF2n69Ig%3D%3D)
- [SERP Google — 1xBet EN / Sénégal](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-23390d8e-90c4-492a-b20e-3d0b7b07d229.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518535&Signature=FKYtLHbUpZqFYcK%2Bje5Qg2tuGDpk5G2iscFq4yMqdCJKX08L5Gwm3p0QKcjAuUIinIk33kwlbBSjZ%2FyoYft%2BlLNJeIRzhaNyniXVOgam6EJEgIjNQlBvvyZO%2BOyUh8aq8eesd7iKjVTudq8qxqvu84Xbema%2Bra9YU4BeZ6g9tnvC8YakafdYMqnHaWGzVOqgCD9Ec9%2B8dsks6cqjEpQX10v9ukXc9zU7nrLFs5kU%2BZpBoTtM11pyFJeOzdzH6u1vMleGpkCldnGeLPsjCeMqZ4nMKGCKszBuKVL0h5uApkJZcrnjKG9yClcwgg7IMTykBDvP9zDTt%2Fqio7XJkItvig%3D%3D)
- [SERP Google — MelBet AR / Sénégal](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-a304c9e0-4218-439c-a653-15991bd841a3.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518566&Signature=GO7VgJcdmWt3vxh%2BYT6lSw61CLqsuUzOAX2xJ6Y67xv7mkE94wILvI3ULimG4aFTNOHfhuqW6Lb3LTwLi5IENqxufZuP1eDv0G0DG4Jj640dQe1yJQ4KISD0lznNKGP3LXaYQSGVUkXEXn1sIKB8ta9jP1LYhKzwFSzh5m6%2BfJkGlTNd9QpSImcDFNi2Ha844twTtgGWWl0xdR0ynRwSIaVgLYqVsYIHScpYSKEoGsk4r%2BUD9NV%2BmUUJ2uyv6XDvl0MYjfJOq9y0QBAQeaZIZT6VR%2FaZhx61RIK2HUjTQQHzs4sOffZB8L6SiMO14d2g%2Bpjz3AmiF0tnG5IVgOnNdQ%3D%3D)

### Pages concurrentes
- [Linebet — SportyTrader](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-1189ec02-4512-4177-a9fc-78711b2bbd9f.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518480&Signature=tp8hwSVvAYi08j%2B1AgECTGtyYiG0lCUM5ZcGQlKCXHxq83pKEF0pulNHpLTsMlJbSNsKc9a9L%2FO7tl%2FESRxhu4lztlCaSrvwEKkeOPsPnGwWyeinjfL2UfuyNika2wiM7zAIhasvK0lZC9HDSbcYOOc%2FIJY5IJcnZaeCLv4o6Q1lahi8clQ%2BYprJOy7DfVBlMtpz45KZ2P9Xsq9uq0SErgg4A6ymEq6HeAy%2BI7yqJ4Z%2FzGfRnQh4ANvZty1gO1rchviArOD6MfkAqza7BSCYAUczXc9mMwsscQCfhZN9uwa0xXv7%2Fs7xesNveY43y1mqgm2Jw4yt3Og8Oq%2F9slhYKg%3D%3D)
- [MelBet — Bookmakers.sn](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-b10ac066-569d-4691-aeab-0e3b15ee93a9.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518483&Signature=k3ys4retysUS9%2FM1y8%2Fbz9Hz%2BHz2dMI5pluwPlkglV%2F%2F%2FlfM04ONYW0oieyybwCV1NtJAYsqXsRPhTbVo%2BRmshU50DOxTn5mY3z%2BK1d%2BcQsGhsn9weaOp53Asn3QmwHV1Epv%2BPNNS%2FqHM5fEvxzwritfiycc5tHo0w45dqX75Gq1DFozdVzH%2FPNVf%2Bf7r5gWxMmjRaB%2FKI0KR1b66I1XGyKYvlPwKes%2FV9jSGvagUFpc9GJK6jOZBdPf1Z5tUSWZbpm18jeLAQSQtNKOO%2FaogXO2a97GWoTcSzaM1xA2Lq6Mq2tv0JULBEGTJ6g4Nqphm7434YsHWkdmvQtVv%2BNGrA%3D%3D)
- [888Starz — SportyTrader](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-afcd9399-5689-49e5-a831-31410649c7ff.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518484&Signature=kr3CK%2Bv1w9YPGcLkXijprAtfKz1WLwN7W%2BSGNVMSmDj1LcH0AK201J%2BJV3V75ux3lp9SjfrBcoHdnkJX8hycL%2FlfDNUGkkT%2BtA%2BWPDhY5nps7xTiiAPF7vIj3yZ%2B8REu%2BSsOMiwIt7A50D0L4FPPSpQvV5yE8LsdxVOBPRe6YlW6fJihM0lNciMSXqbA6YDUFR4EWauaHU8K%2BlRebIoJcfREM9nAo1Nz4zjKNumRxntH2nFGZYFw7L4u6katrJyBqpM6tGO7gt1jbMY%2B0HafoQEXunatODdcCDvkJwbEVPW9%2FsYOzDQYaOLFOS01vosnbpBfs7AMNU6LiE5mboaDxA%3D%3D)

### Pages BTTSPredict
- [Linebet — BTTSPredict](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-a8926d8e-f7f0-4346-9dc1-4929d806a8da.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518459&Signature=uLuiebJvlGyrkFIwZfCbfX4iZRI6cpee%2BAklv%2F%2BsiYC8eK%2B5wawGk1vKXOw2%2FNlicy4GykQm9wKzfQSXwSNeDs1RUSyep1Mj6mnA%2F%2F4AvbFu5YY0SmD1uDBm%2FfgCoF%2B2hC%2BLC6s1WZqbbU2o8NFAB0x26r5acO4Yima2J5U3U%2B%2F5SGgd3mrYVUmy03cjO%2BqnuJCMayjiel8jrX1%2BMH5EUVatoWkfBp0Q6BymbjBaRh8PP90DVyFN6dZIe3j8YuleQhdK%2Fdrxt%2B89kr0lyuCSHPLygt04mKzfpMkOQywxBsfRsIQCi71XyWMerYp3VxCEGR1K9gc3rW9GQ7rqxSdAiQ%3D%3D)
- [1xBet — BTTSPredict EN](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-10a279fa-91ad-41de-abe3-4b79e73f687d.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518575&Signature=r6FxkD6qGMlhtoBnASn4%2FWeG355ekSGv9x3BlS5O1dGElSm0GyF6XgK%2Br5G0VnTAf4JnePTKN6yHxGxOL6QQk5GIsGjciO9yb3ecWIhN05CIDONBoLc%2B4hH9t02%2BdShntA%2BF6rcNnkARNoueaK03ZjPdP26CinWWA3ljilmu763uMnVC%2BAsRZmTDwdvzRIDDX3O3U%2Bz%2B9ijyzjRGAIqKcXvPu8Rz%2BiBAu2uzpNjEn2iXbznQo12xpMxicTQVQYEKDbUjdmuvqTwE5AvqJeOYxKg%2FtWSV21JzdZ3J7%2FZWigQMrGM3ABcA6M0iZxB54IcCaBoiEjNI5dA79xYVC26G%2BQ%3D%3D)
- [MelBet — BTTSPredict AR](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-4e5b8784-0a9a-48cb-95ae-43b34619954c.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518547&Signature=Qewa0FOUIaMnhHDBAYENo7zrZmvB%2FduyCy1cIMUuWc1HiPcHjsS%2B%2FuPEd4%2BniplM%2FvTppsiZedwE%2BjNCjE9RG8XbeCabJcj6btVz0S4PQkg8RFymb10jmi9ifmsYL5mLcBZ29NKde8Zts9WDYR3yvMdpW83o5Lqcj%2BZ6JkhwyhPdJb%2FJcR6bRvTQvOi%2BYBLGi%2B43D%2F5kqqqB1I4YMtJQtM82eAsQYUoYKZjlhNsVdY6F3jNvAxfwyG5WUoFEbKUf6dujKF%2BIfxZNDtktuw3EVmJhK9KKoKrim0Ws7LnF6p9uMU0UbqwqGtLQ1oyvEXnKU0CC9mtiy2qTJ0CwTtfODA%3D%3D)
- [888Starz — BTTSPredict](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-f1419a36-ee16-4222-b746-a75d2ccd3a42.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797518548&Signature=rxJBL7ZZ5b%2Bkwztzn1SFUTtRlJq%2F59np0wRIA8uHDLgElSTHQFge2cHJ%2Blo%2BScTJi%2BmBvlw%2BFA7wsGCskkdfpTyOMSp2sdTu%2FHztMNGPsUSUo2evnI%2FOlZLFWpQeVvah3SBq5QL6FiUzAZ8j6glvzMsD%2FdZ32nybVNQuSf%2BNDnaHk5ONN6cklqlncHEXDEPZrsMfqlHh%2F5kSfYtpp3CE2T2my3Fgly5R3eW02o5gA1Dqby9mJQ1Dqbs%2B0LjZc256CQ7DMSxZV2OcM9VLN4WmqT2RvYFvPyhYX3Te2bPt66ls%2BqPagVMqLLV%2FQDEYEGh0rs%2F2kqFkJL1dqbOi6HqTSQ%3D%3D)

## 9. Conclusion et prochaine étape

Le premier diagnostic pointe d'abord vers un problème de classement : les pages apparaissent en moyenne vers la deuxième ou troisième page, ce qui suffit à expliquer une grande partie des impressions sans clic. Le snippet et l'offre présentée peuvent ensuite aggraver le problème, surtout face à des concurrents qui affichent immédiatement un code, un bonus, un pays, une date de vérification et des détails concrets.

La prochaine étape doit être de récupérer et vérifier l'export GSC brut le plus récent, puis d'associer chaque requête aux pages exactes, pays, appareils et positions. Ensuite, faire une comparaison SERP requête par requête et une inspection visuelle réelle des captures mobile. Aucun texte, code, lien affilié, URL, métadonnée ou page BTTSPredict n'a été modifié pendant cette session.
