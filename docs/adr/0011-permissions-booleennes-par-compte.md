# 0011 — Permissions booléennes par compte plutôt que des rôles

- **Statut :** Accepté
- **Date :** 2026-10-20 à 2026-10-24 (migrations `can_download_documents`, `can_update_submission_status`, `can_delete_submissions`)
- **Décideur(s) :** à renseigner

## Contexte

L'équipe d'administration est petite. Les actions sensibles (télécharger une
pièce d'identité, décider d'une candidature, supprimer définitivement) ne
doivent pas être accordées par défaut à toute personne qui peut lire les
dossiers.

## Décision

- `is_active` et `is_admin` donnent la lecture des dossiers.
- Trois drapeaux indépendants, `false` par défaut : `can_download_documents`,
  `can_update_submission_status`, `can_delete_submissions`.
- Les comptes sont créés uniquement par `php artisan app:create-admin`, qui
  demande chaque permission séparément. Aucune API ne crée ou modifie un compte.
- Chaque refus est journalisé dans `admin_audit_logs`.

## Options écartées

- **Rôles et politiques Laravel (Gates/Policies)** : plus de code pour trois
  permissions. Raison exacte : *à confirmer*.

## Conséquences

- Simple à comprendre et à tester (voir la [matrice des permissions](../matrices/permissions.md)).
- Modifier les droits d'un compte existant demande un accès direct à la base ou
  `php artisan tinker` : il n'existe pas de commande dédiée (DT-13).
- Au-delà de 4 ou 5 permissions, passer à des rôles deviendra préférable :
  écrire alors un nouvel ADR.

## Liens

- [backend/docs/api-administration.md](../../backend/docs/api-administration.md), section « Permissions »
