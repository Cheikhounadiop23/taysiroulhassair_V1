# Audit des champs de formulaires frontend envoyés à l’API

Lecture statique des appels `fetch()` dans `frontend/src`, effectuée le 19 octobre 2026. Ce document distingue les données réellement envoyées par le frontend de la structure présente dans les écrans, mais pas encore reliée à l’API.

## Contact — `POST /contacts`

`ContactForm.tsx` envoie l’objet complet `formData` en JSON. Champs observés :

| Champ | Signification dans l’interface | Traitement prévu côté API Laravel |
|---|---|---|
| `profile` | profil du contact | Champ connu à valider et conserver dans `payload` si requis. |
| `prenom`, `nom`, `email` | identité et adresse de réponse | Colonnes dédiées; email validé. |
| `tel` | téléphone | Normaliser le nom vers le champ API `telephone` ou conserver un alias de compatibilité documenté. |
| `ville`, `source` | ville et provenance | Champs métier à inclure dans le payload validé. |
| `sujet`, `objet`, `message` | catégorie, objet libre, message | `objet` et `message` sont déjà des champs backend; ajouter `sujet` au Form Request. |
| `urgence`, `contact_pref` | urgence déclarée et canal de réponse préféré | Inclure dans le payload validé, sans déduire de contraintes non présentes dans l’interface. |
| `prog`, `campus`, `rentree`, `niveau`, `internat` | intérêt d’admission | Inclure dans le payload validé. `rentree` a actuellement une valeur par défaut textuelle 2025 à corriger/valider avec le contenu métier. |
| `consent` | case d’accord | Rendre obligatoire et accepter uniquement `true`; enregistrer également `consent_at` et `consent_version`. |

Dans l’ancien schéma, plusieurs de ces champs sont acceptés grâce à `extra="allow"`, mais le modèle SQL stocke essentiellement les colonnes contact et le JSON du modèle. La nouvelle version doit déclarer explicitement les champs ci-dessus et ignorer/rejeter les champs inconnus sans les persister.

## Préinscription — `POST /pre-registrations`

`InscriptionForm.tsx` envoie :

| Champ envoyé | Origine / remarque |
|---|---|
| `sourcePage` | valeur fixe `inscription_v2` |
| `fullName` | nom complet saisi |
| `email` | email saisi |
| `telephone` | champ `whatsapp` du formulaire |
| `programme` | concaténation du type de projet et des parcours cochés |
| `niveauEtudes` | dernier diplôme |
| `nationalite`, `pays`, `dateNaissance` | champs du profil; `pays` et `dateNaissance` ne sont pas dans l’ancien schéma déclaré |
| `motivation` | texte de motivation; absent de l’ancien schéma déclaré |
| `sources` | liste concaténée en chaîne; absent de l’ancien schéma déclaré |
| `consent` | **pas envoyé actuellement** alors que le formulaire le recueille et le vérifie côté navigateur |

La version Laravel doit ajouter ces champs connus à la validation, adapter le nom `pays` à une clé explicitement retenue, exiger le consentement et stocker uniquement les champs déclarés dans le payload JSON validé.

Le formulaire d’inscription crée aujourd’hui une **préinscription**, pas une candidature `POST /applications`. Sa zone documents présente des cartes d’information et ses données `docs` sont des booléens; aucun `fetch()` de candidature ni upload multipart n’a été trouvé dans ce composant.

## Adhésion club

La page `vie-associative/page.tsx` affiche un formulaire comprenant les champs visibles club, prénom, nom, email, WhatsApp, année d’études, campus, motivations et compétences. Aucun appel `fetch()` n’a été trouvé dans cette page : ce formulaire n’est pas raccordé à l’API actuellement. La maquette n’affiche pas de consentement. Avant son adaptation frontend, les noms de champs sont à faire correspondre au modèle backend `ClubJoinCreate` (`club`, `prenom`, `nom`, `email`, `whatsapp`, `anneeEtudes`, `campus`, `motivations`, `competences`), ajouter le consentement exigé et transmettre `consent_version`.

## Connexion admin

`admin/login/page.tsx` envoie un formulaire URL-encoded à `/auth/login` avec `username` égal à l’email et le mot de passe. Il n’y a pas d’appel admin dans le tableau de bord actuel.

## Préfixes API

Les trois appels existants utilisent `NEXT_PUBLIC_API_URL` avec le suffixe `/api/v1` par défaut : contacts, préinscriptions et connexion. Aucun appel frontend à un endpoint backend sous `/api/` sans `v1` n’a été trouvé. Les occurrences `/api/` d’images distantes et de `robots.ts` ne sont pas des appels à l’ancienne API backend.
