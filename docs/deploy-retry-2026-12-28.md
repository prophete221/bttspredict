# Redéploiement 2026-12-28

Production figée au 27/12 19:20 GMT alors que main contient les données du 28/12 (lastUpdated 2026-12-28T10:36:01Z, 15 pronostics). Runs planifiés #3287 et #3289 échoués à l étape de transfert FTP, rollback effectué, ancienne version restaurée. Ce commit déclenche un redéploiement code-only site-wide des données déjà présentes sur main, sans rafraîchissement ni modification de contenu protégé ou commercial.
