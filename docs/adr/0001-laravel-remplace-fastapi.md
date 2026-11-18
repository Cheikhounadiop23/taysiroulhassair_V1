# 0001 — Laravel remplace FastAPI comme seul backend

- **Statut :** Accepté
- **Date :** octobre 2026 (premières migrations Laravel datées du 2026-10-19)
- **Décideur(s) :** à renseigner

## Contexte

Le premier backend était une API FastAPI. Son audit
([audit-backend.md](../audit-backend.md)) a relevé une configuration par défaut
incohérente (connexion SQLite brute passée à du code ORM), des fichiers envoyés
à Cloudinary et des emails via l'API REST Brevo dans des tâches en arrière-plan
non persistées.

L'hébergement visé est un mutualisé Apache/cPanel (voir
[backend/README.md](../../backend/README.md)), où PHP est disponible partout et
où un processus Python permanent ne l'est pas forcément.

## Décision

Laravel 13 (PHP 8.3+) est le seul backend actif, sous `/api/v1`. Le code FastAPI
est archivé sur la branche `fastapi-archive` et le tag `fastapi-final`.

## Options écartées

- **Corriger FastAPI.** Raison exacte du rejet : *à confirmer*. Le choix de
  l'hébergement mutualisé est l'explication la plus cohérente avec la
  documentation.

## Conséquences

- Hébergement possible sur un mutualisé PHP sans processus permanent, à
  condition d'un cron pour `schedule:run` et pour la file d'attente.
- Les contrats historiques FastAPI ne sont pas reproduits à l'identique (voir
  [0010](0010-alias-api-historique.md)).
- Les documents de [historique/](../historique/) décrivent FastAPI et ne doivent
  pas servir de référence pour le code actuel.

## Liens

- [backend/docs/api-administration.md](../../backend/docs/api-administration.md)
