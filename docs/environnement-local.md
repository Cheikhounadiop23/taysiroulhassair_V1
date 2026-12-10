# Environnement local et compatibilité de production

Vérifications effectuées le 19 octobre 2026.

## État local actuel — 29 novembre 2026

Le projet reste utilisé en local ; aucun hébergement ni domaine de production
n’est à configurer. Versions actuellement observées : PHP CLI 8.3.28, Composer
2.11.2, Node.js 26.13.0 et MySQL CLI 8.4.7. Les services WAMP
`wampmysqld64` et `wampmariadb64` étaient arrêtés au dernier contrôle ;
`127.0.0.1:3306` ne répondait donc pas. Les tests Laravel sont verrouillés sur
`daara_test_phase6` dans `.env.testing` et reprendront une fois MySQL démarré.

La configuration de production qui suit dans les autres guides est mise en
pause. Pour les usages locaux, les services attendus sont MySQL WAMP, l’API
Laravel sur `127.0.0.1:8000` et Next.js sur `localhost:3000`.

| Outil | Résultat observé |
|---|---|
| PHP CLI | `php` n’est pas dans le `PATH`; WAMP fournit PHP **8.3.6** dans `C:\wamp64\bin\php\php8.3.6\php.exe`. Le fichier INI chargé est `C:\wamp64\bin\php\php8.3.6\php.ini`. |
| Composer | `composer` n’est pas dans le `PATH`. Composer **2.10.3** a été lancé à partir d’un PHAR temporaire vérifié; Composer n’a pas été ajouté au dépôt ni installé globalement. |
| MySQL | `mysql` n’est pas dans le `PATH`; WAMP fournit MySQL Community Server **8.3.0**. Les services WAMP MySQL/MariaDB étaient démarrés. |
| Node.js | **v24.14.0**. |
| Limites PHP CLI | `upload_max_filesize=2M`, `post_max_size=8M`, `max_file_uploads=20`, `memory_limit=128M`. |

## Laravel et PHP de production

Le projet reste sur Laravel 13, compatible avec PHP **8.3 à 8.5** selon la [documentation officielle des versions](https://laravel.com/framework/docs/13.x/releases). Laravel 13 reçoit des correctifs de bogues jusqu’au troisième trimestre 2027 et des correctifs de sécurité jusqu’au premier trimestre 2028. PHP 8.3.6 satisfait donc la contrainte locale.

Laravel 12 accepte PHP 8.2 à 8.5, mais sa période de correctifs de bogues s’est terminée le 13 août 2026; ses correctifs de sécurité sont annoncés jusqu’au 24 février 2027 ([politique de support Laravel](https://laravel.com/framework/docs/12.x/releases)). Le projet ne bascule pas vers Laravel 12.

La version PHP du cPanel de production n’a pas été fournie. Il faut confirmer qu’il propose PHP 8.3 ou plus. Si l’hébergeur est limité à PHP 8.2, les options devront être présentées avant toute modification de version Laravel.

## MySQL WAMP

MySQL 8.3.0 répond sur `127.0.0.1:3306`. L’instance utilise `utf8mb4_unicode_ci`, une page InnoDB de 16 Kio, et définit **MyISAM** comme moteur par défaut. La connexion Laravel force donc explicitement **InnoDB** pour préserver les clés étrangères et les suppressions en cascade.

Les bases locales `daara` et `daara_test` ont été créées en `utf8mb4` / `utf8mb4_unicode_ci`, avec le compte applicatif `daara_app` limité à ces bases. Les secrets restent dans le fichier `backend/.env`, ignoré par Git.

Vérifications réalisées :

- `php artisan migrate:fresh --seed`, `php artisan migrate:rollback`, puis `php artisan migrate` sur `daara` : réussis après configuration explicite d’InnoDB.
- `composer qa` sur SQLite en mémoire et sur `daara_test` : **17 tests, 161 assertions, réussite** sur chaque moteur; Pint passe et Larastan ne signale aucune erreur.
- `GET /api/v1/health` avec MySQL démarré : `200`, `{"status":"ok","database":"up"}`.
- Le contrôle réel avec MySQL arrêté n’a pas pu être fait : Windows a refusé `Stop-Service wampmysqld64` (« Cannot open service »). Le test Feature simule toutefois une panne DB et vérifie la réponse `503` sans détail de connexion.

## Vérification de l’environnement WAMP

`php artisan app:check-environment` confirme PHP, extensions, clé Laravel, configuration MySQL, connexion MySQL et écriture dans `storage/app/private`. Son dernier résultat comporte trois échecs :

- `CONSENT_VERSION` n’est pas défini; la version validée de l’avis de confidentialité doit être fournie avant d’accepter de vrais consentements.
- Les limites CLI sont trop faibles pour les pièces jointes. Régler le `php.ini` WAMP à `upload_max_filesize=5M`, `post_max_size=25M` (marge multipart au-dessus des 20 Mio autorisés), `max_file_uploads=5` ou davantage, et conserver une mémoire suffisante, par exemple `128M`. Redémarrer Apache et rouvrir le terminal après modification; contrôler séparément le PHP CLI et le PHP Apache.
- Sur le cPanel de production, appliquer les mêmes limites dans MultiPHP INI Editor ou le réglage PHP équivalent. Le serveur web doit aussi accepter un corps de requête d’au moins 25 Mio.

Composer n’est actuellement pas disponible sous son nom court. Après installation locale de Composer 2 et ajout du PHP WAMP au `PATH`, les commandes usuelles du guide Laravel s’exécutent depuis `backend/`.
