# Registre de la dette technique

Ce registre liste ce qui fonctionne aujourd'hui mais coûtera plus cher plus tard,
ou qui peut casser dans un cas précis. Chaque entrée dit **où** est le problème,
**ce qui se passe** concrètement, et **ce qu'il faudrait faire**.

Établi le 2026-11-17 à partir d'une analyse complète du dépôt (backend, base de
données, frontend, CI). À cette date, `composer qa`, `tsc`, ESLint et Vitest
passent.

## Comment l'utiliser

- **Ajouter** une entrée dès qu'un raccourci est pris volontairement, ou qu'un
  défaut est découvert sans être corrigé tout de suite.
- **Ne pas supprimer** une entrée corrigée : passer son statut à `Soldée`, avec
  la date et le commit.
- **Revoir** le registre avant chaque mise en production et au moins une fois
  par mois.

**Priorité :** P1 = à traiter avant la mise en production ; P2 = au prochain
cycle de travail ; P3 = quand le sujet est touché.
**Effort :** S = moins d'une demi-journée ; M = 1 à 3 jours ; L = plus.

## Synthèse

| ID | Sujet | Domaine | Priorité | Effort | Statut |
|---|---|---|---|---|---|
| DT-01 | Doublon après une erreur 5xx malgré l'idempotence | Backend | **P1** | S | Soldée le 2026-11-18 |
| DT-02 | Rejeu complet de la requête sur deadlock | Backend | P3 | M | Atténuée |
| DT-03 | Verrous tenus pendant l'appel SMTP | Backend | P2 | S | Ouverte |
| DT-04 | Fournisseur SMTP Brevo codé en dur | Backend | P2 | S | Ouverte |
| DT-05 | Aucune notification pour les adhésions aux clubs | Backend | P2 | S | À confirmer |
| DT-06 | `globals.css` de 20 269 lignes | Frontend | P2 | L | En cours |
| DT-07 | Contenu éditorial codé dans les pages | Frontend | P2 | L | Ouverte |
| DT-08 | Champs libres non typés et stockés seulement en `payload` | Données | P2 | M | Ouverte |
| DT-09 | Quatre gestions d'envoi de formulaire différentes | Frontend | P2 | M | Ouverte |
| DT-10 | Témoignages et photos fictifs | Contenu | **P1** | S | En cours (témoignages retirés le 2026-11-18) |
| DT-11 | Formulaires et pages admin sans tests frontend | Tests | P2 | M | Ouverte |
| DT-12 | Alias `/api` sans date de retrait | Backend | P3 | S | Ouverte |
| DT-13 | Aucune commande pour modifier un compte admin | Backend | P3 | S | Ouverte |
| DT-14 | Références limitées à 9 000 par an et par type | Données | P3 | S | Ouverte |
| DT-15 | Durée du login qui révèle si un compte existe | Sécurité | P3 | S | Ouverte |
| DT-16 | Colonne `applications.admin_note` jamais écrite | Données | P3 | S | Ouverte |
| DT-17 | SEO : sitemap incomplet, image OG en SVG, titre sans accents | Frontend | P2 | S | Ouverte |
| DT-18 | Pages entières en `'use client'` | Frontend | P3 | M | Ouverte |
| DT-19 | Documentation en retard sur le code | Docs | P3 | S | Ouverte |
| DT-20 | Vitest échoue si le chemin commence par `c:` minuscule | Outillage | P3 | S | Ouverte |
| DT-21 | Deux bibliothèques d'icônes | Frontend | P3 | S | Ouverte |
| DT-22 | Hébergement du backend non confirmé | Exploitation | **P1** | M | Ouverte |
| DT-23 | Pas d'analyse antivirus des pièces jointes | Sécurité | P2 | M | Ouverte |
| DT-24 | Liste admin sans recherche | Backend | P3 | M | Ouverte |

---

## Détail

### DT-01 — Doublon après une erreur 5xx malgré l'idempotence
- **Où :** [RequireSubmissionIdempotencyKey.php](../backend/app/Http/Middleware/RequireSubmissionIdempotencyKey.php)
- **Ce qui se passe :** le middleware ouvre une transaction autour de la
  requête, mais le pipeline de routage de Laravel transforme les exceptions en
  réponses : `$next()` renvoie un 500 au lieu de lever une exception, et la
  transaction est validée. Si le dossier est créé puis que `dispatch()` échoue,
  le dossier reste en base, la clé est supprimée, et le formulaire de
  candidature, qui garde sa clé après un 5xx, crée un doublon au nouvel essai.
- **Solde (2026-11-18) :** pour toute réponse ≥ 500, le middleware lève
  `SubmissionRolledBack`, qui annule la transaction (dossier, pièces, intentions
  de notification, clé) et rend la réponse au client. Les pièces jointes sont
  effacées du disque par un callback `DB::afterRollBack` enregistré avant chaque
  écriture. Les réponses 4xx sont toujours validées, pour conserver le compteur
  du limiteur de débit, stocké dans la même base.
  Test : `SubmissionIdempotencyTest::test_a_failure_after_the_dossier_is_created_rolls_it_back_so_the_retry_creates_exactly_one`.
- **Limite connue :** une réponse 5xx annule aussi l'incrément du limiteur de
  débit de cette requête.
- **Lien :** [ADR 0004](adr/0004-idempotence-des-soumissions.md)

### DT-02 — Rejeu complet de la requête sur deadlock
- **Où :** même middleware, `DB::transaction(..., 3)`.
- **Ce qui se passe :** sur un deadlock, Laravel relance la fermeture, donc tout
  le contrôleur, écriture des fichiers comprise.
- **Atténuation (2026-11-18) :** les fichiers de la tentative annulée sont
  désormais effacés par le callback de rollback (voir DT-01) ; ils ne restent
  plus orphelins. Le rejeu complet subsiste, avec ses écritures disque répétées.
- **À faire :** une seule tentative pour la transaction englobante, si le rejeu
  pose un jour problème.

### DT-03 — Verrous tenus pendant l'appel SMTP
- **Où :** [SendSubmissionEmail.php](../backend/app/Jobs/SendSubmissionEmail.php)
- **Ce qui se passe :** le dossier et l'intention sont verrouillés
  (`lockForUpdate`) pendant `Mail::send`. Un changement de statut ou une
  suppression du dossier attend la réponse du serveur mail. `attempts: 3` peut
  renvoyer un email déjà accepté.
- **À faire :** transaction courte pour passer l'intention à `sending`, envoi
  hors transaction, puis transaction courte pour `sent` ou `failed`.

### DT-04 — Fournisseur SMTP Brevo codé en dur
- **Où :** `assertMailConfiguration` dans le job et dans `CheckEnvironment`.
- **Ce qui se passe :** tout autre hôte, ou `MAIL_MAILER=log` recommandé en
  local, fait échouer chaque email trois fois puis le place dans `failed_jobs`.
- **À faire :** valider la cohérence de la configuration, quel que soit le
  fournisseur ; garder l'exigence SMTP pour la production uniquement.
- **Lien :** [ADR 0008](adr/0008-smtp-brevo-exclusif.md)

### DT-05 — Aucune notification pour les adhésions aux clubs
- **Où :** [ClubJoinController.php](../backend/app/Http/Controllers/Api/V1/ClubJoinController.php), `SubmissionNotificationDispatcher`.
- **Ce qui se passe :** une adhésion est enregistrée, mais personne n'est
  prévenu ; il faut consulter l'espace admin pour la voir.
- **À faire :** confirmer si c'est voulu. Sinon, ajouter `club-join-admin` (et
  éventuellement une confirmation) au dispatcher, au job et aux gabarits.

### DT-06 — `globals.css` de 20 269 lignes
- **Où :** [frontend/src/app/globals.css](../frontend/src/app/globals.css) ;
  76 `!important`, 144 attributs `style={{…}}` dans `src/`.
- **Ce qui se passe :** toute modification visuelle risque d'en casser une
  autre ailleurs ; le CSS de toutes les pages est chargé partout.
- **À faire :** migrer page par page vers les CSS Modules (comme `inscription`,
  `candidature`, `admin`) ou vers Tailwind, et supprimer les règles migrées.
  Le nettoyage a commencé (commit `c06fe8f`, 483 déclarations supprimées).

### DT-07 — Contenu éditorial codé dans les pages
- **Où :** `vie-associative` (1 352 lignes), `bibliotheque` (953), `actualites` (844), `daara` (601).
- **Ce qui se passe :** publier une actualité demande un développeur et un
  déploiement.
- **À faire :** au minimum, sortir le contenu dans des fichiers de données
  (JSON ou MDX) ; à terme, un CMS headless si l'équipe veut publier elle-même.

### DT-08 — Champs libres non typés et stockés seulement en `payload`
- **Où :** Form Requests de [backend/app/Http/Requests/](../backend/app/Http/Requests/).
- **Ce qui se passe :** `dateNaissance`, `anneeDiplome`, `genre`, `campus`,
  `programme` sont des chaînes libres : pas de règle `date`, pas de liste fermée,
  pas de format de téléphone. Seize champs n'existent que dans `payload`, sans
  index possible.
- **À faire :** typer les champs (règles `date`, `in:`), promouvoir en colonnes
  les champs devenus critères de tri, avec une migration de reprise.
- **Lien :** [ADR 0005](adr/0005-colonnes-et-payload-json.md)

### DT-09 — Quatre gestions d'envoi de formulaire différentes
- **Où :** `ContactForm`, `InscriptionForm`, `ApplicationForm`, `vie-associative/page.tsx`.
- **Ce qui se passe :** `ContactForm` utilise `alert()` et a une valeur par
  défaut périmée (`rentree: 'Octobre 2025'`) ; `InscriptionForm` montre au public
  « Impossible de joindre l'API Laravel. Vérifiez que le serveur est démarré » et
  ne retire pas le `/` final de l'URL de l'API ; seuls deux formulaires affichent
  les erreurs champ par champ.
- **À faire :** un utilitaire `submitForm()` commun (URL, clé d'idempotence,
  422, 409, 413, 429, 5xx, réseau), réutilisé par les quatre formulaires.

### DT-10 — Témoignages et photos fictifs
- **Où :** [page.tsx:316](../frontend/src/app/page.tsx#L316) et suivantes,
  [vie-associative/page.tsx:941](../frontend/src/app/vie-associative/page.tsx#L941).
- **Ce qui se passe :** des témoignages signés de noms plausibles (Ibrahima Sow,
  Mamadou Kouyaté, Kenza Benali, Mariama Keïta) portent des photos générées de
  `randomuser.me`. Les chiffres « 8 campus, 3 200 étudiants » des métadonnées
  sont à vérifier.
- **Fait le 2026-11-18 :** les 12 témoignages et portraits fictifs (accueil, vie
  associative, actualités) sont retirés, ainsi que `randomuser.me` de la CSP et
  de `next.config.ts`. Les sections lisent désormais
  [lib/temoignages.ts](../frontend/src/lib/temoignages.ts) et ne s'affichent que
  si la liste contient des entrées. Chaque entrée exige un accord écrit daté et
  une photo locale, et un test le vérifie.
- **Reste à faire :**
  - recueillir de vrais témoignages, avec l'accord écrit des personnes ;
  - remplacer les photos `images.unsplash.com` (galerie, actualités, vie
    associative), qui passent pour des photos de la daara ;
  - vérifier les chiffres « 8 campus, 3 200 étudiants ».

### DT-11 — Formulaires et pages admin sans tests frontend
- **Où :** seuls `ApplicationForm`, `adminApi` et `idempotency` sont testés
  (30 tests).
- **À faire :** tester au moins l'envoi et la gestion d'erreurs des trois autres
  formulaires, et le cycle connexion → liste → détail → déconnexion de l'admin.
- **Lien :** [matrice de traçabilité](matrices/tracabilite.md)

### DT-12 — Alias `/api` sans date de retrait
- **Lien :** [ADR 0010](adr/0010-alias-api-historique.md).

### DT-13 — Aucune commande pour modifier un compte admin
- **Ce qui se passe :** retirer une permission, désactiver un compte ou
  réinitialiser un mot de passe demande SQL ou `tinker`.
- **À faire :** `app:admin:update` (permissions, `is_active`, mot de passe),
  avec révocation des jetons Sanctum du compte.

### DT-14 — Références limitées à 9 000 par an et par type
- **Où :** `SubmissionService::createWithReference` : `APP-AAAA-` + 4 chiffres aléatoires.
- **Ce qui se passe :** les collisions deviennent fréquentes au-delà de quelques
  milliers de dossiers par an, et la création échoue après 10 essais.
- **À faire :** passer à 6 chiffres ou à un compteur, si le volume s'en approche.

### DT-15 — Durée du login qui révèle si un compte existe
- **Où :** [AuthController.php](../backend/app/Http/Controllers/Api/V1/AuthController.php)
- **Ce qui se passe :** `Hash::check` n'est pas exécuté si l'identifiant est
  inconnu ; la réponse est donc plus rapide. La limite de 5 essais par minute
  atténue le risque.
- **À faire :** comparer le mot de passe avec un hash factice quand le compte
  n'existe pas.

### DT-16 — Colonne `applications.admin_note` jamais écrite
- **À faire :** la supprimer, ou documenter son usage prévu. Les notes vont
  dans `application_status_histories`.

### DT-17 — SEO
- [sitemap.ts](../frontend/src/app/sitemap.ts) n'inclut ni `/candidature`, ni
  `/faq`, ni `/galerie`, ni `/partenaires` ; `lastModified` change à chaque build.
- L'image Open Graph est `Fichier 5.svg` (SVG, avec une espace non encodée) :
  la plupart des réseaux sociaux ne l'affichent pas. Il faut un PNG ou JPG de
  1200×630.
- Titre : « Ecole islamique a Dakar » au lieu de « École islamique à Dakar ».

### DT-18 — Pages entières en `'use client'`
- **Ce qui se passe :** 12 pages, dont l'accueil, envoient tout leur code au
  navigateur. Le rendu serveur a quand même lieu, donc ce n'est pas un problème
  de SEO, mais de poids et d'hydratation.
- **À faire :** garder le contenu statique en Server Components et isoler les
  parties interactives dans de petits composants client.

### DT-19 — Documentation en retard sur le code
- [backend/README.md](../backend/README.md) dit que le formulaire d'adhésion
  n'est « pas encore raccordé à l'API » : il l'est.
- Les documents de [historique/](historique/) décrivent FastAPI.
- **À faire :** corriger, et vérifier la doc concernée à chaque pull request.

### DT-20 — Vitest échoue si le chemin commence par `c:` minuscule
- **Ce qui se passe :** ouvert depuis `c:\dev\…`, Vitest charge deux instances
  du module et plante (« failed to find the current suite ») ; depuis `C:\dev\…`,
  les 30 tests passent. La CI (Linux) n'est pas touchée.
- **À faire :** ouvrir le dossier avec `C:` majuscule et le signaler dans
  [nouvelle-machine.md](nouvelle-machine.md) § 11.

### DT-21 — Deux bibliothèques d'icônes
- Font Awesome (4 paquets) et `lucide-react`. Garder une seule.

### DT-22 — Hébergement du backend non confirmé
- **Ce qui se passe :** [backend/README.md](../backend/README.md) indique que
  l'hébergeur, les versions, l'accès SSH et les possibilités de cron ou de worker
  « restent à confirmer ». Sans cron, ni emails, ni purges.
- **À faire :** choisir l'hébergeur, puis compléter le
  [guide d'exécution](guide-execution.md) avec les valeurs réelles.

### DT-23 — Pas d'analyse antivirus des pièces jointes
- Les administrateurs téléchargent des fichiers envoyés par le public. Le type
  réel est contrôlé, pas le contenu malveillant d'un PDF.
- **À faire :** ClamAV sur le serveur, si l'hébergeur le permet, ou un service
  d'analyse avant le stockage.

### DT-24 — Liste admin sans recherche
- La liste permet de filtrer par type et de paginer, sans recherche (même par
  référence) ; la pagination par `OFFSET` sur une `UNION ALL` ralentira au-delà
  de quelques dizaines de milliers de dossiers.
