# Données personnelles traitées par l’API Laravel

État de la phase 4. Les formulaires sont reçus sous `/api/v1`; les noms de champs validés et les colonnes sont décrits par les Form Requests et migrations de `backend-laravel/`.

| Données | Finalité | Stockage |
|---|---|---|
| Contact : prénom, nom, email, téléphone, objet, message et champs de contexte validés | Répondre au contact et transmettre sa demande à l’association | Base MySQL `contacts`; les champs validés sont aussi conservés dans `payload` |
| Préinscription : nom complet, email, téléphone, programme, niveau d’études, nationalité, pays, date de naissance, motivation, sources | Traiter la demande de préinscription et envoyer les confirmations prévues | Base MySQL `pre_registrations`; champs validés dans `payload` |
| Adhésion : nom, email, WhatsApp, club, année d’études, campus, motivations, compétences | Traiter la demande d’adhésion | Base MySQL `club_joins`; champs validés dans `payload` |
| Candidature : identité, email, téléphones, parcours, motivation, données de profil et de scolarité | Examiner la candidature | Base MySQL `applications`; champs validés dans `payload` |
| Fichiers de candidature : nom d’origine, type MIME détecté, taille, SHA-256 et expiration | Conserver les pièces du dossier et contrôler leur intégrité | Métadonnées dans MySQL `application_files`; contenu sous `storage/app/private/applications/`, avec un nom UUID généré |
| Consentement | Documenter l’accord associé à la soumission | `consent`, `consent_at` et `consent_version` dans les tables métier |

## Accès et services externes

Le contenu des fichiers se trouve sur le disque local privé `storage/app/private`, jamais dans `public/`; aucun lien public ou endpoint de téléchargement n’est créé en phase 4. Les traitements applicatifs accèdent aux données via Laravel et le compte SQL `daara_app`. Les administrateurs système ayant accès au compte d’hébergement ou au disque peuvent également accéder aux fichiers.

Les notifications email configurées sont envoyées par le SMTP Brevo. Les emails concernés transmettent à Brevo les champs affichés dans leur contenu (par exemple nom et email de contact, message, référence et parcours). Les pièces jointes ne sont pas ajoutées aux emails. Cloudinary reste un emplacement d’extension documenté; aucune implémentation ni migration vers Cloudinary n’est activée.

## Durée de conservation

La conservation des fichiers est configurée à **12 mois** après leur dépôt et une commande planifiée supprime les fichiers échus et leurs métadonnées. Cette durée est une proposition qui attend la validation du responsable des données. La durée de conservation des dossiers, messages et preuves de consentement n’a pas été fournie et n’est pas automatisée ici.

Avant de recevoir de vrais formulaires, renseigner `CONSENT_VERSION` avec l’identifiant approuvé de la notice. La version n’est pas devinée par le code; tant qu’elle est vide, la création des soumissions retourne une erreur de configuration et aucune demande n’est enregistrée.
