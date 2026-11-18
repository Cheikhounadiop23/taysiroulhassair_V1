# 0003 — Jetons Sanctum opaques, conservés en `sessionStorage`

- **Statut :** Accepté
- **Date :** 2026-10-20 (migration `personal_access_tokens`)
- **Décideur(s) :** à renseigner

## Contexte

Le frontend (Vercel) et l'API (autre hôte) sont sur des origines différentes.
L'espace d'administration doit s'authentifier auprès de l'API. FastAPI
utilisait un JWT ; le frontend le gardait en `localStorage`.

## Décision

- L'API délivre des jetons **opaques** Laravel Sanctum, envoyés en
  `Authorization: Bearer`, expirant après 8 heures
  (`ACCESS_TOKEN_LIFETIME_HOURS`).
- Le frontend conserve le jeton en `sessionStorage` (il disparaît à la
  fermeture de l'onglet) et efface toute ancienne copie en `localStorage`.
- La CSP limite `connect-src` à l'origine de l'API, pour qu'un script injecté ne
  puisse pas exfiltrer le jeton (voir [0012](0012-csp-stricte-unsafe-inline.md)).

## Options écartées

- **Cookie de session Sanctum (SPA stateful)** : demande un domaine parent
  commun au frontend et à l'API et la gestion CSRF. Raison exacte du rejet :
  *à confirmer* ; c'est probablement l'incertitude sur les domaines de
  production.
- **Conserver `localStorage`** : le jeton survivait à la fermeture du
  navigateur.

## Conséquences

- Tout script qui s'exécute sur l'origine du frontend peut lire le jeton. La
  protection repose sur la CSP, pas sur le stockage.
- Si frontend et API partagent un jour un domaine parent, un cookie `HttpOnly`
  deviendra possible et devra faire l'objet d'un nouvel ADR.

## Liens

- [frontend/src/lib/adminSession.ts](../../frontend/src/lib/adminSession.ts)
- [backend/app/Http/Controllers/Api/V1/AuthController.php](../../backend/app/Http/Controllers/Api/V1/AuthController.php)
