# 0013 — Nonce CSP par requête pour les scripts

- **Statut :** Accepté
- **Date :** 2026-11-29
- **Décideur(s) :** Choix appliqué à la demande du responsable du projet

## Contexte

L’ADR 0012 autorisait `'unsafe-inline'` dans `script-src`. Cette directive
permettait l’exécution de scripts injectés et les restrictions de destinations
ne garantissaient pas à elles seules la protection du jeton admin.

Next.js 16 prend en charge les nonces CSP via `proxy.ts`. Il faut générer le
nonce par requête et rendre les pages dynamiquement pour que Next.js puisse
l’ajouter à ses scripts.

## Décision

Générer un nonce aléatoire par requête dans `frontend/proxy.ts`, le transmettre
à Next.js avec l’en-tête de requête CSP et appliquer une politique `script-src`
sans `'unsafe-inline'` en production. Le layout racine attend une requête
entrante, ce qui rend les pages dynamiques. Les styles inline restent permis
pour préserver les styles React existants.

## Options écartées

- **Garder `'unsafe-inline'` :** ne bloque pas l’exécution d’un script inline
  injecté.
- **CSP par hashes avec SRI Next.js :** fonctionnalité expérimentale dans la
  version installée ; non retenue pour une configuration de production stable.
- **Supprimer les scripts inline et garder le pré-rendu statique :** nécessite
  une migration plus vaste des pages et composants.

## Conséquences

- Les pages sont rendues à chaque requête ; l’hébergement doit exécuter le
  serveur Next.js et ne peut pas publier un export statique. Cela augmente le
  coût de rendu et peut réduire le cache CDN. Cette contrainte devra être
  vérifiée avant de choisir l’hébergement frontend.
- Les polices Google utilisées par `next/font/google` sont téléchargées au
  build ; la reproductibilité du build dépend donc de leur disponibilité ou de
  leur mise en cache locale.
- Une nouvelle origine externe doit être ajoutée à la directive CSP concernée.

## Liens

- [proxy.ts](../../frontend/proxy.ts)
- [next.config.ts](../../frontend/next.config.ts)
- Guide vérifié dans la documentation locale Next.js 16 installée dans `frontend/node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md`.
