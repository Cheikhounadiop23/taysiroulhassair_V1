# Installer le projet sur une machine Windows neuve

Guide pas à pas, de Windows vierge à `http://localhost:3000` fonctionnel.
Compter environ 1 h, dont beaucoup d'attente de téléchargements.

Tout ce qui est entre `backticks` se tape dans **PowerShell**. Ouvrir PowerShell :
touche `Windows`, taper `powershell`, cliquer **Windows PowerShell**.

**Règle d'or : après chaque installation ou modification du `PATH`, fermer et
rouvrir PowerShell.** Dans VS Code, redémarrer VS Code entier : ses terminaux
gardent l'ancien `PATH` tant qu'il tourne.

---

## 0. Ce qu'il faut installer

| Outil | Version | Pourquoi |
|---|---|---|
| Git | dernière | cloner le dépôt |
| WAMP | dernière (fournit PHP 8.0 à 8.5 + MySQL 8.4) | API Laravel + base de données |
| Composer | 2.x | dépendances PHP |
| Node.js | 22 LTS ou plus | frontend Next.js 16 |
| VS Code | dernière | éditer le code (optionnel) |

Le projet tourne en **PHP 8.3** (minimum de `composer.json`, version d'Apache dans
WAMP, version attendue en production). WAMP installe plusieurs PHP côte à côte :
c'est le 8.3 qu'il faut mettre dans le `PATH` (§ 2.1), pas le plus récent.

Ne pas installer PHP ou MySQL séparément si WAMP est installé : deux PHP dans le
`PATH` est la première cause de « ça marche chez moi ».

> Une grande partie de ce guide peut être déléguée à Claude Code sur la nouvelle
> machine. Voir **§ 14 — Déléguer l'installation à Claude**.

---

## 1. Autoriser les scripts PowerShell

Sur un Windows neuf, PowerShell refuse d'exécuter tout script, y compris `npm`
et `npx` (qui sont des scripts `.ps1`) :

```text
npm : Impossible de charger le fichier C:\Program Files\nodejs\npm.ps1, car
l'exécution de scripts est désactivée sur ce système.
```

À faire une fois, sans droits administrateur :

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Répondre **O** si une confirmation s'affiche. Ce réglage ne concerne que son
compte Windows : les scripts locaux tournent, les scripts téléchargés non signés
restent bloqués.

---

## 2. Git, Node.js, VS Code (winget)

```powershell
winget install --id Git.Git --exact
winget install --id OpenJS.NodeJS.LTS --exact
winget install --id Microsoft.VisualStudioCode --exact
```

Fermer et rouvrir PowerShell, puis vérifier :

```powershell
git --version
node --version
```

Node doit être en 22 ou plus récent. Renseigner ensuite son identité Git :

```powershell
git config --global user.name "Prénom Nom"
git config --global user.email "adresse@example.com"
```

---

## 3. WAMP (PHP + MySQL + Apache)

```powershell
winget install --id Wampserver.Wampserver --exact
```

L'installeur ouvre quand même quelques fenêtres :

- s'il réclame les **VC++ Redistributables**, les installer depuis le lien
  affiché, redémarrer, relancer l'installeur ;
- laisser le dossier `c:\wamp64` (jamais de chemin avec espaces ou accents) ;
- répondre **Non** aux questions « navigateur par défaut » et « éditeur ».

Lancer **WampServer** depuis le menu Démarrer. L'icône apparaît dans la zone de
notification (éventuellement derrière la flèche `^`). Attendre qu'elle soit
**verte** ; orange ou rouge → clic gauche → **Restart All Services**.

### 3.1 Mettre PHP 8.3 et MySQL dans le PATH

WAMP n'ajoute rien au `PATH`. Ce bloc choisit le **PHP 8.3** le plus récent et le
MySQL installé, puis les ajoute au `PATH` de l'utilisateur (à coller en une fois) :

```powershell
$byVer = { [version]($_.Name -replace '^\D+','') }
$php   = (Get-ChildItem C:\wamp64\bin\php -Directory -Filter 'php8.3.*' | Sort-Object $byVer | Select-Object -Last 1).FullName
$mysql = (Get-ChildItem C:\wamp64\bin\mysql -Directory | Sort-Object $byVer | Select-Object -Last 1).FullName + '\bin'
$p = [Environment]::GetEnvironmentVariable('Path','User')
[Environment]::SetEnvironmentVariable('Path', "$p;$php;$mysql", 'User')
"$php`n$mysql"
```

Fermer et rouvrir PowerShell, puis :

```powershell
php --version     # doit annoncer 8.3.x, sans message « Failed loading ... xdebug »
mysql --version
```

> Ne pas prendre PHP 8.5 : dans WAMP 2026-11, son `php.ini` CLI charge un Xdebug
> compilé pour 8.4 et chaque commande `php` affiche
> `Failed loading ... php_xdebug-3.4.7-8.4 ...`.

### 3.2 Relever les limites d'upload de PHP

Le projet accepte des pièces jointes de 5 Mo, 5 fichiers, 20 Mo au total. **Deux
`php.ini` sont à modifier**, celui du CLI et celui d'Apache :

| Usage | Fichier |
|---|---|
| CLI (`php artisan …`) | `C:\wamp64\bin\php\php8.3.x\php.ini` |
| Apache | `C:\wamp64\bin\php\php8.3.x\phpForApache.ini` (lien symbolique depuis `C:\wamp64\bin\apache\apache2.4.x\bin\php.ini`) |

Valeurs à mettre dans les deux :

```ini
upload_max_filesize = 5M
post_max_size = 25M
max_file_uploads = 20
memory_limit = 128M
```

En ligne de commande (sauvegarde `.bak` posée à côté de chaque fichier) :

```powershell
$dir  = Split-Path (Get-Command php).Source
$want = [ordered]@{ upload_max_filesize='5M'; post_max_size='25M'; max_file_uploads='20'; memory_limit='128M' }
foreach ($f in "$dir\php.ini", "$dir\phpForApache.ini") {
  Copy-Item $f "$f.bak" -Force
  $t = [IO.File]::ReadAllText($f)
  foreach ($k in $want.Keys) { $t = [regex]::Replace($t, "(?m)^\s*$k\s*=.*$", "$k = $($want[$k])") }
  [IO.File]::WriteAllText($f, $t)
}
```

Puis icône WampServer → **Restart All Services**, et fermer/rouvrir PowerShell.

---

## 4. Composer

Composer n'est pas dans winget. Deux possibilités, **après** le § 3.1 (Composer
doit trouver le PHP 8.3).

**En ligne de commande, sans droits administrateur** (installeur officiel,
signature vérifiée) :

```powershell
$tmp = New-Item -ItemType Directory -Force "$env:TEMP\composer-dl"
$bin = "$env:LOCALAPPDATA\ComposerSetup\bin"
New-Item -ItemType Directory -Force $bin | Out-Null
Invoke-WebRequest https://getcomposer.org/installer -OutFile "$tmp\composer-setup.php" -UseBasicParsing
$r   = Invoke-WebRequest https://composer.github.io/installer.sig -UseBasicParsing
$sig = ([Text.Encoding]::ASCII.GetString($r.RawContentStream.ToArray())).Trim().ToLower()
if ((Get-FileHash "$tmp\composer-setup.php" -Algorithm SHA384).Hash.ToLower() -ne $sig) { throw 'Signature invalide' }
php "$tmp\composer-setup.php" --quiet --install-dir="$bin" --filename=composer.phar
Set-Content "$bin\composer.bat" '@php "%~dp0composer.phar" %*' -Encoding ASCII
$p = [Environment]::GetEnvironmentVariable('Path','User')
if ($p -notlike "*$bin*") { [Environment]::SetEnvironmentVariable('Path', "$p;$bin", 'User') }
```

**Ou en graphique** : https://getcomposer.org/download/ → **Composer-Setup.exe**,
**Install for all users**, laisser l'installeur trouver `php.exe`, **Next**
jusqu'au bout.

Fermer et rouvrir PowerShell, puis `composer --version` doit afficher Composer 2.x
et `PHP version 8.3.x`.

---

## 5. Récupérer le code

```powershell
mkdir C:\dev
cd C:\dev
git clone https://github.com/Cheikhounadiop23/taysiroulhassair_V1.git
cd taysiroulhassair_V1
git config core.hooksPath .githooks
git status
```

Au premier accès, **Git Credential Manager** ouvre une fenêtre → **Sign in with
your browser** → se connecter à GitHub → autoriser.

Le nom du dossier local est libre. Pour récupérer le dépôt dans un dossier qui
existe déjà et n'est pas vide (`git clone` refuse), depuis ce dossier :

```powershell
git init -b main
git remote add origin https://github.com/Cheikhounadiop23/taysiroulhassair_V1.git
git fetch origin
git checkout -b main --track origin/main
git config core.hooksPath .githooks
```

Le hook `core.hooksPath` refuse un `push --force` accidentel sur `main`.

---

## 6. Bases MySQL

Il faut **deux** bases, chacune avec son propre compte :

| Base | Compte | Sert à | Mot de passe rangé dans |
|---|---|---|---|
| `daara` | `daara_app` | l'application en local | `backend\.env` (`DB_PASSWORD`) |
| `daara_test_phase6` | `daara_test` | les tests Laravel | `backend\.env.testing` |

Les tests sont verrouillés sur `daara_test_phase6` / `daara_test`
(`backend/tests/Support/TestDatabaseGuard.php`) : sans `backend\.env.testing`
correct, `php artisan test` refuse de démarrer
(« Tests refusés : backend/.env.testing est introuvable »).

Depuis la racine du dépôt :

```powershell
powershell -ExecutionPolicy Bypass -File scripts\windows\creer-bases.ps1
```

Le script demande deux mots de passe, en masqué (8 caractères minimum, sans
espace ni `'` `"` `\`) :

1. celui de `daara_app` : **le noter**, il ira dans `backend\.env` au § 7 ;
2. celui de `daara_test` : inutile de le noter, le script l'écrit lui-même dans
   `backend\.env.testing`.

Il suppose le compte `root` de WAMP sans mot de passe (valeur par défaut).

Ne jamais faire tourner l'application avec `root`, et ne jamais pointer les tests
vers `daara` : ils vident les tables.

> Ne pas coller de bloc SQL multi-lignes directement dans PowerShell : collé ligne
> par ligne, il est interprété comme des commandes Windows
> (« Le terme «CREATE» n'est pas reconnu… »). Passer par le script.

---

## 7. Backend Laravel

```powershell
cd backend
Copy-Item .env.example .env
composer install
php artisan key:generate
```

Ouvrir `backend\.env` (`notepad .env`) et renseigner :

| Variable | Valeur locale |
|---|---|
| `DB_PASSWORD` | le mot de passe de `daara_app` (§ 6) ; la valeur présente n'est qu'un exemple |
| `CONSENT_VERSION` | la version de l'avis de confidentialité en vigueur, par ex. `2026-10-24` |
| `ADMIN_NOTIFICATION_EMAIL` | une adresse qui reçoit les notifications admin |
| `MAIL_MAILER` | `log` en local (voir § 11) |

`APP_KEY` a été rempli par `key:generate`, ne pas y toucher. `.env` et
`.env.testing` sont ignorés par Git : aucun secret ne doit jamais être commité.

```powershell
php artisan migrate
php artisan app:check-environment
php artisan app:create-admin
```

- `migrate` doit afficher une suite de `DONE`.
- `app:check-environment` doit finir par « Toutes les vérifications bloquantes
  sont réussies ». Un échec sur les limites d'upload = `php.ini` du CLI non
  modifié (§ 3.2) ou terminal pas rouvert. Un échec sur `CONSENT_VERSION` =
  variable restée vide.
- `app:create-admin` est interactif (nom, email, mot de passe).

Démarrer l'API et **laisser ce terminal ouvert** :

```powershell
php artisan serve --host=127.0.0.1 --port=8000
```

http://127.0.0.1:8000/api/v1/health doit répondre `{"status":"ok","database":"up"}`.

---

## 8. Frontend Next.js

Dans un **deuxième** terminal :

```powershell
cd C:\dev\taysiroulhassair_V1\frontend
Copy-Item .env.example .env.local
npm ci
npm run dev
```

`.env.local` contient déjà `NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1`.
`npm ci` peut signaler un script d'installation non exécuté
(`unrs-resolver`) : sans conséquence, lint et tests passent quand même.

Ouvrir http://localhost:3000 .

---

## 9. Files d'attente et tâches planifiées

Depuis `backend/`, deux terminaux supplémentaires si besoin :

```powershell
php artisan queue:work
```

```powershell
php artisan schedule:work
```

Sans `queue:work`, les soumissions sont enregistrées mais les emails restent en
attente dans la table `jobs`.

---

## 10. Vérifier que tout est sain

Depuis `backend/` :

```powershell
composer qa
```

Tests Laravel (118 au 2026-11-17), Pint en vérification, PHPStan niveau 5. Tout
doit passer.

Depuis `frontend/` :

```powershell
npx tsc --noEmit
npm run lint
npm test
```

À relancer avant chaque `git push`.

---

## 11. Pièges connus

**`npm` « exécution de scripts désactivée ».** Politique d'exécution PowerShell
par défaut : voir § 1.

**`mysql` / `php` / `composer` introuvables juste après l'installation.** Le
`PATH` n'est relu qu'au démarrage du terminal. Fermer et rouvrir PowerShell ;
dans VS Code, redémarrer VS Code.

**Mauvaise version de PHP.** `php --version` doit dire 8.3.x. Sinon, corriger
l'entrée `C:\wamp64\bin\php\php8.x.x` du `PATH` utilisateur (§ 3.1).

**WAMP met MyISAM comme moteur par défaut.** La connexion Laravel force InnoDB,
indispensable pour les clés étrangères et les suppressions en cascade. Ne pas
« simplifier » ce réglage dans `config/database.php`.

**Emails Brevo en local : garder `MAIL_MAILER=log`.** La clé SMTP Brevo du projet
est restreinte à des IP autorisées : depuis une IP résidentielle,
`smtp-relay.brevo.com` répond `525 5.7.1 Unauthorized IP address`.
`app:check-environment` affiche quand même « Paramètres SMTP valides » car il ne
teste pas l'authentification. Avec `log`, les emails sont écrits dans
`storage/logs/laravel-*.log`. Pour un vrai envoi : ajouter son IP publique dans
Brevo (Security → Authorized IPs) et vérifier que `MAIL_FROM_ADDRESS` est un
expéditeur validé.

**Icône WampServer orange ou rouge.** Un autre programme occupe le port 3306 ou
80 (Skype, IIS, un MySQL installé à part) : **Restart All Services**, sinon
désinstaller le concurrent.

---

## 12. Routine de travail quotidienne

Vérifier que l'icône WampServer est verte (sans MySQL, l'API répond `503`), puis :

| Terminal | Dossier | Commande |
|---|---|---|
| 1 | `backend/` | `php artisan serve --host=127.0.0.1 --port=8000` |
| 2 | `frontend/` | `npm run dev` |
| 3 | `backend/` | `php artisan queue:work` (si emails) |
| 4 | `backend/` | `php artisan schedule:work` (si tâches planifiées) |

---

## 13. Ce qui reste manuel

Ces étapes demandent une fenêtre graphique ou manipulent un secret qui ne doit
apparaître dans aucune conversation, même avec un assistant :

| Étape | Pourquoi |
|---|---|
| Installer WAMP (§ 3) | fenêtres de l'installeur |
| Authentification GitHub (§ 5) | connexion dans le navigateur |
| `scripts\windows\creer-bases.ps1` (§ 6) | saisie des mots de passe MySQL |
| Remplir `backend\.env` (§ 7) | `DB_PASSWORD` est un secret |
| `php artisan app:create-admin` (§ 7) | interactif, mot de passe admin |
| Tout ce qui touche Brevo (§ 11) | la clé SMTP ne se partage pas |

Règle simple : **aucun mot de passe ne se tape dans une conversation avec Claude.**

---

## 14. Déléguer l'installation à Claude

Ce fichier ne contient aucun secret. Faire soi-même les § 1, 2 (dont
`winget install --id Anthropic.ClaudeCode --exact`), 3 (installation de WAMP
seulement) et 5, puis lancer `claude` à la racine du dépôt et coller :

```text
Lis docs/nouvelle-machine.md et installe l'environnement de dev de ce dépôt
sur cette machine Windows neuve. Git, Node, WAMP et Claude Code sont installés,
le dépôt est cloné.

Fais, dans cet ordre, en vérifiant chaque étape :
1. § 3.1 : PHP 8.3 et MySQL de WAMP dans le PATH utilisateur.
2. § 3.2 : limites d'upload dans les deux php.ini (CLI et Apache).
3. § 4 : Composer en ligne de commande, signature vérifiée.
4. Donne-moi la commande du § 6 à lancer MOI-MÊME (mots de passe MySQL) et
   attends que je confirme.
5. § 7 : .env, composer install, key:generate. Puis dis-moi quelles valeurs
   remplir dans backend\.env : je les saisis moi-même.
6. Quand je confirme : migrate, app:check-environment, corrige ce qui échoue.
7. § 8 : .env.local et npm ci dans frontend.
8. § 10 : composer qa, puis tsc, lint et tests frontend. Rapporte les
   résultats réels.

Ne lance pas app:create-admin. Ne me demande aucun mot de passe et n'en écris
aucun dans un fichier suivi par Git ni dans cette conversation.
```

---

## 15. Documentation à lire ensuite

- [Environnement local](./environnement-local.md) — versions relevées et vérifications déjà faites
- [Sécurité et gestion des secrets](./securite-secrets.md)
- [Données personnelles](./donnees-personnelles.md)
- [Audit frontend](./audit-frontend-formulaires.md) · [Audit backend](./audit-backend.md)
