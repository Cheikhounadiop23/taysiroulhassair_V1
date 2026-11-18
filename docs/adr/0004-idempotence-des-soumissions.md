# 0004 — Idempotence des soumissions par clé UUID stockée en base

- **Statut :** Accepté (défaut DT-01 corrigé le 2026-11-18)
- **Date :** 2026-10-19 (migrations `submission_idempotency_keys`)
- **Décideur(s) :** à renseigner

## Contexte

Les formulaires publics sont souvent envoyés depuis des connexions mobiles
instables. Un double clic ou un nouvel essai après coupure ne doit pas créer
deux dossiers ni envoyer deux emails.

## Décision

- Le frontend génère une clé UUID par tentative et l'envoie dans
  `Idempotency-Key`. Il garde la même clé tant que la tentative peut être
  rejouée.
- Le middleware `RequireSubmissionIdempotencyKey` enregistre la clé avec une
  empreinte HMAC du contenu (fichiers compris), par route, pour 24 heures. Même
  clé + même contenu : la réponse d'origine est rejouée. Même clé + contenu
  différent : `409`.
- La clé est **facultative** : sans elle, la requête est traitée normalement.

## Conséquences

- Les doubles envois ordinaires sont absorbés ; le cas concurrent est testé
  (`test_concurrent_requests_with_the_same_key_create_one_submission_and_replay_one_reference`).
- Une purge horaire (`app:prune-idempotency-keys`) est nécessaire, donc le cron.
- **Défaut corrigé (DT-01, 2026-11-18) :** Laravel transforme les exceptions en
  réponses à l'intérieur du pipeline, si bien qu'une erreur 5xx survenue *après*
  la création du dossier validait la transaction, et le nouvel essai créait un
  doublon. Désormais, toute réponse ≥ 500 annule la transaction, et les pièces
  jointes sont effacées par un callback `DB::afterRollBack`. Les réponses 4xx
  restent validées, pour que le compteur du limiteur de débit (en base) soit
  conservé.
- **Défaut atténué (DT-02) :** la transaction est relancée jusqu'à 3 fois en cas
  de deadlock, ce qui réexécute toute la requête ; les fichiers de la tentative
  annulée sont maintenant effacés.

## Liens

- [backend/app/Http/Middleware/RequireSubmissionIdempotencyKey.php](../../backend/app/Http/Middleware/RequireSubmissionIdempotencyKey.php)
- [frontend/src/lib/idempotency.ts](../../frontend/src/lib/idempotency.ts)
- [Registre de dette](../dette-technique.md), DT-01 et DT-02
