# Données personnelles traitées par l’API Laravel

État de la phase 4. Les formulaires sont reçus sous `/api/v1`; les noms de champs validés et les colonnes sont décrits par les Form Requests et migrations de `backend/`.

| Données | Finalité | Stockage |
|---|---|---|
| Contact : prénom, nom, email, téléphone, objet, message et champs de contexte validés | Répondre au contact et transmettre sa demande à l’association | Base MySQL `contacts`; les champs validés sont aussi conservés dans `payload` |
| Préinscription : nom complet, email, téléphone, programme, niveau d’études, nationalité, pays, date de naissance, motivation, sources | Traiter la demande de préinscription et envoyer les confirmations prévues | Base MySQL `pre_registrations`; champs validés dans `payload` |
| Adhésion : nom, email, WhatsApp, club, année d’études, campus, motivations, compétences | Traiter la demande d’adhésion | Base MySQL `club_joins`; champs validés dans `payload` |
| Candidature : identité, email, téléphones, parcours, motivation, données de profil et de scolarité | Examiner la candidature | Base MySQL `applications`; champs validés dans `payload` |
| Fichiers de candidature : nom d’origine, type MIME détecté, taille, SHA-256 et expiration | Conserver les pièces du dossier et contrôler leur intégrité | Métadonnées dans MySQL `application_files`; contenu sous `storage/app/private/applications/`, avec un nom UUID généré |
| Consentement | Documenter l’accord associé à la soumission | `consent`, `consent_at` et `consent_version` dans les tables métier |

## Où vit chaque champ

La colonne `payload` n'est pas une copie des colonnes dédiées : pour une partie
des champs, elle est le **seul** stockage. Les formulaires collectent plus de
champs que les tables n'ont de colonnes, et le surplus n'existe que là.

| Dossier | Champs en colonnes | Champs uniquement dans `payload` |
|---|---|---|
| Contact | prénom, nom, email, téléphone, objet, message | profil, ville, provenance, sujet, urgence, canal de réponse préféré, programme visé, campus, rentrée, niveau, internat |
| Préinscription | page source, nom complet, prénom, nom, email, téléphone, programme, campus, internat, niveau d'études | motivation, nationalité, pays, date de naissance, sources |
| Adhésion | tous les champs du formulaire | aucun |
| Candidature | référence, parcours, prénom, nom, email, téléphone, statut | motivation, date de naissance, genre, nationalité, pays de résidence, téléphone du parent, campus, diplôme, année du diplôme, programmes, niveaux, sources |

Ces 16 champs de contact et de préinscription étaient enregistrés sans jamais
être affichés dans l'espace d'administration : la motivation d'un candidat en
préinscription, par exemple, n'était lisible par personne. Ils sont désormais
exposés par le détail de dossier.

Conséquence pour l'effacement : supprimer une donnée d'un dossier demande de
traiter la colonne **et** le `payload` quand les deux la portent. La
suppression d'un dossier depuis l'espace d'administration retire la ligne
entière, donc les deux à la fois.

## Accès et services externes

Le contenu des fichiers se trouve sur le disque local privé `storage/app/private`, jamais dans `public/`; aucun lien public ou endpoint de téléchargement n’est créé en phase 4. Les traitements applicatifs accèdent aux données via Laravel et le compte SQL `daara_app`. Les administrateurs système ayant accès au compte d’hébergement ou au disque peuvent également accéder aux fichiers.

Les notifications email configurées sont envoyées par le SMTP Brevo. Les emails concernés transmettent à Brevo les champs affichés dans leur contenu (par exemple nom et email de contact, message, référence et parcours). Les pièces jointes ne sont pas ajoutées aux emails. Cloudinary reste un emplacement d’extension documenté; aucune implémentation ni migration vers Cloudinary n’est activée.

## Durée de conservation

**Décision du responsable des données, 24 octobre 2026 : aucune durée de conservation n’est définie et aucun effacement automatique n’est effectué, pour aucune catégorie de données.** Cela couvre les dossiers, messages, préinscriptions, adhésions, preuves de consentement et pièces jointes.

En conséquence, `DOCUMENT_RETENTION_MONTHS` vaut `0`, les pièces jointes ne reçoivent pas de date d’expiration, et la purge quotidienne n’est pas enregistrée dans le planificateur. Les dates d’expiration posées sous la proposition antérieure de 12 mois ont été effacées par la migration `2026_10_24_010000_clear_application_file_expiry` afin que le code ne contredise pas la décision.

La suppression est désormais possible au cas par cas : un administrateur disposant de `can_delete_submissions` peut supprimer un dossier depuis l’espace d’administration, ce qui retire le dossier, son historique, ses pièces jointes et leur contenu sur le disque privé. C’est le seul mécanisme d’effacement en place, et il est manuel et audité.

Conserver sans limite des pièces d’identité et des dossiers de candidature est une décision qui doit pouvoir être justifiée auprès des personnes concernées et d’une autorité de contrôle. Pour revenir à une durée définie, il suffit de renseigner `DOCUMENT_RETENTION_MONTHS` : la purge se réenregistre et les fichiers déposés ensuite reçoivent une échéance. Les fichiers déjà déposés devront recevoir une échéance séparément.

Avant de recevoir de vrais formulaires, renseigner `CONSENT_VERSION` avec l’identifiant approuvé de la notice. La version n’est pas devinée par le code; tant qu’elle est vide, la création des soumissions retourne une erreur de configuration et aucune demande n’est enregistrée.
