# Moov'OPS - DataOps pipeline

## Objectif
Pipeline qui aspire en continu les donnees CityBikes (velos) et Open-Meteo (meteo), les croise et les stocke dans MySQL, historise.

## Architecture
- pipeline.js : script Node.js, Promise.all pour appels paralleles, boucle cron 10 min, try/catch
- MySQL : tables moovops_raw, stations, historique_dispo
- Utilisateur restreint moov_worker (pas de DROP)
- Docker Compose : db, phpmyadmin, metabase, app sur reseau prive moovnet, DB sans port expose
- Tests Jest : coords non vides, temperature -20..50, idempotence
- Backup compresse + date + purge >3j
- CI GitHub Actions lance les tests

## Securite
- Secrets via variables d'environnement
- User DB restreint (SELECT/INSERT/UPDATE uniquement)
- Reseau Docker prive, DB non exposee
- INSERT IGNORE pour idempotence

## Pour la defense orale
Expliquer chaine DataOps, choix techniques, gestion donnees, architecture, securite.