# Frontend — Daara Taysiroul Hassir

Interface web Next.js : pages publiques, les quatre formulaires de soumission et
l’espace d’administration. Elle ne parle à aucune base de données et dépend
entièrement de l’API Laravel de `../backend`.

L’installation complète des deux côtés est décrite dans le
[README racine](../README.md).

## Démarrer

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Le site écoute sur `http://localhost:3000`. L’API doit tourner en parallèle,
sinon les formulaires affichent « Impossible de joindre le service » :

```powershell
cd ../backend
php artisan serve --host=127.0.0.1 --port=8000
```

## Environnement

Une seule variable est nécessaire, et elle est lue au moment de la
construction, pas à l’exécution :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_API_URL` | Préfixe complet de l’API, par exemple `http://localhost:8000/api/v1` |

Comme la valeur est compilée dans le code envoyé au navigateur, **un build
reprend celle de la machine qui construit**. Vérifiez qu’un `.env.production`
local ne contient pas une adresse de développement : le site en ligne
essaierait alors de joindre l’ordinateur du visiteur. En déploiement, laissez
l’hébergeur fournir la valeur.

## Vérifications

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

Les tests tournent sous Vitest avec Testing Library, dans un DOM simulé. Ils
couvrent les règles de pièces jointes du formulaire de candidature, le client
de l’API d’administration et la génération des clés d’idempotence.

Ces commandes sont celles que la CI exécute à chaque envoi, dans
`.github/workflows/qa.yml`.

Le build utilise `next/font/google` et doit pouvoir télécharger les polices
Google au premier build. La CI GitHub doit donc avoir un accès réseau sortant
vers `fonts.googleapis.com` et `fonts.gstatic.com`.

## Dossiers de construction

Le développement écrit dans `.next-dev`, la production dans `.next`. La
séparation est volontaire et déclarée dans `next.config.ts` : `next build`
efface son dossier de sortie avant de le réécrire, donc un build lancé pendant
qu’un serveur de développement sert depuis le même dossier lui retire ses
fichiers sous les pieds. Les symptômes sont déroutants — composants qui se
remontent en pleine interaction, sélecteur de fichier qui se referme seul.

## En-têtes de sécurité

`proxy.ts` envoie une politique de sécurité du contenu **appliquée**, pas
seulement observée, ainsi que les en-têtes contre l’affichage en cadre, le
reniflage de type et la fuite de référent.

La politique nomme une par une les destinations autorisées. **Si vous ajoutez
une ressource externe — image, police, script, appel réseau — la page sera
bloquée tant que son origine n’est pas ajoutée à la directive correspondante.**
Les seules origines externes actuelles sont `images.unsplash.com` et
`randomuser.me`, dans `img-src`.

Pour diagnostiquer un blocage sans casser la page, remplacez le nom de l’en-tête
par `Content-Security-Policy-Report-Only` : le navigateur signale les violations
dans sa console au lieu de les appliquer. Testez toujours contre un build de
production ; en développement, le rechargement à chaud produit des violations
qui n’existent pas en ligne.

Chaque requête de page reçoit un nonce aléatoire transmis à Next.js pour ses
scripts. `script-src` n’autorise pas `'unsafe-inline'` en production. Ce choix
rend les pages dynamiques : le serveur Next.js doit être exécuté en production,
et les pages ne peuvent pas être servies comme un export statique. Les styles
inline restent autorisés pour conserver les styles React existants.

## Session d’administration

Le jeton renvoyé par l’API est conservé dans le `sessionStorage` du navigateur
et envoyé en en-tête `Authorization`. Il disparaît à la fermeture de l’onglet.
Toute l’autorisation est contrôlée par l’API à chaque requête ; les gardes
côté navigateur n’améliorent que la navigation.
