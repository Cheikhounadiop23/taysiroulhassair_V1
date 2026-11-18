# Matrice des risques

État au 2026-11-17. À revoir avant la mise en production, puis chaque trimestre
ou après tout incident.

**Probabilité (P) :** 1 = peu probable · 2 = possible · 3 = probable
**Impact (I) :** 1 = gêne limitée · 2 = sérieux (perte de temps, de confiance) · 3 = grave (données exposées ou perdues, obligation légale)
**Score = P × I.** 6 à 9 : à traiter en priorité · 3 à 4 : à planifier · 1 à 2 : à surveiller.

## Carte

|  | Impact 1 | Impact 2 | Impact 3 |
|---|---|---|---|
| **P 3** | R-12 | | R-02 |
| **P 2** | R-13, R-14 | R-07, R-08, R-11 | R-03, R-04, R-10 |
| **P 1** | | R-01 | R-05, R-06, R-09 |

## Registre

| ID | Risque | P | I | Score | Mesures en place | Action prévue | Responsable | Lien |
|---|---|---|---|---|---|---|---|---|
| R-02 | **Emails non envoyés en production** : worker ou cron absent, IP du serveur non autorisée chez Brevo | 3 | 3 | **9** | 3 tentatives, journal `email.delivery_failed`, `failed_jobs` | Confirmer l'hébergeur et les crons ; autoriser l'IP dans Brevo ; contrôle § 4.4 du guide | Propriétaire du déploiement | DT-22, [guide](../guide-execution.md) § 5 |
| R-03 | **Perte des pièces jointes** : un seul disque, aucune sauvegarde définie | 2 | 3 | **6** | Fichiers hors de `public/`, empreinte SHA-256 | Mettre en place et tester les sauvegardes base + disque | Propriétaire du déploiement | ADR 0006, [guide](../guide-execution.md) § 6 |
| R-04 | **Non-conformité sur la durée de conservation** (loi 2008-12, RGPD) | 2 | 3 | **6** | Suppression possible au cas par cas, journalisée | Fixer des durées par catégorie | Responsable des données | ADR 0009 |
| R-10 | **Connaissance concentrée sur une personne** : départ ou indisponibilité du développeur | 2 | 3 | **6** | Documentation abondante, ADR, ce guide | Désigner un second développeur ou prestataire qui a lu la doc et a déjà déployé une fois | Direction | [RACI](raci.md) |
| R-08 | **Atteinte à la crédibilité** : témoignages et photos fictifs, chiffres non vérifiés | 2 | 2 | 4 | Témoignages fictifs retirés le 2026-11-18 ; seuls des témoignages autorisés peuvent être publiés | Remplacer les photos de banque d'images, vérifier les chiffres | Direction (contenu) | DT-10 |
| R-01 | **Dossiers en double** après un nouvel essai | 1 | 2 | 2 | Idempotence ; rollback sur 5xx depuis le 2026-11-18 (DT-01 soldée) | Surveiller ; seul subsiste un envoi sans clé d'idempotence | Développeur | DT-01, ADR 0004 |
| R-07 | **Fichier malveillant** ouvert par un administrateur | 2 | 2 | 4 | Contrôle du type réel, doubles extensions refusées, `nosniff`, téléchargement réservé | Antivirus côté serveur | Développeur | DT-23 |
| R-11 | **Mise en production retardée** : hébergeur non choisi | 2 | 2 | 4 | Guide provisoire cPanel | Choisir l'hébergeur | Direction | DT-22 |
| R-05 | **Vol du jeton admin** par un script injecté | 1 | 3 | 3 | CSP stricte sur les destinations, `sessionStorage`, expiration à 8 h | Surveiller ; passer à un cookie `HttpOnly` si un domaine commun devient possible | Développeur | ADR 0003, ADR 0012 |
| R-06 | **Compromission du serveur** : accès aux fichiers et à la base | 1 | 3 | 3 | Utilisateur SQL dédié, secrets hors Git | Accès SSH restreint et nominatif ; mises à jour PHP | Propriétaire du déploiement | [permissions](permissions.md) |
| R-09 | **Force brute sur la connexion admin** | 1 | 3 | 3 | 5 essais/min par IP et par identifiant, mots de passe de 12 caractères minimum | Envisager une double authentification | Développeur | DT-15 |
| R-12 | **Données de mauvaise qualité** : dates, campus, téléphones en texte libre | 3 | 1 | 3 | Longueurs plafonnées | Typer les champs | Développeur | DT-08 |
| R-13 | **Évolutions du site ralenties** par la dette CSS | 2 | 1 | 2 | Nettoyage commencé | Migration page par page | Développeur | DT-06 |
| R-14 | **Données transmises à un tiers** (Brevo) dans le corps des emails | 2 | 1 | 2 | Pièces jointes jamais envoyées ; documenté | Le mentionner dans la politique de confidentialité | Responsable des données | [donnees-personnelles.md](../donnees-personnelles.md) |

## Risques acceptés

Un risque peut être accepté en connaissance de cause. Inscrire ici la décision,
la date et la personne qui l'a prise.

| ID | Décision | Date | Par |
|---|---|---|---|
| R-14 | Transmission à Brevo des champs affichés dans les emails | octobre 2026 | à renseigner |
