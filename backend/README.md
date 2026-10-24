# Backend — Daara Taysiroul Hassir

API principale du projet, exécutée avec Laravel 13, PHP 8.3+, MySQL/MariaDB, JSON sous `/api/v1` et Apache avec `public/` comme racine web. L’ancien backend FastAPI est archivé sur la branche `fastapi-archive`; aucune donnée n’a été importée. Les routes équivalentes restent aussi accessibles temporairement sous `/api`.

## Prérequis WAMP

- PHP CLI 8.3 ou plus récent, Composer 2, MySQL 8 ou MariaDB.
- Extensions PHP : `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `curl`, `zip`, `gd`, `ctype`, `dom`, `filter`, `hash`, `json`, `pcre`, `session`, `tokenizer`, `xml`.
- Node.js uniquement pour le frontend Next.js conservé dans `../frontend`.

Vérifier que le terminal utilise le PHP WAMP attendu :

```powershell
where.exe php
php -v
composer -V
mysql --version
node -v
```

Si `php`/`mysql` ne sont pas trouvés, ajoutez les dossiers WAMP correspondants au `PATH` Windows, ouvrez un nouveau terminal, puis répétez ces vérifications. Les versions détectées dans l’environnement de développement sont consignées dans `../docs/environnement-local.md`.

## Installation MySQL locale

Dans la console MySQL WAMP, créer une base et un compte applicatif dédié. Remplacez le mot de passe de l’exemple par une valeur locale générée et ne la commitez pas :

```sql
CREATE DATABASE daara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE daara_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'daara_app'@'127.0.0.1' IDENTIFIED BY 'REMPLACER_PAR_UN_SECRET_LOCAL';
GRANT ALL PRIVILEGES ON daara.* TO 'daara_app'@'127.0.0.1';
GRANT ALL PRIVILEGES ON daara_test.* TO 'daara_app'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Depuis `backend/` :

```powershell
composer install
Copy-Item .env.example .env
```

Complétez dans `.env` le mot de passe MySQL dédié, la version approuvée de la notice dans `CONSENT_VERSION`, les origines frontend et les paramètres SMTP si les emails sont activés. Configurez le `php.ini` WAMP avec `upload_max_filesize=5M`, `post_max_size=25M`, `max_file_uploads=5` (ou plus) et `memory_limit=128M`, puis redémarrez Apache et le terminal. Générez la clé Laravel et exécutez les migrations :

```powershell
php artisan key:generate
php artisan migrate --seed
php artisan app:check-environment
```

Créez le premier compte administrateur de manière interactive; aucun compte ni mot de passe par défaut n’est semé. Le mot de passe doit faire au moins 12 caractères. Le disque de documents est privé; `storage:link` n’est pas nécessaire.

```powershell
php artisan app:create-admin
```

## Démarrer en local

```powershell
php artisan serve --host=127.0.0.1 --port=8000
```

Vérifier `http://127.0.0.1:8000/api/v1/health`. La réponse `200` confirme la connexion MySQL. Une base indisponible doit produire `503` sans exposer le détail SQL.

## VirtualHost Apache WAMP (optionnel)

Activer `mod_rewrite`, autoriser les `.htaccess`, puis ajouter dans le fichier `httpd-vhosts.conf` de WAMP, en ajustant le chemin absolu :

```apache
<VirtualHost *:80>
    ServerName daara-api.local
    DocumentRoot "C:/Users/cheix/Downloads/taysiroulhassair-dev/backend/public"
    <Directory "C:/Users/cheix/Downloads/taysiroulhassair-dev/backend/public">
        AllowOverride All
        Require local
    </Directory>
</VirtualHost>
```

Ajouter `127.0.0.1 daara-api.local` dans `C:\Windows\System32\drivers\etc\hosts`, redémarrer Apache, puis définir `APP_URL=http://daara-api.local` et ajouter l’origine frontend dans `ALLOWED_ORIGINS`.

## Tests et qualité

Les tests Laravel sont verrouillés sur la base dédiée `daara_test_phase6` configurée dans `.env.testing`. Le garde de test refuse toute surcharge de connexion différente. Ne remplacez pas ces paramètres par ceux d’une base de développement ou de production. Depuis PowerShell, exécuter :

```powershell
composer qa
```

Cette commande exécute les tests PHPUnit, Laravel Pint en vérification et Larastan niveau 5.

## Administration API Laravel

Le contrat complet, les permissions, les codes de réponse, les écarts avec l’API historique et les consignes de déploiement des migrations sont décrits dans [la documentation de l’API d’administration](docs/api-administration.md).

Les permissions `can_update_submission_status` et `can_delete_submissions` autorisent séparément la mise à jour du statut des candidatures et la suppression définitive d’un dossier ; elles valent `false` par défaut. La commande `php artisan app:create-admin` demande explicitement si elle doit être accordée. La migration additive correspondante doit être appliquée par le propriétaire après sauvegarde de la base visée ; l’agent ne l’a exécutée que dans les tests protégés sur `daara_test_phase6`.

## Endpoints publics

Les soumissions sont disponibles sous `/api/v1` et, en alias temporaire, `/api` : `POST /contacts`, `POST /pre-registrations`, `POST /club-joins` et `POST /applications`. Les limites sont de 3 requêtes/minute/IP pour contact et de 5/minute/IP pour les autres. Les clients peuvent envoyer `Idempotency-Key` avec un UUID : la même clé et le même contenu rejouent la réponse pendant 24 heures; une même clé avec un contenu différent reçoit `409`. L’en-tête est autorisé par CORS et les clés expirées sont purgées chaque heure. Chaque formulaire doit envoyer son consentement à `true`; `CONSENT_VERSION` doit correspondre à la version approuvée de la notice. Les notifications de contact, préinscription et candidature sont placées dans la file `database`; aucune notification n’est envoyée pour l’adhésion au club.

`POST /applications` accepte JSON ou multipart; les champs JSON `programmesSelectionnes`, `niveauxSelectionnes`, `sources` et `uploadedDocs` sont des chaînes JSON en multipart. Les pièces jointes PDF/JPG/PNG sont limitées à 5 MiB chacune, 5 fichiers et 20 MiB cumulés. Les contenus sont vérifiés par `finfo`, stockés avec un nom UUID sous `storage/app/private` et ne reçoivent pas d’URL publique. Aucune durée de conservation n’est configurée : `DOCUMENT_RETENTION_MONTHS` vaut `0`, les fichiers ne reçoivent pas d’échéance et la purge n’est pas planifiée. Voir [le registre des données personnelles](../docs/donnees-personnelles.md).

## Configuration frontend

Les quatre endpoints acceptent au maximum 256 Kio de corps JSON. Le multipart de candidature est plafonné à 25 Mio au niveau HTTP, avec les limites de fichiers précisées ci-dessus. Les champs texte sont bornés dans `config/daara.php` : contact (message 2 000 caractères et champs de contexte 20 à 150), préinscription (nom complet 100, motivation 2 000, sources 1 000, autres champs de profil 20 à 50), adhésion (20 motivations de 200 caractères au plus), candidature (programmes et sources : 20 éléments de 100 caractères au plus). Les noms de champs multipart acceptés pour les fichiers sont `files`, `fichier_cv` et `fichier_photo`. Le formulaire frontend actuel reste dans les limites existantes ; vérifier toute future saisie libre contre ces plafonds.

Définir `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1` dans `frontend/.env.local`. Le formulaire de contact et celui de préinscription utilisent ce préfixe; le formulaire d’adhésion club n’est pas encore raccordé à l’API.

## Déploiement mutualisé Apache / cPanel — guide provisoire

- Configurer le document root du sous-domaine API sur `backend/public/` et sélectionner PHP 8.3+ avec les extensions requises.
- Créer une base MySQL et un utilisateur dédiés; ne pas utiliser `root`.
- Déployer les sources sans `vendor/` ni `.env`, puis lancer `composer install --no-dev --optimize-autoloader` via SSH si disponible.
- Créer `.env` à partir de `.env.example`, renseigner des secrets propres à la production, puis exécuter `php artisan key:generate` une seule fois et `php artisan migrate --force`.
- Mettre `APP_ENV=production`, `APP_DEBUG=false`, HTTPS, origines CORS explicites et permissions d’écriture strictes sur `storage/` et `bootstrap/cache/`.
- Une tâche cron doit lancer `php artisan schedule:run` chaque minute. Exemple cPanel :

```cron
* * * * * cd /home/COMPTE/api && /usr/local/bin/php artisan schedule:run >> /dev/null 2>&1
```

- La purge des documents expirés et des entrées `failed_jobs` est planifiée quotidiennement par Laravel. La rétention des échecs est configurable en jours avec `FAILED_JOB_RETENTION_DAYS` (30 par défaut). Sans processus permanent, une autre tâche cron peut traiter la queue avec `php artisan queue:work --stop-when-empty`. Les courriels utilisent Brevo SMTP; des paramètres absents ou invalides font échouer le job, qui est tenté trois fois avec des délais de 60 puis 300 secondes. L’échec final est conservé dans `failed_jobs` et journalisé avec la référence et la classe d’exception, sans donnée personnelle.

L’hébergeur réel, les versions PHP/MySQL, l’accès SSH et les possibilités cron/worker restent à confirmer. La conservation des pièces jointes est illimitée par décision du responsable des données du 24 octobre 2026; la purge planifiée n’est donc pas enregistrée.

### Contrôles avant mise en ligne

- Exécuter `php artisan app:check-environment` avec le PHP CLI destiné aux tâches cron et vérifier `PHP_VERSION`, les extensions, `upload_max_filesize` (au moins 5M), `post_max_size` (au moins 25M), `max_file_uploads` (au moins 5) et `memory_limit`. Cette commande décrit le SAPI qui l’exécute; elle ne lit pas la configuration Apache. Comparer ces limites à celles du SAPI web dans l’interface PHP/cPanel ou auprès de l’hébergeur.
- En production, fournir uniquement les origines frontend HTTPS dans `ALLOWED_ORIGINS`. Le contrôle échoue si une origine locale est présente. Il n’affiche pas les valeurs configurées.
- Si Apache/cPanel ou un CDN relaie les requêtes, confirmer avec l’hébergeur les proxys et en-têtes transmis avant de configurer une confiance proxy Laravel. Le contrôle indique seulement si une liste `trustedproxy.proxies` est explicitement présente.
- Vérifier que `storage/app/private` et `bootstrap/cache` sont accessibles en écriture par PHP, sans publier le disque privé ni créer de lien public vers les documents.
- Pour les courriels de production, renseigner `MAIL_HOST`, `MAIL_PORT`, `MAIL_SCHEME`, `MAIL_USERNAME`, `MAIL_PASSWORD` et `MAIL_FROM_ADDRESS` pour Brevo, puis définir obligatoirement `ADMIN_NOTIFICATION_EMAIL`. `app:check-environment` valide la présence et le format des paramètres sans afficher leurs valeurs, tester l’authentification SMTP ni envoyer de message.
- Si la file d’attente n’est pas synchrone, configurer le worker correspondant et surveiller ses échecs; la tâche cron Laravel doit aussi exécuter `schedule:run` chaque minute afin de lancer la purge planifiée.

Les jobs de courriel ne sérialisent que le type de notification et l’identifiant de la soumission; le worker recharge les champs nécessaires au moment de l’envoi. Leur format sérialisé est incompatible avec les anciens jobs. Avant le déploiement de cette version, arrêter les workers et vider intégralement `jobs` et `failed_jobs` dans la base ciblée, puis déployer le code et redémarrer les workers. La procédure détaillée est dans [docs/environnement-local.md](docs/environnement-local.md).
