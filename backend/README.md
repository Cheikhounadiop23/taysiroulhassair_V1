# Backend - Daara Taysiroul Hassir

## Objectif
API locale pour recevoir les soumissions du site:

- `GET /api/health`
- `POST /api/contacts`
- `POST /api/applications`
  - support `application/json`
  - support `multipart/form-data` (upload reel des documents)
- `POST /api/pre-registrations`
- `POST /api/club-joins`

Endpoints admin pour le suivi des dossiers:

- `GET /api/admin/dossiers`
- `GET /api/admin/dossiers/{reference}`
- `POST /api/admin/dossiers/{reference}/status`

Stockage:

- SQLite: `backend/data/taysir.db`
- Fichiers uploades: `backend/uploads/applications/`

## Lancer le backend
Depuis la racine du projet:

```powershell
python backend/server.py --host 127.0.0.1 --port 8000 --admin-token taysir-admin
```

## Verification rapide

```powershell
curl http://127.0.0.1:8000/api/health
```

Liste admin:

```powershell
curl -H "X-Admin-Token: taysir-admin" http://127.0.0.1:8000/api/admin/dossiers
```

Mise a jour statut dossier:

```powershell
curl -X POST ^
  -H "Content-Type: application/json" ^
  -H "X-Admin-Token: taysir-admin" ^
  -d "{\"status\":\"reviewing\",\"note\":\"Dossier en cours\"}" ^
  http://127.0.0.1:8000/api/admin/dossiers/DAN-2026-1234/status
```

## Connexion front -> backend
Les scripts front utilisent:

- `window.__API_BASE` si defini
- sinon `http://127.0.0.1:8000`

Optionnel (avant les scripts de page):

```html
<script>
  window.__API_BASE = "http://127.0.0.1:8000";
</script>
```

## Notes

- CORS est autorise pour faciliter le developpement local.
- Les formulaires connectes: `contact`, `inscription`, `pre-inscription daara`, `pre-inscription programmes`, `adhesion vie associative`.
- Le token admin peut etre passe en header `X-Admin-Token` ou en query `?token=...`.
