# API d’administration Laravel

L’API Laravel est le backend actif sous `/api/v1`. FastAPI a été retiré de `main` et son code est conservé sur la branche `fastapi-archive`. Les routes équivalentes sont aussi accessibles sous `/api` pour une compatibilité temporaire. Les routes d’administration nécessitent un jeton valide, un compte actif et `is_admin=true`.

## Authentification et profil

| Méthode et route | Réponse |
|---|---|
| `POST /api/v1/auth/login` | Accepte `username` et `password` en formulaire. Renvoie `access_token` et `token_type: bearer`. |
| `GET /api/v1/auth/me` | Renvoie `id`, `nom`, `username`, `email`, `is_admin`, `can_download_documents`, `can_update_submission_status` et `can_delete_submissions`. |
| `POST /api/v1/auth/logout` | Révoque le jeton courant et renvoie `{"ok": true}`. |

`nom` est le nom complet saisi à la création de l’administrateur. Les comptes déjà présents sont initialisés depuis leur `username` par la migration additive de nom ; le propriétaire peut corriger ce nom dans sa base. `username` reste exposé pour ne pas casser le contrat de connexion existant.

Les échecs de connexion pour identifiant inconnu, mot de passe erroné, compte inactif ou non-administrateur ont la même réponse `401`. Le login est limité à cinq tentatives par minute et par IP, ainsi qu’à cinq par minute et par identifiant. Les prévols CORS autorisent `Authorization`. Les jetons expirent après huit heures par défaut ; la durée est pilotée par `access_token_lifetime_hours` dans `config/daara.php`.

## Lecture des dossiers

| Méthode et route | Contrat |
|---|---|
| `GET /api/v1/admin/dossiers?limit=50&offset=0&type=application` | Renvoie `ok`, `count`, `limit`, `offset` et une page d’éléments. |
| `GET /api/v1/admin/dossiers/{reference}` | Renvoie `ok` et `item` avec les champs explicitement autorisés du dossier, y compris ceux que seul le `payload` porte : contact (`profile`, `ville`, `source`, `sujet`, `urgence`, `contactPref`, `prog`, `campus`, `rentree`, `niveau`, `internat`) et préinscription (`motivation`, `nationalite`, `pays`, `dateNaissance`, `sources`). |
| `GET /api/v1/admin/dossiers/{reference}/files/{fileId}` | Télécharge une pièce jointe, si les deux permissions requises sont présentes. |
| `POST /api/v1/admin/dossiers/{reference}/status` | Modifie le statut d’une candidature si `can_update_submission_status=true`. |
| `DELETE /api/v1/admin/dossiers/{reference}` | Supprime définitivement un dossier des quatre types si `can_delete_submissions=true`. |

La suppression renvoie `{"ok": true, "reference", "type"}`. Elle efface le dossier, ses pièces jointes et leur contenu sur le disque privé, l’historique de statut et les intentions de notification associées. Une référence inconnue renvoie `404`. Si le contenu d’une pièce ne peut pas être retiré du disque, rien n’est supprimé et la réponse est `409` : la suppression partielle est refusée pour ne jamais laisser de document orphelin. L’action et les refus sont audités. Ce point d’entrée n’existe pas sous l’alias `/api`.

Le corps de la mise à jour contient `status` (obligatoire : `new`, `reviewing`, `pending_documents`, `accepted` ou `rejected`) et `note` (facultative, texte nullable plafonné par `admin_status_note_max_length`, 2 000 caractères par défaut). Le point d’entrée existe aussi sous l’alias `/api`. Une référence inconnue renvoie `404` ; une référence existante d’un autre type de dossier renvoie `422`. Répéter le statut actuel est accepté comme no-op : aucun doublon d’historique n’est créé, mais l’action autorisée reste auditée.

Les types acceptés par le filtre sont `application`, `contact`, `pre_registration` et `club_join`. `limit` est au minimum 1 et plafonné par `admin_submissions_page_size_max` dans `config/daara.php` (100 par défaut). `offset` est un entier positif ou nul. La liste est triée par date décroissante, puis par référence ; elle ne propose aucune recherche libre sur les données personnelles. `count` représente le nombre d’éléments de la page renvoyée.

Les éléments de liste contiennent uniquement la référence, le type, la date, le statut éventuel et un intitulé tronqué. Le détail utilise une liste blanche de champs ; les pièces jointes incluent leur identifiant, clé documentaire, nom d’origine, type MIME et taille, mais jamais leur chemin de stockage ou leur empreinte SHA-256.
Le détail d’une candidature inclut `statusHistory` avec les statuts précédent et courant, la date et la note éventuelle ; aucune identité d’administrateur n’est exposée dans cette liste.

Une requête sans jeton reçoit `401`, un compte non administrateur `403` et une référence inconnue une réponse générique `404`. Les réponses d’erreur ne révèlent pas le chemin de stockage.

## Permissions et création des comptes

- `is_admin=true` et `is_active=true` autorisent la lecture des dossiers.
- Le téléchargement exige en plus `can_download_documents=true`.
- La mise à jour de statut exige en plus `can_update_submission_status=true`, indépendamment du téléchargement. Les refus de cette permission répondent `403` et sont audités sans note ni donnée personnelle.
- La suppression exige en plus `can_delete_submissions=true`, indépendamment des deux autres. Les refus répondent `403` et sont audités.
- Les trois permissions valent `false` par défaut. La commande interactive `php artisan app:create-admin` propose séparément d’accorder chacune d’elles ; répondre non les laisse désactivées.
- Il n’existe pas de création de comptes administrateurs par API. Les notes de statut sont conservées dans l’historique et ne remplacent pas `admin_note`.

Les téléchargements utilisent le chemin stocké en base et le disque privé local. Le serveur vérifie le SHA-256 enregistré avant de transmettre le flux. Le nom d’origine est assaini, le MIME provient des métadonnées enregistrées et `X-Content-Type-Options: nosniff` est envoyé. Un fichier manquant, un chemin hors du stockage privé ou une empreinte différente reçoit une erreur générique sans chemin local.

## Journal d’audit

La table `admin_audit_logs` conserve l’identifiant de l’administrateur, l’action, le type et l’identifiant de la ressource, l’adresse IP et la date. Les consultations réussies de détail, téléchargements, refus de téléchargement par permission, changements de statut autorisés (y compris un no-op) et refus de mise à jour de statut sont journalisés. Les notes, noms, e-mails, contenus de dossier, noms de pièce jointe et chemins ne sont jamais ajoutés à ces événements.

Il n’y a pas de purge automatique des journaux d’audit. La durée de conservation reste en attente d’une décision du responsable des données.

## Unicité des notifications

La table `submission_notification_intents` enregistre une intention par type de dossier, identifiant de dossier et type de notification. Sa contrainte unique empêche de mettre en file plusieurs notifications identiques. Les jobs verrouillent l’intention pendant l’envoi, ignorent une notification déjà envoyée et enregistrent les états `pending`, `failed` et `sent`. Si le dossier a été supprimé avant le traitement, le job ne recrée pas l’intention et n’envoie pas le courriel.

Une réponse positive du transport SMTP est suivie de l’écriture de l’état `sent`. SMTP ne garantit pas une livraison « exactement une fois » : un arrêt du processus après l’acceptation du message par le serveur SMTP mais avant la validation de l’écriture `sent` peut conduire à un nouvel envoi lors d’une reprise. Les intentions devront être supprimées avec leur dossier lors de la mise en œuvre de la purge ; la durée de conservation des dossiers n’étant pas encore décidée, cette purge n’est pas incluse ici.

## Déploiement des migrations

Les migrations de `personal_access_tokens`, `users.can_download_documents`, `users.can_update_submission_status`, `users.name`, `admin_audit_logs` et `submission_notification_intents` sont additives et réversibles. **Le propriétaire du déploiement** doit d’abord confirmer la base visée, effectuer une sauvegarde, examiner les migrations puis les appliquer via la procédure de déploiement approuvée, par exemple `php artisan migrate --force`. Ne lancez aucune migration à l’aveugle. Aucun agent ne doit exécuter ces migrations hors de la base de test dédiée `daara_test_phase6`.

## Risques connus

- Le frontend peut conserver le jeton dans `localStorage` ; un script exécuté dans son origine pourrait alors le lire. Évaluer un stockage adapté au modèle de menace avant la mise en production.
- Les fichiers téléchargeables ne sont pas analysés par un antivirus faute de service de scan configuré.
- Le journal d’audit n’a pas de purge ; sa rétention doit être décidée et documentée avant toute purge.

## Alias `/api` et écarts avec le contrat historique FastAPI

Les alias `/api` réutilisent les contrôleurs Laravel pour la santé, l’authentification, les soumissions, ainsi que la lecture, le téléchargement et le changement de statut des dossiers. Aucun alias n’est créé pour la suppression, qui n’existe que sous `/api/v1`.

L’alias conserve les réponses Laravel, il ne convertit pas les formats historiques. Les clients historiques peuvent donc devoir s’adapter : la liste FastAPI ne couvrait que les candidatures et renvoyait des champs supplémentaires, alors que Laravel agrège quatre types de dossiers avec une liste minimale; le détail Laravel expose une liste blanche et des métadonnées de pièces, sans `payload` brut ni URL Cloudinary. Les formats d’erreur et certains codes de statut diffèrent aussi.

Dans l’implémentation FastAPI archivée, la liste d’administration porte sur les candidatures et renvoie davantage de champs personnels ; Laravel agrège quatre types (`application`, `contact`, `pre_registration`, `club_join`) avec une liste minimale, un filtre par type, une limite maximale et des ressources explicites. Le détail Laravel expose aussi une liste blanche et des métadonnées de pièces, sans chemin ni payload brut.

Le contrat FastAPI historique ne fournit pas `logout` ni `me`. Son login prend l’e-mail comme valeur du champ de formulaire `username`, renvoie un JWT et traite différemment certains refus, notamment le compte inactif ; Laravel accepte le nom d’utilisateur ou l’e-mail, utilise des jetons opaques Sanctum expirant après huit heures par défaut et un refus générique `401`. Le frontend doit traiter le jeton Laravel comme opaque.

Le contrat FastAPI historique exposait aussi le changement de statut et la suppression. Les deux existent désormais dans Laravel, chacun derrière sa propre permission, audités, et la suppression retire aussi le contenu des pièces jointes du disque privé — ce que FastAPI ne garantissait pas, puisqu’il supprimait la ligne même quand l’effacement distant du fichier échouait. Le filtre `type`, le téléchargement contrôlé par `can_download_documents` et le journal d’audit sont des fonctionnalités Laravel supplémentaires.

## Adaptations frontend à prévoir (non réalisées)

- Le formulaire d’administration actuel demande une adresse e-mail et l’envoie comme `username`. Laravel authentifie par nom d’utilisateur ; adapter le libellé et la valeur envoyée.
- Envoyer le jeton dans `Authorization` pour `/auth/me`, les routes des dossiers et les téléchargements. Gérer l’expiration et les réponses `401`, `403` et `429`.
- Le tableau de bord actuel ne consomme pas encore les routes de dossiers et son bouton de déconnexion ne supprime que le jeton local. Ajouter l’appel à `POST /auth/logout`, puis consommer les réponses liste/détail et le flux de téléchargement.
- Ne pas considérer la présence du jeton dans `localStorage` comme une preuve d’autorisation ; le serveur reste l’autorité et l’exposition XSS de ce stockage demeure un risque connu.
