# 0006 — Pièces jointes sur disque local privé, derrière une interface

- **Statut :** Accepté
- **Date :** octobre 2026 (« phase 4 » de [donnees-personnelles.md](../donnees-personnelles.md))
- **Décideur(s) :** à renseigner

## Contexte

Les candidatures portent des pièces d'identité et des diplômes. FastAPI les
envoyait à Cloudinary, avec des URL publiques. Les identifiants Cloudinary ne
sont pas configurés.

## Décision

- Les fichiers sont écrits sur le disque Laravel `private`
  (`storage/app/private/applications/{référence}/{uuid}.{ext}`), jamais sous
  `public/`.
- Ils ne sont accessibles que par l'endpoint admin de téléchargement, qui exige
  `can_download_documents`, vérifie le SHA-256 enregistré et journalise l'accès.
- L'accès passe par l'interface `DocumentStorage` ; l'implémentation actuelle est
  `LocalPrivateDocumentStorage`. Cloudinary reste un emplacement d'extension
  documenté, non implémenté.

## Options écartées

- **Cloudinary** : URL publiques et transfert de données sensibles à un tiers.
- **S3 ou équivalent** : *à confirmer* (coût, compte à ouvrir).

## Conséquences

- Pas de tiers pour les pièces ; contrôle d'intégrité à chaque lecture.
- Le backend est lié à **un seul serveur** : les fichiers doivent être
  sauvegardés avec la base, et un hébergement à disque éphémère les perdrait.
- Toute personne ayant accès au compte d'hébergement peut lire les fichiers.
- Changer de stockage revient à écrire une nouvelle implémentation de
  `DocumentStorage`, sans toucher aux contrôleurs.

## Liens

- [backend/app/Services/Documents/](../../backend/app/Services/Documents/)
- [Matrice des risques](../matrices/risques.md), R-03 et R-06
