# Registre des décisions d'architecture (ADR)

Un ADR consigne **une** décision qui engage le projet : le contexte qui l'a
motivée, ce qui a été choisi, et ce que ce choix coûte. Il sert à savoir, des
mois plus tard, si une contrainte est voulue ou accidentelle, et donc si on peut
la remettre en cause.

## Règles

- Un fichier par décision : `NNNN-titre-court.md`, numéroté dans l'ordre.
- Un ADR accepté ne se réécrit pas. Pour changer d'avis, on écrit un nouvel ADR
  qui **remplace** l'ancien, et on passe l'ancien au statut `Remplacé par NNNN`.
- Statuts : `Proposé`, `Accepté`, `Remplacé par NNNN`, `Abandonné`.
- Écrire l'ADR **avant** ou **avec** la modification de code, dans le même
  commit ou la même pull request.

## ADR rétrospectifs

Les ADR 0001 à 0012 ont été rédigés le 2026-11-17 à partir du code, des
migrations et de la documentation existante. Ils décrivent des décisions déjà
appliquées. Lorsque la raison d'un choix n'était écrite nulle part, elle est
marquée **« à confirmer »** : il faut la faire valider par la personne qui a pris
la décision, ou ouvrir un nouvel ADR si la décision ne tient plus.

## Index

| N° | Décision | Statut |
|---|---|---|
| [0001](0001-laravel-remplace-fastapi.md) | Laravel remplace FastAPI comme seul backend | Accepté |
| [0002](0002-mysql-et-services-en-base.md) | MySQL, avec file d'attente, cache et sessions en base | Accepté |
| [0003](0003-jetons-sanctum-session-storage.md) | Jetons Sanctum opaques, conservés en `sessionStorage` | Accepté |
| [0004](0004-idempotence-des-soumissions.md) | Idempotence des soumissions par clé UUID stockée en base | Accepté, défaut connu |
| [0005](0005-colonnes-et-payload-json.md) | Colonnes dédiées + `payload` JSON pour les soumissions | Accepté |
| [0006](0006-stockage-prive-local-des-pieces.md) | Pièces jointes sur disque local privé, derrière une interface | Accepté |
| [0007](0007-notifications-par-intentions-uniques.md) | Notifications par intentions uniques et jobs `afterCommit` | Accepté |
| [0008](0008-smtp-brevo-exclusif.md) | Brevo SMTP comme seul transport d'email | Accepté, à revoir |
| [0009](0009-conservation-sans-limite.md) | Conservation des données sans limite de durée | Accepté, à revoir |
| [0010](0010-alias-api-historique.md) | Alias `/api` conservé pour compatibilité | Accepté, temporaire |
| [0011](0011-permissions-booleennes-par-compte.md) | Permissions booléennes par compte plutôt que des rôles | Accepté |
| [0012](0012-csp-stricte-unsafe-inline.md) | CSP avec `'unsafe-inline'` pour les scripts | Remplacé par 0013 |
| [0013](0013-csp-nonce-par-requete.md) | Nonce CSP par requête pour les scripts | Accepté |

## Modèle

```markdown
# NNNN — Titre

- **Statut :** Proposé
- **Date :** AAAA-MM-JJ
- **Décideur(s) :** …

## Contexte
Ce qui oblige à choisir maintenant. Les contraintes, les faits.

## Décision
Ce qui est choisi, en une ou deux phrases affirmatives.

## Options écartées
Chaque alternative sérieuse et la raison de son rejet.

## Conséquences
Ce que la décision rend facile, ce qu'elle rend difficile, ce qu'il faudra surveiller.

## Liens
Code, documents, tickets concernés.
```
