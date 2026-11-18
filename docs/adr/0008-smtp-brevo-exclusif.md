# 0008 — Brevo SMTP comme seul transport d'email

- **Statut :** Accepté, à revoir
- **Date :** octobre 2026
- **Décideur(s) :** à renseigner

## Contexte

Le projet dispose d'un compte Brevo. FastAPI utilisait son API REST ; Laravel
sait parler SMTP nativement.

## Décision

Le job d'email et `app:check-environment` n'acceptent qu'une configuration
précise : mailer `smtp`, hôte `smtp-relay.brevo.com`, port 587/`smtp` ou
465/`smtps`, identifiants non vides et non factices. Toute autre configuration
fait échouer le job avant l'envoi.

## Options écartées

- **Vérifier seulement la cohérence de la configuration**, quel que soit le
  fournisseur : raison du rejet *à confirmer*. L'intention probable est
  d'empêcher qu'une configuration incomplète passe pour un succès silencieux
  (voir `test_missing_smtp_configuration_throws_instead_of_succeeding_silently`).

## Conséquences

- Une configuration incomplète ne passe jamais inaperçue.
- **Coût :** changer de fournisseur demande une modification de code.
- **Coût :** en local, la configuration recommandée (`MAIL_MAILER=log`, voir
  [nouvelle-machine.md](../nouvelle-machine.md) § 11) fait échouer chaque job
  trois fois, puis le place dans `failed_jobs`. On ne peut donc pas tester le
  rendu des emails de bout en bout en local (DT-04).
- La clé SMTP Brevo est restreinte par IP : l'IP du serveur de production doit
  être autorisée dans Brevo.

## Recommandation

Remplacer cet ADR par un nouveau : accepter tout mailer configuré de façon
cohérente, et réserver l'exigence `smtp` + fournisseur à `APP_ENV=production`.

## Liens

- [backend/app/Jobs/SendSubmissionEmail.php](../../backend/app/Jobs/SendSubmissionEmail.php) (`assertMailConfiguration`)
- [backend/app/Console/Commands/CheckEnvironment.php](../../backend/app/Console/Commands/CheckEnvironment.php)
