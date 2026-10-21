# Plan d'Implémentation : Refonte Daara Taysiroul Hassir

> Document historique du projet FastAPI ; le backend FastAPI est conservé sur la branche `fastapi-archive`. Le backend actif de `main` est Laravel sous `backend/`.

## Objectif
Restructurer le projet pour le rendre "Production-Ready" en passant d'un script Python Vanilla à une architecture moderne basée sur **FastAPI**, **PostgreSQL** et une vraie gestion de la **Sécurité** et des **Fichiers**.

## Phase 1 : Migration vers FastAPI (En cours)

### Choix techniques
- **FastAPI** : Framework asynchrone ultra-rapide, validation automatique des données via Pydantic, et génération de documentation automatique (Swagger UI).
- **Structure Modulaire** :
  ```
  backend/
  ├── requirements.txt
  └── app/
      ├── __init__.py
      ├── main.py              # Point d'entrée de l'application FastAPI
      ├── core/
      │   └── config.py        # Configurations (CORS, Base de données locales pour l'instant)
      ├── models/              # (Sera défini en Phase 2 avec SQLAlchemy)
      ├── schemas/             # Pydantic models (validation des requêtes JSON)
      ├── services/            # Logique d'accès aux requêtes brutes SQLite (temporaire avant ORM)
      └── routes/              # Déclaration des Endpoints
          ├── contacts.py
          ├── applications.py
          ├── pre_registrations.py
          ├── club_joins.py
          └── admin.py
  ```

### Étapes prévues dans la foulée
1. Écrire le fichier [requirements.txt](file:///c:/Users/cheix/Videos/Taysir%20off/backend/requirements.txt) (`fastapi`, `uvicorn`, `python-multipart`, `pydantic`, `email-validator`).
2. Créer l'arborescence et configurer [app/main.py](file:///c:/Users/cheix/Videos/Taysir%20off/backend/app/main.py) avec le CORS.
3. Créer les schémas de validation Pydantic (ce qui nettoiera l'ancien [server.py](file:///c:/Users/cheix/Videos/Taysir%20off/backend/server.py) de toutes ses fonctions `validate_X`).
4. Extraire la logique SQLite dans des fichiers `services/` dédiés.
5. Créer les routeurs FastAPI, puis lier le tout.

## Vérification Prévue
- Lancer le serveur uvicorn sur le même port (`8000`).
- Envoyer des requêtes depuis les fichiers [.html](file:///c:/Users/cheix/Videos/Taysir%20off/index.html) locaux pour confirmer qu'aucune fonctionnalité n'a été altérée.

---

## Phase 4 : Gestion des Fichiers (Cloudinary)

**Objectif** :
Migrer l'upload des candidatures vers Cloudinary pour garantir une architecture stateless et supprimer le stockage local sur disque dur.

### User Review Required
Le plan technique implique de modifier le cœur du service de candidature pour qu'il streame les fichiers vers Cloudinary. La base de données Postgres stockera désormais les URLs sécurisées à la place des chemins de fichiers de type `uploads/APP-2026/`. L'interface Admin continuera à afficher les fichiers nativement. Avez-vous besoin de spécificités supplémentaires avant de passer à l'exécution ?

### Proposed Changes

#### backend
- **[MODIFY]** [requirements.txt](file:///c:/Users/cheix/Videos/Taysir%20off/backend/requirements.txt)
  - Ajout du paquet [cloudinary](file:///c:/Users/cheix/Videos/Taysir%20off/backend/app/services/upload_service.py#12-23)
- **[MODIFY]** [app/core/config.py](file:///c:/Users/cheix/Videos/Taysir%20off/backend/app/core/config.py)
  - Lier les clés Cloudinary récupérées depuis le fichier [.env](file:///c:/Users/cheix/Videos/Taysir%20off/backend/.env).
- **[MODIFY]** [app/services/applications_service.py](file:///c:/Users/cheix/Videos/Taysir%20off/backend/app/services/applications_service.py)
  - Cœurs des changements : la fonction [save_uploaded_files](file:///c:/Users/cheix/Videos/Taysir%20off/backend/server.py#347-377) sera modifée pour exploiter directement l'envoi HTTP de paquets vers le SDK Cloudinary plutôt que vers le module pathlib local.
  - La vérification de la taille (< 5 MO) et des Mime Types (PNG, JPG, PDF) sera conservée **au-dessus** de l'appel réseau par pure sécurité.

---

## Phase 5 : Préparation au Déploiement

**Objectif** :
Rendre l'application prête pour un environnement de production en utilisant Docker pour la conteneurisation et en renforçant la sécurité (CORS, variables d'environnement).

### Proposed Changes

#### backend
- **[NEW]** [Dockerfile](file:///c:/Users/cheix/Videos/Taysir%20off/backend/Dockerfile)
  - Image Python légère pour le runtime.
  - Installation des dépendances depuis [requirements.txt](file:///c:/Users/cheix/Videos/Taysir%20off/backend/requirements.txt).
  - Commande de lancement via uvicorn.
- **[NEW]** [docker-compose.yml](file:///c:/Users/cheix/Videos/Taysir%20off/backend/docker-compose.yml)
  - Orchestration de l'API et de la base de données PostgreSQL.
- **[MODIFY]** [app/core/config.py](file:///c:/Users/cheix/Videos/Taysir%20off/backend/app/core/config.py)
  - Ajout de `ALLOWED_ORIGINS` pour restreindre le CORS en production.
- **[MODIFY]** [app/main.py](file:///c:/Users/cheix/Videos/Taysir%20off/backend/app/main.py)
  - Utilisation de `settings.ALLOWED_ORIGINS` dans CORSMiddleware.

### Verification Plan
- `docker build -t taysir-backend .` pour vérifier la construction de l'image.
- Vérification que les variables sensibles ne sont pas en dur dans le Dockerfile.
- Test de la restriction CORS locale.
