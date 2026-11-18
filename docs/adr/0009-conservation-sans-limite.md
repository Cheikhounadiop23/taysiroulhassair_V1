# 0009 — Conservation des données sans limite de durée

- **Statut :** Accepté, à revoir
- **Date :** 2026-10-24
- **Décideur(s) :** responsable des données (nom à renseigner)

## Contexte

Une proposition antérieure prévoyait de purger les pièces jointes après
12 mois. Le responsable des données a décidé de ne fixer aucune durée.

## Décision

Aucune durée de conservation et aucun effacement automatique, pour aucune
catégorie de données : dossiers, messages, préinscriptions, adhésions, preuves
de consentement, pièces jointes, journaux d'audit.

- `DOCUMENT_RETENTION_MONTHS=0` ; la purge quotidienne n'est pas planifiée.
- La migration `2026_10_24_010000_clear_application_file_expiry` a effacé les
  dates d'expiration posées sous la proposition de 12 mois.
- La suppression reste possible au cas par cas, par un administrateur qui a
  `can_delete_submissions`.

## Conséquences

- Aucune perte de dossier par purge.
- **Risque de conformité :** la loi sénégalaise n° 2008-12 sur les données
  personnelles (contrôlée par la CDP), et le RGPD pour les candidats résidant
  dans l'Union européenne, imposent une durée de conservation limitée et
  justifiée par la finalité. Une conservation indéfinie de pièces d'identité de
  candidats non retenus est difficile à justifier.
- Le volume du disque privé et de la base croît sans limite.

## Recommandation

Revoir la décision avec le responsable des données, par catégorie (par exemple :
candidature non retenue, candidature acceptée, message de contact). Le
mécanisme technique existe déjà : il suffit de régler
`DOCUMENT_RETENTION_MONTHS` et d'étendre la purge aux autres tables.

## Liens

- [donnees-personnelles.md](../donnees-personnelles.md)
- [Matrice des risques](../matrices/risques.md), R-04
