# Préparation de la production

> **Trajectoire en cours : application conservée en local.** Décision du
> responsable du projet le 29 novembre 2026. Les choix d’hébergeur, de domaines
> et de déploiement ci-dessous sont mis en pause ; ils ne sont pas requis pour
> faire fonctionner le projet localement.

État établi le 29 novembre 2026 à partir du code et de la configuration du
dépôt. Ce document sépare les exigences techniques confirmées des décisions
qui doivent être fournies par le responsable du déploiement. Aucun secret ne
doit être ajouté à Git.

## Architecture cible recommandée

| Composant | Cible proposée | Exigence du projet |
|---|---|---|
| Frontend public et admin | Vercel, projet Next.js dans `frontend/` | Next.js 16 doit tourner en mode serveur. Le nonce CSP par requête rend toutes les pages applicatives dynamiques ; ne pas déployer comme export statique. |
| API | Hébergement PHP avec Apache, document root `backend/public/` | PHP 8.3+, Composer 2, extensions Laravel requises, HTTPS, possibilité d’exécuter le planificateur et les workers. |
| Base | MySQL 8, idéalement proche de l’API | Base et compte dédiés, InnoDB, sauvegardes automatisables. Ne pas utiliser `root`. |
| Pièces jointes | Stockage persistant privé, hors `public/` | `storage/app/private` doit être durable, accessible à PHP et inclus dans les sauvegardes. Le stockage local lie les fichiers à une instance backend. |
| Emails | SMTP Brevo | Sortie SMTP autorisée vers `smtp-relay.brevo.com`, port 587/TLS ou 465/SMTPS. Worker nécessaire pour traiter la file `database`. |
| Tâches planifiées | Cron chaque minute ou équivalent supervisé | Exécuter `php artisan schedule:run` chaque minute. Un worker permanent est préférable ; à défaut, utiliser un cron `queue:work --stop-when-empty --max-time=50`. |

Cette architecture correspond à la configuration actuelle et évite une migration
de stockage. Si l’hébergement backend répartit les requêtes sur plusieurs
instances, le disque privé local ne convient pas sans disque partagé ou stockage
objet compatible avec `DocumentStorage`.

## Choisir l’hébergement de l’API

| Option | À choisir si… | Points d’attention |
|---|---|---|
| Hébergement PHP mutualisé (cPanel/Apache) | Le projet privilégie une gestion simple du serveur. C’est la voie la plus proche du runbook existant. | Exiger SSH, Composer 2, PHP CLI **et** PHP web en 8.3+, MySQL 8, cron à la minute et stockage privé durable. Utiliser le worker cron `queue:work --stop-when-empty --max-time=50` si les processus permanents sont interdits. |
| VPS | Une personne ou un prestataire peut maintenir Linux, ses mises à jour, son pare-feu, PHP, MySQL et ses sauvegardes. | Permet un worker supervisé et un contrôle fin, mais transfère l’exploitation du système au projet. Les sauvegardes VPS standard peuvent être trop courtes : par exemple, l’offre standard OVHcloud indique 24 h de rétention ; prévoir une copie chiffrée externe conservée 12 mois. |

**Recommandation actuelle :** commencer par un hébergement PHP mutualisé avec
SSH et cron, sous réserve d’une confirmation écrite des exigences ci-dessus.
Choisir un VPS si aucun plan mutualisé ne garantit PHP 8.3 côté CLI et web,
MySQL 8, cron chaque minute, stockage persistant et des limites de durée
suffisantes pour le worker. Hostinger documente Composer 2 et SSH sur certains
plans Web/Cloud, ainsi que la configuration de tâches cron ; OVHcloud documente
cron sur ses offres Web Hosting et l’accès SSH à partir de Professional. Ces
pages décrivent des capacités de plan, elles ne confirment pas la compatibilité
d’une formule particulière : la version PHP, MySQL et les limites d’exécution
doivent être vérifiées avant achat.

- [Composer 2 sur les offres Hostinger](https://www.hostinger.com/support/5792078-how-to-use-composer-at-hostinger/)
- [Tâches cron Hostinger](https://www.hostinger.com/support/1583465-how-to-set-up-a-cron-job-at-hostinger/)
- [Cron sur Web Hosting OVHcloud](https://docs.ovhcloud.com/en/guides/web-cloud/web-hosting/cron-tasks)
- [SSH sur Web Hosting OVHcloud](https://docs.ovhcloud.com/en/guides/web-cloud/web-hosting/ssh-on-webhosting)
- [Options de sauvegarde OVHcloud VPS](https://www.ovhcloud.com/en/vps/options/)

Le frontend Vercel peut exécuter le rendu dynamique Next.js via des fonctions
serveur, ce qui convient au nonce CSP par requête. [Documentation Next.js sur
Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Configuration à fournir hors Git

### Frontend Vercel

- `NEXT_PUBLIC_API_URL` : URL HTTPS publique complète de l’API, suffixe
  `/api/v1`. Cette variable est intégrée au build navigateur ; elle ne doit
  contenir aucun secret.
- Le build doit accéder à `fonts.googleapis.com` et `fonts.gstatic.com`, car
  `next/font/google` télécharge les polices lors de la compilation.
- Confirmer que le déploiement conserve le runtime Next.js dynamique nécessaire
  au proxy CSP.

### API Laravel

- `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` générée une fois et
  conservée dans le gestionnaire de secrets de l’hébergeur.
- `DB_CONNECTION=mysql` et les identifiants d’un compte limité à la base
  applicative.
- `ALLOWED_ORIGINS` : origine HTTPS exacte du frontend en production, sans
  joker ni origine locale.
- `CONSENT_VERSION` : identifiant de la notice de confidentialité approuvée.
- `ADMIN_NOTIFICATION_EMAIL` : boîte opérationnelle qui recevra les alertes de
  soumission.
- Paramètres SMTP Brevo : `MAIL_HOST`, `MAIL_PORT`, `MAIL_SCHEME`,
  `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS` et `MAIL_FROM_NAME`.
- Limites du PHP **web** : `upload_max_filesize >= 5M`, `post_max_size >= 25M`,
  `max_file_uploads >= 5`. Vérifier séparément le PHP CLI utilisé par cron.
- Si un CDN ou reverse proxy relaie les requêtes, connaître ses plages IP et les
  en-têtes transmis avant de configurer `trustedproxy`.

Ne pas partager les valeurs de ces secrets dans une conversation, un ticket ou
un commit. `php artisan app:check-environment` vérifie notamment que le mode
debug est désactivé en production, mais ne teste ni la connexion SMTP, ni la
réception d’un email, ni la configuration du SAPI web.

## Décisions encore attendues

| Décision | État du dépôt | À fournir |
|---|---|---|
| Hébergeur backend | Non confirmé ; le runbook décrit cPanel/Apache à titre provisoire | Nom du fournisseur, formule ou environnement, accès SSH, cron, worker supervisé, versions PHP/MySQL et limites de stockage. |
| Domaine API | Non défini en production | Nom HTTPS public et terminaison TLS. |
| Domaine frontend | Vercel prévu, domaine de production à confirmer | Origine exacte à placer dans `ALLOWED_ORIGINS`. |
| Notice de confidentialité | `CONSENT_VERSION` obligatoire, valeur à définir | Faire approuver le texte et choisir son identifiant/version avant d’accepter des formulaires réels. |
| Notifications opérationnelles | Boîte admin fournie par le responsable du projet | Enregistrer l’adresse dans la configuration secrète de production, jamais dans Git ; désigner qui répond aux demandes. |
| Comptes admin | Création interactive prévue, aucun compte par défaut | Responsables nommés et permissions minimales par compte. |
| Conservation | Dossiers et pièces sans expiration selon la décision documentée du 24 octobre 2026 | Confirmer que cette politique reste valide pour la production et déterminer la conservation des sauvegardes. |
| Sauvegardes | Durée de conservation choisie : 12 mois | Définir la fréquence, le chiffrement, l’emplacement hors site, le responsable et le calendrier de test de restauration. |

## État local observé pour la QA

Au 29 novembre 2026, PHP CLI 8.3.28, Composer 2.11.2, Node 26.13.0 et MySQL
CLI 8.4.7 sont présents. Les services WAMP `wampmysqld64` et `wampmariadb64`
sont arrêtés ; le port `127.0.0.1:3306` ne répond pas. Les tests backend utilisent
la base dédiée `daara_test_phase6` dans `backend/.env.testing` et ne peuvent pas
passer tant qu’un MySQL de test n’est pas démarré et accessible. Ne redirigez pas
ces tests vers une base de développement ou de production.

## Porte de sortie avant mise en ligne

Avant le premier déploiement, confirmer les décisions ci-dessus, configurer les
secrets dans Vercel et chez l’hébergeur API, démarrer MySQL localement pour
compléter `composer qa`, puis vérifier sur l’environnement cible :

1. `php artisan app:check-environment` avec le PHP CLI de production ;
2. `GET /api/v1/health` et la configuration CORS depuis le domaine frontend ;
3. une soumission de test de chaque formulaire, un email réel, un téléchargement
   privé et une suppression autorisée ;
4. les workers, le cron, les sauvegardes de la base et du disque privé ;
5. une restauration testée avant d’accepter de vraies données.
