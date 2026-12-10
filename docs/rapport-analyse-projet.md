# Rapport d’analyse du projet Daara Taysiroul Hassir

**État examiné le 30 novembre 2026.** L’analyse porte sur le dossier de travail local, à partir du commit `22574c8`, avec les modifications déjà présentes dans l’interface, la configuration, les tests et la documentation. Ces modifications font partie des constats. Les résultats peuvent donc différer de ceux d’un checkout du commit seul.

## 1. Synthèse

Daara Taysiroul Hassir réunit un site d’information, quatre formulaires publics et un espace d’instruction pour les administrateurs. Next.js sert l’interface, Laravel applique les règles métier et MySQL conserve les dossiers. Les documents de candidature sont stockés sur un disque privé. Les courriels sont traités par une file distincte du parcours utilisateur.

Le projet a dépassé le stade de la maquette fonctionnelle. Le dépôt contient des migrations, des contrôles côté serveur, des permissions par compte, un historique de décision, une journalisation administrative et une CI avec MySQL. Le bandeau public qualifie les contenus de démonstration. La trajectoire documentée reste locale, sur décision du 29 novembre.

Trois sujets conditionnent la solidité de la démonstration et d’un éventuel passage aux données réelles. Le build dépend actuellement de trois familles de polices téléchargées à la compilation. Les opérations combinant SQL, fichiers et SMTP comportent des fenêtres de défaillance qu’une transaction MySQL ne couvre pas. Certains formulaires et certaines pages contiennent des valeurs illustratives. Le formulaire de contact peut notamment enregistrer une rentrée périmée. La QA locale a validé 119 tests Laravel, 30 tests frontend, les contrôles statiques et le build Next.js avec accès réseau.

## 2. Périmètre fonctionnel et acteurs

| Acteur | Parcours couvert | Limite observée |
|---|---|---|
| Visiteur | Accueil, présentation du daara, mission, programmes, actualités, bibliothèque, galerie, partenaires, FAQ et vie associative | Les contenus principaux sont maintenus dans le code. Le bandeau identifie leur caractère démonstratif. |
| Personne qui contacte le daara | Saisie d’un objet, d’un message et de coordonnées, avec champs de contexte selon le formulaire | Le suivi de la réponse se fait hors du flux applicatif. |
| Personne intéressée par une formation | Préinscription avec coordonnées, programme et informations de profil | Le dépôt d’une préinscription et l’instruction d’une candidature constituent deux flux séparés. Aucun passage automatique entre les deux n’apparaît dans les routes. |
| Candidat | Saisie du parcours, du profil et de la motivation, dépôt éventuel de documents puis obtention d’une référence | Aucun portail de suivi candidat n’apparaît dans les routes examinées. |
| Membre potentiel | Demande d’adhésion via la page de vie associative | Le dossier est consultable dans l’administration. Le contrôleur ne déclenche aucun courriel. |
| Administrateur actif | Connexion, liste filtrée, détail et opérations selon les permissions | Tous les administrateurs actifs accèdent à la lecture des quatre types. Les permissions supplémentaires s’appliquent par opération. |
| Exploitant | Création des comptes, paramétrage, migrations, démarrage du worker et du planificateur | La gestion courante des permissions et de la révocation demanderait un outillage dédié. |

Sources du périmètre et des exigences. [Routes de l’API](../backend/routes/api.php) · [Documentation de l’administration](../backend/docs/api-administration.md) · [Matrice de traçabilité](matrices/tracabilite.md)

## 3. Architecture et dépendances

```mermaid
flowchart LR
    U[Visiteur ou administrateur] --> N[Next.js]
    N -->|HTTP JSON ou multipart| L[API Laravel]
    L --> M[(MySQL)]
    L --> D[Disque privé des pièces]
    M --> W[Worker Laravel]
    W -->|SMTP| B[Brevo]
    S[Planificateur Laravel] --> M
    S --> D
```

Le frontend emploie Next.js 16.2.10, React 19.2.4, TypeScript et l’App Router. Tailwind 4, les CSS Modules et une feuille globale coexistent. La CI fixe Node 24. Le backend déclare PHP 8.3 ou supérieur, Laravel 13, Sanctum 4 et MySQL. Les fichiers de verrouillage fixent les dépendances effectivement installables. Les informations relatives à FastAPI relèvent de l’historique du projet.

Le choix de Next.js et Laravel découple le rendu et les traitements métier. En contrepartie, l’environnement local et tout déploiement doivent coordonner l’URL d’API intégrée au build, CORS, HTTPS, la disponibilité de MySQL, les limites PHP, le disque privé et la file. L’API est exposée sous `/api/v1` et conserve un alias `/api`. La suppression administrative est réservée à la version canonique. Les clés d’idempotence étant indexées par route, les deux chemins ont des espaces de rejeu distincts.

Le point de contrôle `GET /api/v1/health` exécute une requête SQL minimale et distingue une base disponible d’un échec de connexion. Le signal couvre la disponibilité de MySQL à cet instant. La supervision du worker, des courriels, du planificateur et de la capacité disque demande des mesures séparées. [Paquets frontend](../frontend/package.json) · [Paquets backend](../backend/composer.json) · [Routes de l’API](../backend/routes/api.php) · [ADR sur l’alias historique](adr/0010-alias-api-historique.md)

## 4. Interface publique

### 4.1 Structure et rendu

Le layout racine assemble les éléments transversaux et marque le rendu de l’arbre applicatif comme dépendant d’une requête avec `connection()`. Le proxy crée un nonce CSP par requête et le transmet au rendu et au navigateur. Ce choix participe à la protection des scripts inline générés par Next.js et implique un runtime Next.js pour les pages applicatives.

Douze fichiers du répertoire `src/app` comportent une directive client dans le relevé local. Les pages éditoriales faisant aussi office de composants interactifs concentrent données, présentation et logique dans les mêmes modules. Le volume effectivement transmis au navigateur demeure à mesurer par route. Le fichier `globals.css` compte **20 392 lignes** dans l’état de travail. Les CSS Modules d’administration, d’inscription et de candidature constituent déjà des points de séparation.

Le navigateur affiche un bandeau global de démonstration sur les pages publiques. Cette indication apporte du contexte aux captures du mémoire. Le bandeau n’interrompt pas les soumissions : la présence d’une API fonctionnelle et d’une version de consentement configurée permet toujours d’enregistrer des données. Une démonstration avec participants doit donc s’appuyer sur des jeux synthétiques et un environnement distinct.

Sources du rendu et du style. [Layout racine](../frontend/src/app/layout.tsx) · [Proxy CSP](../frontend/src/proxy.ts) · [Bandeau de démonstration](../frontend/src/components/DemoNotice.tsx) · [CSS global](../frontend/src/app/globals.css)

### 4.2 Contrats des formulaires

| Interface | Point d’entrée | Format principal | Résultat et observations |
|---|---|---|---|
| Contact | `POST /contacts` | JSON | Référence de message. Le frontend recourt à des alertes génériques et initialise `rentree` à « Octobre 2025 ». Cette valeur peut entrer dans le dossier quand elle reste inchangée. |
| Préinscription | `POST /pre-registrations` | JSON | Référence de préinscription. La construction d’URL conserve le slash final de la variable, contrairement à plusieurs autres appels. Les messages réseau mentionnent l’API Laravel. |
| Vie associative | `POST /club-joins` | JSON | Référence d’adhésion. La logique de formulaire réside dans la longue page éditoriale. |
| Candidature | `POST /applications` | JSON ou multipart selon le contrat API | Référence de candidature et, au premier succès, métadonnées des pièces dans la réponse API. Le formulaire possède des tests de soumission. |

Les quatre parcours transmettent une clé d’idempotence. Chaque composant continue à gérer son état, l’URL d’API, les erreurs et le cycle de vie de la clé à sa façon. Les différences deviennent visibles après un délai réseau, une modification de formulaire et une nouvelle tentative. Un contrat commun devrait préciser les réponses réutilisables, les erreurs de champ, le contenu resté identique et la présentation de la référence, avec tests propres à chaque parcours.

Pour l’accessibilité, la recette doit couvrir la tabulation, le focus des dialogues, les erreurs associées aux champs, l’annonce des succès et des échecs, les contrastes, le zoom et la réduction des animations. Cette revue de code ne permet pas de déclarer une qualité d’usage mesurée. Une tâche utile pour le mémoire consiste à mesurer séparément la capacité à trouver un programme, déposer une demande et retrouver sa référence.

Sources des formulaires. [Contact](../frontend/src/components/ContactForm.tsx) · [Préinscription](../frontend/src/components/InscriptionForm.tsx) · [Candidature](../frontend/src/components/ApplicationForm.tsx) · [Vie associative](../frontend/src/app/vie-associative/page.tsx)

### 4.3 Référencement et contenu

Le sitemap liste neuf URL avec un domaine canonique codé en dur. Quatre pages publiques repérées dans l’arborescence en sont absentes : candidature, galerie, FAQ et partenaires. Chaque entrée crée sa propre date avec `new Date()`, sans lien avec une révision éditoriale. Le fichier robots exclut `/admin/` et `/api/` pour les robots coopératifs. Le contrôle d’accès de l’API repose sur Sanctum et les permissions.

Pour un site officiel, les coordonnées, statistiques, témoignages, photos et programmes doivent être validés par source et responsable de publication. Séparer les données éditoriales des composants permettrait déjà une relecture et une mise à jour plus simples. Le besoin d’un CMS dépend ensuite de la fréquence de publication et de l’autonomie attendue des rédacteurs. [Sitemap](../frontend/src/app/sitemap.ts) · [Robots](../frontend/src/app/robots.ts) · [Registre de dette](dette-technique.md)

## 5. Traitement des soumissions

### 5.1 Parcours nominal

1. Le navigateur envoie son formulaire à la route publique correspondante.
2. Les middlewares appliquent les plafonds de requête, l’idempotence lorsqu’une clé est fournie et la limitation de débit de la route.
3. Un Form Request valide les champs, le consentement et, pour la candidature, les métadonnées et le contenu de type des fichiers.
4. Le service métier génère la référence et enregistre les colonnes, le payload validé et la preuve de consentement. Pour une candidature, il associe les pièces au dossier.
5. Pour les notifications prévues, le contrôleur crée une intention, puis programme un job après validation de la transaction.
6. L’API retourne la référence. La réception du courriel dépend du worker et du transport SMTP.

Les plafonds par défaut sont de 256 Kio pour le corps JSON, 25 Mio pour le corps multipart, cinq pièces, 5 Mio par pièce et 20 Mio de fichiers cumulés. Les limites doivent rester cohérentes entre le proxy, PHP web, Laravel et les contrôles navigateur. Les longueurs et formes des tableaux sont bornées, mais certaines dates, années et catégories demeurent des chaînes à longueur limitée. Cela borne le volume sans garantir la cohérence des valeurs pour le tri ou le reporting.

Sources de validation et de persistance. [Configuration métier](../backend/config/daara.php) · [Validation candidature](../backend/app/Http/Requests/ApplicationStoreRequest.php) · [Service des soumissions](../backend/app/Services/SubmissionService.php)

### 5.2 Idempotence et réponse

Le middleware accepte les appels historiques sans clé. Une clé fournie doit être un UUID. La combinaison route et clé est réservée en base et associée à un HMAC de la requête normalisée. Le calcul inclut les métadonnées et le SHA-256 des pièces. Une demande identique rejoue la référence pendant 24 heures. Une clé réutilisée avec un autre contenu déclenche un conflit.

Le middleware annule explicitement la transaction sur réponse 5xx. Le stockage des pièces enregistre une compensation de suppression pour les rollbacks. Sur réponse 4xx, la clé est libérée et la transaction accepte notamment l’incrément du compteur de débit. Le rejeu expose un JSON réduit à la référence, alors que le premier succès de candidature fournit aussi un identifiant, une date et la liste des pièces. Pour un autre client que le frontend actuel, ce contrat mérite une documentation explicite.

Lorsque la clé est absente, la création du dossier et l’enregistrement des intentions passent par leurs transactions respectives. Une erreur tardive peut donc laisser un dossier créé après une réponse d’échec. Le risque concerne aussi les intégrations qui changent de clé entre deux tentatives ou basculent entre les deux préfixes. La règle à préserver est une seule clé par tentative métier conservée à travers les reprises après une erreur ambiguë. [Middleware d’idempotence](../backend/app/Http/Middleware/RequireSubmissionIdempotencyKey.php) · [Contrôleur candidature](../backend/app/Http/Controllers/Api/V1/ApplicationController.php) · [Tests](../backend/tests/Feature/SubmissionIdempotencyTest.php)

### 5.3 Modèle de données

| Ensemble | Responsabilité | Conséquence de maintenance |
|---|---|---|
| `contacts`, `pre_registrations`, `club_joins`, `applications` | Conserver les quatre types de demandes, les références et les preuves de consentement | Le détail administratif rassemble des tables hétérogènes et doit adapter les champs par type. |
| Colonnes dédiées et `payload` JSON | Garder les valeurs nécessaires au traitement courant et les autres champs validés | Une opération de correction ciblée doit examiner les deux représentations. Tout champ qui devient un critère stable de recherche mérite une colonne ou une stratégie explicite d’indexation. |
| `application_files` | Métadonnées et association au dossier | Sauvegarde et restauration doivent coordonner les lignes et le disque. |
| Historique de statut et journal administratif | Historiser les étapes et les actions opérationnelles | Les deux jeux répondent à des finalités distinctes et doivent avoir des règles d’accès et de conservation définies. |
| Intentions, jobs et clés d’idempotence | Assurer le transport asynchrone, le rejeu et des traces techniques | Un contrôle de santé SQL positif peut coexister avec une file figée ou un état d’intention incohérent. |

Les références de candidature, préinscription et adhésion ont un suffixe aléatoire de 9 000 possibilités par catégorie et année. Le contact utilise une période journalière. Une contrainte d’unicité et dix essais bornent la recherche de référence. Le risque dépend de l’occupation de l’espace dans la période. À titre d’ordre de grandeur sous hypothèse uniforme, une occupation de 80 % donne environ 11 % de probabilité que dix tirages successifs rencontrent tous une référence occupée. Le volume réel est à établir avant de changer le format. [Service des soumissions](../backend/app/Services/SubmissionService.php) · [Cartographie des données](donnees-personnelles.md)

## 6. Administration, droits et instruction

La connexion normalise l’identifiant et recherche par nom utilisateur, puis par adresse email. Seuls les comptes actifs et administrateurs obtiennent un jeton. Sanctum lui attribue par défaut huit heures de validité. Le navigateur conserve le jeton dans `sessionStorage`, ce qui limite sa persistance au contexte de navigation mais le rend accessible au JavaScript de la page. La déconnexion supprime le jeton courant côté serveur lorsque l’appel aboutit.

| Opération | Contrôle backend | Effet principal |
|---|---|---|
| Lister et lire | Jeton Sanctum et compte administrateur actif | Liste filtrable par type, détail complet, journalisation de la consultation du détail. |
| Télécharger | Contrôle précédent et `can_download_documents` | Flux authentifié, réponse en pièce jointe, événement d’audit. |
| Changer le statut | Contrôle précédent et `can_update_submission_status` | Mise à jour verrouillée et historique de la transition si le statut change. |
| Supprimer | Contrôle précédent et `can_delete_submissions` | Suppression du dossier et des données associées, avec journalisation. |

Les états sont `new`, `reviewing`, `pending_documents`, `accepted` et `rejected`. Le contrôleur contrôle l’appartenance à l’énumération puis applique le changement. Il ne définit pas de graphe métier de transitions. L’historique permet de constater les changements mais n’impose pas une séquence d’instruction. Envoyer le même statut journalise l’action sans créer de nouvelle entrée de statut ; une note transmise dans ce cas n’est donc pas ajoutée à cet historique. Une décision métier doit préciser si les notes autonomes et la réouverture d’une décision sont attendues.

La liste projette quatre schémas vers un résumé commun avec `UNION ALL`, calcule le total, puis trie par date et référence. Elle affiche 50 dossiers par défaut et plafonne à 100 selon la configuration par défaut. Une pagination par décalage peut répéter ou omettre des lignes entre deux pages si de nouveaux dossiers arrivent ; son coût à grande profondeur doit être mesuré. Le filtre par type est disponible, la recherche par référence n’apparaît pas dans le contrat de liste. À faible volume, l’architecture actuelle reste simple à exploiter. [Authentification](../backend/app/Http/Controllers/Api/V1/AuthController.php) · [Contrôleur des dossiers](../backend/app/Http/Controllers/Api/V1/Admin/DossierController.php) · [Session navigateur](../frontend/src/lib/adminSession.ts) · [Matrice des permissions](matrices/permissions.md)

## 7. Pièces, atomicité et notifications

### 7.1 Stockage et effacement

Les pièces acceptées sont PDF, JPEG et PNG. Le backend confronte extension et type détecté, rejette les fichiers vides, applique des limites et conserve nom d’origine, taille et empreinte. Le nom du fichier physique est généré par l’application. La route administrative contrôle l’association entre référence et identifiant de pièce et ouvre un flux sur le stockage privé. La détection MIME identifie un format ; elle n’analyse pas le contenu d’un document pour détecter un fichier malveillant.

**Constat de cohérence.** Lors de la suppression, le modèle parcourt les pièces et appelle leur suppression avant le retrait du dossier. Une transaction SQL n’annule pas un effacement physique. Si une deuxième pièce échoue après une première suppression, le contrôleur retourne un 409 via un chemin normal de la transaction et les opérations précédentes peuvent rester appliquées. Une exception SQL après un effacement disque peut, de son côté, restaurer des métadonnées dont le fichier a disparu. C’est une conclusion de lecture du flux, à confirmer par injection de panne dans un test dédié.

Une correction doit définir un état durable de suppression et son comportement lors d’une reprise. Deux options à évaluer sont la quarantaine réversible avant validation ou une suppression physique asynchrone pilotée par des états en base. Le critère d’acceptation est de retrouver un état explicable et récupérable après échec sur une pièce intermédiaire, erreur SQL tardive ou interruption du processus. Une réconciliation périodique peut aussi remonter pièces orphelines et métadonnées sans fichier.

Sources du cycle de vie des pièces. [Modèle candidature](../backend/app/Models/Application.php) · [Modèle pièce](../backend/app/Models/ApplicationFile.php) · [Stockage privé](../backend/app/Services/Documents/LocalPrivateDocumentStorage.php) · [Téléchargement](../backend/app/Http/Controllers/Api/V1/Admin/DocumentDownloadController.php)

### 7.2 Intention et livraison des courriels

| Dossier | Notifications prévues |
|---|---|
| Contact | Alerte administrateur. |
| Préinscription | Alerte administrateur. |
| Candidature | Confirmation au candidat et alerte administrateur. |
| Adhésion | Aucune notification déclenchée par son contrôleur. |

Une intention unique par dossier et type réduit les doubles mises en file. Le dispatch est enregistré après commit. Cette séparation évite au worker de lire un dossier non encore validé. Elle ouvre cependant une fenêtre entre l’intention persistée et la mise effective en file. La relecture des points d’entrée n’a pas identifié de tâche de rattrapage des intentions bloquées en `pending`. Une panne à cette frontière mérite un test dédié. La décision fonctionnelle attendue est de considérer une demande enregistrée comme réussie, puis de remonter les anomalies de notification indépendamment.

Le job prend des verrous sur le dossier et l’intention jusqu’à l’appel SMTP. Une latence SMTP peut donc retarder les opérations administratives sur le même dossier. Le verrou et l’état d’intention réduisent les envois concurrents ; en cas d’issue réseau ambiguë après acceptation par SMTP, une reprise peut conduire à un second envoi. Une réservation courte, une échéance de reprise et un contrôle périodique des intentions anciennes peuvent réduire la contention. La stratégie doit traiter explicitement le résultat d’envoi inconnu.

Le contrôle local d’environnement a validé la configuration bloquante et indiqué que le mailer actif est `log`. Le job applique une configuration SMTP Brevo à l’envoi. Un contrôle local vert ne prouve donc ni qu’une notification sera traitée sous ce mailer ni qu’une boîte la recevra. [Dispatcher](../backend/app/Services/SubmissionNotificationDispatcher.php) · [Job SMTP](../backend/app/Jobs/SendSubmissionEmail.php) · [Planificateur](../backend/routes/console.php) · [ADR sur Brevo](adr/0008-smtp-brevo-exclusif.md)

## 8. Sécurité et traitement des données

| Domaine | Contrôle observé | Point à vérifier ou à améliorer |
|---|---|---|
| Sessions | Jetons limités dans le temps, vérification du compte actif sur les routes de dossiers | Vérifier la révocation opérationnelle après retrait d’accès et définir la routine de purge des jetons expirés. |
| Politique navigateur | Nonce par requête, `strict-dynamic`, règles antiframe et `nosniff` | Les styles inline sont encore autorisés. Vérifier en navigateur les accès directs, la navigation interne, puis les scripts, les polices et les appels API sans erreurs CSP. |
| Origines API | Origines CORS configurées, API appelée directement par le navigateur | Tester l’origine retenue et les requêtes préliminaires avec les en-têtes utilisés ; aligner origine CORS, CSP et variable compilée. |
| Identité | Réponse générique d’échec et limitation de débit du login | Le chemin identifiant inconnu n’effectue pas la même vérification de hash. Revoir la symétrie du traitement et la gestion des comptes. |
| Pièces | Contrôle de format et stockage privé avec permission de téléchargement | Pour de vrais dossiers, définir l’analyse des documents et la procédure face aux fichiers suspects. |
| Journal administratif | Événements pour actions de détail et opérations sensibles | Définir qui peut accéder à ces traces, leur durée et la procédure de revue. |
| Consentement | Accord contrôlé, date serveur et version enregistrées | Associer l’identifiant à une version archivée de la notice et vérifier le lien visible dans les parcours. |
| Conservation | Paramètre de rétention documentaire à zéro par défaut et suppression manuelle selon permission | Documenter la justification, le périmètre de chaque durée, le processus de demande d’effacement et la propagation aux copies de sauvegarde. |

Les dossiers regroupent coordonnées, motivations, scolarité et pièces. Les finalités de collecte doivent être explicitées champ par champ avant d’accepter des données réelles. La présence d’une case, d’une date et d’une version décrit un mécanisme de traçabilité technique. Le dépôt seul ne permet pas d’établir une conformité juridique ou organisationnelle. Le document interne sur les données contient encore une phrase historique sur l’absence d’endpoint de téléchargement qui doit être lue avec le code actuel et la matrice des droits. [CORS](../backend/config/cors.php) · [Politique CSP](adr/0013-csp-nonce-par-requete.md) · [Données personnelles](donnees-personnelles.md) · [Gestion des secrets](securite-secrets.md)

## 9. Exploitation et disponibilité

Le fonctionnement complet mobilise le serveur Next.js, l’API PHP, MySQL, un disque privé persistant, un worker et un planificateur. Le planificateur purge les clés d’idempotence chaque heure et les jobs en échec quotidiennement selon la rétention configurée. La purge documentaire n’est inscrite que si une durée positive est configurée. Modifier la durée affecte les nouveaux fichiers ; la reprise des pièces précédentes doit faire l’objet d’un traitement distinct.

Pour le local, les services WAMP MySQL et MariaDB apparaissaient démarrés le 30 novembre. Le CLI a confirmé une connexion MySQL, l’écriture du disque et les seuils locaux de 5 Mio par fichier, 25 Mio par corps POST et 20 fichiers du côté PHP. Laravel reste configuré pour accepter cinq pièces. Le diagnostic indique le SAPI `cli`. La couche PHP qui reçoit réellement les requêtes doit être contrôlée séparément, notamment en cas de serveur Apache.

Pour un éventuel déploiement, la priorité opérationnelle serait une sauvegarde cohérente de MySQL et du disque, accompagnée d’une restauration sur environnement isolé. Le stockage local privé attache les documents à l’instance backend. Avec plusieurs instances, il faudrait un stockage partagé ou une autre implémentation de `DocumentStorage`. Une exigence de reprise doit préciser la perte de données tolérée, le délai de restauration et l’identité du responsable de la vérification.

Indicateurs utiles selon les flux réellement activés : volume de soumissions et taux 4xx/5xx, durée de traitement et âge du plus vieux job, intentions en attente, échecs d’envoi, capacité disque et date du dernier test de restauration. Le guide de production sert de préparation. La décision locale reporte le choix d’un hébergeur et des domaines. [Préparation de la production](preparation-production.md) · [Guide d’exécution](guide-execution.md) · [Contrôle d’environnement](../backend/app/Console/Commands/CheckEnvironment.php)

## 10. Assurance qualité

La CI exécute le backend contre MySQL 8, puis Pint et PHPStan niveau 5. Côté frontend, elle enchaîne installation verrouillée, vérification TypeScript, ESLint, Vitest et build. Cette séparation détecte plusieurs familles de problèmes et permet de vérifier la compatibilité SQL réelle. Elle ne contient pas de parcours navigateur reliant les deux services. La couverture quantitative par ligne n’est pas produite par le workflow examiné.

Les tests backend couvrent notamment consentement, limites, migrations, authentification et permissions, documents, changement de statut, suppression, idempotence, requêtes concurrentes et notifications. Le garde de base de test impose l’environnement de test dédié. Le frontend concentre ses tests sur `ApplicationForm`, `adminApi` et le générateur de clés. Les autres formulaires, les pages administratives et la recette CSP en navigateur ont intérêt à être couverts en priorité selon les risques ci-dessous.

### Résultats locaux

| Contrôle | Résultat |
|---|---|
| `composer qa` | 119 tests Laravel réussis, 817 assertions, puis succès de Pint et PHPStan. |
| `npm.cmd test` | 30 tests réussis sur 3 fichiers. |
| `npm.cmd run typecheck` | Réussi. |
| `npm.cmd run lint` | Réussi. |
| Pint en mode vérification | Réussi. |
| PHPStan niveau 5 | Réussi, zéro erreur. |
| `php artisan app:check-environment` | Contrôles bloquants réussis sur PHP CLI 8.3.28. Le mailer actif est `log`. |
| Build Next.js sous sandbox | Échec de récupération d’Amiri, Cormorant Garamond et Jost depuis Google Fonts. Six avertissements d’optimisation CSS sur des `@keyframes` ont également été émis. |
| Build Next.js relancé avec réseau | Réussi, avec les mêmes six avertissements CSS. La sortie confirme le rendu dynamique des routes applicatives et la génération statique de `robots.txt` et `sitemap.xml`. |

Sources du dispositif de QA. [Workflow](../.github/workflows/qa.yml) · [Tests Laravel](../backend/tests) · [Tests du formulaire de candidature](../frontend/src/components/ApplicationForm.test.tsx) · [Tests du client admin](../frontend/src/lib/adminApi.test.ts)

## 11. Plan d’action et critères de validation

Les priorités distinguent les besoins du projet local et les conditions d’une éventuelle ouverture officielle.

| Priorité | Sujet | Résultat attendu et preuve |
|---|---|---|
| P1 locale | Build reproductible | Construire dès un checkout propre. Si le fonctionnement hors ligne est recherché, versionner les polices locales avec leur licence et vérifier le build sans accès réseau. Comparer ensuite les avertissements CSS et le rendu. |
| P1 locale | Recette intégrée des quatre soumissions | Depuis un navigateur, envoyer des données synthétiques, relever les références, retrouver les quatre demandes dans l’administration et documenter les erreurs visibles. Capturer les versions utilisées. |
| P1 avant données réelles | Cohérence des suppressions | Vérifier avec deux pièces puis panne intermédiaire, erreur SQL tardive et relance. Contrôler les métadonnées, le disque et l’audit après chaque cas. |
| P1 avant données réelles | Politique de données et contenus | Valider les champs, la notice, la version, les durées, les permissions et les contenus avec leurs responsables. Tester la suppression et la restauration sur des données synthétiques. |
| P2 | Fiabilité des notifications | Vérifier distinctement dossier accepté, intention, travail en file, traitement et réception. Simuler une interruption après commit, des reprises du worker et un SMTP indisponible. |
| P2 | Normalisation des soumissions | Mutualiser le traitement du réseau et des erreurs, retirer la rentrée par défaut périmée, rendre lisible le rejeu et vérifier les quatre parcours. |
| P2 | Séparation du CSS et des pages client | Extraire les styles par route et réduire les frontières client par incréments. Mesurer le volume transmis, vérifier les captures et traiter les avertissements CSS. |
| P2 | Validation et schémas | Définir les listes et dates métier avec le daara, aligner navigateur et serveur, puis vérifier la compatibilité avec les anciens payloads. |
| P2 | Administration et droits | Décider les transitions valides et l’usage des notes, définir une gestion de comptes et vérifier les refus backend en cas de privilège manquant. |
| P3 | Recherche et pagination | Mesurer sur données synthétiques représentatives, puis décider si recherche par référence, pagination par curseur ou index sont nécessaires. |
| P3 | SEO et documentation | Aligner domaine, sitemap, métadonnées et pages réelles avant publication. Corriger les descriptions historiques qui contredisent le code actif. |

## 12. Exploitation du rapport pour le mémoire

| Partie du mémoire | Éléments vérifiables à réutiliser | Preuve complémentaire à réunir |
|---|---|---|
| Contexte et existant | Inventaire des parcours numériques, caractère démonstratif du site et source documentaire du maintien local | Origine des besoins, description du traitement antérieur et validation des faits institutionnels. |
| Analyse des besoins | Tableau acteurs/parcours, règles de permission, idempotence, gestion des erreurs et des pièces | Priorités validées, conditions de transition et décisions sur les notifications de club. |
| Conception | Diagramme de composants, cycle de soumission, séparation des fichiers et métadonnées, architecture de la file | Diagramme entité-association dérivé des migrations et schémas de séquence annotés. |
| Réalisation | Références aux contrôleurs, Form Requests, service, espace admin, CSP et ADR | Captures reliées à une version et à des scénarios reproductibles. |
| Vérifications | Commandes réellement exécutées, tests de concurrence et résultats locaux | Recette de bout en bout, vérification du clavier et essais auprès des publics si organisés. |
| Conclusion | Fonctionnement démontré dans le périmètre local, risques résiduels et arbitrages | Indicateurs d’usage une fois disponibles, sans inférer une adoption à partir du nombre de tests. |

Dans le mémoire, une capture établit ce qu’affiche une version de l’écran. Un test automatisé établit le comportement couvert par son scénario. Une recette complète établit la coopération des services dans un environnement identifié. Cette distinction permet de présenter des résultats précis sans assimiler l’implémentation à une validation terrain. [Brouillon du mémoire](memoire-brouillon.md) · [Plan du mémoire](plan-memoire.md) · [ADR](adr/README.md)

## 13. Portée des conclusions

L’examen repose sur le dépôt, ses documents et les commandes locales décrites. Les constats sur les fenêtres SQL/disque/SMTP proviennent de la lecture du code. Il reste à reproduire les pannes ciblées avec des tests instrumentés, à mesurer les performances et l’accessibilité dans un navigateur, à tester une restauration réelle et à confirmer la livraison d’un courriel sur un environnement prévu à cet effet. Les éléments institutionnels, l’hébergement et les politiques de données relèvent de décisions et de preuves externes au code.
