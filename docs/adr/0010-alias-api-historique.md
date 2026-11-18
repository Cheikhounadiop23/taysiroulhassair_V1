# 0010 — Alias `/api` conservé pour compatibilité

- **Statut :** Accepté, temporaire
- **Date :** octobre 2026
- **Décideur(s) :** à renseigner

## Contexte

FastAPI exposait ses routes sous `/api/v1` **et** sous `/api`. Des clients
inconnus pouvaient utiliser le second préfixe. L'audit du frontend n'a trouvé
aucun appel sous `/api` sans `v1`
([audit-frontend-formulaires.md](../audit-frontend-formulaires.md)).

## Décision

Toutes les routes sont enregistrées deux fois (`api.v1.*` et `api.legacy.*`),
sauf la suppression de dossier, réservée à `/api/v1`. L'alias renvoie les
réponses Laravel, il ne reproduit pas les formats FastAPI.

## Conséquences

- Surface d'attaque doublée ; chaque middleware, limite et test doit couvrir les
  deux préfixes (c'est fait : `test_body_limits_also_cover_the_legacy_api_prefix`,
  `ApiCompatibilityAliasTest`).
- Les clients historiques reçoivent de toute façon des formats différents :
  l'alias ne garantit pas leur fonctionnement.

## Recommandation

Fixer une date de retrait. Avant cela, vérifier dans les journaux d'accès de
l'hébergeur qu'aucune requête n'arrive encore sous `/api/` sans `v1`.

## Liens

- [backend/routes/api.php](../../backend/routes/api.php)
