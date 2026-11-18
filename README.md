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
- [Décisions d'architecture (ADR)](./docs/adr/README.md)
- [Registre de la dette technique](./docs/dette-technique.md)
- Matrices : [traçabilité](./docs/matrices/tracabilite.md) · [risques](./docs/matrices/risques.md) · [permissions et accès](./docs/matrices/permissions.md) · [responsabilités (RACI)](./docs/matrices/raci.md)
- [Environnement local](./docs/environnement-local.md)
- [Données personnelles](./docs/donnees-personnelles.md)
- [Sécurité et gestion des secrets](./docs/securite-secrets.md)
- [Audits du frontend et du backend](./docs/audit-frontend-formulaires.md) · [backend](./docs/audit-backend.md)
- [Politique de signalement de vulnérabilités](./SECURITY.md)
