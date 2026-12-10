const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../..');
const file=path.join(root,'docs/memoire-voix-personnelle.md');
let s=fs.readFileSync(file,'utf8');
if(s.includes('#### 3.2.1 Formalisation des interfaces dans Figma'))throw Error('Intégration déjà effectuée.');
function replace(a,b){if(!s.includes(a))throw Error('Passage absent : '+a.slice(0,70));s=s.replace(a,b);}
const start=s.indexOf('### 3.9 Analyse des captures des interfaces');
const end=s.indexOf('### 3.10 Synthèse du chapitre');
if(start<0||end<start)throw Error('Bloc des captures absent');
let captures=s.slice(start,end).replace('### 3.9 Analyse des captures des interfaces','### 4.8 Analyse des captures du site réalisé').replace(/Figure 3\.(\d+)/g,(_,n)=>'Figure 4.'+(Number(n)-8));
s=s.slice(0,start)+s.slice(end);
replace('### 3.10 Synthèse du chapitre','### 3.9 Synthèse du chapitre');
replace('### 4.8 Synthèse des réalisations',captures+'### 4.9 Synthèse des réalisations');
s=s.replace(/Figure 3\.([5-8])\b/g,(_,n)=>'Figure 3.'+(Number(n)+7));
s=s.replaceAll('Les figures 3.14 et 3.15','Les figures 4.6 et 4.7');
replace('Ce chapitre étudie la traduction des besoins en une organisation de l’information, une identité visuelle et des interfaces. J’ai conçu les écrans directement dans l’application. Pour expliciter leur composition, le mémoire présente des maquettes de structure reconstituées à partir de cette réalisation, accompagnées de planches graphiques et de captures du site.',
'Ce chapitre présente les choix d’organisation de l’information, d’identité visuelle et de conception des interfaces. J’ai d’abord conçu les écrans directement dans l’application, puis formalisé leur composition dans Figma. Les maquettes présentées ici donnent une vue détaillée des pages et du parcours de préinscription. Elles sont accompagnées de schémas de structure et de planches graphiques ; les captures du site réalisé sont regroupées au chapitre 4.');
replace('Les maquettes ci-dessous ont été reconstituées après la réalisation pour expliquer ces choix.','La formalisation dans Figma prolonge cette démarche en rendant les écrans modifiables et leurs enchaînements consultables dans un prototype.');
const blocks=[
['3.1','Accueil sur ordinateur : composition de la zone d’introduction','maquette-figma-01.png','La composition sur ordinateur répartit le contenu en deux zones : la présentation de la Daara à gauche et la photographie à droite. Le dégradé sombre relie la photographie au fond et accompagne la continuité de la palette. Le nom en arabe, le titre français et les boutons constituent des niveaux de lecture distincts. Le bouton principal donne accès à la préinscription ; l’action secondaire conduit aux programmes.'],
['3.2','Accueil mobile : ordre de lecture et adaptation verticale','maquette-figma-02.png','Sur mobile, la présentation et les actions précèdent la photographie. Cette disposition conserve les informations utiles au premier regard et donne aux boutons la largeur nécessaire à leur repérage. Les couleurs, le logo et les familles typographiques assurent la continuité avec la version sur ordinateur. La figure montre la zone d’introduction ; le fichier Figma contient également la suite de la page.'],
['3.3','Programmes : filtres et quatre cartes de formation','maquette-figma-03.png','Les quatre cartes partagent la même structure : icône, nom de section, description, repère et action. Les filtres regroupent les sections en catégories Coranique, Primaire et Majaliss. Le filtre Primaire réunit deux sections distinctes : le Primaire accéléré de trois ans et le Primaire normal de six ans. La régularité de la composition facilite leur comparaison tout en conservant les différences de contenu.'],
['3.4','Fiche détaillée de la Section Coranique dans le prototype','maquette-figma-04.png','La fiche associe une présentation et une liste d’enseignements à un bloc de repères et à une action de préinscription. Le prototype présente cette information dans un écran dédié, alors que le site réalisé ouvre une fenêtre superposée, illustrée en figure 4.4. Le contenu et la destination de l’action restent cohérents entre les deux représentations. Les durées ou modalités inconnues sont indiquées comme à confirmer auprès de la Daara.'],
['3.5','Préinscription : choix parmi les quatre sections','maquette-figma-05.png','Le premier écran reprend les mêmes noms de sections que le catalogue. Il explique la portée de la démarche avant la saisie : la préinscription constitue un premier contact, sans dépôt de pièces et sans admission définitive. Chaque carte conduit au parcours correspondant. Les figures suivantes illustrent la branche du Primaire accéléré.'],
['3.6','Préinscription : identité et coordonnées du candidat fictif','maquette-figma-06.png','Le nom de la section choisie reste visible au-dessus des champs. Les libellés sont placés au-dessus des zones de saisie et les renseignements proches sont regroupés. Sur ordinateur, les champs courts peuvent être disposés par deux ; sur mobile, ils se succèdent verticalement. L’indicateur « Étape 1 sur 5 » situe la personne dans le parcours, tandis que les boutons distinguent le retour et la poursuite.'],
['3.7','Récapitulatif : identité, message intégral et section choisie','maquette-figma-07.png','Le récapitulatif regroupe les informations par thème et affiche le message complet. Le nom « Primaire accéléré » correspond au choix du scénario illustré. Les liens « Modifier » ramènent aux étapes concernées. Cette organisation place la relecture avant l’engagement d’envoi et conserve une possibilité de correction. La figure présente la première partie du récapitulatif ; sa suite apparaît en figure 3.8.'],
['3.8','Récapitulatif : consignes, consentement et action d’envoi','maquette-figma-08.png','La suite du récapitulatif rappelle les moyens de découverte et l’absence de pièce jointe à cette première démarche. La case de consentement précède le bouton final. Deux états sont représentés dans le prototype : avant consentement, l’action d’envoi est atténuée et inactive ; après sélection, elle devient disponible. La figure montre ce second état. Le texte voisin annonce un appel téléphonique sans délai fixe.'],
['3.9','Confirmation de la préinscription dans le prototype','maquette-figma-09.png','Le message « Préinscription reçue ! » clôt le parcours et explique la suite attendue. Il porte sur la réception de la demande, puis sur un appel de la Daara. Un rappel situe l’inscription définitive sur place. Les commandes de retour à l’accueil et de consultation des programmes donnent une suite possible à la navigation.']
];
function figure([number,title,image,analysis]){return `![${title}](figures/figma/${image})\n\n*Figure ${number} — ${title}. Source : projet, export Figma du 6 décembre 2026.*\n\n${analysis}\n\n`;}
let newBlock=`#### 3.2.1 Formalisation des interfaces dans Figma

Les maquettes Figma ont été réalisées le 6 décembre 2026, après le développement du site, pour documenter et affiner la présentation des interfaces. Elles reprennent l’identité visuelle et les contenus du projet. J’ai utilisé l’assistance de ChatGPT pour leur reconstruction et leur organisation dans Figma. Cette étape complète la conception menée directement dans l’application et fournit un support visuel pour expliquer les choix du projet.

Le fichier comprend des vues sur ordinateur de 1 440 pixels de large et des vues mobiles de 390 pixels. Les textes, les boutons, les cartes et les icônes restent modifiables. Des composants réutilisables, des styles typographiques et des variables de couleur assurent la cohérence des écrans. Les figures ci-dessous présentent des zones sélectionnées de ces maquettes afin de conserver une lecture adaptée au mémoire.

#### 3.2.2 Accueil sur ordinateur et mobile

${figure(blocks[0])}${figure(blocks[1])}#### 3.2.3 Catalogue et fiches détaillées des programmes

${figure(blocks[2])}${figure(blocks[3])}#### 3.2.4 Parcours de préinscription

Le parcours commence par le choix de la section, puis se poursuit en cinq étapes : identité, projet, découverte de la Daara, information sur les documents et vérification du dossier. La confirmation intervient après l’envoi. Les écrans du projet et de la découverte complètent les vues sélectionnées ici ; l’étape documentaire explique qu’aucun fichier n’est demandé à ce stade.

${blocks.slice(4).map(figure).join('')}#### 3.2.5 Enchaînements du prototype

Les filtres du catalogue, les fiches détaillées et les boutons de navigation sont reliés dans Figma. Les quatre sections disposent chacune d’un parcours sur ordinateur et sur mobile. Les liens de modification et les deux états du consentement permettent de présenter la progression jusqu’à la confirmation. Le nom de la section est conservé dans l’identité et le récapitulatif.

La démonstration utilise des champs et des moyens de découverte préremplis avec des données fictives. Elle permet d’examiner les enchaînements et la cohérence visuelle. La transmission réelle d’une demande et son enregistrement relèvent du site et des essais présentés au chapitre 5. Le fichier Figma demeure le support modifiable des maquettes reproduites dans ce chapitre.

#### 3.2.6 Schémas complémentaires des formulaires et de l’administration

Les schémas de structure ci-dessous complètent les maquettes détaillées. Ils montrent l’organisation générale de la candidature avec pièces jointes et de l’espace d’administration, qui ne font pas partie du parcours cliquable Figma présenté précédemment.

![Schéma de structure de la préinscription et de la candidature](figures/maquette-formulaires.png)

*Figure 3.10 — Schéma de structure de la préinscription et de la candidature. Source : formalisation à partir du projet, décembre 2026.*

Le schéma distingue la saisie répartie en étapes de la préinscription et le formulaire de candidature, qui comprend une zone de pièces jointes. Les intitulés des deux démarches doivent guider le visiteur vers le formulaire adapté à son besoin.

![Schéma de structure de l’administration](figures/maquette-administration.png)

*Figure 3.11 — Schéma de structure de l’administration. Source : formalisation à partir du projet, décembre 2026.*

La liste permet de repérer une demande avant d’ouvrir son détail. Les filtres et la pagination organisent la consultation ; les opérations de modification sont regroupées dans l’écran du dossier.

`;
const b=s.indexOf('#### 3.2.1 Maquettes de structure reconstituées'),e=s.indexOf('### 3.3 Organisation de l’information et navigation');
if(b<0||e<b)throw Error('Anciennes maquettes introuvables');s=s.slice(0,b)+newBlock+s.slice(e);
replace('La conception des écrans a été effectuée directement dans l’application, sans maquettes préparatoires distinctes dans Figma ou Illustrator.','La conception initiale des écrans a été effectuée directement dans l’application. Des maquettes Figma ont ensuite été réalisées pour formaliser les choix graphiques et présenter les enchaînements du parcours de préinscription.');
replace('Ce chapitre présente le passage des choix de conception aux écrans réalisés. Il examine la mise en place de l’identité visuelle, l’organisation des composants, le déroulement des formulaires et les messages adressés au visiteur. Les observations reposent sur les interfaces que j’ai réalisées et sur leur implémentation dans le dépôt.','Ce chapitre présente les interfaces développées et leur intégration dans l’application. Il examine la mise en place de l’identité visuelle, l’organisation des composants, le déroulement des formulaires et les messages adressés au visiteur. Les captures de la section 4.8 documentent le site réalisé ; les maquettes du chapitre 3 formalisent sa conception après développement.');
replace('Les maquettes expliquent la structure des écrans ; les captures montrent leur réalisation.','Les maquettes Figma rendent visibles les choix de composition et les enchaînements du parcours. Les schémas complètent cette présentation pour la candidature et l’administration. Le chapitre suivant montre l’intégration de ces principes dans le site réalisé.');
replace('Les diagrammes expliquent les acteurs et les données ; les maquettes reconstituées rendent les choix de structure lisibles ; les planches graphiques présentent le logo, la palette et les typographies.','Les diagrammes expliquent les acteurs et les données ; les maquettes Figma et les schémas complémentaires rendent les choix de composition et de navigation lisibles ; les planches graphiques présentent le logo, la palette et les typographies.');
const listingStart=s.indexOf('### Liste des figures');
if(listingStart<0)throw Error('Liste des figures absente');
const listingEnd=s.indexOf('\n### ',listingStart+5);
const figures=[...s.slice(s.indexOf('## Introduction générale')).matchAll(/^\*Figure (\d+\.\d+) — (.*?) Source :/gm)];
const listing='### Liste des figures\n\n'+figures.map(m=>'- Figure '+m[1]+' — '+m[2].replace(/\.$/,'')+'.').join('\n')+'\n';
s=s.slice(0,listingStart)+listing+s.slice(listingEnd);
if(new Set(figures.map(m=>m[1])).size!==figures.length)throw Error('Numéro de figure dupliqué');
for(const m of s.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g))if(!fs.existsSync(path.join(root,'docs',m[1])))throw Error('Image absente '+m[1]);
fs.writeFileSync(file,s,'utf8');
console.log(JSON.stringify({figures:figures.length,figmaFigures:blocks.length,siteCapturesMoved:8}));
