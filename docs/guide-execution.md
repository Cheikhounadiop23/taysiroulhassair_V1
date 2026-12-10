# Guide d'exécution (runbook)

> **État actuel :** le projet reste local. Les procédures de production ci-dessous
> sont conservées pour référence future et ne font pas partie des prochaines
> actions.

Ce guide dit **quoi faire** pour faire tourner, déployer, surveiller et réparer
la plateforme. Il ne décrit pas l'installation d'un poste : pour cela, voir
[nouvelle-machine.md](nouvelle-machine.md).

Les commandes `php artisan …` se lancent depuis `backend/`, les commandes `npm …`
depuis `frontend/`.

> **Avant toute commande qui écrit en base** (migration, suppression, `tinker`),
> vérifiez le nom de la base visée dans `.env` : `php artisan about` affiche la
> connexion active. Ne lancez jamais une commande de test ou de purge sur la base
> de production par erreur.

---

## 1. Carte du système

| Composant | Où il tourne | Ce qui se passe s'il s'arrête |
|---|---|---|
| Frontend Next.js | Vercel ([vercel.json](../vercel.json)) | Le site public et l'espace admin sont indisponibles. |
| API Laravel | Hébergement PHP 8.3+, document root `backend/public/` | Les formulaires échouent ; l'admin ne charge plus. |
| MySQL 8 | Même hébergeur que l'API | `/api/v1/health` répond `503`, plus rien ne fonctionne. |
| Worker de file (`queue:work`) | Processus permanent ou cron | Les dossiers sont enregistrés, mais **aucun email ne part** (ils attendent dans `jobs`). |
| Planificateur (`schedule:run`) | Cron, chaque minute | Les clés d'idempotence et les `failed_jobs` ne sont plus purgées. |
| Disque privé `storage/app/private` | Serveur de l'API | Les téléchargements de pièces jointes répondent « Fichier indisponible ». |
| Brevo SMTP | Externe | Les emails passent en `failed` après 3 tentatives. |

**Tâches planifiées** ([routes/console.php](../backend/routes/console.php)) :

| Tâche | Fréquence | Rôle |
|---|---|---|
| `app:prune-idempotency-keys` | toutes les heures | Supprime les clés d'idempotence de plus de 24 h. |
| `queue:prune-failed --hours=…` | tous les jours | Supprime les `failed_jobs` plus vieux que `FAILED_JOB_RETENTION_DAYS` (30 j). |
| `app:purge-expired-documents` | tous les jours | **Non planifiée** tant que `DOCUMENT_RETENTION_MONTHS=0` ([ADR 0009](adr/0009-conservation-sans-limite.md)). |

---

## 2. Vérifier que tout est sain

| Vérification | Commande ou action | Résultat attendu |
|---|---|---|
| API et base | `GET https://<api>/api/v1/health` | `200 {"status":"ok","database":"up"}` |
| Configuration serveur | `php artisan app:check-environment` | « Toutes les vérifications bloquantes sont réussies. » |
| File d'attente | `php artisan queue:monitor database:default --max=50` | Aucune alerte. Sinon le worker est arrêté ou bloqué. |
| Emails en échec | `php artisan queue:failed` | Liste vide, ou des échecs que vous savez expliquer. |
| Planificateur | `php artisan schedule:list` | Les tâches ci-dessus, avec leur prochaine exécution. |

`app:check-environment` lit la configuration du **PHP en ligne de commande**,
pas celle d'Apache : comparez `upload_max_filesize` et `post_max_size` avec
l'interface PHP de l'hébergeur.

---

## 3. Opérations courantes

### 3.1 Créer un compte administrateur

```bash
php artisan app:create-admin
```

La commande est interactive : email, nom, mot de passe (12 caractères minimum),
puis une question par permission. **Répondez non par défaut** ; n'accordez que ce
dont la personne a besoin (voir la [matrice des permissions](matrices/permissions.md)).

### 3.2 Modifier les droits, désactiver un compte, couper ses sessions

Il n'existe pas encore de commande dédiée (DT-13). En attendant, avec `tinker` :

```bash
php artisan tinker
```

```php
$u = App\Models\User::where('email', 'adresse@exemple.org')->firstOrFail();
$u->update(['can_delete_submissions' => false]);   // retirer une permission
$u->update(['is_active' => false]);                // désactiver le compte
$u->tokens()->delete();                            // révoquer toutes ses sessions
```

Désactiver un compte suffit à bloquer l'accès (le middleware vérifie
`is_active`), mais **révoquez aussi ses jetons** pour couper immédiatement les
sessions ouvertes. Un compte qui a changé un statut ne peut pas être supprimé
(historique protégé) : désactivez-le.

### 3.3 Relancer des emails en échec

```bash
php artisan queue:failed            # lister
php artisan queue:retry all         # relancer tous les échecs
php artisan queue:retry <uuid>      # relancer un seul échec
```

Ne relancez qu'après avoir corrigé la cause (voir § 5). Un email déjà marqué
`sent` n'est pas renvoyé, même si le job est relancé.

### 3.4 Supprimer un dossier à la demande d'une personne

1. Retrouver la référence (`APP-…`, `PRE-…`, `CLB-…`, `MSG-…`) avec la personne.
2. Un administrateur qui a `can_delete_submissions` supprime le dossier depuis
   l'espace admin (ou `DELETE /api/v1/admin/dossiers/{reference}`).
3. Si la réponse est `409`, une pièce jointe n'a pas pu être effacée du disque :
   rien n'a été supprimé. Vérifiez les droits d'écriture sur
   `storage/app/private`, puis recommencez.
4. La suppression est journalisée dans `admin_audit_logs`. Les copies
   éventuelles dans les **sauvegardes** et dans les **emails déjà envoyés** ne
   sont pas effacées : le signaler à la personne.

---

## 4. Déployer en production

L'hébergeur backend réel reste à confirmer (DT-22). Les critères et les
informations encore attendues sont dans la
[fiche de préparation production](preparation-production.md). La procédure
ci-dessous vaut pour un mutualisé Apache/cPanel avec SSH ; le détail est dans
[backend/README.md](../backend/README.md).

### 4.1 Avant

- [ ] `composer qa` et la CI GitHub sont au vert sur le commit à déployer.
- [ ] Lire les nouvelles migrations (`git diff <version en ligne>..HEAD -- backend/database/migrations`).
- [ ] Lire le [registre de dette](dette-technique.md) : aucune entrée P1 ouverte
      ne doit concerner ce qui est déployé.
- [ ] **Sauvegarder la base et le disque privé** (§ 6).

### 4.2 Backend

```bash
php artisan down                                   # met l'API en maintenance (503)
git pull                                           # ou transfert des sources, sans vendor/ ni .env
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache && php artisan route:cache
php artisan queue:restart                          # les workers rechargent le nouveau code
php artisan up
```

Les tâches cron attendues (adapter le chemin du PHP et du projet) :

```cron
* * * * * cd /home/COMPTE/api && /usr/local/bin/php artisan schedule:run >> /dev/null 2>&1
* * * * * cd /home/COMPTE/api && /usr/local/bin/php artisan queue:work --stop-when-empty --max-time=50 >> /dev/null 2>&1
```

La seconde ligne n'est nécessaire que si l'hébergeur n'autorise pas de processus
permanent.

### 4.3 Frontend

Vercel déploie depuis `main`. La variable `NEXT_PUBLIC_API_URL` (URL **HTTPS** de
l'API, suffixe `/api/v1`) doit être définie dans le projet Vercel : elle est lue
au build, et la CSP en dérive l'origine autorisée.

Le proxy CSP utilise un nonce par requête et rend les pages applicatives
dynamiques. Le frontend doit donc utiliser le runtime serveur Next.js ; un export
statique n'est pas compatible. La conséquence de cette décision est détaillée
dans [l'ADR 0013](adr/0013-csp-nonce-par-requete.md).

### 4.4 Après

- [ ] `/api/v1/health` répond `200`.
- [ ] Envoyer un message de test depuis `/contact` et vérifier qu'il apparaît dans
      l'admin et que l'email admin arrive.
- [ ] `php artisan queue:failed` est vide.

### 4.5 Revenir en arrière

- **Code seul, sans migration :** redéployer le commit précédent, puis
  `php artisan config:cache && php artisan queue:restart`.
- **Avec migration :** ne pas compter sur `migrate:rollback` en production ;
  restaurer la sauvegarde prise en § 4.1, puis redéployer le commit précédent.

---

## 5. Incidents

| Symptôme | Cause probable | Diagnostic | Action |
|---|---|---|---|
| Tous les formulaires répondent « service indisponible », `/health` en `503` | MySQL arrêté ou identifiants faux | `php artisan app:check-environment` | Redémarrer MySQL / corriger `.env`, puis `php artisan config:cache`. |
| Formulaires en erreur `503` mais `/health` en `200` | `CONSENT_VERSION` vide | `app:check-environment` (variable signalée) | Renseigner `CONSENT_VERSION`, puis `config:cache`. |
| Les dossiers arrivent, aucun email | Worker arrêté | Table `jobs` qui grossit | Relancer le worker ou vérifier le cron `queue:work`. |
| Emails en `failed_jobs` | Configuration SMTP refusée par le job, ou IP non autorisée chez Brevo (`525 Unauthorized IP address`) | `php artisan queue:failed` ; journal `email.delivery_failed` | Corriger la configuration ou autoriser l'IP dans Brevo, puis `queue:retry all`. |
| Candidature avec pièces : erreur `413` | Limites PHP du serveur web trop basses | `post_max_size` ≥ 25M, `upload_max_filesize` ≥ 5M dans l'interface PHP de l'hébergeur | Relever les limites côté hébergeur. |
| « Trop de requêtes » sur un formulaire | Limite par IP (3/min contact, 5/min autres) | — | Normal ; attendre. Si beaucoup de visiteurs partagent une IP, revoir la confiance proxy (`trustedproxy`). |
| Admin renvoyé sans cesse vers la connexion | Jeton expiré (8 h) ou onglet fermé (`sessionStorage`) | — | Se reconnecter. |
| Admin : « Accès refusé » sur une action | Permission absente | `GET /api/v1/auth/me` | Accorder la permission (§ 3.2) si c'est justifié. |
| Téléchargement : « Fichier indisponible » | Fichier absent ou modifié (empreinte SHA-256 différente) | `admin_audit_logs` : `download_failed_missing` ou `download_failed_integrity` | Restaurer le fichier depuis la sauvegarde ; une empreinte différente peut signaler une altération : enquêter. |
| Doublons de candidatures | Envoi sans en-tête `Idempotency-Key` (client autre que le site), ou deux envois volontaires | Même email et même parcours à quelques secondes d'écart | Supprimer le doublon depuis l'admin. Le cas d'erreur 5xx après création est corrigé depuis le 2026-11-18 (DT-01). |
| Vitest « failed to find the current suite » en local | Chemin ouvert en `c:` minuscule (DT-20) | — | Rouvrir le dossier en `C:\dev\…`. |

---

## 6. Sauvegarde et restauration

Une sauvegarde complète comprend **la base et le disque privé**, pris au même
moment. La base seule ne suffit pas : les pièces jointes ne sont que sur le
disque ([ADR 0006](adr/0006-stockage-prive-local-des-pieces.md)).

```bash
mysqldump --single-transaction --routines --no-tablespaces -u <utilisateur> -p <base> > daara-AAAAMMJJ.sql
tar -czf daara-fichiers-AAAAMMJJ.tar.gz -C backend/storage/app private
```

- Stocker les sauvegardes **hors du serveur** et hors du dépôt Git (`*.sql` est
  ignoré, ne le forcez pas).
- Elles contiennent des données personnelles : accès restreint, chiffrement
  recommandé.
- **Conserver les sauvegardes pendant 12 mois**, décision du responsable du
  projet du 29 novembre 2026. La fréquence, le chiffrement, l’emplacement hors
  site et le responsable restent à définir (voir la [matrice RACI](matrices/raci.md)).
- Tester une restauration sur une base de test au moins une fois par trimestre :
  une sauvegarde jamais restaurée n'est pas une sauvegarde.

Restauration : `php artisan down`, importer le `.sql`, extraire l'archive dans
`backend/storage/app/`, vérifier les droits d'écriture, `php artisan up`.

---

## 7. Secrets

Rotation et nettoyage des secrets : [securite-secrets.md](securite-secrets.md).
Règle : aucun mot de passe, clé SMTP ou `APP_KEY` dans Git, dans un ticket ou dans
une conversation. Changer `APP_KEY` invalide les empreintes des clés
d'idempotence en cours (sans gravité : elles expirent en 24 h).
