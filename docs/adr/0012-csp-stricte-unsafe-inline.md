# 0012 — CSP appliquée, avec `'unsafe-inline'` pour les scripts

- **Statut :** Remplacé par 0013
- **Date :** à renseigner
- **Décideur(s) :** à renseigner

## Contexte

Le jeton admin est lisible par tout script de l'origine du frontend (voir
[0003](0003-jetons-sanctum-session-storage.md)). Une CSP à nonce bloquerait les
scripts injectés, mais un nonce exige une requête, alors que les pages Next.js
sont pré-rendues au build.

## Décision initiale

Cette décision historique a été remplacée par l’ADR
[0013](0013-csp-nonce-par-requete.md).

- La CSP est **appliquée** (`Content-Security-Policy`, pas `Report-Only`) sur
  toutes les routes.
- `script-src 'self' 'unsafe-inline'` : elle **n'empêche pas** un script injecté
  de s'exécuter.
- Elle empêche ce script d'envoyer des données ailleurs : `connect-src`,
  `img-src` et `form-action` ne listent que les destinations légitimes (l'API,
  et deux hébergeurs d'images).
- En-têtes complémentaires : HSTS en production, `X-Frame-Options`, COOP,
  `Permissions-Policy`, `nosniff`.

## Options écartées

- **Nonce par requête** : oblige à rendre chaque page dynamiquement, ce qui fait
  perdre le pré-rendu statique.

## Conséquences

- Tout nouveau domaine externe (images, analytics, polices) doit être ajouté
  explicitement à la CSP, sinon il est bloqué.
- Les deux hébergeurs d'images autorisés (`images.unsplash.com`,
  `randomuser.me`) servent du contenu de démonstration. Les retirer de la CSP
  quand ce contenu sera remplacé (DT-10).

## Liens

- [frontend/next.config.ts](../../frontend/next.config.ts)
- [frontend/README.md](../../frontend/README.md), section « En-têtes de sécurité »
