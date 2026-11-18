# 0005 — Colonnes dédiées + `payload` JSON pour les soumissions

- **Statut :** Accepté
- **Date :** 2026-10-19 (migration `create_submission_tables`)
- **Décideur(s) :** à renseigner

## Contexte

Les formulaires collectent plus de champs que ce dont l'administration a besoin
pour trier les dossiers, et ces champs changent avec le contenu des pages
(contact : 18 champs ; candidature : 20).

## Décision

- Chaque table de soumission a des **colonnes** pour les champs de tri et
  d'identification (référence, nom, email, téléphone, parcours/programme,
  statut).
- L'ensemble des champs **validés** est aussi conservé dans une colonne JSON
  `payload`. Les champs non déclarés dans les Form Requests ne sont jamais
  enregistrés.
- Pour 16 champs (contexte du contact, motivation et profil de la
  préinscription, profil de la candidature), `payload` est le **seul** stockage.

## Options écartées

- **Une colonne par champ** : migration à chaque changement de formulaire.
  Raison exacte du rejet : *à confirmer*.
- **Tout en JSON** : impossible d'indexer et de trier les dossiers.

## Conséquences

- On peut ajouter un champ au formulaire sans migration.
- Les champs uniquement en `payload` ne peuvent être ni indexés, ni filtrés, ni
  contraints par la base. Le détail admin doit les extraire un par un
  (`DossierController::contactDetail`, etc.).
- Une rectification de donnée personnelle doit modifier la colonne **et**
  `payload` quand les deux la portent.
- Un champ devenu un critère de tri (par exemple le campus ou la motivation
  d'une candidature) doit être promu en colonne, avec une migration de reprise.

## Liens

- [donnees-personnelles.md](../donnees-personnelles.md), section « Où vit chaque champ »
- [Registre de dette](../dette-technique.md), DT-08
