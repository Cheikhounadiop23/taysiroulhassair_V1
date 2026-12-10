// Actualisation éditoriale à partir de la charte Figma et du périmètre confirmé du prototype.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..');
const source=path.join(root,'docs/memoire-voix-personnelle.md');
const out=path.join(root,'docs/livraison/charte-et-prototype');
fs.mkdirSync(out,{recursive:true});
let s=fs.readFileSync(source,'utf8').replace(/\r\n/g,'\n');
if(s.includes('#### 3.4.4 Déclinaisons de l’identité'))throw Error('Actualisation déjà effectuée');
fs.writeFileSync(path.join(out,'manuscrit-avant-actualisation.md'),s);
function section(start,end,text){const a=s.indexOf(start),b=s.indexOf(end,a+start.length);if(a<0||b<0)throw Error('Section introuvable '+start);s=s.slice(0,a)+text.trim()+'\n\n'+s.slice(b);}
function replace(a,b){if(!s.includes(a))throw Error('Passage absent : '+a.slice(0,90));s=s.replace(a,b);}

section('### Résumé','### Abstract',`### Résumé

Ce mémoire porte sur la conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir, institution islamique située à Touba, au Sénégal. Ancien talibé de cet établissement, j’ai initié le projet à partir des difficultés observées dans les inscriptions sur papier et les échanges à distance. La démarche associe l’analyse des besoins, l’idéation, la conception graphique, les maquettes, le prototypage, l’intégration et les vérifications fonctionnelles. L’identité est formalisée dans une charte Figma de quinze planches : déclinaisons du logo, palette, typographies, règles d’usage et applications sur différents supports. Les maquettes sur ordinateur et mobile présentent l’accueil, les programmes et la préinscription ; le prototype permet de parcourir les étapes avec des données fictives préremplies. Le site développé comprend les quatre sections, les formulaires et un espace d’administration. Mis en ligne sur Vercel et Railway, il assure la transmission des demandes à une API Laravel et à une base MySQL. Les vérifications ont confirmé le contact jusqu’à sa consultation administrative, la confirmation d’une préinscription, l’envoi d’une candidature avec un PDF fictif et la navigation mobile. Les suites automatisées ont enregistré 35 tests frontend et 119 tests backend réussis. Le projet réunit ainsi une identité visuelle documentée, un prototype de présentation des parcours et une plateforme web accessible en ligne.

Mots-clés : identité visuelle ; charte graphique ; maquette ; prototypage ; expérience utilisateur ; préinscription.`);
section('### Abstract','### Sigles et abréviations',`### Abstract

This dissertation examines the visual identity and interface design of an information and pre-registration website for Daara Taysiroul Hassir, an Islamic institution in Touba, Senegal. As a former learner, I initiated the project in response to difficulties observed in paper-based registration and remote communication. The approach combines needs analysis, ideation, graphic design, mockups, prototyping, interface implementation and functional checks. A fifteen-board Figma brand guide documents logo variations, colours, typography, usage rules and applications across different media. Desktop and mobile mockups present the homepage, educational programmes and pre-registration; the prototype demonstrates the successive steps using prefilled fictitious data. The developed website includes four educational sections, public forms and an administration area. Deployed on Vercel and Railway, it sends requests to a Laravel API and a MySQL database. Checks confirmed the contact workflow through to administrative consultation, a pre-registration confirmation, an application submitted with a fictitious PDF attachment and mobile navigation. The automated suites recorded 35 passing frontend tests and 119 passing backend tests. The project brings together a documented visual identity, a prototype illustrating user journeys and an Internet-accessible web platform.

Keywords: visual identity; brand guidelines; mockup; prototyping; user experience; pre-registration.`);

section('### Démarche méthodologique','### Annonce du plan',`### Démarche méthodologique

Ma démarche prend appui sur mon expérience de plus de dix ans à la Daara, sur l’analyse des besoins et sur les vérifications réalisées pendant le projet. Le travail s’organise autour de plusieurs activités complémentaires :

1. **Compréhension du besoin et idéation.** Identifier les publics, les difficultés des démarches existantes et les informations à rendre accessibles ; définir une réponse associant une vitrine institutionnelle et une première démarche à distance.
2. **Conception de l’identité et de l’information.** Définir une direction graphique, organiser les rubriques et hiérarchiser les contenus. La charte rassemble le logo, ses déclinaisons, les couleurs, les typographies et leurs usages.
3. **Conception des maquettes.** Composer les écrans sur ordinateur et mobile, puis préciser la place des contenus, les composants et les états utiles à la navigation et aux formulaires.
4. **Prototypage.** Relier les écrans maquettés pour présenter les déplacements entre les programmes et les étapes de préinscription. Les données préremplies servent à simuler la démarche.
5. **Intégration des interfaces.** Traduire les compositions en pages et composants web, avec une adaptation à la largeur de l’écran.
6. **Développement technique.** Relier les formulaires à l’API Laravel, à MySQL et à l’espace d’administration pour traiter et conserver les demandes.
7. **Vérifications, corrections et mise en ligne.** Contrôler les parcours, corriger les défauts repérés, déployer la plateforme et reprendre les essais dans l’environnement public.

Cet enchaînement constitue le fil de présentation du mémoire. Dans la réalisation, ces activités se sont nourries d’allers-retours : les premiers écrans ont été conçus directement dans l’application, puis les maquettes, le prototype et la charte ont formalisé et enrichi les choix du projet dans Figma. L’intégration et les essais ont également conduit à ajuster des libellés, la relecture des formulaires et la navigation.

Les exports Figma du chapitre 3 documentent la conception ; les captures du chapitre 4 montrent l’application développée ; le chapitre 5 présente les essais et leurs résultats. Les tests du site utilisent des données fictives. Les journaux techniques conservés avec le projet permettent de retrouver les opérations et leurs environnements sans alourdir le récit par des dates exactes.`);
replace('La plateforme a été mise en ligne le 3 décembre 2026. Le périmètre de l’étude comprend sa conception, les contrôles locaux et un test de contact dans l’environnement déployé.','Le périmètre de l’étude réunit la charte graphique, les maquettes et le prototype Figma, la réalisation du site et sa mise en ligne. Les contrôles portent sur les interfaces, les essais locaux et les démarches vérifiées dans l’environnement déployé.');
replace('Des maquettes Figma ont ensuite été réalisées pour formaliser les choix graphiques et présenter les enchaînements du parcours de préinscription.','La formalisation dans Figma rassemble désormais les maquettes, le prototype de préinscription et une charte graphique dédiée à l’identité visuelle et à ses déclinaisons.');

section('### 2.6 Exigences non fonctionnelles','### 2.7 Règles de gestion',`### 2.6 Exigences non fonctionnelles

Les exigences non fonctionnelles définissent la qualité attendue de la conception et de l’utilisation. Elles concernent la charte graphique, les maquettes, le prototype et le site développé. Leur vérification dépend du support : une maquette permet d’examiner la composition, un prototype les enchaînements, tandis que la saisie réelle, les droits d’accès et l’enregistrement se contrôlent dans l’application.

| ID | Exigence de qualité | Critère et support de vérification |
|---|---|---|
| ENF-01 — Lisibilité | Différencier titres, textes, aides et actions ; préserver la lecture en français et en arabe. | Examiner les tailles, espacements et contrastes sur les maquettes et le site, y compris sur les pages comportant une photographie. |
| ENF-02 — Adaptation aux écrans | Conserver un ordre de lecture et des commandes utilisables sur ordinateur et mobile. | Comparer les maquettes de 1 440 et 390 pixels, puis vérifier dans le navigateur les largeurs intermédiaires, les retours à la ligne et l’absence de débordement gênant. |
| ENF-03 — Cohérence de l’identité | Appliquer les règles du logo, de la palette, des typographies et des composants. | Comparer la charte Figma, les maquettes, les supports graphiques et les pages développées ; relever les variations de proportions, couleurs ou hiérarchie. |
| ENF-04 — Compréhension du parcours | Rendre explicites les étapes, le retour, la modification, le consentement et la confirmation. | Parcourir les écrans reliés dans Figma ; vérifier ensuite la saisie, les erreurs et la relecture complète dans le site. Le prototype emploie des données préremplies. |
| ENF-05 — Confidentialité | Limiter les données demandées à la démarche et expliquer leur utilisation. | Examiner les champs et le consentement dans le site ; faire valider les finalités, les mentions et les règles de conservation par l’établissement. |
| ENF-06 — Contrôle d’accès | Réserver les dossiers et les pièces aux comptes disposant des droits nécessaires. | Tester les accès autorisés et refusés dans l’application et son API ; les écrans Figma ne constituent pas un contrôle de sécurité. |
| ENF-07 — Fiabilité | Conserver les informations soumises et éviter les créations répétées d’une même demande. | Vérifier les réponses de l’API, les données enregistrées et les cas de répétition dans l’environnement d’essai. Contrôler séparément la conservation des fichiers après redéploiement. |
| ENF-08 — Maintenabilité | Permettre la mise à jour des éléments graphiques et des composants sans multiplier les divergences. | Examiner la structure de la charte et des maquettes ainsi que les composants et styles du code ; comparer les écrans après une modification partagée. |
| ENF-09 — Accessibilité | Rendre les actions repérables au clavier et les informations compréhensibles indépendamment de la couleur. | Contrôler les libellés, le focus, les messages et les contrastes dans le site ; compléter par des essais avec les publics concernés. |
| ENF-10 — Fluidité de consultation | Permettre l’ouverture et le parcours des pages sans attente ou blocage gênant. | Observer les chargements et les retours d’action dans le navigateur, puis mesurer leur comportement sur une connexion limitée. Aucun seuil chiffré n’est présenté comme atteint sans mesure. |
| ENF-11 — Continuité de navigation | Proposer une destination compréhensible pour les actions du parcours présenté. | Distinguer les liens effectivement reliés dans Figma des rubriques non maquettées ; vérifier indépendamment les liens du site en ligne. |

Ces exigences servent de critères de contrôle et ne désignent pas toutes des résultats déjà obtenus. Le chapitre 5 précise les vérifications réalisées et regroupe les points restant à examiner.`);

replace('Elles sont accompagnées de schémas de structure et de planches graphiques ; les captures du site réalisé sont regroupées au chapitre 4.','Elles sont accompagnées de schémas de structure et d’extraits de la charte graphique Figma ; les captures du site réalisé sont regroupées au chapitre 4.');
section('#### 3.2.1 Formalisation des interfaces dans Figma','#### 3.2.2 Accueil',`#### 3.2.1 De l’idéation aux maquettes Figma

L’idéation part du besoin identifié : permettre de découvrir la Daara, de comprendre ses quatre sections et de commencer une démarche à distance. Cette orientation conduit à privilégier une navigation lisible, des cartes de formation comparables et une préinscription progressive. La direction graphique associe une identité bilingue, des fonds sombres, des accents dorés et des titres différenciés des textes fonctionnels.

Les maquettes traduisent ces intentions en compositions précises. Elles organisent les zones de contenu, les alignements, les boutons, les champs et les états du parcours. J’ai utilisé l’assistance de ChatGPT pour leur formalisation et leur organisation dans Figma, à partir du projet. Le fichier constitue un support modifiable pour expliquer les choix et préparer leurs évolutions.

Il comprend des vues sur ordinateur de 1 440 pixels de large et des vues mobiles de 390 pixels. Les textes, boutons, cartes et icônes restent modifiables. Des composants réutilisables, des styles typographiques et des variables de couleur assurent la cohérence des écrans. Les figures ci-dessous montrent des zones sélectionnées pour conserver une lecture adaptée au mémoire. Le prototypage relie ensuite ces compositions par des interactions.`);
section('#### 3.2.5 Enchaînements du prototype','#### 3.2.6 Schémas complémentaires',`#### 3.2.5 Enchaînements et périmètre du prototype

Le prototype Figma présente la consultation des programmes et la progression dans la préinscription. Les filtres du catalogue, les fiches détaillées et les actions du parcours sont reliés. Les quatre sections disposent de déclinaisons sur ordinateur et sur mobile. Les liens de modification et les deux états du consentement permettent de présenter la progression jusqu’à la confirmation. Le nom de la section reste visible dans l’identité et le récapitulatif.

Les formulaires utilisent des données fictives préremplies. Les interactions simulent les passages entre les étapes et les états de l’interface ; elles ne transmettent aucune demande à l’API Laravel et ne se connectent pas à MySQL. L’écran de confirmation représente donc le retour prévu dans le scénario. La transmission réelle et l’enregistrement sont examinés séparément sur le site développé, au chapitre 5.

Le périmètre maquetté ne couvre pas encore l’ensemble de l’arborescence du site. Les liens vers Actualités, Contact, Candidature et Vie associative restent sans destination dans le prototype, car les pages correspondantes n’y sont pas encore maquettées. Deux interactions dirigées vers Mission n’ont pas pu être établies : Figma les a refusées pendant le prototypage. Ces éléments délimitent la navigation disponible dans le fichier et ne décrivent pas le fonctionnement des mêmes rubriques sur le site.

Le prototype sert ainsi à présenter et à discuter les parcours construits. L’extension aux autres pages et la reprise des deux interactions vers Mission figurent parmi les améliorations à poursuivre. Le fichier Figma demeure le support modifiable des vues reproduites dans ce chapitre.`);

// Les trois anciennes planches sont remplacées par les exports de la charte fournie.
replace('![Logo et signatures dans les interfaces](figures/planche-logo.png)','![Déclinaisons du logo sur fonds clair et sombre](figures/figma/charte/logo.png)');
replace('*Figure 3.12 — Logo et signatures dans les interfaces. Source : réalisation personnelle à partir du projet, décembre 2026.*','*Figure 3.12 — Déclinaisons du logo sur fonds clair et sombre. Source : charte graphique du projet, export Figma.*');
replace('![Palette chromatique et codes hexadécimaux](figures/planche-couleurs.png)','![Palette chromatique de la charte graphique](figures/figma/charte/couleurs.png)');
replace('*Figure 3.13 — Palette chromatique et codes hexadécimaux. Source : réalisation personnelle à partir du projet, décembre 2026.*','*Figure 3.13 — Palette chromatique de la charte graphique. Source : charte graphique du projet, export Figma.*');
replace('![Familles typographiques et niveaux de lecture](figures/planche-typographies.png)','![Familles typographiques de la charte graphique](figures/figma/charte/typographies.png)');
replace('*Figure 3.14 — Familles typographiques et niveaux de lecture. Source : réalisation personnelle à partir du projet, décembre 2026.*','*Figure 3.14 — Familles typographiques de la charte graphique. Source : charte graphique du projet, export Figma.*');
replace('L’identité visuelle conçue pour le projet repose sur un ensemble d’éléments récurrents :',`L’identité visuelle est documentée dans un fichier Figma distinct intitulé « Daara Taysiroul Hassir — Charte graphique et identité visuelle ». Ses quinze planches regroupent le logo, ses règles d’utilisation, les couleurs, les typographies, le langage graphique et les déclinaisons sur des supports imprimés et numériques. Le symbole original présenté dans le fichier est conservé ; la charte organise ses versions, ses signatures et ses applications.

L’ensemble repose sur les éléments suivants :`);
replace('Les styles utilisent notamment les couleurs #080f0b, #0c1a0e, #c8a94b et #e6c97a.', 'La palette de la charte comprend le vert nuit #080F0B, le vert profond #0C1A0E, l’or principal #C8A94B, l’or clair #E6C97A, l’ivoire #F6F3E9 et le blanc #FFFFFF. Les fonds sombres et les ors sont également employés dans les styles du site.');
replace('La mesure des contrastes et l’examen des états de survol, de focus et d’erreur constituent des prolongements de ce travail graphique.','Les règles de la charte donnent un cadre à ces choix. L’évaluation de leur lisibilité et des états interactifs est abordée dans les exigences non fonctionnelles et les contrôles du site.');
const insertion=`#### 3.4.4 Déclinaisons de l’identité et règles d’utilisation

La charte distingue deux versions du logo selon le fond : une version verte pour les supports blancs ou ivoire et une version dorée pour les supports sombres. Ces compositions conservent le même symbole et évitent de multiplier les signes d’identification. Le choix de la version répond à la lisibilité de l’ensemble et au contexte du support.

Une zone de protection est définie autour du logo. La planche recommande une marge correspondant au cinquième de sa largeur, afin d’éviter que les textes, bordures ou autres éléments ne viennent concurrencer sa lecture. Elle demande de conserver les proportions, de ne pas étirer ou incliner le symbole et de ne pas lui ajouter d’ombre, de contour ou d’effet décoratif. Ces règles rendent les usages reproductibles.

![Protection et règles d’utilisation du logo](figures/figma/charte/usages.png)

*Figure 3.15 — Protection et règles d’utilisation du logo. Source : charte graphique du projet, export Figma.*

Le langage graphique associe des espaces généreux, des alignements réguliers, des filets dorés et des formes géométriques simples. Les photographies occupent une fonction de présentation du lieu et sont intégrées dans une composition qui préserve la lecture des contenus. L’ensemble prolonge les principes de hiérarchie et de continuité déjà employés dans les maquettes.

#### 3.4.5 Applications sur les supports de communication

La charte étend l’identité au-delà du site. Elle contient des propositions de papier à en-tête et de carte de visite, de carte d’étudiant et de badge, de certificat, d’affiche et de brochure, de publications pour les réseaux sociaux et de signalétique. Les gabarits reprennent les mêmes couleurs, signatures et familles typographiques tout en adaptant leur composition à la fonction de chaque support.

![Papeterie administrative et carte de visite](figures/figma/charte/papeterie.png)

*Figure 3.16 — Papeterie administrative et carte de visite. Source : charte graphique du projet, export Figma.*

Le papier à en-tête réserve une zone centrale à la correspondance ; la carte de visite hiérarchise l’identité, la fonction et les coordonnées. Les autres supports suivent cette logique : une carte d’étudiant distingue l’identification, un certificat donne la priorité au nom et à l’objet de la reconnaissance, et une affiche rend immédiatement visible la démarche proposée. Les informations à personnaliser restent indiquées dans les gabarits. Ces propositions constituent des livrables graphiques ; leur impression ou leur utilisation institutionnelle n’est pas présentée comme réalisée.

#### 3.4.6 Traduction de la charte dans les interfaces

Une planche dédiée au web présente la navigation, les boutons principaux et secondaires, les champs, les cartes de programmes et un message de confirmation. Elle fait le lien entre les éléments de l’identité et les composants servant à consulter ou à saisir des informations.

![Principes graphiques des interfaces web](figures/figma/charte/interfaces.png)

*Figure 3.17 — Principes graphiques des interfaces web. Source : charte graphique du projet, export Figma.*

L’action principale se distingue par une surface dorée ; l’action secondaire conserve une présence plus discrète. Les libellés et les champs suivent des alignements réguliers. Cette planche expose une grammaire visuelle commune, tandis que les maquettes détaillées précisent son application dans les pages et le parcours de préinscription.

La charte inclut enfin des recommandations de préparation des fichiers : conserver un logo vectoriel, prévoir des exports numériques adaptés et vérifier les paramètres d’impression avec le prestataire. Les valeurs CMJN de la palette sont indicatives. Les gabarits doivent être adaptés au format, au profil colorimétrique et aux contraintes du support retenu.

`;
// Le schéma relationnel passe après les trois nouvelles figures, sans modifier ses données.
s=s.replace(/Figure 3\.15 — Schéma relationnel/g,'Figure 3.18 — Schéma relationnel');
s=s.replace(/figure 3\.15/g,'figure 3.18');
replace('### 3.5 Conception des interfaces publiques',insertion+'### 3.5 Conception des interfaces publiques');
replace('La version actuelle contient aussi des chiffres, dates, annonces et affirmations institutionnelles de démonstration. La bannière générale avertit le visiteur, mais ne remplace pas la validation des contenus ni le retrait des éléments qui pourraient être pris pour des faits réels. Les captures intégrées au mémoire rendent leur statut démonstratif évident ou évitent ces contenus.','Les corrections éditoriales ont retiré les chiffres, témoignages, partenaires et annonces fictifs. La composition met en avant la présentation de la Daara et l’accès aux programmes. Les informations pratiques encore inconnues restent à confirmer auprès de l’établissement.');
replace('Le logo, la palette et les typographies assurent la continuité entre les pages. Les maquettes Figma rendent visibles les choix de composition et les enchaînements du parcours.','La charte graphique documente le logo, la palette, les typographies et leurs applications. Les maquettes Figma rendent visibles les choix de composition ; le prototype illustre les enchaînements disponibles du parcours.');
replace('les maquettes du chapitre 3 formalisent sa conception après développement.','la charte et les maquettes du chapitre 3 explicitent les choix visuels et les parcours.');
replace('Ces outils ont servi à concevoir puis ajuster les interfaces directement dans le site.','Ces outils ont servi à concevoir puis ajuster les interfaces directement dans le site. Figma complète ce travail par les maquettes, le prototype et la charte graphique. L’intégration donne aux composants leur comportement réel : saisie des champs, validation, navigation et échanges avec le serveur.');
replace('La réalisation associe une identité visuelle commune, des composants partagés, des pages d’information et des formulaires organisés en étapes.','La réalisation associe une identité visuelle documentée dans la charte Figma, des composants partagés, des pages d’information et des formulaires organisés en étapes. Les déclinaisons imprimées et numériques élargissent cette identité à d’autres supports de communication.');
replace('Les scénarios retenus relient une action à un résultat attendu : ouvrir une rubrique, retrouver une section, relire une demande, envoyer un formulaire ou consulter un dossier.','Les scénarios retenus relient une action à un résultat attendu : ouvrir une rubrique, retrouver une section, relire une demande, envoyer un formulaire ou consulter un dossier. L’examen du prototype porte séparément sur les transitions entre les écrans maquettés. Il ne remplace pas les essais des formulaires connectés du site.');
replace('### 5.7 Limites de l’évaluation\n\n',`### 5.7 Limites de l’évaluation

Le prototype Figma couvre les parcours maquettés de l’accueil, des programmes et de la préinscription. Les pages Actualités, Contact, Candidature et Vie associative restent à maqueter et à relier ; deux interactions vers Mission restent à reprendre après leur refus par Figma. Les formulaires du prototype simulent la progression avec des données préremplies, sans connexion à une base de données. Ces limites concernent le prototype ; les résultats des essais du site sont présentés séparément en section 5.4.

`);
replace('La contribution du projet couvre l’identité visuelle, la composition des pages, les parcours de formulaire et leur intégration dans une application complète. Les diagrammes expliquent les acteurs et les données ; les maquettes Figma et les schémas complémentaires rendent les choix de composition et de navigation lisibles ; les planches graphiques présentent le logo, la palette et les typographies.','La contribution du projet réunit une charte graphique de quinze planches, des maquettes sur ordinateur et mobile, un prototype de préinscription et leur articulation avec le site développé. La charte formalise les déclinaisons du logo, les couleurs, les typographies, les règles d’utilisation et les applications imprimées et numériques. Les maquettes expliquent la composition ; le prototype met en scène les interactions disponibles ; les diagrammes présentent les acteurs et les données.');
replace('La deuxième perspective porte sur les vérifications d’exploitation :','La poursuite du travail graphique consiste à compléter les pages absentes du prototype, à reprendre les interactions vers Mission et à enrichir les états de formulaire utiles aux essais avec les publics. Les gabarits de communication pourront ensuite être personnalisés et préparés pour les supports retenus par la Daara.\n\nLes perspectives techniques portent sur les vérifications d’exploitation :');

// Dates narratives : conserver la succession des opérations, sans dates calendaires.
const pairs=[
['Le 3 décembre 2026, trois améliorations','Trois améliorations'],
['Le même jour, la mise en ligne','La mise en ligne'],
['l’étude couvre la réalisation locale, sa mise en ligne le 3 décembre 2026 et les vérifications complémentaires du 4 décembre','l’étude couvre la réalisation locale, sa mise en ligne et les vérifications complémentaires en production'],
['entre 2010 et 2021','pendant plus de dix ans'],
['Le déploiement du 3 décembre 2026','Le déploiement de la plateforme'],
['le 4 décembre :','après redéploiement :'],
['Le 3 décembre 2026, j’ai mis','J’ai mis'],
['Le 4 décembre, un redéploiement','Un redéploiement'],
['après le redéploiement du 4 décembre 2026','après redéploiement'],
['Les essais locaux ont commencé le 30 novembre 2026. Le 3 décembre, le test de contact a été consigné dans le rapport de déploiement. Les contrôles complémentaires du 4 décembre utilisent le frontend Vercel et l’API Railway.','Les essais ont d’abord été conduits en local. Le test de contact en production a ensuite été consigné dans le rapport de déploiement. Les contrôles complémentaires utilisent le frontend Vercel et l’API Railway.'],
['Résultats observés du 30 novembre au 4 décembre 2026','Résultats observés et environnement'],
['Réussi en ligne le 3 décembre 2026 :','Réussi en ligne :'],
['Les essais locaux du 30 novembre avaient','Les essais locaux avaient'],
['vérifiés en production le 3 décembre','vérifiés en production'],
['La session du 3 décembre utilise, quant à elle,','Les essais en ligne utilisent, quant à eux,'],
['après le redéploiement du 4 décembre','après redéploiement'],
['Le test du 3 décembre 2026 avait','Le test de contact en production avait'],
['Le premier essai de préinscription du 3 décembre a','Le premier essai de préinscription en production a'],
['le parcours a été repris le 4 décembre','le parcours a été repris'],
['a été accepté le 3 décembre','a été accepté lors du premier essai'],
['APP-2026-2454 le 4 décembre','APP-2026-2454'],
['le parcours en ligne du 4 décembre 2026','le parcours vérifié en ligne'],
['Le 3 décembre 2026, la suite frontend','La suite frontend'],
['Le 3 décembre 2026, la suite PHPUnit','La suite PHPUnit'],
['La vérification du 30 novembre avait également validé','La vérification locale avait également validé'],
['Le contrôle de l’hébergement du 4 décembre recense','Le contrôle de l’hébergement recense'],
['actuellement renseignée avec 2026-10-24','renseignée dans la configuration de production'],
['mise en ligne le 3 décembre 2026','mise en ligne'],
['lors des corrections locales du 3 décembre','lors des corrections éditoriales'],
['export Figma du 6 décembre 2026','export Figma'],
['projet, décembre 2026','projet'],
['projet, 3 décembre 2026','projet'],
['production, 4 décembre 2026','production'],
['version de démonstration, examinée le 1er décembre 2026','version de démonstration'],
];
for(const [a,b] of pairs)s=s.split(a).join(b);
// Les années de publication et les intitulés officiels des sources sont conservés.
s=s.replace(/ \((?:consultés?|consultées?|adresse vérifiée) le \d+(?:er)? (?:novembre|décembre) 2026\)/g,'');
s=s.replace(' ; version courante consultée le 30 novembre 2026','');
s=s.replace('Retour d’expérience rétrospectif consigné en 2026','Retour d’expérience rétrospectif');
s=s.replace('(version consultée le 30 novembre 2026).','Code source.');
s=s.replace('complétée par les contrôles du 3 décembre 2026','complétée par les contrôles en production');
s=s.replace(/\((?:3|3–4|6) décembre 2026\)/g,'(s. d.)');
s+='\n- *Daara Taysiroul Hassir — Charte graphique et identité visuelle*. (s. d.). Fichier Figma du projet comprenant quinze planches de règles et d’applications graphiques : https://www.figma.com/design/F8PpEHx3fOE8FdrrLRrmpb .\n';

// La liste préliminaire reprend les légendes définitives.
const figures=[...s.matchAll(/^\*(Figure \d+\.\d+ — .*?) Source :.*?\*$/gm)].map(m=>'- '+m[1]);
section('### Liste des figures','### Liste des tableaux','### Liste des figures\n\n'+figures.join('\n'));
if(figures.length!==37)throw Error('Nombre de figures inattendu : '+figures.length);
const narrative=s.slice(s.indexOf('## Introduction générale'),s.indexOf('## Bibliographie'));
const dates=narrative.match(/\b\d+(?:er)? (?:novembre|décembre)(?: 2026)?/g);
if(dates)throw Error('Dates narratives restantes : '+narrative.split('\n').filter(l=>/\b\d+(?:er)? (?:novembre|décembre)/.test(l)).join('\n'));
fs.writeFileSync(source,s);
fs.writeFileSync(path.join(out,'actualisation.json'),JSON.stringify({figures:figures.length,chartePlanches:15,exportsCharte:6,maquettes:9,datesNarrativesRetirees:true,prototype:'Simulation préremplie sans base de données',pagesNonMaquettees:['Actualités','Contact','Candidature','Vie associative'],interactionsMissionAReprendre:2},null,2));
console.log('Manuscrit actualisé : charte, démarche, prototype, exigences et dates.');
