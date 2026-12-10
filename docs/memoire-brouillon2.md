# Brouillon du mémoire — Introduction générale et chapitres 1 à 5

> **Version de travail — 30 novembre 2026.** Ce texte constitue une première
> rédaction à relire avec l’étudiant et l’encadrant. Les faits tirés du récit de
> l’étudiant sont attribués à son expérience ; les constats tirés du code sont
> distingués des informations officielles de la Daara. Les éléments encore à
> confirmer sont signalés entre crochets. Les consignes de mise en forme et de
> citation de l’ISI restent à obtenir.

## Pages liminaires — maquette à compléter

> Cette partie est une maquette éditoriale. Le rapport de certification fourni sert de modèle de structure, mais aucun guide officiel spécifique au mémoire de L3 Infographie et Multimédia n’a été trouvé dans les documents disponibles. Remplacer les champs entre crochets,
> adapter l’ordre aux consignes de l’ISI si elles sont communiquées et générer les numéros de page après
> la mise en page finale.

### Page de garde

**INSTITUT SUPÉRIEUR D’INFORMATIQUE DE DIOURBEL (ISI)**  
**Licence 3 — Infographie et Multimédia**

**MÉMOIRE DE FIN D’ÉTUDES**

**Conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir**

Présenté par : **[Nom et prénom de l’étudiant]**  
Sous la direction de : **[Nom et fonction de l’encadrant académique]**  
Structure d’étude : **Daara Taysiroul Hassir — Touba, Sénégal**

Année universitaire : **[à confirmer auprès de l’ISI]**  
Date de soutenance : **[à compléter]**

### Dédicace (facultative)

À mon père, **[Nom du père]**, et à ma mère, **[Nom de la mère]**, mes premiers soutiens et les artisans silencieux de mon parcours.

Vous avez donné de votre force, de votre temps et parfois de votre repos. Jour après jour, nuit après nuit, vous avez travaillé et consenti tant de sacrifices pour que je puisse apprendre, avancer et bâtir mon avenir. Dans les moments de doute, votre amour, votre confiance et l’espoir que vous avez toujours placé en moi m’ont aidé à poursuivre ma route et à croire que je pouvais atteindre les sommets.

Aujourd’hui, au terme de ce parcours, je sais que cette réussite ne m’appartient pas à moi seul. Chaque page de ce mémoire porte aussi l’empreinte de vos efforts et de tout ce que vous avez fait grandir en moi de bon et de beau. Je vous offre ce travail avec une immense reconnaissance et tout mon amour. Qu’il soit une source de joie pour vous et le témoignage, si modeste soit-il, de ma gratitude. Je vous aime profondément.

### Remerciements — proposition à personnaliser

Je remercie **[nom de l’encadrant académique]** pour son accompagnement et ses orientations tout au long de ce travail. J’adresse également mes remerciements à **[personnes de la Daara ayant apporté des informations ou une aide, avec leur accord]** pour les échanges qui ont contribué à la compréhension du besoin. Je remercie enfin **[famille, proches, camarades ou autres personnes à mentionner]** pour leur soutien durant ma formation et la réalisation de ce projet.

> Ne conserver que les personnes qui ont réellement contribué ou que l’étudiant souhaite remercier. Vérifier l’orthographe des noms et obtenir l’accord des personnes citées.

### Résumé

Ce mémoire présente la conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir, organisme situé à Touba, au Sénégal. Initié par l’étudiant, ancien talibé de la Daara, le projet vise à présenter l’organisme et à faciliter les premiers échanges avec les futurs apprenants, les parents, les étudiants et les partenaires. La démarche s’appuie sur son témoignage rétrospectif, l’analyse du dépôt logiciel et l’examen des interfaces réalisées. Le prototype comprend un site public, des formulaires de contact, de préinscription et de candidature, ainsi qu’un espace d’administration. Le frontend utilise Next.js et React ; le backend repose sur Laravel et MySQL. Les 30 tests frontend exécutés avec Vitest ont réussi. La suite backend a également réussi : 119 tests PHPUnit et 817 assertions ; Pint et PHPStan n’ont signalé aucun problème. Aucun essai auprès des publics concernés n’a été rapporté ; l’efficacité en usage réel n’est donc pas établie.

**Mots-clés :** identité visuelle ; interface web ; expérience utilisateur ; préinscription ; Daara ; Touba.

> Le guide ISI n’ayant pas été retrouvé, vérifier la longueur et la mise en forme de ce résumé auprès de l’encadrant. Les résultats rapportés correspondent aux essais exécutés le 30 novembre 2026.

### Abstract

This dissertation presents the visual identity and interface design of an information and pre-registration web platform for Daara Taysiroul Hassir, an institution located in Touba, Senegal. Initiated by the student, a former learner at the Daara, the project aims to present the institution and facilitate initial communication with prospective learners, parents, current students and partners. The work draws on the student’s retrospective account, an examination of the software repository and a review of the implemented interfaces. The prototype includes a public website, contact, pre-registration and application forms, and an administration area. The frontend uses Next.js and React; the backend relies on Laravel and MySQL. All 30 automated frontend tests passed using Vitest. The backend QA suite also passed, with 119 PHPUnit tests and 817 assertions; Pint and PHPStan reported no issues. No evaluation with the intended user groups has been reported; effectiveness in real-world use has therefore not been established.

**Keywords:** visual identity; web interface; user experience; pre-registration; Daara; Touba.

### Liste provisoire des sigles

| Sigle | Signification |
|---|---|
| API | Interface de programmation applicative |
| CSS | Cascading Style Sheets — feuilles de style en cascade |
| HTML | HyperText Markup Language |
| HTTP | HyperText Transfer Protocol |
| ISI | Institut Supérieur d’Informatique de Diourbel |
| JSON | JavaScript Object Notation |
| MySQL | Système de gestion de base de données relationnelle MySQL |
| PHP | PHP: Hypertext Preprocessor |
| SVG | Scalable Vector Graphics |
| UI | User Interface — interface utilisateur |
| UX | User Experience — expérience utilisateur |
| W3C | World Wide Web Consortium |
| WCAG | Web Content Accessibility Guidelines |

> Vérifier que chaque sigle est effectivement utilisé dans la version finale et
> respecter les développements retenus par le guide de l’ISI.

### Liste prévisionnelle des figures

- Figure 3.1 — Logo et bannière de démonstration.
- Figure 3.2 — Page d’accueil : introduction et accès aux sections.
- Figure 3.3 — Menu de navigation sur téléphone.
- Figure 3.4 — Page Programmes : cartes et filtres.
- Figure 3.5 — Détail d’un programme.
- Figure 3.6 — Formulaire de candidature et dépôt de pièces.
- Figure 3.7 — Administration : liste de dossiers de démonstration.
- Figure 3.8 — Détail d’un dossier de démonstration.
- Figure 4.1 — Architecture générale frontend, API et base de données.
- Figure 4.2 — Modèle de données issu des migrations retenues.
- Figure 5.1 — Choix de la section ou du parcours.
- Figure 5.2 — Identité et coordonnées dans le formulaire.
- Figure 5.3 — Saisie du projet et des motivations.
- Figure 5.4 — Découverte de la Daara.
- Figure 5.5 — Information sur les documents à transmettre.
- Figure 5.6 — Récapitulatif avant envoi.
- Figure 5.7 — Consentement et étapes suivant l’envoi.
- Figure 5.8 — Confirmation de réception de la préinscription.

> Les figures 3.1 à 3.8 et 4.1 à 4.2 restent à réaliser et à insérer. Les figures
> 5.1 à 5.8 correspondent aux captures déjà intégrées. Mettre à jour cette liste
> après l’ajout des illustrations manquantes.

### Liste prévisionnelle des tableaux

- Tableau 2.1 — Acteurs et besoins.
- Tableau 2.2 — Exigences fonctionnelles.
- Tableau 2.3 — Exigences non fonctionnelles.
- Tableau 3.1 — Éléments graphiques observés et points de contrôle.
- Tableau 5.1 — Scénarios de vérification fonctionnelle et état d’exécution.

### Table des matières provisoire

> La structure ci-dessous suit les titres présents dans le brouillon. Les
> numéros de page seront générés dans Word après mise en page finale.

- Introduction générale
  - Contexte de l’étude
  - Constat de départ et justification
  - Problématique
  - Questions de travail
  - Objectifs
  - Périmètre et délimitations
  - Démarche méthodologique
  - Annonce du plan
- Chapitre 1 — Contexte, besoins et étude de l’existant
  - 1.1 Présentation de l’organisme
  - 1.2 Offre de formation rapportée
  - 1.3 Fonctionnement antérieur des démarches
  - 1.4 Difficultés constatées par l’étudiant
  - 1.5 Publics concernés et besoins
  - 1.6 Origine et état du projet
  - 1.7 Éléments de l’existant numérique
  - 1.8 Synthèse du chapitre
- Chapitre 2 — Analyse et spécification des besoins
  - 2.1 Introduction
  - 2.2 Périmètre fonctionnel
  - 2.3 Acteurs et besoins
  - 2.4 Parcours principaux
  - 2.5 Exigences fonctionnelles
  - 2.6 Exigences non fonctionnelles
  - 2.7 Règles de gestion et informations à confirmer
  - 2.8 Synthèse des besoins et traçabilité
- Chapitre 3 — Conception de la solution
  - 3.1 Introduction
  - 3.2 Principes et démarche de conception
  - 3.3 Organisation de l’information et navigation
  - 3.4 Identité visuelle
  - 3.5 Conception des interfaces publiques
  - 3.6 Interfaces d’administration
  - 3.7 Architecture générale
  - 3.8 Adaptation, accessibilité et protection des données
  - 3.9 Illustrations complémentaires à prévoir
  - 3.10 Synthèse du chapitre
- Chapitre 4 — Réalisation de la plateforme
  - 4.1 Introduction
  - 4.2 Environnement et organisation du code
  - 4.3 Réalisation des interfaces
  - 4.4 Réalisation de l’API et traitement des soumissions
  - 4.5 Stockage et accès aux pièces jointes
  - 4.6 Modèle de données
  - 4.7 Espace d’administration
  - 4.8 Synthèse des réalisations et limites
- Chapitre 5 — Vérifications et évaluation de la solution
  - 5.1 Introduction
  - 5.2 Périmètre de l’évaluation
  - 5.3 Méthode de vérification
  - 5.4 Scénarios fonctionnels et résultats observés
  - 5.5 Tests automatisés présents dans le dépôt
  - 5.6 Évaluation de l’interface auprès des publics
  - 5.7 Limites de l’évaluation
  - 5.8 Synthèse du chapitre
- Conclusion générale
  - Réponse à la problématique
  - Contributions et portée du projet
  - Limites du travail
  - Perspectives
- Bibliographie et webographie
- Annexes (à établir selon les pièces retenues)
## Introduction générale

### Contexte de l’étude

La présence d’une institution sur le Web peut lui permettre de présenter ses
activités, de rendre ses informations accessibles et de proposer des démarches
à distance. La qualité de cette présence dépend toutefois de la fiabilité des
informations publiées et de la manière dont les visiteurs peuvent les repérer et
les comprendre. Pour une institution qui reçoit des demandes d’inscription, la
conception d’une plateforme doit donc associer des choix de communication
visuelle, une organisation claire des contenus et des parcours adaptés aux
personnes concernées.

Le présent mémoire porte sur Daara Taysiroul Hassir, organisme situé à Touba,
au Sénégal. Le sujet est né de l’initiative personnelle de l’étudiant, ancien
talibé de la Daara, qui a souhaité répondre à un besoin de présentation en ligne
et de numérisation des contacts et des préinscriptions. Le projet n’a pas été
commandé par un responsable de l’établissement. Selon l’étudiant, sa réalisation
a commencé il y a près d’un an et se poursuit encore au moment de cette
rédaction.

Le travail s’inscrit en licence 3, filière Infographie et Multimédia, à l’ISI,
Institut Supérieur d’Informatique de Diourbel. Il traite en priorité de
l’identité visuelle, de la conception des interfaces, de l’organisation de
l’information et des parcours de la plateforme. L’étudiant indique avoir
contribué à l’ensemble du projet : identité visuelle, interfaces, frontend,
API, backend et administration. Il précise ne pas avoir utilisé Figma ou
Illustrator ni produit de maquettes séparées ; la conception s’est faite
directement dans le travail de réalisation des interfaces.

### Constat de départ et justification

Durant sa fréquentation de la Daara, de 2010 à 2021, l’étudiant indique avoir
observé que l’inscription se faisait sur place, sur un dossier papier. Le
téléphone et WhatsApp étaient également utilisés pour demander des
renseignements et engager certaines démarches. Il rapporte des pertes de
dossiers, des réponses tardives, des abandons liés aux déplacements, ainsi que
du temps et des frais consacrés aux trajets et des difficultés à suivre les
échanges.

Ces éléments constituent le témoignage rétrospectif de l’étudiant, fondé sur
son expérience de plus de dix ans à la Daara. Ils ne constituent pas une enquête
statistique : aucun nombre de dossiers perdus, de retards ou d’abandons n’a été
mesuré dans le cadre du projet. Le dépôt logiciel, à lui seul, ne prouve pas ces
faits ; le mémoire les attribue donc explicitement à l’observation personnelle
de l’étudiant.

Le projet propose un parcours dans lequel la préinscription se fait en ligne,
puis la Daara appelle la personne pour expliquer les étapes suivantes. La
finalisation de l’inscription reste effectuée sur place. Les inscriptions
peuvent se faire toute l’année ; l’accueil se fait selon la disponibilité de
l’équipe, sans horaire fixe confirmé. Le dossier comprend notamment une pièce
d’identité, un diplôme ou relevé de notes et, selon le parcours, une attestation
coranique facultative. Ces documents ne sont pas téléversés dans le formulaire
de préinscription de la version actuelle.

### Problématique

À partir de ce constat, la problématique retenue est la suivante :

> **Comment concevoir une identité visuelle et des interfaces web qui valorisent
> Daara Taysiroul Hassir et facilitent l’accès aux informations, le choix d’une
> formation, la prise de contact et la préinscription ?**

Cette formulation place la conception visuelle et l’expérience des publics au
centre du mémoire. Elle prend aussi en compte la réalisation technique, car les
interfaces sont intégrées à une application qui transmet les demandes et
comprend un espace d’administration.

### Questions de travail

1. Quels sont les besoins d’information des futurs apprenants, des parents, des
   étudiants et des partenaires de la Daara ?
2. Comment organiser les contenus et concevoir les interfaces pour répondre à
   ces besoins tout en donnant une image cohérente de l’institution ?
3. Dans quelle mesure la plateforme réalisée facilite-t-elle les parcours
   publics et le traitement des demandes par les personnes habilitées ?

### Objectifs

**Objectif général.** Concevoir et réaliser une plateforme web dotée d’une
identité visuelle cohérente et d’interfaces facilitant la présentation de
Daara Taysiroul Hassir, l’accès à ses informations, la prise de contact et la
préinscription.

**Objectifs spécifiques.**

- décrire le fonctionnement antérieur et les besoins rapportés par l’étudiant ;
- identifier les publics de la plateforme et leurs principales attentes ;
- concevoir l’identité visuelle et organiser les contenus du site ;
- réaliser les interfaces publiques, les formulaires et l’espace
  d’administration ;
- expliquer le fonctionnement de l’interface, de l’API et du stockage des
  demandes ;
- examiner les fonctionnalités au moyen de scénarios vérifiables et préciser
  les limites de l’évaluation, aucun test utilisateur n’ayant encore été
  rapporté.

### Périmètre et délimitations

Le périmètre couvre la vitrine publique, les pages d’information, les parcours
de contact et de préinscription, les formulaires de candidature et d’adhésion,
ainsi que l’espace d’administration. Le dépôt contient un frontend Next.js, une
API Laravel et une base MySQL. Le mémoire décrit ces éléments pour rendre compte
de la contribution de l’étudiant en Infographie et Multimédia, en conservant la
conception visuelle et l’expérience des publics comme axes principaux.

Le projet est encore en cours. Aucun test auprès d’apprenants, de parents,
d’étudiants ou de partenaires n’a été rapporté. Les résultats du mémoire ne
pourront donc pas prétendre établir la satisfaction des utilisateurs ou une
amélioration mesurée du processus. Les statistiques, coordonnées, actualités,
partenaires, témoignages et campus de démonstration du site ne seront pas
présentés comme des faits réels sur la Daara.

Les tarifs fictifs proposés pour illustrer le prototype dans le mémoire
uniquement ne sont pas des tarifs officiels. Ils ne seront pas affichés sur le
site comme des montants réels.

### Démarche méthodologique

La première partie de l’étude s’appuie sur le récit rétrospectif de l’étudiant,
ancien talibé, et sur l’analyse du dépôt logiciel. Le récit porte sur la période
2010–2021 ; il décrit les démarches d’inscription sur papier, les contacts par
téléphone et WhatsApp et les difficultés rencontrées. L’analyse du dépôt permet
de décrire les pages, les formulaires, les composants visuels et les échanges
entre frontend et backend. Ces deux sources sont de nature différente : le
témoignage décrit une expérience vécue, tandis que le code montre les fonctions
présentes dans la version étudiée.

La version actuelle ne comprend pas de maquettes préparatoires créées dans
Figma ou Illustrator. Les captures fournies par l’étudiant montrent les
interfaces intégrées au site et sont reproduites sans retouche au chapitre 5.
Elles illustrent la hiérarchie visuelle, les parcours et les états du formulaire ;
elles ne sont pas présentées comme des résultats de tests utilisateurs.

Les vérifications techniques et les essais de parcours consignés dans ce
mémoire portent sur la version locale examinée. Le parcours de préinscription a
été suivi par l’étudiant dans un navigateur ; aucun essai avec les publics
ciblés n’a été rapporté. Les résultats sont donc limités à cet examen et aux
tests automatisés décrits au chapitre 5. Les références académiques et les
consignes de rédaction de l’ISI restent à vérifier avant la finalisation.

### Annonce du plan

Le mémoire s’organise en cinq chapitres. Le premier présente la Daara, le
fonctionnement antérieur, les publics et le besoin à l’origine du projet. Le
deuxième formalise les besoins et les parcours. Le troisième décrit la
conception visuelle, l’organisation des contenus et l’architecture retenue. Le
quatrième expose la réalisation de la plateforme et les contributions de
l’étudiant. Le cinquième présente les vérifications effectuées, les résultats
disponibles et les limites de l’évaluation. Une conclusion générale répondra à
la problématique et présentera les perspectives.

## Chapitre 1 — Contexte, besoins et étude de l’existant

### 1.1 Présentation de l’organisme

Daara Taysiroul Hassir est un organisme réel situé à Touba, au Sénégal. Le
présent mémoire porte sur la plateforme web conçue pour présenter l’organisme
et faciliter certains échanges avec les publics concernés. L’étudiant a connu
la Daara comme talibé entre 2010 et 2021 et a engagé le projet de sa propre
initiative.

Les informations institutionnelles disponibles à ce stade restent limitées.
Le dépôt du site contient des textes de présentation, des dates, des chiffres,
des coordonnées, des lieux et des exemples d’activités, mais le site est
explicitement signalé comme une version de démonstration. Ces éléments ne
peuvent donc pas servir seuls à établir l’histoire, les effectifs, les
implantations ou les coordonnées officielles de la Daara. Ces renseignements
devront être validés par un responsable de l’établissement avant la version
finale du mémoire.

### 1.2 Offre de formation rapportée

Selon les informations confirmées par l’étudiant, l’offre de la Daara est
organisée autour de trois sections : la Section Coranique, les Majaliss et la
Section Primaire. Cette dernière comprend deux parcours : un parcours accéléré,
dont la durée reste à confirmer, et un parcours normal de six ans.

La Section Coranique comprend le Hifz, le Tajwid, la récitation, l’éthique et
l’initiation à la lecture arabe. Les Majaliss portent notamment sur le Fiqh,
l’Aqida, le Tafsir, le Hadith, la langue arabe, le Tassawouf et la Sira. Le
parcours Primaire normal associe globalement le programme scolaire général, la
langue arabe, l’éducation islamique et la Sira. Sur le site, ce parcours normal
de six ans est intitulé « Primaire Classique », appellation confirmée par
l’étudiant. Les descriptions détaillées des programmes et leurs conditions
d’accès devront être relues avec l’établissement.

La page Programmes du dépôt présente quatre cartes : Coranique, Primaire
accéléré, Primaire Classique et Majaliss. Elle présente donc séparément les deux
parcours de la Section Primaire. Dans le mémoire, ils sont regroupés sous cette
section afin de conserver l’organisation confirmée en trois sections et quatre
parcours.

### 1.3 Fonctionnement antérieur des démarches

Selon l’expérience de l’étudiant, les personnes intéressées pouvaient demander
des renseignements ou engager certaines démarches par téléphone et WhatsApp.
Pour s’inscrire, elles devaient se rendre à la Daara et remplir un dossier
papier. L’inscription définitive reste faite sur place dans le parcours visé par
le projet.

Le parcours proposé par le projet permet une préinscription en ligne. Après
l’envoi de la demande, la Daara appelle la personne pour lui expliquer les
étapes suivantes. Les pièces indiquées comme nécessaires comprennent une pièce
d’identité, un diplôme ou relevé de notes et, selon le parcours, une attestation
coranique facultative. Elles ne sont pas téléversées au moment de la
préinscription ; la transmission intervient après, selon les instructions
communiquées par la Daara. Les inscriptions sont possibles toute l’année.
L’accueil pour la finalisation se fait selon la disponibilité de l’équipe, sans
jours ni horaires fixes confirmés à ce stade.

### 1.4 Difficultés constatées par l’étudiant

Pendant sa fréquentation de la Daara, l’étudiant dit avoir constaté des pertes
de dossiers, des réponses tardives, des abandons liés aux déplacements, ainsi
que du temps et des frais de transport et des difficultés à suivre les
échanges. Ces observations motivent le projet de numérisation et de présentation
en ligne.

Le mémoire attribue ces constats au témoignage personnel de l’étudiant et à sa
connaissance de la Daara entre 2010 et 2021. Aucune fréquence n’est avancée : le
projet ne dispose pas à ce jour de statistiques établissant le nombre de
dossiers perdus, les délais moyens de réponse ou le nombre d’abandons. De même,
aucune enquête complémentaire auprès d’autres usagers n’a encore été menée.
Cette distinction permet d’exposer le problème observé sans transformer un
témoignage en mesure quantitative.

### 1.5 Publics concernés et besoins

Les publics ciblés par la plateforme sont les futurs apprenants, les parents,
les étudiants déjà inscrits et les partenaires.

Pour les futurs apprenants et les parents, la priorité est de comprendre les
formations afin de choisir un parcours. Avant de se déplacer pour finaliser une
inscription, ils doivent également pouvoir trouver les conditions d’admission,
les pièces à apporter, les horaires d’accueil, les frais et les dates. Les frais
varient selon le parcours, mais leurs montants officiels ne sont pas connus.

Pour les étudiants déjà inscrits, le besoin prioritaire rapporté est l’accès
aux informations sur leur parcours et au calendrier. Pour les partenaires, la
priorité est de découvrir la Daara, sa mission et ses formations. Ces priorités
proviennent des réponses de l’étudiant ; elles n’ont pas encore été hiérarchisées
par des entretiens ou des tests avec les publics concernés.

### 1.6 Origine et état du projet

Le projet a été initié par l’étudiant de sa propre initiative, sans commande
rapportée d’un responsable. Celui-ci indique y travailler depuis presque un an
et précise que le développement est toujours en cours. Il déclare avoir
contribué à l’identité visuelle, aux interfaces, au frontend, à l’API, au
backend et à l’espace d’administration. Le dépôt contient un frontend Next.js,
une API Laravel et une base MySQL.

La contribution en Infographie et Multimédia doit rester clairement visible
dans le mémoire : identité visuelle, hiérarchie des contenus, navigation,
composants, choix typographiques, adaptation des interfaces et parcours des
formulaires. Les éléments techniques du backend seront détaillés pour expliquer
la solution et les réalisations personnelles, sans remplacer l’analyse visuelle
et ergonomique qui constitue l’axe de la filière.

### 1.7 Éléments de l’existant numérique

Le dépôt contient des pages publiques de présentation, notamment l’accueil,
les programmes, la mission, la présentation de la Daara, la bibliothèque, la
vie associative, les actualités, les partenaires, la galerie, la FAQ et le
contact. Il comprend également des formulaires de contact, de préinscription,
d’adhésion à un club et de candidature, ainsi qu’un espace d’administration.

La préinscription recueille des renseignements sur la personne et le parcours
souhaité, puis affiche un écran de révision avant envoi. Le formulaire précise
que les pièces ne sont pas à téléverser à cette étape. Le formulaire de
candidature permet, pour sa part, de déposer des fichiers. L’API traite les
différents types de demandes ; l’espace d’administration permet aux comptes
autorisés de consulter et traiter les dossiers. Ces constats décrivent les
fonctionnalités visibles ou présentes dans le code, sans établir à eux seuls
que le service est déployé ou utilisé par l’organisme.

Le projet marque ses contenus comme des données de démonstration. Les chiffres,
les coordonnées, les actualités, les partenaires, les témoignages et les
campus du site ne sont donc pas retenus comme informations officielles. Des
tarifs fictifs ont été proposés pour illustrer le prototype dans le mémoire
uniquement ; ils ne doivent pas être présentés comme les prix pratiqués par la
Daara et ne sont pas destinés à être intégrés au site comme montants réels.

### 1.8 Synthèse du chapitre

Daara Taysiroul Hassir est située à Touba et propose, selon les informations
communiquées par l’étudiant, trois sections comprenant plusieurs parcours. Le
projet, lancé à son initiative et encore en cours, vise à présenter l’organisme
et à faciliter les contacts et les préinscriptions. Le parcours cible combine
une préinscription en ligne, un appel de la Daara et une inscription définitive
sur place.

Le besoin initial est étayé par l’expérience de l’étudiant ancien talibé,
notamment par les déplacements et le traitement papier qu’il décrit. L’absence
de données chiffrées et de tests utilisateurs impose cependant de limiter les
conclusions à ces observations et aux fonctions vérifiables du dépôt. Le
chapitre suivant formalisera les besoins des quatre publics et les exigences
fonctionnelles et visuelles de la plateforme.
## Chapitre 2 — Analyse et spécification des besoins

### 2.1 Introduction

Après la présentation du contexte et de l’existant, ce chapitre transforme les besoins relevés en exigences compréhensibles et vérifiables. L’analyse porte sur les personnes qui consultent le site, celles qui envoient une demande et les membres habilités à traiter les dossiers. Elle prend en compte la vocation du projet : présenter la Daara, rendre ses informations plus faciles à consulter et proposer un premier contact à distance avant l’inscription définitive sur place.

Les besoins exposés ci-dessous proviennent des informations données par l’étudiant et de l’examen du dépôt logiciel. Ils ne sont pas issus d’entretiens avec les différents publics ni d’une validation formelle par un responsable de la Daara. Les exigences constituent donc une spécification de travail ; les règles réelles de l’établissement devront être confirmées avant toute mise en service.

### 2.2 Périmètre fonctionnel

La solution étudiée comprend deux espaces complémentaires. L’espace public présente la Daara et ses formations, oriente les visiteurs et leur permet d’envoyer des demandes au moyen de formulaires. L’espace d’administration est destiné aux personnes autorisées à consulter et traiter les demandes reçues. Le dépôt comprend un frontend Next.js, une API Laravel et une base de données MySQL ; ces éléments techniques seront détaillés au chapitre consacré à la conception et à la réalisation.

Le parcours d’inscription visé est le suivant : la personne consulte les informations, envoie une préinscription en ligne, puis est contactée par la Daara par téléphone pour connaître les étapes suivantes. La préinscription ne remplace pas l’inscription définitive, qui se fait sur place. Les pièces mentionnées — pièce d’identité, diplôme ou relevé de notes et, selon le parcours, attestation coranique facultative — ne sont pas téléversées dans le formulaire de préinscription de la version étudiée.

Le périmètre comprend aussi les pages et formulaires de contact, de candidature et d’adhésion à un club présents dans le dépôt. Leur présence dans le code ne signifie pas que chaque démarche est officiellement utilisée par la Daara. Les règles de traitement, les rôles d’administration et les textes affichés devront être validés avec les personnes concernées.

### 2.3 Acteurs et besoins

| Acteur | Besoin principal | Réponse attendue de la plateforme |
|---|---|---|
| Futur apprenant | Comprendre les parcours et commencer une démarche sans se déplacer uniquement pour obtenir les premières informations. | Présenter les sections et parcours, les conditions et pièces à prévoir ; proposer la préinscription et expliquer la suite. |
| Parent ou représentant | Aider à choisir un parcours et connaître les renseignements pratiques avant le déplacement. | Rendre visibles les informations d’admission, les documents, les frais et les modalités d’accueil, une fois validés par la Daara. |
| Étudiant déjà inscrit | Retrouver des informations concernant son parcours et le calendrier. | Donner accès aux informations d’études et au calendrier si ces contenus sont fournis et tenus à jour. |
| Partenaire | Découvrir l’organisme, sa mission et ses formations. | Présenter la Daara et ses activités au moyen de contenus cohérents et vérifiés. |
| Visiteur ou correspondant | Poser une question ou transmettre une demande générale. | Fournir un moyen de contact accessible et un accusé de réception compréhensible. |
| Personnel habilité / administrateur | Consulter et suivre les demandes reçues. | Proposer un espace protégé pour visualiser les dossiers et effectuer les actions autorisées. |

Les priorités des quatre premiers acteurs sont rapportées par l’étudiant. Le besoin d’administration est déduit des fonctionnalités présentes dans le dépôt. Le rôle exact du personnel, les niveaux d’autorisation et les procédures de suivi restent à documenter auprès de la Daara.

### 2.4 Parcours principaux

#### 2.4.1 Consultation et choix d’un parcours

Le visiteur arrive sur le site, repère la présentation de la Daara, consulte les sections Coranique, Majaliss ou Primaire, puis compare les parcours proposés. Pour le Primaire, il doit distinguer le parcours accéléré — dont la durée reste à confirmer — du parcours normal de six ans. Il peut ensuite consulter les conditions d’admission, les documents à préparer et les modalités de contact. La description détaillée des programmes et des conditions doit être validée avant publication comme information officielle.

#### 2.4.2 Préinscription

Le futur apprenant ou son représentant sélectionne le parcours souhaité, renseigne les champs demandés, vérifie les informations dans l’écran de révision, puis envoie la demande. Le site doit confirmer clairement si l’envoi a réussi et indiquer la suite connue : la Daara recontacte la personne par téléphone. Les justificatifs ne sont pas téléversés au cours de cette étape. La personne se rend ensuite à la Daara pour finaliser son inscription suivant les instructions reçues.

#### 2.4.3 Contact et demandes complémentaires

Le visiteur choisit le moyen de contact proposé, décrit brièvement sa demande et transmet ses coordonnées. Le formulaire doit indiquer les champs obligatoires, les informations à fournir et le résultat de l’envoi. Les délais de réponse ne doivent pas être promis tant qu’un engagement de service n’a pas été défini par la Daara.

#### 2.4.4 Traitement administratif

Le personnel habilité se connecte à l’espace d’administration, consulte les demandes relevant de son rôle et les traite selon les règles de l’établissement. Le dépôt comporte un espace d’administration et des fonctions de gestion, mais les statuts, les actions autorisées et la procédure réelle de rappel des candidats doivent être documentés à partir de la version livrée et validés par la Daara. Le mémoire ne doit pas affirmer qu’un suivi ou un délai particulier est appliqué sans cette vérification.

### 2.5 Exigences fonctionnelles

Les identifiants ci-dessous servent à relier les besoins aux écrans et aux vérifications de la solution. « Présent dans le dépôt » signifie que la fonction a été repérée dans le code ou l’interface ; cela ne certifie pas son déploiement ni son fonctionnement en production.

| ID | Exigence | Priorité | État ou vérification prévue |
|---|---|---|---|
| EF-01 | Présenter la Daara et permettre d’accéder aux rubriques publiques depuis une navigation compréhensible. | Essentielle | Pages de présentation repérées ; vérifier les liens et l’affichage des pages retenues. |
| EF-02 | Décrire les trois sections et distinguer les deux parcours du Primaire. | Essentielle | Le choix de préinscription distingue les sections Coranique et Majaliss des deux parcours du Primaire. La page Programmes conserve un compteur et un titre « 4 sections / 4 piliers » à corriger. |
| EF-03 | Permettre de trouver les conditions, documents et modalités nécessaires avant de se déplacer. | Essentielle | Contenu à compléter et valider ; ne pas afficher les exemples tarifaires comme des montants réels. |
| EF-04 | Permettre l’envoi d’une préinscription avec choix du parcours et saisie des informations prévues. | Essentielle | Parcours valide réalisé dans le navigateur jusqu’à la confirmation ; l’étudiant a indiqué avoir utilisé des données fictives. |
| EF-05 | Permettre au candidat de relire sa demande avant l’envoi. | Essentielle | Récapitulatif observé dans le navigateur et comparé visuellement aux informations saisies pendant le parcours. |
| EF-06 | Confirmer le résultat de l’envoi et informer la personne de la suite réelle de la démarche. | Essentielle | Message de confirmation observé : annonce un appel téléphonique sans délai précis. Les messages d’erreur restent à vérifier manuellement. |
| EF-07 | Permettre une demande de contact et afficher les indications de saisie nécessaires. | Essentielle | Formulaire repéré ; vérifier les champs obligatoires et les retours d’envoi. |
| EF-08 | Permettre le dépôt de pièces dans le parcours de candidature si celui-ci est conservé. | Selon le périmètre livré | Dépôt de fichiers repéré pour la candidature ; vérifier formats, limites et consignes. |
| EF-09 | Permettre une demande d’adhésion à un club si cette démarche est conservée. | Complémentaire | Formulaire repéré ; usage et procédure à confirmer auprès de la Daara. |
| EF-10 | Permettre aux personnes habilitées de consulter les demandes et d’effectuer les actions prévues par leur rôle. | Essentielle pour l’administration | Espace repéré ; vérifier les rôles et les actions dans la version livrée. |
| EF-11 | Signaler au visiteur lorsqu’un contenu est une donnée de démonstration. | Essentielle en démonstration | Mention repérée ; vérifier sa visibilité et valider ou retirer chaque donnée avant publication réelle. |

### 2.6 Exigences non fonctionnelles

Les exigences non fonctionnelles portent sur la qualité d’usage et les conditions nécessaires à une utilisation fiable. Elles constituent des objectifs à examiner ; elles ne sont pas présentées comme des qualités déjà mesurées.

| ID | Exigence de qualité | Critère de vérification possible |
|---|---|---|
| ENF-01 — Lisibilité | Textes, intitulés et boutons compréhensibles et hiérarchisés. | Parcourir les pages et formulaires sur ordinateur et téléphone ; relever les difficultés de lecture. |
| ENF-02 — Adaptation aux écrans | Contenus et contrôles utilisables sur différentes largeurs d’écran. | Vérifier pages et formulaires sur plusieurs tailles d’écran et consigner les défauts. |
| ENF-03 — Cohérence visuelle | Identité et composants cohérents entre les pages. | Comparer couleurs, typographies, boutons, espacements et navigation. |
| ENF-04 — Compréhension des formulaires | Champs, erreurs, relecture et confirmations guident la saisie. | Exécuter des scénarios valides et incomplets ; vérifier que les messages permettent de corriger les erreurs. |
| ENF-05 — Confidentialité | Données demandées limitées aux besoins de la démarche et accompagnées d’une information appropriée. | Faire valider les champs, leur finalité, la conservation et les mentions par les responsables compétents. |
| ENF-06 — Contrôle d’accès | Fonctions d’administration accessibles uniquement aux comptes autorisés. | Examiner les rôles et vérifier les accès autorisés et refusés dans un environnement de démonstration. |
| ENF-07 — Fiabilité des données | Une demande envoyée est enregistrée sans altération et associée au parcours sélectionné. | Envoyer une demande de démonstration puis vérifier les données dans l’interface de traitement ou le stockage prévu. |
| ENF-08 — Maintenabilité | Contenus et composants modifiables sans introduire d’incohérences. | Examiner l’organisation du code et effectuer une modification contrôlée sur un contenu de démonstration. |
| ENF-09 — Accessibilité de base | Navigation, champs et messages repérables sans dépendre uniquement de la couleur. | Vérifier libellés, contrastes, focus et erreurs ; documenter les limites de l’examen. |

Ces critères peuvent guider une vérification technique et visuelle. Les essais avec de vrais usagers n’ayant pas encore été effectués, les résultats ne doivent pas être formulés comme des mesures de satisfaction ou de facilité d’utilisation.

### 2.7 Règles de gestion et informations à confirmer

Les règles connues à partir des réponses de l’étudiant sont les suivantes :

- la préinscription en ligne constitue une première démarche et ne vaut pas inscription définitive ;
- la Daara rappelle la personne après la préinscription pour expliquer la suite ;
- l’inscription définitive s’effectue sur place ;
- les inscriptions peuvent être effectuées toute l’année ;
- l’accueil dépend de la disponibilité de l’équipe et aucun horaire fixe n’a été confirmé ;
- la liste de pièces rapportée comprend une pièce d’identité, un diplôme ou relevé de notes et, selon le parcours, une attestation coranique facultative ;
- le formulaire de préinscription ne demande pas le téléversement de ces pièces ;
- les frais varient selon le parcours, mais leurs montants officiels ne sont pas disponibles dans les informations recueillies.

Avant de présenter ces règles comme procédure officielle, il reste à confirmer auprès d’un responsable : le nom et les coordonnées à publier, les conditions d’admission de chaque parcours, les montants et la périodicité des frais, les documents exacts, le canal et le délai de rappel, les modalités d’accueil, la personne responsable du traitement des dossiers ainsi que les mentions d’information sur les données personnelles. Les prix de démonstration mentionnés ailleurs dans le mémoire ne peuvent répondre à ces questions.

### 2.8 Synthèse des besoins et traçabilité

L’analyse fait ressortir trois besoins structurants : comprendre l’offre de formation avant de choisir, accéder aux informations pratiques avant tout déplacement et envoyer une première demande dont la suite est clairement expliquée. Pour les publics déjà inscrits, le site doit également donner accès aux informations de parcours et au calendrier lorsque ces contenus sont disponibles. Pour les partenaires, il doit présenter l’organisme, sa mission et ses formations à l’aide de contenus validés. Enfin, l’administration doit permettre aux personnes autorisées de retrouver et traiter les demandes selon une procédure à confirmer.

La traçabilité peut être organisée ainsi : chaque exigence fonctionnelle est reliée à une page ou à un formulaire, puis à un scénario de vérification ; chaque exigence visuelle est reliée à une capture d’écran et à un critère d’observation. Les vérifications porteront sur les parcours de consultation, de préinscription et de contact, ainsi que sur les écrans d’administration utiles à la contribution de l’étudiant. Les captures illustreront l’interface livrée et ne constitueront pas, à elles seules, une preuve d’efficacité auprès des usagers.

Le chapitre suivant présentera la conception de la solution : organisation de l’information, identité visuelle, interfaces et architecture générale. Il expliquera comment les besoins spécifiés ici ont été traduits dans le projet, en distinguant les choix réalisés des points encore à valider.
## Chapitre 3 — Conception de la solution

### 3.1 Introduction

Ce chapitre explique comment les besoins précédemment définis se traduisent dans l’organisation de l’information, l’identité visuelle, les interfaces et l’architecture de la plateforme. L’analyse s’appuie sur les composants, les feuilles de style, les pages et les ressources visibles dans le dépôt. L’étudiant indique avoir conçu personnellement l’identité visuelle et les interfaces. Il précise ne pas avoir produit de maquettes séparées dans Figma ou Illustrator : les écrans ont été conçus directement lors de la réalisation du site. Les captures intégrées au chapitre 5 montrent les interfaces réalisées, et non des maquettes préparatoires.

La description ci-dessous distingue les choix visibles dans le code des intentions que l’étudiant devra confirmer. Elle concerne la version du dépôt examinée et ne prouve pas, à elle seule, que le site a été déployé ou adopté par la Daara.

### 3.2 Principes et démarche de conception

La conception vise à rendre les formations repérables, donner au site une identité reconnaissable, proposer des parcours de contact et de préinscription compréhensibles, et maintenir une cohérence entre pages publiques, formulaires et administration.

En l’absence de documents préparatoires, la démarche peut être reconstituée à partir des besoins et de la version réalisée : identifier les publics et leurs attentes ; organiser les contenus ; déterminer les parcours de navigation ; appliquer une direction graphique ; intégrer les interfaces et leurs interactions. Cette reconstitution ne signifie pas que chaque étape a été formalisée par un document au moment du développement. Le mémoire s’appuie sur les écrans réalisés, le code et les explications de l’étudiant. Cette orientation rejoint le principe d’une conception centrée sur les personnes et leur contexte d’usage décrit par ISO 9241-210, sans permettre de revendiquer une conformité formelle à cette norme (ISO, 2019).

### 3.3 Organisation de l’information et navigation

Le site public regroupe les contenus en rubriques : accueil, programmes, mission, présentation de la Daara, bibliothèque, vie associative, actualités et contact. La page d’accueil oriente le visiteur vers les formations et les démarches. Le pied de page reprend des liens vers les rubriques et des informations pratiques. La navigation comprend un lien vers la candidature et un menu adapté aux petits écrans.

La préinscription et la candidature possèdent des pages dédiées et leur propre en-tête. L’espace d’administration est séparé de la navigation publique ; il propose une barre latérale sur grand écran et une barre supérieure sur écran mobile. Cette séparation distingue les tâches des visiteurs de celles du personnel habilité.

La hiérarchie des contenus doit mettre en avant les informations nécessaires au choix d’une formation : description des sections et parcours, conditions d’admission, documents, modalités de contact et étapes de préinscription. Les informations non confirmées, notamment les tarifs, horaires et coordonnées, doivent être validées ou rester explicitement signalées comme données de démonstration.

La page Programmes conserve une incohérence de nomenclature dans la version examinée : son bandeau annonce « 4 sections d’études » et son titre présente « Les 4 Piliers », alors que l’étudiant confirme trois sections et quatre parcours. Les deux cartes du Primaire sont bien des parcours d’une même section. La page de choix de préinscription, en revanche, distingue les sections Coranique et Majaliss des deux parcours du Primaire. La page Programmes devra être harmonisée avant sa présentation comme contenu validé par l’établissement.

### 3.4 Identité visuelle

Selon l’étudiant, l’identité visuelle a été conçue dans le cadre de ce projet. Le dépôt permet d’en décrire les éléments visibles, sans constituer une preuve indépendante de leur paternité :

- un logo au format SVG réutilisé dans l’en-tête, les pages de démarche et l’espace d’administration ;
- le nom de la Daara présenté en français et en arabe ;
- des fonds vert très sombre, des accents dorés et des textes clairs ;
- un motif géométrique discret en arrière-plan de certaines pages ;
- des titres décoratifs et des éléments graphiques associés à un univers institutionnel et islamique.

Les styles utilisent notamment les couleurs #080f0b, #0c1a0e, #c8a94b et #e6c97a. Le contraste entre surfaces sombres et détails dorés distingue les titres, les actions, les bordures et certains ornements. Le motif géométrique est réalisé avec des formes fines et apparaît à faible opacité afin de rester en arrière-plan.

La feuille globale définit également des variables pour les fonds sombres, les surfaces de cartes, les nuances de vert, les accents dorés, les textes et les bordures. Ces variables donnent une base récurrente aux composants, même si les styles sont répartis entre la feuille générale et des modules propres à certains écrans. La palette peut donc être décrite comme une direction commune, sans conclure à une normalisation complète de tous les styles.

| Élément graphique observé | Rôle dans l’interface | Point de contrôle pour la version finale |
|---|---|---|
| Vert très sombre et fonds voisins | Fond principal des pages et des espaces de formulaire. | Vérifier la lisibilité des textes et des éléments secondaires sur chaque écran. |
| Vert plus lumineux | Accent de certains états, éléments de navigation ou repères. | Ne pas utiliser la couleur seule pour communiquer un état. |
| Or et or clair | Titres, actions principales, bordures et détails de marque. | Contrôler le contraste des textes fins et des petits libellés. |
| Blanc et gris clair | Textes principaux et informations secondaires. | Maintenir une hiérarchie lisible entre contenu principal et aide. |
| Motif géométrique et halo décoratif | Habillage de fond, sans fonction de commande. | Préserver leur faible importance visuelle pour qu’ils ne concurrencent pas les formulaires. |

Le tableau décrit des usages visibles dans les styles et les interfaces ; il ne constitue pas un audit de contraste. Une mesure avec un outil adapté et un examen des états de survol, de focus, d’erreur et de désactivation restent nécessaires avant de conclure sur l’accessibilité visuelle.

Trois familles typographiques sont chargées au niveau de l’application : Jost pour les textes d’interface, Amiri pour certains contenus arabes et Cormorant Garamond pour des titres ou éléments éditoriaux. Cette combinaison différencie les textes fonctionnels, l’écriture arabe et les titres. La lisibilité des contenus en français et en arabe, les tailles minimales et les contrastes devront être vérifiés sur les écrans et les captures.

L’identité est reprise dans les pages publiques, les formulaires autonomes et l’administration. Les styles ne sont toutefois pas entièrement centralisés : le site public utilise principalement une feuille globale, tandis que les formulaires et l’administration ont leurs propres modules de styles. Le mémoire peut décrire la continuité de la direction graphique et préciser les variations propres à chaque espace.

### 3.5 Conception des interfaces publiques

#### 3.5.1 Page d’accueil

La page d’accueil combine une introduction avec des appels à l’action, une présentation de l’identité, des accès aux formations et des liens vers d’autres rubriques. Les titres, textes courts, cartes et éléments graphiques doivent permettre au visiteur de comprendre l’objet du site et de se diriger vers une formation ou une démarche. L’ordre de ces contenus joue un rôle de guidage : présenter d’abord l’organisme et sa proposition, puis donner accès aux programmes et aux démarches. Cette logique est à confronter aux priorités des futurs apprenants, des parents, des étudiants et des partenaires, qui n’ont pas encore été consultés dans le cadre d’une évaluation.

La version actuelle contient aussi des chiffres, dates, annonces et affirmations institutionnelles de démonstration. La bannière générale avertit le visiteur, mais ne remplace pas la validation des contenus ni le retrait des éléments qui pourraient être pris pour des faits réels. Les captures intégrées au mémoire rendent leur statut démonstratif évident ou évitent ces contenus.

#### 3.5.2 Page des programmes

La page Programmes présente quatre cartes, une rangée de filtres et des fenêtres de détail. Les filtres permettent de réduire l’affichage par catégorie, tandis que chaque carte ouvre une fenêtre contenant davantage d’informations et un lien vers la préinscription. Ce choix donne accès aux détails sans obliger le visiteur à changer de page. Les cartes hiérarchisent le contenu entre un titre, une description courte, des étiquettes thématiques et une action. Cette organisation rend la comparaison possible sur le plan visuel, mais son efficacité et la compréhension des catégories doivent être vérifiées avec des usagers.

La structure doit cependant refléter les informations confirmées : trois sections, dont la section Primaire qui comprend deux parcours. Les mentions « quatre piliers » ou « quatre sections » doivent être corrigées. Les durées, les publics et les matières affichés sont à relire afin de ne pas confondre données de démonstration et informations officielles. En particulier, les intitulés de filtre, le compteur statistique et le titre de la section ne doivent pas laisser croire qu’il existe quatre sections institutionnelles distinctes.

#### 3.5.3 Formulaires

Le formulaire de préinscription se trouve sur une page dédiée, avec une présentation de marque et une progression par étapes. Le parcours comprend le choix d’une démarche, la saisie des renseignements, des sélections complémentaires et une étape de relecture avant soumission. Les pièces prévues sont indiquées comme à transmettre plus tard ; elles ne sont pas téléversées avec la préinscription.

Les captures du chapitre 5 permettent de décrire le parcours observé plus précisément : choix d’une section ou d’un parcours ; saisie de l’identité et des coordonnées ; description du projet ou de la demande ; question facultative sur la manière dont la personne a connu la Daara ; information sur les pièces ; récapitulatif, consentement et envoi ; puis confirmation. Cette séquence répartit la saisie et rend possible une relecture avant soumission. Elle ne permet pas, à elle seule, de conclure que les champs sont compris ou que le parcours est simple pour les différents publics : cette appréciation exigerait des essais avec des personnes concernées.

La candidature possède un formulaire distinct et permet le dépôt de documents dans la version observée. Ces parcours doivent être différenciés dans le mémoire : la préinscription constitue une première manifestation d’intérêt suivie d’un appel de la Daara ; la candidature recueille les informations et pièces prévues par l’application. L’usage institutionnel de ce second parcours reste à confirmer.

Le formulaire de contact est organisé en étapes et comporte des retours visuels. Les libellés, champs obligatoires, messages de validation et d’erreur doivent guider la saisie. Les informations demandées doivent être limitées aux besoins de la démarche et accompagnées d’une explication sur leur utilisation. Dans les deux formulaires, les états de progression, de chargement, de réussite et d’échec forment une partie intégrante de l’interface : ils informent la personne de ce que l’application attend ou de ce qu’elle a reçu. Il reste à vérifier manuellement que ces retours sont visibles, compréhensibles et associés aux champs concernés dans les cas d’erreur.

### 3.6 Interfaces d’administration

L’espace d’administration reprend la marque et la palette générale tout en proposant une structure distincte du site public. La barre latérale donne accès aux dossiers et aux informations du compte ; une version mobile simplifie cette présentation. Les écrans de dossier permettent aux comptes autorisés de consulter les demandes et d’accéder aux actions disponibles dans l’application.

Les captures de cet espace devront être réalisées avec des données fictives, sans renseignements personnels réels. Le mémoire décrira les actions visibles dans la version remise, sans attribuer au personnel des procédures non confirmées. Les rôles, statuts de dossier, historiques et règles de conservation sont à vérifier dans le code et auprès de la Daara.

### 3.7 Architecture générale

L’architecture observée sépare trois blocs principaux :

1. **Frontend :** interface réalisée avec Next.js et React. Les pages sont organisées dans src/app ; les composants partagés, notamment la navigation, le pied de page et les formulaires, sont regroupés dans src/components. Les styles associent une feuille globale à des modules CSS spécialisés.
2. **API :** backend Laravel exposant des routes pour les demandes de contact, de préinscription, de candidature et d’adhésion à un club. Des routes d’authentification et de gestion des dossiers sont destinées à l’administration.
3. **Stockage :** base MySQL utilisée par le backend pour les données gérées par l’application. La structure des tables et leurs relations seront détaillées dans le chapitre de réalisation à partir des migrations réellement utilisées.

Les interfaces d’administration communiquent avec l’API. Dans les routes observées, la consultation, la modification du statut et le téléchargement de documents sont soumis à une authentification et à des contrôles d’administrateur actif. Le parcours général peut se résumer ainsi : le visiteur consulte le frontend et soumet un formulaire ; l’API reçoit et traite la demande ; la base conserve les données ; une personne autorisée les consulte dans l’administration.

Ce schéma décrit les principaux blocs visibles dans le dépôt. Les validations, les données persistées, les contrôles appliqués à chaque route et le comportement du déploiement devront être documentés dans le chapitre de réalisation. La présence de composants dans le dépôt ne prouve pas qu’un parcours est opérationnel sur un serveur accessible.

Du point de vue des responsabilités, le frontend présente les écrans et recueille les informations ; l’API reçoit les requêtes, contrôle les valeurs et orchestre leur traitement ; la base conserve les enregistrements nécessaires. Cette séparation permet de faire évoluer la présentation sans placer toute la logique métier dans les composants d’interface. Elle signifie aussi qu’un affichage réussi ne suffit pas à confirmer qu’une demande est correctement conservée : il faut vérifier séparément la réponse de l’API et, dans un environnement autorisé, la présence des données persistées.

| Étape du flux | Élément principalement concerné | Observation possible dans le projet | Limite de la preuve disponible |
|---|---|---|---|
| Saisie et relecture | Formulaire React de préinscription | Étapes, contrôles de champs, sélection du parcours, récapitulatif et consentement. | Les captures documentent l’interface mais pas l’enregistrement en base. |
| Transmission | Client HTTP du frontend et route publique de l’API | Requête de soumission avec les données du formulaire et une clé d’idempotence. | Le comportement dépend de l’URL et de la configuration de l’environnement. |
| Validation et création | Requête de validation et service de soumission Laravel | Validation serveur, création du dossier et attribution d’une référence. | Les tests locaux ne prouvent pas le fonctionnement en production. |
| Conservation | Modèles et migrations MySQL | Enregistrement des demandes et données associées. | La disponibilité, les sauvegardes et les règles opérationnelles doivent être vérifiées dans le déploiement. |
| Consultation interne | Interface d’administration et routes protégées | Consultation des demandes par des comptes authentifiés et autorisés. | Aucun parcours d’administration avec un compte de démonstration n’a été exécuté manuellement. |

### 3.8 Adaptation, accessibilité et protection des données

Le code comporte des règles d’adaptation aux écrans, notamment pour la navigation, les formulaires et l’administration. Plusieurs composants utilisent des textes alternatifs, des libellés de formulaire et des attributs de contrôle du menu. Ces choix ne remplacent pas un audit d’accessibilité : les contrastes, parcours clavier, erreurs de formulaire, agrandissement du texte et usage sur téléphone restent à vérifier. Les critères WCAG 2.2 peuvent servir de référence pour cette vérification, sans que le présent mémoire affirme une conformité du site (W3C, 2023).

Les formulaires recueillent des données personnelles et certains parcours acceptent des documents. Les captures ne doivent pas exposer de dossiers réels. La conception doit limiter les données collectées aux besoins de la procédure et expliquer leur finalité. Les mentions de confidentialité, la durée de conservation et les responsabilités de traitement doivent être confirmées avant une mise en service. Le mémoire peut décrire les mécanismes visibles dans l’architecture et le code, mais ne doit pas conclure à une conformité juridique sans vérification spécifique.

### 3.9 Illustrations complémentaires à prévoir

Les figures du chapitre doivent documenter les choix réellement visibles. Les huit captures du parcours de préinscription sont reproduites au chapitre 5. Les autres illustrations recommandées pour compléter la version finale sont :

- **Figure 3.1 :** logo et variantes d’usage dans l’en-tête, avec la bannière de démonstration visible ;
- **Figure 3.2 :** page d’accueil, cadrée sur l’introduction, les appels à l’action et la première présentation des sections ;
- **Figure 3.3 :** menu de navigation ouvert sur téléphone ;
- **Figure 3.4 :** page Programmes avec les cartes et filtres ;
- **Figure 3.5 :** détail d’un programme ouvert dans sa fenêtre ;
- **Figure 3.6 :** formulaire de candidature et zone de dépôt des pièces ;
- **Figure 3.7 :** interface d’administration et liste des dossiers avec données fictives ;
- **Figure 3.8 :** détail d’un dossier de démonstration.

Chaque figure comportera un numéro, un titre descriptif et une courte source, par exemple : « Source : capture de l’application développée par l’étudiant, version de démonstration, consultée le [date]. » Les captures prouveront l’apparence des interfaces au moment de la prise de vue ; elles ne constitueront pas une preuve de test utilisateur ni de déploiement.

### 3.10 Synthèse du chapitre

La solution associe une vitrine publique, des formulaires et un espace d’administration autour d’une identité visuelle dominée par le vert sombre et l’or, d’un logo bilingue et de typographies différenciées. Les pages orientent les visiteurs vers les formations, le contact et la préinscription. Les formulaires distinguent la préinscription de la candidature et proposent une saisie organisée en étapes.

L’examen révèle également des points à corriger ou à documenter avant la version finale : la présentation des trois sections et des parcours du Primaire, la validation des contenus institutionnels et pratiques, la cohérence des avertissements de démonstration, ainsi que la vérification de l’accessibilité et de la confidentialité. Le chapitre suivant détaillera la réalisation des interfaces et des fonctionnalités en reliant les écrans aux composants et services techniques du dépôt.

## Chapitre 4 — Réalisation de la plateforme

### 4.1 Introduction

Ce chapitre décrit la mise en œuvre technique et visuelle des interfaces présentées au chapitre précédent. Il s’appuie sur le dépôt étudié : frontend Next.js et React, backend Laravel, routes d’API, composants, contrôleurs, services et migrations de base de données. L’objectif est de relier les fonctions visibles aux éléments qui les réalisent, tout en signalant les écarts entre le prototype et les besoins confirmés.

L’étudiant indique avoir contribué à l’identité visuelle, aux interfaces, au frontend, au backend, à l’API et à l’administration. La description technique rend compte de ces contributions déclarées ; le code seul ne suffit pas à établir l’auteur de chaque fichier ni l’état de mise en production.

### 4.2 Environnement et organisation du code

Le projet est séparé en deux applications. Le frontend se trouve dans le répertoire frontend et s’appuie sur Next.js, React et TypeScript. Les pages sont organisées dans src/app ; les composants réutilisables, dans src/components ; les fonctions d’accès à l’administration, dans src/lib. Les styles sont répartis entre une feuille CSS globale et des modules propres aux formulaires et à l’administration.

Le backend se trouve dans le répertoire backend et repose sur Laravel et PHP. Les routes API sont déclarées dans routes/api.php. Les contrôleurs reçoivent les requêtes, les classes de validation définissent les règles d’entrée et le service SubmissionService centralise la création des dossiers. Les modèles Eloquent représentent les principales entités de données. Les migrations décrivent la structure de la base. La documentation de Next.js décrit notamment l’organisation par routes, pages et layouts de l’App Router ; celle de Laravel présente son emploi comme backend d’API (Next.js, s. d. ; Laravel, s. d.).

Les deux applications communiquent à l’aide d’une URL d’API configurée dans l’environnement du frontend. Le dépôt contient des fichiers d’environnement d’exemple et de configuration locale ; les valeurs secrètes ne doivent pas être copiées dans le mémoire ni dans les captures.

### 4.3 Réalisation des interfaces

#### 4.3.1 Pages publiques et composants partagés

Les routes de pages du frontend correspondent aux rubriques publiques décrites au chapitre 3. Le layout principal charge les polices, la feuille globale, la bannière de démonstration, la navigation et le pied de page. La navigation et le pied de page sont des composants partagés ; ils sont masqués sur certains parcours autonomes, notamment l’inscription ou l’administration.

La page d’accueil compose plusieurs sections et composants, notamment le bandeau d’introduction et des blocs de présentation. La page Programmes regroupe les cartes, les filtres et les fenêtres de détail. Les pages de contact, d’adhésion et les pages institutionnelles complètent la vitrine. Cette organisation en composants permet de séparer les responsabilités de présentation et de réutiliser certains éléments entre plusieurs routes. Le layout commun applique les éléments qui doivent accompagner plusieurs pages, tandis que chaque route compose le contenu spécifique à son objectif. Les parcours de préinscription et de candidature disposent toutefois d’un habillage autonome, ce qui limite les éléments de navigation présents pendant une démarche.

Cette construction en composants a aussi un intérêt graphique : un élément partagé peut maintenir les mêmes repères visuels sur plusieurs pages, alors qu’un module propre à une route permet d’adapter la présentation à une tâche particulière. Cette séparation ne garantit pas une cohérence automatique ; les styles locaux doivent encore respecter la palette, les typographies, les espacements et les règles d’interaction retenus dans les styles généraux.

Le site conserve cependant des contenus de démonstration qui ne sont pas des informations officielles de la Daara. Plusieurs textes de l’accueil, des programmes, des actualités, des campus et des statistiques nécessitent donc une validation ou un remplacement avant une présentation comme site réel.

#### 4.3.2 Formulaire de préinscription : réalisation et corrections

Le composant InscriptionForm gère les étapes à l’aide de l’état React. Les réponses sont rassemblées dans un objet de formulaire ; certaines listes sont gérées par sélection multiple. Avant envoi, le candidat peut consulter un récapitulatif. Le formulaire prépare ensuite une requête JSON vers le point d’API de préinscription.

Le composant génère une clé d’idempotence pour reconnaître une tentative et éviter la création de doublons lorsqu’une requête est répétée. Il gère l’état de chargement, la réussite et les erreurs retournées par l’API. La confirmation affichée à l’écran fournit un retour visuel à l’envoi. La progression comporte cinq étapes et est exposée avec un rôle de barre de progression, une valeur minimale, une valeur maximale et l’étape courante. Les cartes de choix sont également assorties d’attributs accessibles signalant leur intitulé et leur état sélectionné. Ces éléments sont présents dans le code ; ils ne remplacent pas un essai au clavier ni une vérification avec des technologies d’assistance.

La succession des étapes organise la collecte en blocs : choix du parcours, identité, projet, découverte de la Daara et revue finale avec les informations sur les pièces et le consentement. Ce découpage limite la quantité de champs présentée à la fois et conserve un fil de progression. Le récapitulatif permet de contrôler la saisie avant l’envoi. La démarche est une décision d’interface déduite de la structure implémentée ; l’effet sur la charge ressentie ou le taux d’abandon n’a pas été mesuré.

La première version du composant comportait des choix d’e-learning, des parcours technologiques, des partenariats, des associations, plusieurs campus et des volumes de cours non confirmés. Elle ne correspondait pas aux trois sections et aux quatre parcours décrits dans ce mémoire. Elle promettait également un contact par WhatsApp sous 48 à 72 heures, alors que la suite confirmée est un appel téléphonique sans délai fixe annoncé.

Ces écarts ont été corrigés dans le formulaire : les choix représentent la Section Coranique, la Section Majaliss et les deux parcours du Primaire ; les cours et chiffres non confirmés ont été retirés. Le champ de contact demande un numéro de téléphone. Le parcours a ensuite été parcouru dans un navigateur : le récapitulatif affiche les informations saisies et l’écran final annonce un appel téléphonique sans délai fixe. Les captures du parcours, fournies par l’étudiant et déclarées fictives, sont reproduites sans retouche au chapitre 5.

#### 4.3.3 Formulaire de candidature et formulaires de contact

Le composant ApplicationForm collecte les champs de candidature et construit un objet FormData afin de transmettre les valeurs et les pièces dans une requête multipart. Il affiche les erreurs près des champs concernés et distingue des réponses comme la validation refusée, le dépassement de taille, la limitation de requêtes ou l’indisponibilité du service. En cas de réussite, une référence de dossier est affichée.

Le composant ContactForm transmet les données du formulaire de contact à l’API. La page de vie associative comporte également une requête pour les demandes d’adhésion à un club. Ces formulaires possèdent des composants et des états de retour distincts, mais leurs modalités exactes d’utilisation par la Daara restent à valider.

### 4.4 Réalisation de l’API et traitement des soumissions

Les routes publiques de l’API permettent de créer des contacts, des préinscriptions, des adhésions et des candidatures. Les contrôleurs s’appuient sur des classes de requête dédiées pour valider les données avant de demander au service de créer les enregistrements. Le serveur génère une référence unique pour chaque dossier et renvoie un accusé JSON contenant notamment cette référence et la date de création.

Les règles de validation vérifient les champs obligatoires, le format du courriel, les tailles maximales configurées et le consentement prévu par le formulaire. Ces contrôles s’appuient sur le mécanisme de validation du framework Laravel, puis sur des règles propres au projet (Laravel, s. d.). Dans le cas d’une candidature avec pièces, l’API vérifie le nombre et la taille des fichiers, les extensions et les types MIME. Le code examiné prévoit une limite de cinq pièces, une taille maximale de cinq mégaoctets par pièce et un total maximal de vingt mégaoctets ; seuls les PDF, JPG et PNG sont acceptés. Ces paramètres devront être rapprochés de la configuration utilisée au moment de la remise.

Les routes de soumission sont également associées à une limitation de fréquence et à un mécanisme de clé d’idempotence. Celui-ci compare les requêtes répétées et permet de rejouer une réponse déjà obtenue ou de refuser une même clé utilisée avec un contenu différent. Ce dispositif contribue à limiter les soumissions en double en cas de répétition d’une requête. Son fonctionnement réel dépend toutefois du déploiement, de la configuration et du stockage de l’application.

Le service SubmissionService crée les enregistrements dans des transactions et attribue des références aux contacts, préinscriptions, adhésions et candidatures. Les transactions permettent de valider ou d’annuler un groupe d’opérations liées ; le mécanisme utilisé est décrit dans la documentation MySQL (MySQL, s. d.). Pour les candidatures, il associe les pièces reçues au dossier et stocke des métadonnées telles que le nom, le type MIME, la taille et une empreinte SHA-256. L’envoi des notifications est confié à un dispatcher qui crée des intentions de notification et programme des tâches d’e-mail après validation de la transaction. La remise effective des messages dépend de la configuration de messagerie et de la file de tâches du serveur.

La différence entre ces messages automatiques et le rappel humain doit rester claire dans le mémoire. Le code d’envoi d’e-mails ne prouve pas que le candidat est appelé, ni qu’il reçoit une réponse dans un délai déterminé. Le rappel téléphonique décrit par l’étudiant correspond à une étape de traitement par la Daara, qui n’est pas démontrée par ces seules routes API.

### 4.5 Stockage et accès aux pièces jointes

Le backend utilise un service de stockage privé pour écrire les pièces de candidature. Les fichiers ne sont pas servis par une URL publique directe dans le contrôleur étudié : le téléchargement passe par une route d’administration protégée. Avant de transmettre le fichier, le contrôleur vérifie le droit du compte, retrouve le document associé au dossier et compare son empreinte au SHA-256 enregistré. Les opérations de consultation, refus ou échec de téléchargement sont consignées dans les journaux d’audit.

Le modèle de données prévoit une date d’expiration facultative pour les documents. Une durée de conservation configurée peut être appliquée au dépôt ; la valeur effectivement utilisée dépend de la configuration de l’environnement. Le mémoire peut décrire ce mécanisme prévu par le code, mais doit éviter d’annoncer une durée précise sans vérifier le paramètre de l’environnement livré et la politique retenue par l’établissement.

### 4.6 Modèle de données

Les migrations du backend définissent des tables séparées pour les contacts, les préinscriptions, les adhésions, les candidatures et leurs fichiers. Les dossiers possèdent une référence unique, une date de création et les champs nécessaires au type de demande. Plusieurs tables conservent également une charge utile JSON avec les données complémentaires du formulaire.

Les candidatures ont un statut et peuvent être associées à un historique de changements. Les pièces déposées sont liées à une candidature. Le modèle prévoit également des tables pour les comptes et jetons d’accès administrateur, les journaux d’audit, les tentatives d’idempotence et les intentions de notification. Cette structure distingue les types de soumission tout en permettant leur consultation dans une liste administrative commune.

Une figure de modèle entité-association pourra représenter ces relations. Elle devra être produite à partir des migrations de la version remise et rester lisible ; il ne faut pas y ajouter de relation qui n’existe pas dans le schéma réel.

### 4.7 Espace d’administration

Le frontend d’administration comprend une page de connexion, un tableau de dossiers et une page de détail. La liste permet de filtrer par type de dossier, de paginer et d’ouvrir un dossier. Le client API ajoute un jeton d’accès aux requêtes authentifiées, traite plusieurs catégories d’erreur et efface la session après une réponse non autorisée. Le jeton est conservé dans le stockage de session du navigateur. L’interface transforme ainsi les données reçues en une liste consultable puis en une fiche détaillée ; ce parcours correspond à des tâches de consultation et de suivi, dont l’organisation opérationnelle doit néanmoins être confirmée par l’établissement.

Côté backend, les routes de gestion nécessitent une authentification et le contrôle d’un compte actif disposant du statut administrateur. Les droits sont séparés pour certaines actions : la modification de statut, le téléchargement de pièces et la suppression peuvent être restreints selon les permissions attribuées au compte. Les changements de statut de candidature — nouveau, en cours d’examen, pièces attendues, accepté ou refusé — sont accompagnés d’un historique indiquant l’ancien état, le nouvel état, l’auteur, la date et, le cas échéant, une note. Les contrôles de session et les changements d’état constituent ici des fonctions du logiciel ; les obligations applicables aux données personnelles au Sénégal doivent être examinées séparément à partir de la loi n° 2008-12 et des informations officielles de la CDP (CDP, 2008). Les actions administratives sont également enregistrées dans un journal d’audit.

Cette description porte sur les mécanismes présents dans le dépôt. Les comptes, permissions et procédures réellement destinés au personnel de la Daara doivent être validés avant de présenter l’administration comme utilisée dans le fonctionnement quotidien de l’établissement.

### 4.8 Synthèse des réalisations et limites

Le dépôt met en œuvre les principales briques du projet : pages publiques, composants d’interface, formulaires, API Laravel, stockage relationnel, traitement de fichiers et interface de gestion. Les formulaires transmettent les demandes au backend, qui applique des validations, crée des références et conserve les dossiers. L’administration permet aux comptes autorisés de consulter les demandes et, selon les droits, d’effectuer certaines actions.

Le formulaire de préinscription a été corrigé pour présenter les trois sections et les deux parcours du Primaire, recueillir un numéro de téléphone et annoncer un rappel téléphonique sans délai fixe. Les cours et chiffres de démonstration non confirmés ont été retirés de ce formulaire. Le parcours a été vérifié dans le navigateur jusqu’à l’écran de confirmation et huit captures fournies par l’étudiant sont intégrées au chapitre suivant. Les autres contenus affichés doivent encore être contrôlés. Les tests frontend exécutés ont réussi (30 tests dans trois fichiers). Le 30 novembre 2026, la suite backend a réussi avec 119 tests PHPUnit et 817 assertions ; Pint et PHPStan ont également réussi. Aucun essai avec des usagers n’a été rapporté.

Le chapitre suivant présente les vérifications et l’évaluation. Il décrit les scénarios exécutés, les résultats observés et les limites de l’étude, sans confondre la présence d’une fonction dans le code avec sa validation en conditions réelles.


## Chapitre 5 — Vérifications et évaluation de la solution

### 5.1 Introduction

Ce chapitre présente les parcours examinés et rend compte de leurs résultats. Il distingue trois niveaux : la présence d’une fonction dans le code, la vérification technique de son comportement et l’évaluation de son utilité par les publics. Le premier niveau est documenté par l’inspection du dépôt ; le deuxième par les tests automatisés et le parcours de préinscription réalisé dans un navigateur. Le troisième n’a pas encore été évalué auprès des publics ciblés.

Aucun test avec des apprenants, parents, étudiants ou partenaires n’a été rapporté. Les tests frontend et backend ont réussi le 30 novembre 2026 dans l’environnement local de test. Le parcours de préinscription a également été suivi dans le navigateur jusqu’à la confirmation. Plusieurs autres scénarios fonctionnels restent partiels ou non réalisés, comme le précise le tableau ci-dessous ; aucune conclusion générale sur le fonctionnement en production ou l’utilité auprès des publics n’en est tirée.

### 5.2 Périmètre de l’évaluation

L’évaluation porte sur les parcours essentiels correspondant aux objectifs du mémoire :

- découvrir les informations de présentation de la Daara ;
- comprendre les trois sections et choisir parmi les parcours proposés ;
- envoyer une demande de contact ;
- compléter et relire une préinscription ;
- envoyer une candidature avec des pièces valides ou invalides ;
- consulter et traiter les dossiers dans l’administration, selon les permissions prévues ;
- vérifier l’affichage des pages et formulaires sur ordinateur et téléphone.

L’évaluation ne doit pas prétendre mesurer une amélioration du nombre d’inscriptions, une réduction des abandons ou une satisfaction générale en l’absence de données comparatives et de participants interrogés. Elle peut établir si des scénarios précis sont réalisables dans l’environnement testé et relever les erreurs observées.

### 5.3 Méthode de vérification

Avant chaque scénario, il convient de noter la version du frontend et du backend, l’environnement utilisé, la date, le navigateur et le type d’écran. Les essais doivent utiliser des données fictives. Pour l’administration, employer un compte de démonstration autorisé ; ne pas inclure de véritables dossiers ou coordonnées dans les captures.

Pour chaque scénario, consigner : les étapes suivies, le résultat attendu, le résultat observé, le statut (réussi, échoué ou non exécuté), les anomalies et, si utile, une capture d’écran. Une inspection heuristique de l’interface peut compléter ces scénarios, par exemple en examinant la visibilité des retours, la cohérence des termes et la clarté des erreurs ; elle ne remplace pas les essais avec les publics concernés (Nielsen, 1994). Une fonction ne sera qualifiée de vérifiée qu’après l’exécution du scénario correspondant. Une capture de l’interface seule documente son apparence, pas le traitement du formulaire ni l’enregistrement des données.

### 5.4 Scénarios fonctionnels et résultats observés

| Réf. | Scénario | Résultat attendu | Résultat observé le 30 novembre 2026 |
|---|---|---|---|
| VF-01 | Ouvrir la page d’accueil et suivre les liens vers Programmes, Daara, Mission et Contact. | Les pages s’ouvrent, la navigation reste cohérente et aucune page essentielle n’est introuvable. | Partiel : accueil, Programmes, Daara, Mission, Contact, Inscription, Candidature et connexion admin répondent HTTP 200. Les liens n’ont pas été parcourus par clic et l’affichage n’a pas fait l’objet d’une inspection visuelle. |
| VF-02 | Depuis Programmes, distinguer Coranique, Majaliss et Primaire, puis comparer les deux parcours primaires. | Les intitulés présentent les trois sections et les parcours accéléré et normal sans contradiction. | Partiel avec anomalie relevée dans le code : la page affiche quatre cartes, mais annonce « 4 sections d’études » et « Les 4 Piliers », alors que les deux cartes du Primaire sont des parcours d’une même section. L’écran de choix de préinscription distingue bien les trois sections et les deux parcours du Primaire. La page Programmes reste à harmoniser ; son contenu détaillé n’a pas été vérifié par clic dans le navigateur. |
| VF-03 | Envoyer une demande de contact valide avec des données fictives. | L’interface confirme l’envoi et le backend renvoie une référence ; la demande apparaît dans l’administration si l’environnement est connecté. | Partiel : l’API a répondu HTTP 200 avec une référence fictive. La répétition de la même requête et de la même clé a renvoyé la même référence ; la même clé avec un contenu différent a été refusée en HTTP 409. La confirmation visuelle et l’affichage admin n’ont pas été vérifiés. |
| VF-04 | Envoyer une préinscription complète, relire le récapitulatif et confirmer. | Le récapitulatif correspond à la saisie ; l’envoi aboutit et la confirmation décrit uniquement la suite validée par la Daara. | Parcours réalisé dans le navigateur : le récapitulatif affiche les choix saisis et l’écran de réussite indique un rappel téléphonique sans délai fixe. L’étudiant confirme que les données visibles dans les captures fournies sont fictives. |
| VF-05 | Envoyer une préinscription avec un champ requis manquant ou un consentement absent. | La demande est refusée avec un message compréhensible et aucune soumission incomplète n’est créée. | Partiel : l’API a refusé un consentement faux en HTTP 422 avec une erreur sur le champ `consent`. Le message visible dans le formulaire et l’absence d’enregistrement ont été vérifiés seulement par les validations automatisées, pas dans une session navigateur. |
| VF-06 | Envoyer une candidature avec un PDF valide, puis essayer un format interdit et un fichier trop volumineux. | Le fichier valide est associé au dossier ; les cas interdits sont refusés avec un message adapté. | Scénarios de dépôt via navigateur non réalisés. Les tests automatisés backend ont réussi et couvrent notamment les fichiers acceptés, les formats invalides et les limites de taille. |
| VF-07 | Se connecter avec un compte autorisé et consulter la liste filtrée, la pagination et le détail d’un dossier fictif. | Les dossiers s’affichent selon le filtre ; un compte non autorisé ne peut pas consulter ces données. | Partiel : la page de connexion admin répond HTTP 200 et l’API de liste refuse une requête sans jeton en HTTP 401. Aucune session avec un compte de démonstration n’a été réalisée. |
| VF-08 | Essayer les actions d’administration avec et sans la permission correspondante. | L’action autorisée réussit ; l’action non autorisée est refusée et le refus est traité comme prévu. | Aucun essai manuel réalisé ; les tests automatisés backend des permissions ont réussi. |
| VF-09 | Recharger chaque page essentielle sur téléphone et ordinateur, puis ouvrir le menu mobile. | Le contenu reste lisible, les contrôles restent accessibles et aucun élément essentiel ne déborde de l’écran. | Non réalisé : les pages ont été interrogées sur le serveur local sans contrôle visuel sur différents formats d’écran. |

Les vérifications HTTP ont été réalisées sur le frontend Next.js local et l’API Laravel configurée en environnement `testing`, avec la base dédiée `daara_test_phase6` et des données fictives. Les données créées pour les vérifications HTTP automatisées, leurs notifications en file d’attente et les clés d’idempotence ont été supprimées ; aucun courriel n’a été envoyé. Une soumission créée lors du parcours manuel en navigateur reste dans la base de test en attente de confirmation avant suppression. Aucun participant réel n’a pris part à ces vérifications. Les réponses HTTP documentent le comportement des routes sollicitées, mais ne remplacent pas une manipulation complète des formulaires dans un navigateur ni une évaluation utilisateur.

Le parcours complet a été parcouru dans un navigateur et l’écran final correspond à la suite confirmée : un appel de la Daara sans délai fixe annoncé. Les captures ci-dessous documentent les étapes observées. L’étudiant confirme que les données visibles dans les captures fournies sont fictives et demande leur intégration sans retouche. Toute information officielle supplémentaire (conditions d’admission, pièces, frais et horaires) doit être validée par la Daara avant publication.

#### Captures du parcours de préinscription

Les figures suivantes proviennent de la version locale de démonstration parcourue par l’étudiant. Elles sont reproduites telles qu’il les a fournies. L’étudiant confirme que les données affichées sont fictives. Les captures documentent l’interface ; elles ne constituent pas une preuve d’essai avec des usagers.

![Choix d’une section ou d’un parcours](captures/choix.png)
*Figure 5.1 — Choix de la section ou du parcours. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Saisie des informations d’identité](captures/identites.png)
*Figure 5.2 — Étape d’identité et de coordonnées. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026 ; données déclarées fictives par l’étudiant.*

![Saisie du projet](captures/projets.png)
*Figure 5.3 — Étape du projet et des motivations. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026 ; données déclarées fictives par l’étudiant.*

![Choix des moyens par lesquels le candidat a connu la Daara](captures/parcours.png)
*Figure 5.4 — Question facultative sur la découverte de la Daara. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Information sur les documents à transmettre](captures/documents.png)
*Figure 5.5 — Information indiquant qu’aucune pièce n’est demandée à cette étape. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Récapitulatif de la préinscription](captures/recap.png)
*Figure 5.6 — Récapitulatif avant envoi. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026 ; données déclarées fictives par l’étudiant.*

![Consentement au traitement des données et rappel téléphonique annoncé](captures/consentement.png)
*Figure 5.7 — Consentement et rappel des étapes suivant l’envoi. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Confirmation de la préinscription](captures/valide.png)
*Figure 5.8 — Confirmation de réception et annonce d’un appel sans délai fixe. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

### 5.5 Tests automatisés présents dans le dépôt

Le dépôt contient des tests frontend avec Vitest et Testing Library, ainsi que des tests backend Laravel/PHPUnit. Les tests frontend portent notamment sur le formulaire de candidature, les limites des pièces jointes, la construction de la requête multipart, les messages d’erreur, l’API d’administration et la génération des clés d’idempotence.

Le 30 novembre 2026, la commande npm.cmd test a exécuté Vitest 5.0.5 : trois fichiers de tests ont réussi, pour un total de 30 tests réussis. Ce résultat concerne les tests présents dans le frontend et ne valide pas les parcours réels avec une API et une base déployées.

Les tests backend repérés portent notamment sur les soumissions publiques, l’authentification et les permissions administratives, la consultation et la suppression des dossiers, les statuts, le téléchargement des documents, l’idempotence, les notifications, les migrations et l’environnement. Après le démarrage du service MySQL local, la commande composer qa a réussi le 30 novembre 2026 : PHPUnit a exécuté 119 tests et 817 assertions sans échec ; Pint a réussi et PHPStan a signalé zéro erreur. Ces résultats valident les contrôles automatisés exécutés dans l’environnement local et la base de test dédiée ; ils ne remplacent pas des essais de bout en bout en production.

Ces résultats ne remplacent pas les scénarios manuels de bout en bout ni les retours des publics visés. Avant le dépôt, l’étudiant devra compléter les scénarios fonctionnels du tableau précédent et, si possible, conduire une évaluation exploratoire auprès de personnes représentant les publics concernés.

### 5.6 Évaluation de l’interface auprès des publics

Si le calendrier le permet, une courte évaluation exploratoire peut être conduite avec quelques personnes correspondant aux publics ciblés, par exemple un futur apprenant ou un parent, un étudiant et une personne ayant l’habitude de traiter des demandes. Les participants et le nombre exact devront être indiqués ; il ne faut pas présenter un petit échantillon de convenance comme représentatif de l’ensemble des usagers.

Les tâches proposées peuvent être : trouver la différence entre les parcours du Primaire ; identifier les pièces à préparer ; repérer comment envoyer une préinscription ; trouver comment poser une question ; expliquer ce qui se passe après l’envoi. L’observateur peut noter si la tâche est accomplie, les hésitations, les erreurs, les demandes d’aide et les commentaires spontanés. Il ne faut pas recueillir de données personnelles inutiles ni conserver les réponses sans accord.

Si aucun participant n’est disponible, le mémoire indiquera que l’évaluation utilisateur n’a pas eu lieu et présentera uniquement l’inspection et les vérifications techniques réellement réalisées. Il sera alors impossible de conclure que l’interface est facile à utiliser ou qu’elle a résolu les difficultés pour l’ensemble des publics.

### 5.7 Limites de l’évaluation

Le projet ne dispose pas, à ce stade, de mesures comparatives avant et après sa réalisation, de statistiques validées par la Daara ni de retours formalisés de ses différents publics. Le témoignage de l’étudiant éclaire le besoin à partir de son expérience, mais il ne représente pas une enquête quantitative. Les contenus visibles dans la version de démonstration ne peuvent pas servir de preuve concernant les effectifs, les tarifs, les implantations ou les résultats de l’organisme.

Les essais techniques réalisés dans un environnement local ou de démonstration ne prouvent pas le bon fonctionnement en production. La disponibilité du serveur, la configuration réelle des courriels, les procédures du personnel et la qualité du suivi après préinscription dépendent de conditions qui doivent être documentées séparément. Les limites de temps et l’absence éventuelle de participants doivent apparaître dans la conclusion.

### 5.8 Synthèse du chapitre

Les tests frontend exécutés ont réussi : 30 tests répartis dans trois fichiers. La suite backend a réussi avec 119 tests PHPUnit, 817 assertions, Pint réussi et zéro erreur PHPStan. Les essais HTTP directs ont confirmé la disponibilité des principales pages, la création de demandes fictives de contact et de préinscription, la relecture idempotente et le refus d’un consentement faux. Le formulaire de préinscription a aussi été parcouru dans un navigateur jusqu’à l’écran de confirmation. Les essais responsive, le dépôt de pièces par le formulaire de candidature et une évaluation avec d’autres usagers restent à effectuer avant de conclure sur le fonctionnement global ou l’utilité de la plateforme.

Une évaluation ultérieure pourra porter sur l’accès aux informations, la compréhension des parcours, l’envoi des formulaires et le traitement administratif. Les conclusions du présent travail restent limitées aux cas observés. La conclusion générale répond à la problématique, présente les contributions réalisées, reconnaît les limites du travail et propose des améliorations, notamment la validation des contenus par la Daara et une évaluation future auprès de ses publics.

## Conclusion générale

### Réponse à la problématique

Ce mémoire avait pour objectif de répondre à la question suivante : comment concevoir une identité visuelle et des interfaces web qui valorisent Daara Taysiroul Hassir et facilitent l’accès aux informations, la prise de contact et la préinscription pour ses publics ?

Le travail a abouti à un prototype de plateforme web comprenant une vitrine publique, des pages consacrées aux formations et à la présentation de la Daara, des formulaires de contact et de démarche, ainsi qu’un espace d’administration. La conception associe un logo bilingue, une palette dominée par le vert sombre et l’or, des choix typographiques différenciés et des composants réutilisés dans plusieurs espaces. La navigation et les formulaires visent à orienter le visiteur depuis la découverte de l’organisme jusqu’à l’envoi d’une demande. Le dépôt met également en œuvre un frontend Next.js et React, une API Laravel et une base de données MySQL.

Au regard de la problématique de conception, le projet propose donc une réponse concrète : réunir la présentation de l’organisme et des parcours de demande dans une même plateforme, soutenue par une identité visuelle cohérente. Il offre une base à faire évoluer avec la Daara. Toutefois, les éléments disponibles ne permettent pas d’affirmer que cette plateforme a déjà amélioré l’accès à l’information, réduit les déplacements ou facilité les inscriptions en conditions réelles. Ces effets n’ont pas été mesurés auprès des publics.

### Contributions et portée du projet

Le projet est né de l’initiative personnelle de l’étudiant, ancien talibé de la Daara, à partir de son expérience entre 2010 et 2021. Son témoignage a permis de décrire les démarches auparavant réalisées sur place avec des dossiers papier, ainsi que l’usage du téléphone et de WhatsApp pour obtenir des renseignements ou engager certaines démarches. Les difficultés rapportées — dossiers perdus, réponses tardives, déplacements, frais et temps consacrés aux trajets, difficulté à suivre les échanges et abandons associés — ont motivé la recherche d’un parcours d’information et de préinscription en ligne. Elles restent présentées comme des observations personnelles, sans fréquence ni volume quantifié.

La contribution déclarée couvre l’identité visuelle, les interfaces, le frontend, l’API, le backend et l’espace d’administration. Le mémoire a documenté les choix visibles dans le dépôt et les a distingués des informations officielles qui doivent encore être confirmées par l’établissement. Les données affichées comme exemples ne sont pas retenues comme des faits concernant la Daara.

### Limites du travail

Le projet demeure en cours. Aucun essai auprès de futurs apprenants, de parents, d’étudiants ou de partenaires n’a été rapporté ; seul l’étudiant a parcouru le formulaire de préinscription. Les 30 tests frontend ont réussi. La suite backend a réussi avec 119 tests PHPUnit et 817 assertions ; Pint a réussi et PHPStan n’a signalé aucune erreur. Les captures fournies sont reproduites sans retouche ; l’étudiant confirme que les données qu’elles présentent sont fictives. Ces résultats ne démontrent pas l’efficacité des interfaces auprès des usagers ni le fonctionnement en production.

Les informations officielles sur les conditions d’admission, les frais, les horaires, les coordonnées et les modalités de traitement des demandes restent à valider. Le formulaire de préinscription corrigé a été parcouru dans un navigateur : il présente les sections et parcours confirmés, demande un numéro de téléphone et indique que la Daara appellera pour expliquer la suite, sans délai fixe annoncé. Les captures originales du parcours sont reproduites au chapitre 5, sans retouche, conformément à la confirmation de l’étudiant qu’elles affichent des données fictives.

### Perspectives

La première perspective consiste à faire valider par un responsable de la Daara les textes, les conditions d’admission, les pièces éventuellement demandées, les coordonnées et les modalités d’accueil. Le formulaire de préinscription reprend désormais les trois sections — Coranique, Majaliss et Primaire — et les deux parcours du Primaire, et précise le rappel téléphonique sans délai fixe. Les autres chiffres, tarifs, témoignages et informations de démonstration devront être retirés ou clairement signalés avant toute mise en service.

La deuxième perspective porte sur la poursuite de la vérification de la solution : exécuter les scénarios fonctionnels de bout en bout ; vérifier l’affichage sur téléphone et ordinateur ; puis examiner l’accessibilité, la confidentialité et la protection des pièces. Si le calendrier et les autorisations le permettent, une évaluation exploratoire avec des personnes représentant les publics concernés permettrait de repérer des difficultés de compréhension et d’améliorer les parcours. Les résultats devront préciser le nombre et le profil des participants, la méthode suivie et les limites de l’échantillon.

En conclusion, ce mémoire présente une plateforme conçue pour répondre à un besoin observé et une contribution multidisciplinaire portée par l’étudiant. Sa valeur actuelle tient aux interfaces et aux fonctions présentes dans le dépôt, ainsi qu’à la base de travail qu’elles offrent. La validation des contenus par la Daara, les corrections identifiées et les évaluations futures permettront de déterminer dans quelle mesure cette proposition peut répondre aux besoins de ses publics dans son usage réel.
## Bibliographie et webographie

### Références méthodologiques et normes

- Commission des Données Personnelles du Sénégal (CDP). (2008). *Loi n° 2008-12 du 25 janvier 2008 portant sur la protection des données à caractère personnel*. Textes législatifs officiels de la CDP. https://www.cdp.sn/legislation/textes-legislatifs (consulté le 30 novembre 2026). À mobiliser pour situer le cadre sénégalais ; cette référence ne constitue pas une analyse de conformité du projet.
- International Organization for Standardization (ISO). (2019). *ISO 9241-210:2019 — Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems*. https://www.iso.org/standard/77520.html (consulté le 30 novembre 2026). La page publique de l’ISO présente le résumé de la norme ; vérifier les conditions d’accès au texte intégral avant d’en citer des exigences détaillées.
- Nielsen, J. (1994, révision éditoriale en 2024). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/ (consulté le 30 novembre 2026).
- World Wide Web Consortium (W3C). (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. Recommandation du 5 octobre 2023 ; version courante consultée le 30 novembre 2026. https://www.w3.org/TR/WCAG22/

### Documentation technique officielle

- Laravel. (s. d.). *Laravel 13.x Documentation — Validation*. https://laravel.com/framework/docs/validation/latest (consulté le 30 novembre 2026).
- Laravel. (s. d.). *Laravel 13.x Documentation — File Storage*. https://laravel.com/framework/docs/filesystem (consulté le 30 novembre 2026).
- MySQL. (s. d.). *MySQL 8.4 Reference Manual — START TRANSACTION, COMMIT, and ROLLBACK Statements*. https://dev.mysql.com/doc/refman/8.4/en/commit.html (consulté le 30 novembre 2026).
- Next.js. (s. d.). *Documentation officielle — App Router*. Vercel. https://nextjs.org/docs/app (consulté le 30 novembre 2026).

### Sources propres à l’étude

- Étudiant auteur du projet. (2010–2021 ; témoignage recueilli en 2026). Observations rétrospectives de son expérience de talibé à Daara Taysiroul Hassir. Témoignage personnel non publié ; les difficultés rapportées sont présentées sans fréquence ni volume mesuré.
- Dépôt logiciel du projet Daara Taysiroul Hassir. (version consultée le 30 novembre 2026). Code source et documentation interne conservés dans le répertoire de travail de l’étudiant. Source primaire pour les fonctions visibles dans le dépôt ; ne prouve pas leur déploiement ni leur usage par la Daara.
- DIOP, Cheikhouna (auteur indiqué dans les propriétés du DOCX ; attribution à vérifier sur la page de garde). (2025–2026). *Rapport de certification — Carnet / Grand Livre*. Filière Développement web, ISI Diourbel. Document pédagogique non publié transmis par l’étudiant ; utilisé comme modèle de structure, et non comme guide officiel du mémoire de L3 Infographie et Multimédia.

> Aucun guide officiel distinct de rédaction n’a été retrouvé dans le dépôt, les documents disponibles ou les ressources publiques consultées. En attendant la confirmation de l’encadrant, les références sont présentées selon un format auteur-date uniforme et les pages liminaires suivent l’organisation du rapport pédagogique fourni.
> Les sources web servent à étayer les notions et descriptions générales ; les
> constats sur les fonctions du projet proviennent du dépôt et les faits de
> terrain du témoignage de l’étudiant. Ajouter des références académiques
> complémentaires après validation de l’encadrant, sans citer une source qui
> n’a pas été consultée.




