# Matrice des responsabilités (RACI)

Pour chaque activité, qui fait, qui décide, qui est consulté, qui est informé.

- **R — Réalise :** fait le travail.
- **A — Approuve :** décide et en répond. **Une seule** personne par ligne.
- **C — Consulté :** donne son avis avant.
- **I — Informé :** est prévenu après.

Les rôles ci-dessous reprennent ceux que la documentation cite déjà
(« responsable des données », « propriétaire du déploiement »). Une même personne
peut tenir plusieurs rôles ; il faut alors que ce soit écrit.

## Rôles

| Rôle | Description | Titulaire |
|---|---|---|
| **DIR** — Direction | Direction du daara ; arbitre les priorités et le budget | à renseigner |
| **RD** — Responsable des données | Décide des finalités, des durées de conservation, répond aux demandes des personnes | à renseigner |
| **PD** — Propriétaire du déploiement | Détient les accès d'hébergement ; déploie, sauvegarde, surveille | à renseigner |
| **DEV** — Développeur | Écrit et relit le code, tient les ADR, la dette et la traçabilité | à renseigner |
| **ADM** — Administrateur fonctionnel | Traite les dossiers dans l'espace admin | à renseigner |
| **COM** — Contenu | Rédige textes, actualités, témoignages, photos | à renseigner |

## Matrice

| Activité | DIR | RD | PD | DEV | ADM | COM |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| **Développement** | | | | | | |
| Développer une fonctionnalité | I | C* | I | **A/R** | C | |
| Relire une pull request | | | | **A/R** | | |
| Écrire un ADR | C | C* | C | **A/R** | | |
| Tenir le registre de dette et la matrice de traçabilité | I | | | **A/R** | | |
| Prioriser la dette et les fonctionnalités | **A** | C | C | R | C | |
| **Mise en production** | | | | | | |
| Choisir l'hébergeur | **A** | C | R | C | | |
| Appliquer une migration en production | | I | **A/R** | C | | |
| Déployer l'API | | | **A/R** | C | I | |
| Déployer le frontend | | | A | R | I | |
| Sauvegarder et tester une restauration | | I | **A/R** | | | |
| **Comptes et accès** | | | | | | |
| Créer un compte administrateur | I | C | **A/R** | | I | |
| Accorder téléchargement, statut ou suppression | I | **A** | R | | I | |
| Revoir les comptes et les accès (trimestriel) | I | **A** | R | C | | |
| Retirer les accès d'une personne qui part | I | I | **A/R** | | | |
| Faire tourner les secrets | | | **A/R** | C | | |
| **Données personnelles** | | | | | | |
| Fixer les durées de conservation | C | **A/R** | C | C | | |
| Traiter une demande d'accès ou de suppression | | **A** | | | R | |
| Tenir la documentation sur les données | | **A** | | R | | |
| **Exploitation** | | | | | | |
| Traiter les dossiers (lecture, statut) | | | | | **A/R** | |
| Surveiller les emails en échec | | | **A/R** | C | I | |
| Répondre à un incident technique | I | I | **A/R** | R | I | |
| Répondre à un incident de sécurité ou à une fuite de données | I | **A** | R | R | I | |
| **Contenu** | | | | | | |
| Publier une actualité ou modifier un texte | **A** | | | R | | R |
| Valider témoignages, photos et chiffres publiés | **A** | C | | | | R |

\* RD est consulté dès qu'une fonctionnalité collecte, stocke ou transmet une
nouvelle donnée personnelle.

## Règles

- Une ligne sans **A** est un trou : personne ne décide, donc rien ne se fait.
  Le cas typique : la durée de conservation et les sauvegardes restent
  indéfinies depuis octobre 2026.
- Revoir cette matrice à chaque arrivée ou départ dans l'équipe.
- En cas d'incident de sécurité impliquant des données personnelles, RD évalue
  s'il faut prévenir la CDP et les personnes concernées.
