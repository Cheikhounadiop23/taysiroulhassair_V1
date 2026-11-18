# 0007 — Notifications par intentions uniques et jobs `afterCommit`

- **Statut :** Accepté
- **Date :** 2026-10-20 (migration `submission_notification_intents`)
- **Décideur(s) :** à renseigner

## Contexte

Une soumission déclenche jusqu'à deux emails (confirmation au candidat, alerte à
l'administration). Les tentatives répétées des jobs, les workers concurrents ou
un rejeu de soumission ne doivent pas multiplier les envois. Les jobs ne doivent
pas contenir de données personnelles sérialisées.

## Décision

- Une ligne `submission_notification_intents` par (type de dossier, id,
  type de notification), avec contrainte unique et un état `pending`, `failed`
  ou `sent`.
- Le job n'est mis en file qu'à la création de l'intention, et seulement après
  la validation de la transaction (`afterCommit`).
- Le job ne transporte que le type de notification et l'identifiant ; il
  recharge le dossier au moment de l'envoi, et ne recrée rien si le dossier a été
  supprimé.

## Conséquences

- Livraison « au moins une fois » : un arrêt entre l'acceptation SMTP et
  l'écriture `sent` peut produire un second envoi (documenté).
- Le job verrouille le dossier et l'intention **pendant** l'appel SMTP, ce qui
  bloque une modification de statut ou une suppression de ce dossier pendant la
  latence du serveur mail (DT-03).
- Les adhésions aux clubs ne déclenchent aucune notification : le dispatcher ne
  gère pas `ClubJoin`. *À confirmer* : est-ce voulu ? (DT-05)

## Liens

- [backend/app/Services/SubmissionNotificationDispatcher.php](../../backend/app/Services/SubmissionNotificationDispatcher.php)
- [backend/app/Jobs/SendSubmissionEmail.php](../../backend/app/Jobs/SendSubmissionEmail.php)
