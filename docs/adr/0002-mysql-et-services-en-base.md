# 0002 — MySQL, avec file d'attente, cache et sessions en base

- **Statut :** Accepté
- **Date :** 2026-10-19 (migrations initiales)
- **Décideur(s) :** à renseigner

## Contexte

Le projet vise un hébergement mutualisé et un poste de développement WAMP sous
Windows. Redis ou un broker de messages ne sont pas garantis chez un hébergeur
mutualisé.

## Décision

- MySQL 8 (ou MariaDB compatible) est la seule base supportée ;
  `app:check-environment` exige `DB_CONNECTION=mysql`.
- La file d'attente (`QUEUE_CONNECTION=database`), le cache
  (`CACHE_STORE=database`) et les sessions (`SESSION_DRIVER=database`) utilisent
  aussi MySQL.
- Le moteur InnoDB est forcé dans `config/database.php`, car WAMP utilise MyISAM
  par défaut, qui ignore les clés étrangères.

## Options écartées

- **SQLite** : écarté après les incohérences constatées sous FastAPI ; pas de
  verrous de ligne (`lockForUpdate`), dont dépendent l'idempotence et les
  notifications.
- **Redis pour la file** : non garanti sur l'hébergement visé.

## Conséquences

- Un seul service à exploiter et à sauvegarder.
- La file en base exige un worker (`queue:work`) ou un cron
  (`queue:work --stop-when-empty`) : sans lui, aucun email ne part.
- Les tests tournent sur une vraie base MySQL dédiée (`daara_test_phase6`),
  protégée par `TestDatabaseGuard`.
- À fort volume, la file en base devient un point de contention ; ce n'est pas
  le cas au volume actuel.

## Liens

- [backend/config/database.php](../../backend/config/database.php)
- [backend/tests/Support/TestDatabaseGuard.php](../../backend/tests/Support/TestDatabaseGuard.php)
