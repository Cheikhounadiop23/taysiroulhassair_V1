# Audit du backend existant — Daara Taysiroul Hassir

**Périmètre :** audit historique, lecture statique du backend FastAPI tel qu’il existait le 19 octobre 2026, avant sa suppression de `main`. Le code correspondant est archivé sous `backend/` sur la branche `fastapi-archive`; le dossier `backend/` de `main` est désormais Laravel. Les valeurs des fichiers `.env` ne sont pas reproduites.

## 1. Vue d’ensemble

Le backend audité était une API FastAPI sous `/api/v1`, avec une seconde inclusion des routes métier sous `/api` à des fins de compatibilité. Il utilisait SQLAlchemy pour MySQL, MariaDB, PostgreSQL ou SQLite, tout en conservant une branche d’accès SQLite avec SQL brut. Les fichiers de candidature étaient envoyés à Cloudinary et les courriels à l’API REST de Brevo via des tâches FastAPI en arrière-plan.

La configuration par défaut présente une incohérence importante : `DATABASE_URL` prend par défaut une URL SQLite, `get_db()` fournit alors une connexion `sqlite3.Connection` car `uses_sqlite` est vrai, mais les services choisissent leur implémentation brute/ORM uniquement sur `USE_SQLITE`, qui est faux par défaut. Les opérations publiques appellent donc les méthodes ORM avec une connexion SQLite brute et peuvent échouer. Le mode SQLite prévu fonctionne si `USE_SQLITE=true`; il faut confirmer si cette option est la configuration locale à préserver.

## 2. Inventaire des routes

Sauf indication contraire, chaque route ci-dessous est exposée sous **les deux préfixes** `/api/v1` et `/api`. La seconde copie est exclue du schéma OpenAPI. Les préfixes sont montés dans `app/main.py`.

### Santé et racine

| Méthode et chemin | Authentification | Corps | Réponse normale | Erreurs observables |
|---|---|---|---|---|
| `GET /api/v1/health`, `GET /api/health` | Aucune | Aucun | `200 {"status":"ok"}` | Le code ne teste pas la base ; pas de réponse 503 spécifique. |
| `GET /` | Aucune | Aucun | Message de bienvenue et chemin de la documentation | Aucune erreur métier définie. |

### Soumissions publiques

| Méthode et chemin | Authentification | Corps et validations | Réponse normale | Erreurs / effets |
|---|---|---|---|---|
| `POST /contacts` | Aucune | JSON `ContactCreate` ; détails en §4 | `ContactResponse`: `id`, `reference`, `createdAt` | Pydantic/FastAPI `422`; autres exceptions gérées globalement comme `500`. Limite : 3 requêtes/minute/IP. Déclenche une notification à l’administration. |
| `POST /pre-registrations` | Aucune | JSON `PreRegistrationCreate` ; détails en §4 | `PreRegistrationResponse`: `id`, `reference`, `createdAt` | Validation `422`; erreurs non gérées `500`. Pas de limite SlowAPI déclarée. Envoie une confirmation au candidat et une notification admin. |
| `POST /club-joins` | Aucune | JSON `ClubJoinCreate` ; détails en §4 | `ClubJoinResponse`: `id`, `reference`, `createdAt` | Validation `422`; erreurs non gérées `500`. Pas de limite déclarée. Aucun courriel déclenché par la route. |
| `POST /applications` | Aucune | `application/json` ou `multipart/form-data`. Champs décrits par `ApplicationCreate`; en multipart, `programmesSelectionnes`, `niveauxSelectionnes`, `sources`, `uploadedDocs` sont des chaînes JSON. Les fichiers sont les parties multipart avec nom de fichier non vide. | `ApplicationResponse`: `id`, `reference`, `createdAt`, `files` | JSON illisible : `400`; JSON multipart illisible : `400`; validation Pydantic : `422`; rate limit : `429`, 5/minute/IP; erreurs du service attrapées par la route et converties en `500` avec texte de l’exception. Envoie une confirmation candidat et une notification admin. |

Les références générées sont de forme `MSG-AAAAMMJJ-NNNN`, `PRE-AAAA-NNNN`, `CLB-AAAA-NNNN` et `APP-AAAA-NNNN`, où le suffixe aléatoire va de 1000 à 9999. Le service retente jusqu’à dix fois en cas de collision.

### Authentification et administration

| Méthode et chemin | Authentification | Corps / paramètres | Réponse normale | Erreurs observables |
|---|---|---|---|---|
| `POST /auth/login` | Aucune | Formulaire OAuth2 `application/x-www-form-urlencoded`: `username` (recherché comme email) et `password` | `200 {access_token, token_type:"bearer"}` | `401` identifiants invalides; `400` utilisateur inactif; erreurs de validation du formulaire. Pas de limite de tentatives déclarée. |
| `GET /admin/dossiers` | Bearer JWT, administrateur actif | Query `limit=50`, `offset=0` (entiers sans bornes min/max imposées) | `200 {ok,count,limit,offset,items}`. Chaque item contient référence, parcours, nom, email, téléphone, statut, dates et nombre de fichiers. | `401` sans/avec jeton invalide ou utilisateur absent; `400` inactif; `403` non administrateur; erreur interne `500`. |
| `GET /admin/dossiers/{reference}` | Bearer JWT administrateur | Référence dans le chemin | `200 {ok,item}` incluant identité, statut, note, liste `files`, payload intégral et dates | `404` si absent; `401/400/403` selon identité et droits; `500`. |
| `POST /admin/dossiers/{reference}/status` | Bearer JWT administrateur | JSON `{"status": string, "note": string}` ; `note` vaut `""` par défaut | `200 {ok:true,message}` | `422` si le statut (comparé en minuscules) ne fait pas partie de `new`, `reviewing`, `pending_documents`, `accepted`, `rejected`; `404` référence absente; `401/400/403`; `500`. Le statut est remplacé sans contrôle de transition ni historique. |
| `DELETE /admin/dossiers/{reference}` | Bearer JWT administrateur | Référence dans le chemin | `200 {ok:true,message}` après suppression | `404` absent; `401/400/403`; `500`. La suppression Cloudinary est tentée avant celle de la ligne et l’échec de suppression du fichier n’empêche pas la suppression en base. |

Les routes `/auth/login` et `/admin/*` n’existent pas comme fonctions admin documentées dans le README courant, mais sont les routes effectivement montées dans `app/main.py`. Il n’existe pas dans le backend examiné de route `logout`, `me`, téléchargement de fichier, listing admin de contacts/préinscriptions/adhésions, statistiques, export CSV ni gestion de contenu éditorial.

### Format général des erreurs

Les exceptions HTTP sont transformées par `app/core/errors.py` en `{"success":false,"error":...,"details":{}}`; les erreurs de validation donnent `422` avec `details.errors`; les exceptions globales donnent `500` générique. La route candidature convertit néanmoins les exceptions levées par son service en `HTTPException(500, detail=str(e))`, ce qui peut exposer le texte de l’exception dans le champ `error`. SlowAPI utilise son gestionnaire standard pour les `429`.

## 3. Modèles et colonnes SQLAlchemy

Tous les modèles utilisent une clé primaire entière `id`. Les colonnes `created_at` et `updated_at` sont des chaînes (`String`), généralement des ISO-8601 UTC, plutôt que des types date/heure SQL. Il n’y a pas de relation ni de clé étrangère déclarée entre les modèles. Les schémas SQLite initiaux sont définis séparément dans `app/db/database.py` et ne sont pas strictement équivalents aux longueurs SQLAlchemy ci-dessous.

| Table / modèle | Colonnes (type SQLAlchemy; nullabilité; défaut) | Contraintes et index |
|---|---|---|
| `users` / `User` | `id Integer PK`; `username String(80) NOT NULL`; `email String(191) NOT NULL`; `hashed_password String(255) NOT NULL`; `is_active Boolean NULL, défaut True`; `is_admin Boolean NULL, défaut True`; `created_at String(50) NOT NULL` | `username` unique + index; `email` unique + index; `id` indexé. Aucun timestamp auto-géré. |
| `contacts` / `Contact` | `id Integer PK`; `reference String(120) NOT NULL`; `prenom String(80) NOT NULL`; `nom String(80) NOT NULL`; `email String(191) NOT NULL`; `telephone String(50) NULL`; `objet String(255) NOT NULL`; `message Text NOT NULL`; `consent Boolean NOT NULL, défaut False`; `payload_json Text NOT NULL`; `created_at String(50) NOT NULL` | `reference` unique + index; `id` indexé. |
| `pre_registrations` / `PreRegistration` | `id Integer PK`; `reference String(120) NOT NULL`; `source_page String(120) NOT NULL`; `full_name String(200) NULL`; `prenom String(80) NULL`; `nom String(80) NULL`; `email String(191) NOT NULL`; `telephone String(50) NOT NULL`; `programme String(120) NOT NULL`; `campus String(80) NULL`; `internat String(20) NULL`; `niveau_etudes String(50) NULL`; `payload_json Text NOT NULL`; `created_at String(50) NOT NULL` | `reference` unique + index; `id` indexé. |
| `club_joins` / `ClubJoin` | `id Integer PK`; `reference String(120) NOT NULL`; `club String(120) NOT NULL`; `prenom String(80) NOT NULL`; `nom String(80) NOT NULL`; `email String(191) NOT NULL`; `whatsapp String(50) NULL`; `annee_etudes String(50) NOT NULL`; `campus String(80) NULL`; `motivations_json Text NOT NULL`; `competences String(255) NULL`; `payload_json Text NOT NULL`; `created_at String(50) NOT NULL` | `reference` unique + index; `id` indexé. |
| `applications` / `Application` | `id Integer PK`; `reference String(120) NOT NULL`; `parcours String(120) NOT NULL`; `prenom String(80) NOT NULL`; `nom String(80) NOT NULL`; `email String(191) NOT NULL`; `telephone String(50) NOT NULL`; `rgpd_checked Boolean NOT NULL, défaut False`; `status String(50) NOT NULL, défaut "new"`; `admin_note Text NOT NULL, défaut ""`; `files_json Text NOT NULL, défaut "[]"`; `payload_json Text NOT NULL`; `created_at String(50) NOT NULL`; `updated_at String(50) NOT NULL` | `reference` unique + index; `id` indexé. Aucun index explicite sur statut, email ou dates. |

Dans les tables SQLite créées par `init_db()`, les mêmes entités sont créées avec des types affinités SQLite et certaines longueurs/nullable/defaults sont matérialisées différemment. Les champs JSON sont stockés comme chaînes JSON dans `payload_json`, `motivations_json` et `files_json`; les candidatures utilisent une seule colonne `files_json`, pas une table de documents.

## 4. Règles de validation Pydantic

Toutes les validations automatiques du corps produisent par défaut HTTP 422. Aucun des modèles n’impose de `strict=True` ni de validation métier des valeurs d’énumération, à l’exception du statut admin géré manuellement.

| Schéma | Champs et règles |
|---|---|
| `ContactCreate` | `prenom`: chaîne, défaut `""`, max 50; `nom`: chaîne, défaut `""`, max 50; `email`: `EmailStr`, requis; `telephone`: chaîne nullable, défaut `None`, max 20; `objet`: chaîne, défaut `"Contact Général"`, max 150; `message`: chaîne, défaut `""`, max 2000; `consent`: bool, défaut `False`. `extra="allow"`: les champs non déclarés sont acceptés. Aucun min pour nom/message et consentement non requis à vrai. |
| `PreRegistrationCreate` | `sourcePage`: chaîne, défaut `"inscription"`, max 50; `fullName`: chaîne nullable, défaut `None`, max 100; `prenom`: nullable max 50; `nom`: nullable max 50; `email`: `EmailStr`, requis; `telephone`: nullable max 20; `programme`: nullable max 100; `campus`: nullable max 50; `internat`: nullable max 50; `niveauEtudes`: nullable max 50. Les champs optionnels peuvent être absents et rester `None`. `extra="allow"`. |
| `ClubJoinCreate` | `club`, `prenom`, `nom`: chaînes min 2/max 50; `email`: `EmailStr`; `whatsapp`: nullable max 20; `anneeEtudes`: chaîne min 2/max 50; `campus`: nullable, sans contrainte de longueur dans le schéma; `motivations`: liste requise d’au moins un élément, sans règle sur les valeurs/longueur des éléments; `competences`: nullable max 500. |
| `ApplicationCreate` | `parcours`: chaîne min 2/max 100; `prenom`, `nom`: min 2/max 50; `email`: `EmailStr`; `telephone`: min 5/max 20; `motivation`: min 20/max 2000; `rgpdChecked`: bool requis, mais la validation n’exige pas `true`; `dateNaissance`: nullable max 20; `genre`: nullable max 10; `nationalite`, `paysResidence`: nullable max 50; `telephoneParent`: nullable max 20; `campus`: nullable max 50; `diplome`: nullable max 100; `anneeDiplome`: nullable max 20; `programmesSelectionnes`, `sources`: listes de chaînes optionnelles sans taille minimale; `niveauxSelectionnes`, `uploadedDocs`: dictionnaires optionnels; `submittedAtClient`: nullable max 50. Champs supplémentaires refusés par défaut. |
| `StatusUpdate` (dans la route admin) | `status`: chaîne requise sans min/max; `note`: chaîne défaut `""` sans min/max. Les valeurs du statut sont vérifiées ensuite contre les cinq valeurs listées plus haut. |
| `OAuth2PasswordRequestForm` | Formulaire requis `username` et `password`; ici `username` est traité comme adresse email mais n’a pas de validation `EmailStr` explicite. |

Les fichiers de candidature autorisés côté service ont un MIME détecté/accepté dans `image/jpeg`, `image/png`, `application/pdf` et une taille maximale de 5 Mio **par fichier**. Les fichiers vides sont refusés. Si `python-magic` n’est pas disponible ou échoue, le code se rabat sur le `Content-Type` fourni par le client. Il n’y a pas de limite agrégée ou de nombre maximal de fichiers dans le code examiné.

## 5. Règles métier et traitements

- **Statuts candidature :** création `new`; mise à jour possible vers `new`, `reviewing`, `pending_documents`, `accepted`, `rejected`. Pas d’historique ni de graphe de transition. La note admin est remplacée lors de chaque changement.
- **Administration :** JWT HS256, sujet = identifiant utilisateur et claim `is_admin`; la dépendance recharge l’utilisateur, vérifie son existence, son activité et son rôle. Le claim de rôle du jeton n’est pas la seule autorisation : la route s’appuie sur le rôle DB actuel. Durée par défaut : 30 minutes.
- **Mots de passe :** bcrypt via le module `bcrypt`; aucune règle minimale de longueur dans l’authentification observée.
- **Courriels :** API HTTP Brevo `https://api.brevo.com/v3/smtp/email`; timeout 10 secondes; expéditeur `EMAIL_FROM`/`EMAIL_FROM_NAME`. Contact : notification à `EMAIL_FROM`, avec le message repris dans le HTML. Préinscription : confirmation au candidat puis notification admin. Candidature : confirmation candidat puis alerte admin (référence, nom, parcours, nombre de pièces). Adhésion club : aucun email depuis la route. Si la clé Brevo manque, l’envoi est ignoré. Les erreurs HTTP ou réseau sont imprimées et renvoient `False`; il n’y a pas de file durable, de retry planifié ni de suivi d’échec.
- **Limitation de fréquence :** contact `3/minute/IP`; candidature `5/minute/IP`; les autres routes publiques et login n’ont pas de limite décorateur dans le code examiné. Le stockage du limiteur n’est pas configuré dans le code applicatif (backend SlowAPI par défaut).
- **Références :** générées avec `secrets`; au plus dix tentatives d’insertion en cas de collision. Les opérations ORM font une vérification préalable puis commit, mais la contrainte unique demeure le contrôle final.
- **Pièces jointes :** le service lit chaque UploadFile en mémoire, valide le contenu, envoie vers Cloudinary en `resource_type="auto"` puis stocke l’URL `secure_url`, le nom d’origine, le MIME annoncé, la taille et une clé de document dérivée du nom. `secure_url` certifie HTTPS, pas une confidentialité d’accès. Suppression admin : extraction de l’identifiant Cloudinary, tentative de suppression sur type image puis raw; échec ignoré avant suppression DB.
- **Journalisation :** middleware logue méthode, chemin, statut, durée et exceptions. Les erreurs HTTP sont aussi loguées avec leur détail; les erreurs de validation loguent les erreurs de validation; le service email imprime certains destinataires, réponses Brevo et exceptions. Le prompt de migration demande de ne pas journaliser de données personnelles, ce qui n’est donc pas garanti actuellement.
- **Initialisation DB / santé :** démarrage appelle `init_db()`, mais capture l’exception et continue. `/health` répond statiquement `{"status":"ok"}` sans requête de disponibilité.
- **Scripts de test :** certains scripts sont des essais manuels plutôt que des tests isolés. `test_production_cloudinary.py` cible un hôte Render, embarque des chaînes ressemblant à des secrets (clé de signature et identifiants Cloudinary) ainsi que des données de test, et peut créer des candidatures/fichiers sur un service distant. `test_auth.py` et `scripts/run_production_tests.py` contiennent également des identifiants de test codés en dur. Les valeurs ne sont pas reproduites ici. Vérifier si ces credentials sont encore valides; s’ils le sont, les révoquer/renouveler et supprimer les copies du dépôt et de son historique selon la procédure de sécurité. Ne pas exécuter ces scripts dans le cadre d’une recette locale sans les isoler et remplacer les cibles/credentials.

## 6. Variables d’environnement

Variables effectivement lues via `Settings` Pydantic et leurs usages :

| Variable | Usage / défaut observé |
|---|---|
| `PROJECT_NAME`, `PROJECT_VERSION`, `API_V1_STR` | Métadonnées et préfixe API; défauts déclarés dans `config.py`. |
| `DEBUG`, `ENVIRONMENT` | Niveau de log et identification d’environnement; `DEBUG=True`, `ENVIRONMENT=development` par défaut. `ENVIRONMENT` n’est pas observé dans une logique de branchement applicative. |
| `USE_SQLITE`, `DATABASE_URL`, `DB_PATH` | Choix du dialecte / chemin SQLite. `DATABASE_URL` défaut pointait vers `fastapi-archive:backend/data/taysir.db`; `DB_PATH` défaut vers le même fichier. Les services testaient `USE_SQLITE`, tandis que la fabrique de dépendance testait aussi `uses_sqlite` (déduit de l’URL). |
| `UPLOADS_DIR` | Chemin historique/compatibilité des anciens fichiers, utilisé par script de migration local; le service actuel envoie à Cloudinary. |
| `SECRET_KEY`, `ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES` | Signature JWT; secret obligatoire sans valeur par défaut; algorithme défaut `HS256`; expiration défaut 30 min. |
| `ALLOWED_ORIGINS` | Origines CORS séparées par virgules; défaut `http://localhost:3000,http://127.0.0.1:5500`. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Configuration Cloudinary. Si l’une manque, l’intégration n’est pas activée. |
| `BREVO_API_KEY`, `EMAIL_FROM`, `EMAIL_FROM_NAME` | Authentification API Brevo et identité expéditeur; le défaut d’expéditeur est une adresse du domaine de l’association et le nom `Daara Taysiroul Hassir`. |
| `ADMIN_TOKEN` | Champ de configuration conservé comme ancien système; aucune utilisation applicative trouvée dans les routes/services actuels. Le README le décrit encore comme mécanisme d’accès admin, ce qui est périmé. |

Au moment de l’audit, les fichiers `backend/.env` et `backend/.env.production` étaient locaux et exclus par `backend/.gitignore`. Ils ont depuis été déplacés hors du dépôt sous `fastapi-local-preserved/backend/`. Seuls les noms de leurs variables ont été consultés; aucune valeur n’est reproduite. Le fichier `docker-compose.yml` historique utilisait aussi les substitutions PostgreSQL qui ne faisaient pas partie du modèle `Settings` FastAPI.

## 7. Correspondance FastAPI → Laravel

| FastAPI actuel | Cible Laravel suggérée par le prompt |
|---|---|
| `fastapi-archive:backend/app/api/routes/auth.py` | `AuthController`; Form Request de login; Sanctum pour auth à la place du JWT. |
| `fastapi-archive:backend/app/api/routes/contacts.py` | `ContactController@store`; `ContactStoreRequest`; `Contact` Eloquent; service/Job de notification. |
| `fastapi-archive:backend/app/api/routes/pre_registrations.py` | `PreRegistrationController@store`; Form Request; modèle Eloquent; Jobs email candidat/admin. |
| `fastapi-archive:backend/app/api/routes/club_joins.py` | `MembershipController@store` ou `ClubJoinController@store`; Form Request; modèle Eloquent; adhésion à un club. |
| `fastapi-archive:backend/app/api/routes/applications.py` | `ApplicationController@store`; Form Request; `Application` Eloquent; `FileStorageService`; Jobs emails. |
| `fastapi-archive:backend/app/api/routes/admin.py` | Contrôleurs admin séparés : candidatures/list/detail/statut/suppression; Policy/Gate; historique de statut, documents, CSV et stats. |
| `GET /health` et `GET /` | `HealthController` pour disponibilité DB; éventuelle route racine informative. |
| Modèles SQLAlchemy dans `app/models/` | Migrations réversibles et modèles Eloquent correspondants; migrer les champs JSON en colonnes structurées/document tables selon décision. |
| Schémas `app/schemas/*.py`, `StatusUpdate` | Form Requests; API Resources pour stabiliser les réponses. Conserver les contraintes d’audit et signaler les champs incohérents/ambiguës avant de les normaliser. |
| `app/services/*_service.py` | Classes de service métier, stockage et notification; remplacer les branches SQLite/ORM par une seule couche Eloquent. |
| `BackgroundTasks` FastAPI + `_send_brevo_email` | Jobs Laravel queue `database`, Mailable/Notification Brevo; retries et `failed_jobs` à mettre en œuvre. |
| SlowAPI `@limiter.limit` | Laravel `RateLimiter` nominés, avec clés IP pour les formulaires et clé combinée email/IP pour connexion seulement après décision explicite. |
| Script `scripts/create_admin.py` | Commande Artisan interactive `app:create-admin`, sans mot de passe codé en dur. |
| Script migration SQLite → PostgreSQL / migration uploads Cloudinary | Scripts/document de transfert PostgreSQL → MySQL et inventaire des fichiers déjà externalisés; vérifier les données réelles avant exécution. |

## 8. Écarts avec le prompt et questions ouvertes

### Écarts / constats à garder pour la migration

1. Le prompt cible PostgreSQL vers MySQL, mais le dépôt contient aussi SQLite, MySQL/MariaDB et PostgreSQL. Il faut identifier la base actuellement utilisée et la base contenant la source de vérité avant de spécifier une migration de données.
2. Le README FastAPI historique décrivait `server.py`, un token `X-Admin-Token`, SQLite et un stockage local ; ces éléments ne correspondaient pas au code FastAPI audité (JWT, SQLAlchemy, Cloudinary, chemins `/api/v1` et `/api`).
3. L’ancien `backend/alembic.ini` contenait une URL PostgreSQL avec identifiants d’exemple. Il a été retiré de `main` avec l’archive FastAPI. Aucun fichier de migration Alembic applicatif n’avait été trouvé dans l’inventaire.
4. Le contrôle de santé n’interroge pas la base et les erreurs d’initialisation sont avalées.
5. Les routes d’administration actuelles ne couvrent que les candidatures; il n’y a pas d’API admin pour les contacts, préinscriptions ou adhésions, ni stats, export, historique ou téléchargement sécurisé.
6. Le modèle utilisateur prévoit `is_admin` booléen, pas de rôles nommés; aucune base de preuve dans le backend ne justifie un rôle `editor`.
7. Documents : seuls PDF/JPEG/PNG et 5 Mio par fichier sont explicitement autorisés. Le nombre maximal, taille cumulée et conservation ne sont pas définis. Cloudinary est configuré comme upload standard et les URLs sont stockées dans `files_json`; leur confidentialité n’est pas établie.
8. Consentement : `ContactCreate.consent` et `ApplicationCreate.rgpdChecked` existent et sont stockés, mais sont optionnels/non obligatoires à vrai au niveau de la validation; leur preuve horodatée ou version de politique n’est pas conservée. Les schémas de préinscription/adhésion ne comportent pas de consentement explicite.
9. Les API publiques ont des formats de réponse différents : modèles simples pour soumissions, enveloppe `{ok,...}` pour admin; erreurs FastAPI personnalisées. Les messages et codes doivent être conservés ou changement validé avant l’adaptation frontend.
10. Pas de CSRF/dépendance SPA cookie, pas d’expiration révocable/token blacklist dans le JWT courant; `localStorage` est utilisé par le frontend admin. Le choix Sanctum bearer vs cookie SPA doit tenir compte du déploiement réel frontend/API et de ses domaines.
11. Les envois email sont des BackgroundTasks de processus, pas une file persistante; la notification admin est adressée à `EMAIL_FROM`, aucun destinataire séparé n’est configuré.
12. Le prompt mentionne l’adhésion comme domaine métier, le backend l’appelle `club_joins`; il n’existe pas de table générique “memberships”.
13. L’audit du backend ne suffit pas à déterminer les échéances correctes, informations publiques à corriger ou si les actualités/témoignages doivent devenir éditables : ce sont des données frontend statiques et leur exactitude doit être confirmée par le propriétaire métier.
14. Le mode SQLite par défaut a une incompatibilité de sélection connexion/service décrite en §1. Fixer le mode local cible avant toute recette WAMP.
15. Des scripts de test visent des services distants et comportent des credentials codés en dur. Leur statut de validité est inconnu; traiter ces valeurs comme potentiellement compromises jusqu’à vérification et rotation.

### Questions ouvertes requises avant les phases qui en dépendent

1. **Hébergement de production :** mutualisé cPanel, VPS ou autre ? Version PHP/Laravel disponible, accès SSH/cron/worker et possibilité de configurer le document root ?
2. **Base source de migration :** PostgreSQL Docker, MySQL/MariaDB actuel, SQLite locale, ou aucune donnée à conserver ? Où se trouve l’instance de production faisant autorité et quelle est sa version ?
3. **Compatibilité `/api` :** maintenir le préfixe en alias temporaire ou ne conserver que `/api/v1` ? Le frontend observé utilise `NEXT_PUBLIC_API_URL` avec `/api/v1`, mais d’autres consommateurs historiques sont possibles.
4. **Fichiers :** confirmer PDF/JPG/PNG, taille max 5 Mio par fichier, nombre maximal, taille cumulée et format des champs multipart. Choisir stockage privé local ou Cloudinary privé/authentifié. La durée de conservation et les conditions de purge doivent être décidées par le responsable des données.
5. **Consentements :** faut-il exiger `consent=true` pour contact et `rgpdChecked=true` pour candidature ? Quel texte/version et quelle conservation de preuve ? Faut-il ajouter un consentement pour préinscriptions et adhésions ?
6. **Auth frontend :** les domaines frontend/API de production sont-ils sur le même domaine de premier niveau ? Cela conditionne le choix entre Sanctum bearer et cookie HttpOnly SPA. Sanctum bearer est plus simple pour un frontend séparé mais reste exposé au vol via XSS si stocké en localStorage; cookie HttpOnly réduit l’accès JS au jeton mais demande configuration domaines, CORS/credentials et défense CSRF.
7. **Notifications :** l’adresse admin doit-elle rester `EMAIL_FROM` ou existe-t-il un destinataire administratif distinct ? Confirmer l’API Brevo actuelle et les messages à préserver.
8. **Dates/contenu :** quelles dates de campagne sont correctes pour remplacer les échéances 2025 affichées ? Les actualités et témoignages doivent-ils rester statiques en phase initiale ou passer en CRUD optionnel ?
9. **Données historiques de fichiers :** quelles pièces sont déjà locales et lesquelles sont déjà sur Cloudinary ? Les URLs cloud actuelles sont-elles publiques, signées ou authentifiées ?
10. **Préfixe de validation :** le prompt cible PHP 8.2+ et “dernière version stable compatible WAMP”, mais aucune version WAMP/PHP installée n’est précisée. Déterminer la version disponible avant de figer la version majeure Laravel et Sanctum.

## 9. Fichiers de référence parcourus

`backend/app/` (routes, schémas, modèles, services, configuration, sécurité, base de données, middleware et gestion d’erreurs), `backend/scripts/`, `backend/alembic.ini`, `backend/alembic/env.py`, `backend/requirements.txt`, `backend/README.md`, `backend/Dockerfile`, `backend/start.sh`, les tests `backend/test_*.py`, les fichiers `.env` (noms de variables seulement) et le `docker-compose.yml` racine pour relever la configuration de base.
