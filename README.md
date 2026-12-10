# Daara Taysiroul Hassir

Plateforme d'information, de préinscription et de candidature de Daara Taysiroul Hassir.

## Architecture

- `frontend/` : interface web Next.js avec formulaires publics et espace d'administration.
- `backend/` : API Laravel 13, préfixée par `/api/v1`, avec base de données MySQL et traitement des tâches en arrière-plan.
- `docs/` : notes de fonctionnement, de sécurité et de protection des données.

Laravel est le seul backend actif. L'ancien backend FastAPI est archivé dans la branche `fastapi-archive` et le tag `fastapi-final`.

## Prérequis

- PHP 8.3 ou plus récent, avec les extensions requises par Laravel
- Composer 2
- Node.js et npm (versions compatibles avec le fichier `frontend/package.json`)
- MySQL 8 ou MariaDB compatible

## Installation et lancement local

1. Créez une base MySQL locale et configurez un utilisateur applicatif à privilèges limités.
2. Configurez Laravel :

   ```powershell
   cd backend
   Copy-Item .env.example .env
   composer install
   php artisan key:generate
   ```

   Renseignez les valeurs locales de base de données dans `backend/.env`. Avant d'utiliser les formulaires, configurez également `CONSENT_VERSION`, `ADMIN_NOTIFICATION_EMAIL` et les paramètres SMTP si les notifications par email sont nécessaires. N'ajoutez jamais de credentials dans Git.

3. Préparez la base et démarrez l'API :

   ```powershell
   php artisan migrate
   php artisan serve --host=127.0.0.1 --port=8000
   ```

4. Dans un autre terminal, configurez puis démarrez le frontend :

   ```powershell
   cd frontend
   Copy-Item .env.example .env.local
   npm ci
   npm run dev
   ```

   Le frontend est disponible sur `http://localhost:3000` et l'API sur `http://localhost:8000`. L'URL de l'API est configurable avec `NEXT_PUBLIC_API_URL`.

5. Si des notifications ou tâches planifiées doivent être traitées, lancez ces commandes dans deux terminaux supplémentaires depuis `backend/` :

   ```powershell
   php artisan queue:work
   php artisan schedule:work
   ```

## Vérifications

Depuis `backend/` :

```powershell
composer qa
```

Cette commande exécute les tests Laravel, Pint en mode vérification et PHPStan.

Depuis `frontend/` :

```powershell
npx tsc --noEmit
npm run lint
```

## Documentation complémentaire

- [Guide d'exécution (exploitation, déploiement, incidents)](./docs/guide-execution.md)
- [Préparation de la production (architecture, configuration, décisions attendues)](./docs/preparation-production.md)
- [Décisions d'architecture (ADR)](./docs/adr/README.md)
- [Registre de la dette technique](./docs/dette-technique.md)
- Matrices : [traçabilité](./docs/matrices/tracabilite.md) · [risques](./docs/matrices/risques.md) · [permissions et accès](./docs/matrices/permissions.md) · [responsabilités (RACI)](./docs/matrices/raci.md)
- [Environnement local](./docs/environnement-local.md)
- [Données personnelles](./docs/donnees-personnelles.md)
- [Sécurité et gestion des secrets](./docs/securite-secrets.md)
- [Audits du frontend et du backend](./docs/audit-frontend-formulaires.md) · [backend](./docs/audit-backend.md)
- [Politique de signalement de vulnérabilités](./SECURITY.md)

## Lire le code et les fichiers de configuration

Les commentaires des sources suivent les points d’entrée et les blocs métier. Pour suivre une candidature, partir du [formulaire React](./frontend/src/components/ApplicationForm.tsx), puis lire les [routes Laravel](./backend/routes/api.php), le [middleware d’idempotence](./backend/app/Http/Middleware/RequireSubmissionIdempotencyKey.php), la [validation](./backend/app/Http/Requests/ApplicationStoreRequest.php), le [service d’enregistrement](./backend/app/Services/SubmissionService.php) et le [traitement des courriels](./backend/app/Jobs/SendSubmissionEmail.php). Le [contrôleur administratif](./backend/app/Http/Controllers/Api/V1/Admin/DossierController.php) reprend ensuite la référence pour la consulter et l’instruire.

### Configurations JSON et verrouillages

Ces formats ont été conservés tels quels pour que leurs outils puissent continuer à les lire et à les régénérer.

| Fichier | Rôle et points de lecture |
|---|---|
| [frontend/package.json](./frontend/package.json) | Les scripts exposent le serveur de développement, la compilation, le lint, le typage et les tests. Les dépendances de production servent à l’application. Les dépendances de développement fournissent les compilateurs et outils de vérification. |
| [frontend/package-lock.json](./frontend/package-lock.json) | Arbre npm résolu pour le frontend. Les entrées décrivent les versions réellement installées, leurs dépendances et les informations d’intégrité. `npm ci` utilise ce verrou pour reproduire l’installation. |
| [frontend/tsconfig.json](./frontend/tsconfig.json) | Fixe la vérification stricte, la résolution des modules par le bundler et l’alias `@/*` vers `src/*`. `noEmit` réserve la sortie JavaScript au pipeline Next.js. Les inclusions couvrent également les types générés par Next.js. |
| [backend/composer.json](./backend/composer.json) | Déclare Laravel et Sanctum, mappe les espaces de noms PHP sur les répertoires et expose les commandes de préparation et de QA. Les outils de test et d’analyse restent dans les dépendances de développement. |
| [backend/composer.lock](./backend/composer.lock) | Versions résolues des paquets PHP et de leurs dépendances indirectes. Composer s’appuie sur ce fichier lors de l’installation alors que le manifeste exprime les intervalles de versions autorisés. |
| [backend/package.json](./backend/package.json) | Manifeste des assets Vite du backend. Les scripts travaillent sur les entrées déclarées dans `vite.config.js`. L’interface publique Next.js se compile à partir de son propre manifeste. |
| [vercel.json](./vercel.json) | Déclare le service Next.js ancré dans `frontend` et achemine les chemins du projet vers ce service. L’adresse de l’API Laravel reste fournie par la configuration du frontend. |

### Fichiers de support

| Fichiers | Rôle |
|---|---|
| `.gitignore` à la racine, dans `backend` et `frontend` | Écarte de Git les environnements locaux, les dépendances installées, les caches et sorties de build. Les exceptions permettent entre autres de versionner les modèles d’environnement. |
| `.gitignore` dans `backend/storage`, `backend/bootstrap/cache` et `backend/database` | Préserve les répertoires dont le framework a besoin tout en ignorant leurs contenus locaux, notamment les documents, sessions, journaux et caches. L’emplacement du fichier détermine la portée de ses motifs. |
| `.gitattributes` à la racine et dans `backend` | Donne à Git les règles de normalisation des textes et de présentation des différences, selon le fichier et le répertoire. |
| [backend/.editorconfig](./backend/.editorconfig) | Fixe l’encodage et les conventions de mise en forme reconnues par l’éditeur, avec des variantes pour les fichiers Markdown et YAML. |
| `AGENTS.md` et `CLAUDE.md` des deux applications | Consignes de travail propres à chaque sous-projet. Le framework et le navigateur ne chargent pas ces documents à l’exécution. |
| `frontend/public/` et les icônes d’application | Ressources servies par le frontend. Les fichiers `Fichier 3.svg`, `Fichier 4.svg` et `Fichier 5.svg` apportent les visuels du projet. `file.svg`, `globe.svg`, `next.svg`, `vercel.svg` et `window.svg` sont des ressources du squelette. Les photos, logos et icônes suivent leur format média. |
| `docs/captures/` et `docs/livraison/` | Captures de preuve et sorties des scripts d’export du mémoire. Les scripts d’export explicitent la génération, la pagination et les contrôles. |
