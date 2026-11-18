# Matrice des permissions et des accès

Deux niveaux : ce que l'**application** autorise (vérifié par le code et les
tests), et qui a accès à l'**infrastructure** (à tenir à jour à la main).

État au 2026-11-17.

## 1. Permissions dans l'application

Un compte administrateur a toujours `is_active=true` et `is_admin=true`. Les
trois autres drapeaux sont indépendants et valent `false` par défaut
([ADR 0011](../adr/0011-permissions-booleennes-par-compte.md)).

| Action | Visiteur | Admin (lecture) | + `can_download_documents` | + `can_update_submission_status` | + `can_delete_submissions` | Compte inactif ou non admin |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Envoyer un formulaire public | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Se connecter à l'espace admin | — | ✅ | ✅ | ✅ | ✅ | ❌ `401` |
| Lister les dossiers | ❌ `401` | ✅ | ✅ | ✅ | ✅ | ❌ |
| Voir le détail d'un dossier | ❌ `401` | ✅ 📝 | ✅ 📝 | ✅ 📝 | ✅ 📝 | ❌ |
| Télécharger une pièce jointe | ❌ | ❌ `403` 📝 | ✅ 📝 | ❌ `403` 📝 | ❌ `403` 📝 | ❌ |
| Changer le statut d'une candidature | ❌ | ❌ `403` 📝 | ❌ `403` 📝 | ✅ 📝 | ❌ `403` 📝 | ❌ |
| Supprimer définitivement un dossier | ❌ | ❌ `403` 📝 | ❌ `403` 📝 | ❌ `403` 📝 | ✅ 📝 | ❌ |
| Créer ou modifier un compte admin | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

📝 = journalisé dans `admin_audit_logs` (identifiant de l'admin, action,
ressource, IP, date ; jamais de contenu de dossier).

Les colonnes « + … » supposent qu'**une seule** permission est accordée ; un
compte peut en cumuler plusieurs.

**Règles complémentaires**

- Jeton valable 8 heures, perdu à la fermeture de l'onglet.
- Connexion limitée à 5 essais par minute, par IP et par identifiant.
- Formulaires publics limités à 3 envois par minute et par IP (contact), 5 pour
  les autres.
- Les comptes se créent uniquement en ligne de commande sur le serveur
  (`php artisan app:create-admin`) : il faut donc un accès au serveur.

## 2. Comptes administrateurs en service

À tenir à jour à chaque création, modification ou désactivation (procédure :
[guide d'exécution](../guide-execution.md) § 3). Ne jamais y écrire de mot de
passe.

| Personne | Fonction | Téléchargement | Statut | Suppression | Créé le | Revu le |
|---|---|:-:|:-:|:-:|---|---|
| à renseigner | | | | | | |

Revoir cette liste **chaque trimestre** : retirer les permissions inutilisées et
désactiver les comptes des personnes parties.

## 3. Accès à l'infrastructure

Ces accès donnent plus de pouvoir que n'importe quel compte admin : un accès au
serveur ou à la base permet de lire **tous** les dossiers et fichiers, sans
journal d'audit applicatif.

| Accès | Ce qu'il permet | Titulaires | Moyen d'authentification | Revu le |
|---|---|---|---|---|
| Hébergement de l'API (panneau, SSH, FTP) | Lire le disque privé et `.env`, créer des admins, lancer des commandes | à renseigner | | |
| Base MySQL de production (`daara_app`) | Lire et modifier toutes les données | Application uniquement ; humains : à renseigner | | |
| Compte MySQL d'administration (création des bases) | Tout sur le serveur MySQL | à renseigner | | |
| Vercel (projet frontend) | Déployer, modifier `NEXT_PUBLIC_API_URL` | à renseigner | | |
| Dépôt GitHub (écriture sur `main`) | Modifier le code déployé | à renseigner | | |
| Brevo | Lire les emails envoyés, gérer la clé SMTP et les IP autorisées | à renseigner | | |
| Nom de domaine et DNS | Rediriger le site ou l'API | à renseigner | | |
| Sauvegardes | Toutes les données, hors de tout contrôle applicatif | à renseigner | | |

**Principes :** un compte nominatif par personne (pas de mot de passe partagé),
double authentification partout où elle existe, retrait des accès le jour du
départ, rotation des secrets selon [securite-secrets.md](../securite-secrets.md).
