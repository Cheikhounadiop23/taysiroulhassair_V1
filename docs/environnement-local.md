# Environnement local relevé

Relevé effectué le 19 octobre 2026, sans modifier la configuration globale de Windows.

| Outil | Commande demandée | Résultat |
|---|---|---|
| PHP CLI | `php -v` | La commande `php` n’est pas dans le `PATH`. PHP WAMP est présent en `C:\wamp64\bin\php\php8.3.6\php.exe`, version **8.3.6** (NTS, x64). |
| Composer | `composer -V` | La commande `composer` n’est pas installée/détectée dans le `PATH`; aucun exécutable Composer n’a été trouvé dans les emplacements WAMP/Composer vérifiés. Pour cette migration seulement, Composer **2.10.3** a été exécuté par un PHAR temporaire vérifié et non ajouté au dépôt ni installé globalement. |
| MySQL CLI | `mysql --version` | La commande `mysql` n’est pas dans le `PATH`. MySQL WAMP est présent en `C:\wamp64\bin\mysql\mysql8.3.0\bin\mysql.exe`, version **8.3.0**. |
| Node.js | `node -v` | **v24.14.0**. |

La version PHP 8.3.6 satisfait le minimum PHP 8.3 de Laravel 13. Le projet cible donc Laravel 13, la version majeure courante au moment de ce relevé. Référence : [notes de version Laravel 13](https://laravel.com/docs/13.x/releases).

Le PHP CLI WAMP expose notamment `pdo_mysql`, `pdo_sqlite`, `mbstring`, `openssl`, `fileinfo`, `curl`, `zip`, `gd`, `ctype`, `xml`, `dom`, `tokenizer` et `json`. Un avertissement Xdebug indique que le fichier de log configuré n’est pas accessible ; il n’empêche pas l’exécution de `php -v` ni la liste des modules.

Pour utiliser les commandes localement avant d’ajouter PHP au `PATH` du terminal :

```powershell
& 'C:\wamp64\bin\php\php8.3.6\php.exe' -v
& 'C:\wamp64\bin\mysql\mysql8.3.0\bin\mysql.exe' --version
```

Composer devra être installé pour générer l’autoloader, résoudre les dépendances et lancer Artisan/Pest. Le projet ne suppose pas que `php` ou `mysql` soient disponibles par leur nom court tant que le `PATH` Windows n’a pas été configuré.
