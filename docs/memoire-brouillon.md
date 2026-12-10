# Brouillon du mémoire — Introduction générale et chapitres 1 à 5

> **Version de travail — 1er décembre 2026.** Ce texte constitue une première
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

- Figure 3.1 — Accueil sur ordinateur : identité, photographie et appels à l’action.
- Figure 3.2 — Accueil en présentation mobile, menu fermé.
- Figure 3.3 — Vue d’ensemble des quatre sections.
- Figure 3.4 — Fenêtre de détail de la Section Coranique.
- Figure 3.5 — Formulaire de candidature et zone de dépôt des pièces.
- Figure 3.6 — Administration : liste de dossiers de démonstration.
- Figure 3.7 — Administration : gestion du statut d’une candidature de démonstration.
- Figure 5.1 — Choix parmi les quatre sections.
- Figure 5.2 — Identité et coordonnées dans le formulaire.
- Figure 5.3 — Saisie du projet et des motivations.
- Figure 5.4 — Découverte de la Daara.
- Figure 5.5 — Information sur les documents à transmettre.
- Figure 5.6 — Récapitulatif avant envoi.
- Figure 5.7 — Consentement et étapes suivant l’envoi.
- Figure 5.8 — Confirmation de réception de la préinscription.

> Les figures 3.1 à 3.7 et 5.1 à 5.8 sont intégrées. La numérotation des pages et la liste définitive des figures seront générées après la mise en page.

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
  - 3.7 Fonctionnement technique de la plateforme
  - 3.8 Adaptation, accessibilité et protection des données
  - 3.9 Analyse des captures des interfaces
  - 3.10 Synthèse du chapitre
- Chapitre 4 — Réalisation graphique et intégration des interfaces
  - 4.1 Introduction
  - 4.2 Outils et intégration de la direction graphique
  - 4.3 Réalisation des pages et des composants visuels
  - 4.4 Parcours de préinscription et retours à l’utilisateur
  - 4.5 Contexte technique : transmission et conservation des demandes
  - 4.6 Adaptation des interfaces et points de contrôle
  - 4.7 Présentation de l’espace d’administration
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
de préinscription de la version actuelle. Cette liste indicative reste à confirmer auprès de la Daara et ne constitue pas une liste officielle de pièces obligatoires.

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
- expliquer comment les choix graphiques et les interactions accompagnent les
  démarches, en situant brièvement leur fonctionnement technique ;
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
interfaces intégrées au site et sont reproduites sans retouche aux chapitres 3 et 5.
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
conception visuelle, l’organisation des contenus et le fonctionnement général.
Le quatrième expose la réalisation graphique, l’intégration des interfaces et
les contributions de l’étudiant. Le cinquième présente les vérifications effectuées, les résultats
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

Selon la précision apportée par l’étudiant le 1er décembre 2026, la Daara comprend **quatre sections distinctes** : la Section Coranique, la Section Majaliss, le Primaire accéléré et le Primaire normal, intitulé « Primaire Classique » sur le site. Le Primaire accéléré dure **trois ans**, tandis que le Primaire normal dure **six ans**. Ces deux sections ont des programmes différents ; le programme accéléré ne doit donc pas être décrit comme une simple reproduction du programme normal sur une période plus courte.

| Section | Durée rapportée | Contenu et informations disponibles |
|---|---|---|
| Section Coranique | Non confirmée | Hifz, Tajwid, récitation, éthique et initiation à la lecture arabe, selon l’étudiant. |
| Section Majaliss | Non confirmée | Fiqh, Aqida, Tafsir, Hadith, langue arabe, Tassawouf et Sira, selon l’étudiant. |
| Primaire accéléré | 3 ans | Programme distinct du Primaire normal ; progression, matières et volumes horaires détaillés à confirmer. |
| Primaire normal / Classique | 6 ans | Programme scolaire général, langue arabe, éducation islamique et Sira, globalement confirmés par l’étudiant ; répartition détaillée à valider. |

Les quatre cartes de la page Programmes correspondent à cette organisation. Les durées et les contenus rapportés ici proviennent des indications de l’étudiant ; les conditions d’admission, la liste officielle des pièces, les frais et les coordonnées de contact restent **non confirmés** tant que leurs détails n’ont pas été fournis et validés. Aucun montant, critère d’âge ou document obligatoire ne doit être déduit des exemples du prototype.

### 1.3 Fonctionnement antérieur des démarches

Selon l’expérience de l’étudiant, les personnes intéressées pouvaient demander
des renseignements ou engager certaines démarches par téléphone et WhatsApp.
Pour s’inscrire, elles devaient se rendre à la Daara et remplir un dossier
papier. L’inscription définitive reste faite sur place dans le parcours visé par
le projet.

Le parcours proposé par le projet permet une préinscription en ligne. Après
l’envoi de la demande, la Daara appelle la personne pour lui expliquer les
étapes suivantes. Les pièces évoquées à titre indicatif, dont la liste officielle reste non confirmée, comprennent une pièce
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
formulaires. Le fonctionnement du backend est présenté brièvement pour expliquer
la transmission et la conservation des demandes. L’analyse détaillée porte sur
la conception graphique et sur les interactions proposées aux publics.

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
communiquées par l’étudiant, quatre sections distinctes. Le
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

Le visiteur arrive sur le site, repère la présentation de la Daara, puis consulte les quatre sections : Coranique, Majaliss, Primaire accéléré et Primaire normal. Il doit pouvoir distinguer les deux sections primaires, dont les programmes diffèrent et dont les durées sont respectivement de trois et six ans. Les conditions d’admission, pièces, frais et coordonnées non documentés restent signalés comme non confirmés ; la structure de l’interface ne suffit pas à établir leur caractère officiel.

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
| EF-02 | Présenter les quatre sections et distinguer les programmes primaires. | Essentielle | Quatre cartes de formation ; Primaire accéléré de trois ans et Primaire normal de six ans. Les programmes détaillés et conditions d’admission restent à valider. |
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
- les pièces évoquées à titre indicatif comprennent une pièce d’identité, un diplôme ou relevé de notes et une attestation coranique facultative ; leur liste officielle reste non confirmée ;
- le formulaire de préinscription ne demande pas le téléversement de ces pièces ;
- les frais varient selon le parcours, mais leurs montants officiels ne sont pas disponibles dans les informations recueillies.

Avant de présenter ces règles comme procédure officielle, il reste à confirmer auprès d’un responsable : le nom et les coordonnées à publier, les conditions d’admission de chaque parcours, les montants et la périodicité des frais, les documents exacts, le canal et le délai de rappel, les modalités d’accueil, la personne responsable du traitement des dossiers ainsi que les mentions d’information sur les données personnelles. Les prix de démonstration mentionnés ailleurs dans le mémoire ne peuvent répondre à ces questions.

### 2.8 Synthèse des besoins et traçabilité

L’analyse fait ressortir trois besoins structurants : comprendre l’offre de formation avant de choisir, accéder aux informations pratiques avant tout déplacement et envoyer une première demande dont la suite est clairement expliquée. Pour les publics déjà inscrits, le site doit également donner accès aux informations de parcours et au calendrier lorsque ces contenus sont disponibles. Pour les partenaires, il doit présenter l’organisme, sa mission et ses formations à l’aide de contenus validés. Enfin, l’administration doit permettre aux personnes autorisées de retrouver et traiter les demandes selon une procédure à confirmer.

La traçabilité peut être organisée ainsi : chaque exigence fonctionnelle est reliée à une page ou à un formulaire, puis à un scénario de vérification ; chaque exigence visuelle est reliée à une capture d’écran et à un critère d’observation. Les vérifications porteront sur les parcours de consultation, de préinscription et de contact, ainsi que sur les écrans d’administration utiles à la contribution de l’étudiant. Les captures illustreront l’interface livrée et ne constitueront pas, à elles seules, une preuve d’efficacité auprès des usagers.

Le chapitre suivant présentera la conception de la solution : organisation de l’information, identité visuelle, interfaces et architecture générale. Il expliquera comment les besoins spécifiés ici ont été traduits dans le projet, en distinguant les choix réalisés des points encore à valider.
## Chapitre 3 — Conception de la solution

### 3.1 Introduction

Ce chapitre explique comment les besoins précédemment définis se traduisent dans l’organisation de l’information, l’identité visuelle, les interfaces et l’architecture de la plateforme. L’analyse s’appuie sur les composants, les feuilles de style, les pages et les ressources visibles dans le dépôt. L’étudiant indique avoir conçu personnellement l’identité visuelle et les interfaces. Il précise ne pas avoir produit de maquettes séparées dans Figma ou Illustrator : les écrans ont été conçus directement lors de la réalisation du site. Les captures intégrées aux chapitres 3 et 5 montrent les interfaces réalisées, et non des maquettes préparatoires.

La description ci-dessous distingue les choix visibles dans le code des intentions que l’étudiant devra confirmer. Elle concerne la version du dépôt examinée et ne prouve pas, à elle seule, que le site a été déployé ou adopté par la Daara.

### 3.2 Principes et démarche de conception

La conception vise à rendre les formations repérables, donner au site une identité reconnaissable, proposer des parcours de contact et de préinscription compréhensibles, et maintenir une cohérence entre pages publiques, formulaires et administration.

En l’absence de documents préparatoires, la démarche peut être reconstituée à partir des besoins et de la version réalisée : identifier les publics et leurs attentes ; organiser les contenus ; déterminer les parcours de navigation ; appliquer une direction graphique ; intégrer les interfaces et leurs interactions. Cette reconstitution ne signifie pas que chaque étape a été formalisée par un document au moment du développement. Le mémoire s’appuie sur les écrans réalisés, le code et les explications de l’étudiant. Cette orientation rejoint le principe d’une conception centrée sur les personnes et leur contexte d’usage décrit par ISO 9241-210, sans permettre de revendiquer une conformité formelle à cette norme (ISO, 2019).

### 3.3 Organisation de l’information et navigation

Le site public regroupe les contenus en rubriques : accueil, programmes, mission, présentation de la Daara, bibliothèque, vie associative, actualités et contact. La page d’accueil oriente le visiteur vers les formations et les démarches. Le pied de page reprend des liens vers les rubriques et des informations pratiques. La navigation comprend un lien vers la candidature et un menu adapté aux petits écrans.

La préinscription et la candidature possèdent des pages dédiées et leur propre en-tête. L’espace d’administration est séparé de la navigation publique ; il propose une barre latérale sur grand écran et une barre supérieure sur écran mobile. Cette séparation distingue les tâches des visiteurs de celles du personnel habilité.

La hiérarchie des contenus doit mettre en avant les informations nécessaires au choix d’une formation : description des sections et parcours, conditions d’admission, documents, modalités de contact et étapes de préinscription. Les informations non confirmées, notamment les tarifs, horaires et coordonnées, doivent être validées ou rester explicitement signalées comme données de démonstration.

La page Programmes présente quatre cartes, conformément à la précision de l’étudiant : il s’agit de quatre sections distinctes. Les intitulés « 4 sections d’études » et « Les 4 Piliers » ne constituent donc pas une anomalie de dénombrement. L’information doit surtout permettre de distinguer le Primaire accéléré de trois ans du Primaire normal de six ans, sans assimiler leurs programmes. La capture actualisée du choix de préinscription présente également les quatre sections, les durées de trois et six ans et la distinction entre les programmes primaires (figure 5.1).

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

#### 3.4.1 Hiérarchie typographique et lecture

Dans les captures du formulaire, les grands titres donnent le thème de l’écran, les libellés identifient les champs et les textes d’aide expliquent les renseignements attendus. Les différences de taille, de graisse et de couleur structurent ces niveaux. Certains mots des titres sont composés en italique et en doré ; cette variation crée un accent dans le titre sans constituer une commande.

Le texte d’interface doit conserver une place suffisante face à cette dimension décorative. Les indications telles que le caractère facultatif d’une question, les consignes sur les documents ou la suite de la préinscription conditionnent la compréhension de la démarche. Leur lisibilité compte autant que celle du titre. L’examen porte donc sur la relation entre identité graphique et contenu utile à la tâche, sans attribuer aux couleurs une signification symbolique que l’étudiant n’a pas explicitée.

#### 3.4.2 Composition, espaces et continuité visuelle

Les captures montrent des contenus centrés, des champs alignés et des espaces séparant les étapes de lecture. L’identité et les coordonnées sont réparties en groupes ; le récapitulatif reprend ces informations dans des blocs distincts. Les bordures et les variations de fond délimitent les zones sans introduire une nouvelle page pour chaque information.

Les espaces libres contribuent à distinguer les groupes, mais leur quantité doit être rapportée au contexte d’usage. L’étape consacrée aux documents contient peu de texte et laisse une large surface vide dans la capture sur ordinateur. Cette observation invite à examiner la densité de l’écran et l’utilité de cette étape, sans conclure qu’elle provoque une difficulté chez les usagers.

L’identité est reprise dans les pages publiques, les formulaires autonomes et l’administration. Les styles ne sont toutefois pas entièrement centralisés : le site public utilise principalement une feuille globale, tandis que les formulaires et l’administration ont leurs propres modules de styles. Le mémoire peut décrire la continuité de la direction graphique et préciser les variations propres à chaque espace.

### 3.5 Conception des interfaces publiques

#### 3.5.1 Page d’accueil

La page d’accueil combine une introduction avec des appels à l’action, une présentation de l’identité, des accès aux formations et des liens vers d’autres rubriques. Les titres, textes courts, cartes et éléments graphiques doivent permettre au visiteur de comprendre l’objet du site et de se diriger vers une formation ou une démarche. L’ordre de ces contenus joue un rôle de guidage : présenter d’abord l’organisme et sa proposition, puis donner accès aux programmes et aux démarches. Cette logique est à confronter aux priorités des futurs apprenants, des parents, des étudiants et des partenaires, qui n’ont pas encore été consultés dans le cadre d’une évaluation.

La version actuelle contient aussi des chiffres, dates, annonces et affirmations institutionnelles de démonstration. La bannière générale avertit le visiteur, mais ne remplace pas la validation des contenus ni le retrait des éléments qui pourraient être pris pour des faits réels. Les captures intégrées au mémoire rendent leur statut démonstratif évident ou évitent ces contenus.

#### 3.5.2 Page des programmes

La page Programmes présente quatre cartes, une rangée de filtres et des fenêtres de détail. Les filtres permettent de réduire l’affichage par catégorie, tandis que chaque carte ouvre une fenêtre contenant davantage d’informations et un lien vers la préinscription. Ce choix donne accès aux détails sans obliger le visiteur à changer de page. Les cartes hiérarchisent le contenu entre un titre, une description courte, des étiquettes thématiques et une action. Cette organisation rend la comparaison possible sur le plan visuel, mais son efficacité et la compréhension des catégories doivent être vérifiées avec des usagers.

La structure reflète quatre sections distinctes. Les deux sections primaires doivent disposer de descriptions propres, avec leurs durées respectives de trois et six ans. La liste détaillée de leurs matières, leurs progressions et leurs conditions d’accès restent à valider auprès de la Daara. La présentation visuelle doit permettre de comparer les informations connues et de repérer celles qui restent non confirmées.

#### 3.5.3 Formulaires

Le formulaire de préinscription se trouve sur une page dédiée, avec une présentation de marque et une progression par étapes. Le parcours comprend le choix d’une démarche, la saisie des renseignements, des sélections complémentaires et une étape de relecture avant soumission. Les pièces prévues sont indiquées comme à transmettre plus tard ; elles ne sont pas téléversées avec la préinscription.

Les captures du chapitre 5 permettent de décrire le parcours observé plus précisément : choix d’une section ou d’un parcours ; saisie de l’identité et des coordonnées ; description du projet ou de la demande ; question facultative sur la manière dont la personne a connu la Daara ; information sur les pièces ; récapitulatif, consentement et envoi ; puis confirmation. Cette séquence répartit la saisie et rend possible une relecture avant soumission. Elle ne permet pas, à elle seule, de conclure que les champs sont compris ou que le parcours est simple pour les différents publics : cette appréciation exigerait des essais avec des personnes concernées.

La candidature possède un formulaire distinct et permet le dépôt de documents dans la version observée. Ces parcours doivent être différenciés dans le mémoire : la préinscription constitue une première manifestation d’intérêt suivie d’un appel de la Daara ; la candidature recueille les informations et pièces prévues par l’application. L’usage institutionnel de ce second parcours reste à confirmer.

Le formulaire de contact est organisé en étapes et comporte des retours visuels. Les libellés, champs obligatoires, messages de validation et d’erreur doivent guider la saisie. Les informations demandées doivent être limitées aux besoins de la démarche et accompagnées d’une explication sur leur utilisation. Dans les deux formulaires, les états de progression, de chargement, de réussite et d’échec forment une partie intégrante de l’interface : ils informent la personne de ce que l’application attend ou de ce qu’elle a reçu. Il reste à vérifier manuellement que ces retours sont visibles, compréhensibles et associés aux champs concernés dans les cas d’erreur.

### 3.6 Interfaces d’administration

L’espace d’administration reprend la marque et la palette générale tout en proposant une structure distincte du site public. La barre latérale donne accès aux dossiers et aux informations du compte ; une version mobile simplifie cette présentation. Les écrans de dossier permettent aux comptes autorisés de consulter les demandes et d’accéder aux actions disponibles dans l’application.

Les captures de cet espace devront être réalisées avec des données fictives, sans renseignements personnels réels. Le mémoire décrira les actions visibles dans la version remise, sans attribuer au personnel des procédures non confirmées. Les rôles, statuts de dossier, historiques et règles de conservation sont à vérifier dans le code et auprès de la Daara.

### 3.7 Fonctionnement technique de la plateforme

La plateforme comporte une interface visible, réalisée avec Next.js et React, et une partie serveur, développée avec Laravel, qui utilise MySQL pour conserver les demandes. L’API assure la communication entre ces deux parties. Pour le visiteur, ce fonctionnement se traduit par une suite simple : renseigner le formulaire, relire les informations, envoyer la demande et recevoir un message indiquant le résultat.

Le serveur vérifie les données reçues et les enregistre lorsqu’elles sont acceptées. L’espace d’administration permet ensuite aux personnes autorisées de consulter les demandes. Cette organisation constitue le support technique des interfaces étudiées dans ce mémoire. L’analyse porte principalement sur la manière dont les écrans expliquent les actions et leurs conséquences.

La confirmation de préinscription informe de la réception de la demande ; elle ne vaut pas admission définitive. Le rappel téléphonique demeure une intervention humaine de la Daara. Cette distinction est essentielle dans la rédaction des messages, afin que l’interface n’annonce pas une décision ou un délai que l’application ne peut garantir.

### 3.8 Adaptation, accessibilité et protection des données

Le code comporte des règles d’adaptation aux écrans, notamment pour la navigation, les formulaires et l’administration. Plusieurs composants utilisent des textes alternatifs, des libellés de formulaire et des attributs de contrôle du menu. Ces choix ne remplacent pas un audit d’accessibilité : les contrastes, parcours clavier, erreurs de formulaire, agrandissement du texte et usage sur téléphone restent à vérifier. Les critères WCAG 2.2 peuvent servir de référence pour cette vérification, sans que le présent mémoire affirme une conformité du site (W3C, 2023).

Les formulaires recueillent des données personnelles et certains parcours acceptent des documents. Les captures ne doivent pas exposer de dossiers réels. La conception doit limiter les données collectées aux besoins de la procédure et expliquer leur finalité. Les mentions de confidentialité, la durée de conservation et les responsabilités de traitement doivent être confirmées avant une mise en service. Le mémoire peut décrire les mécanismes visibles dans l’architecture et le code, mais ne doit pas conclure à une conformité juridique sans vérification spécifique.

### 3.9 Analyse des captures des interfaces

Les sept captures suivantes ont été examinées et nommées selon leur contenu. Elles sont reproduites sans retouche. Les données de démonstration sont déclarées fictives par l’étudiant. Les huit captures du parcours de préinscription sont conservées au chapitre 5. L’image d’accueil présente dans le dossier sous deux noms est identique ; elle n’est insérée qu’une seule fois.

![Accueil sur ordinateur : identité, photographie et appels à l’action.](captures/accueil.png)

*Figure 3.1 — Accueil sur ordinateur : identité, photographie et appels à l’action. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

Le texte occupe la partie gauche tandis que la photographie occupe la droite. Le dégradé sombre relie les deux zones et laisse ressortir les titres dorés et les boutons. Les liens de navigation superposés à la photographie demandent un contrôle de contraste.

![Accueil en présentation mobile, menu fermé.](captures/accueil-mobile.png)

*Figure 3.2 — Accueil en présentation mobile, menu fermé. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

La disposition verticale place les actions avant la photographie. Le logo et le bouton de menu restent visibles. L’encoche du cadre de téléphone masque une partie du bandeau de démonstration : cette image illustre la composition, mais ne permet pas de lire intégralement cet avertissement.

![Vue d’ensemble des quatre sections.](captures/programmes.png)

*Figure 3.3 — Vue d’ensemble des quatre sections. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

Les quatre cartes partagent une structure graphique commune, ce qui soutient leur comparaison. Leur présentation correspond à la clarification de l’étudiant. Les filtres ne sont pas visibles dans ce cadrage.

![Fenêtre de détail de la Section Coranique.](captures/programme-coranique-detail.png)

*Figure 3.4 — Fenêtre de détail de la Section Coranique. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

Le panneau développe les informations d’une section et propose une action d’inscription. Cette capture montre le passage de la synthèse au détail ; elle ne valide pas la navigation au clavier ni les autres programmes.

![Formulaire de candidature et zone de dépôt des pièces.](captures/candidature.png)

*Figure 3.5 — Formulaire de candidature et zone de dépôt des pièces. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

La vue rassemble les champs, la zone de documents, le consentement et l’action finale. Les textes sont petits dans ce cadrage : leur lisibilité devra être contrôlée dans le PDF final. La présence d’une zone de dépôt ne confirme pas une liste officielle de pièces obligatoires.

![Administration : liste de dossiers de démonstration.](captures/admin-liste.png)

*Figure 3.6 — Administration : liste de dossiers de démonstration. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

La liste fait apparaître une référence, un statut et une action de consultation. Les commandes de filtre et de pagination sont visibles ; aucun changement de filtre ni passage à une autre page n’est attesté par cette image.

![Administration : gestion du statut d’une candidature de démonstration.](captures/admin-detail.png)

*Figure 3.7 — Administration : gestion du statut d’une candidature de démonstration. Source : capture fournie par l’étudiant, version de démonstration, analysée le 1er décembre 2026.*

L’écran présente un choix de statut, une note facultative et un bouton d’enregistrement. Il documente la disposition de ces contrôles, sans prouver l’exécution d’une modification ni exposer l’ensemble du dossier.

### 3.10 Synthèse du chapitre

La solution associe une vitrine publique, des formulaires et un espace d’administration autour d’une identité visuelle dominée par le vert sombre et l’or, d’un logo bilingue et de typographies différenciées. Les pages orientent les visiteurs vers les formations, le contact et la préinscription. Les formulaires distinguent la préinscription de la candidature et proposent une saisie organisée en étapes.

L’examen révèle également des points à corriger ou à documenter avant la version finale : la cohérence de la présentation des quatre sections, la validation des contenus institutionnels et pratiques, la cohérence des avertissements de démonstration, ainsi que la vérification de l’accessibilité et de la confidentialité. Le chapitre suivant présente l’intégration de ces choix dans les écrans, les composants visuels et les interactions du formulaire.

## Chapitre 4 — Réalisation graphique et intégration des interfaces

### 4.1 Introduction

Ce chapitre présente le passage des choix de conception aux écrans réalisés. Il examine la mise en place de l’identité visuelle, l’organisation des composants, le déroulement des formulaires et les messages adressés au visiteur. Les observations reposent sur les interfaces fournies par l’étudiant et sur leur implémentation dans le dépôt.

La contribution en Infographie et Multimédia apparaît dans l’articulation entre présentation graphique et interaction : donner une place aux informations, différencier les actions, organiser la lecture et rendre les étapes d’une démarche compréhensibles. Les fonctions serveur sont présentées brièvement pour expliquer ce qui se passe après l’envoi d’un formulaire.

### 4.2 Outils et intégration de la direction graphique

Le frontend utilise Next.js, React et TypeScript. Les styles CSS définissent les couleurs, les polices, les espacements, les dispositions et les états visuels des éléments. Ces outils ont servi à concevoir et intégrer les interfaces directement dans le site. Aucune maquette préparatoire distincte dans Figma ou Illustrator n’a été produite, selon l’étudiant.

Le logo SVG, la palette verte et dorée ainsi que les textes en français et en arabe sont repris dans plusieurs espaces. Jost est employée pour les textes d’interface, Cormorant Garamond pour des titres et Amiri pour certains contenus arabes. L’intégration associe ainsi une identité reconnaissable à une différenciation des niveaux de lecture. La présence de l’arabe dans l’identité et dans certains contenus ne suffit toutefois pas à qualifier l’ensemble du site d’interface bilingue.

La navigation, le pied de page et plusieurs éléments visuels sont réutilisés. Une modification d’un composant partagé peut donc se retrouver dans plusieurs pages. Les formulaires et l’administration possèdent aussi des styles spécifiques, afin d’adapter la présentation à leurs tâches. Cette organisation demande une attention particulière à la continuité graphique : l’espacement, l’apparence des boutons et la hiérarchie des textes doivent rester cohérents lorsque le visiteur passe d’une rubrique à une démarche.

### 4.3 Réalisation des pages et des composants visuels

#### 4.3.1 Accueil et repères de navigation

L’accueil réunit une introduction, des appels à l’action et des blocs de présentation des formations et de la Daara. La navigation commune donne accès aux rubriques, tandis que le pied de page rassemble des liens et des informations pratiques. Ces éléments constituent des repères récurrents dans la consultation du site.

La hiérarchie visuelle associe des titres de grande taille, des textes de présentation et des éléments plus compacts pour les actions. Le visiteur peut ainsi identifier plusieurs niveaux d’information. Cette organisation exprime une intention de guidage ; sa compréhension par les publics ciblés n’a pas été mesurée.

Les pages de préinscription et de candidature utilisent un en-tête propre au parcours. Le logo maintient le lien avec l’identité générale. Dans la préinscription, le lien « Déposer une candidature » renvoie à une démarche distincte. La coexistence de ces deux termes mérite une explication visible : une personne qui souhaite seulement commencer une inscription doit pouvoir comprendre quel formulaire utiliser. Leur distinction fonctionnelle ne garantit pas que leur intitulé soit immédiatement compris.

#### 4.3.2 Cartes de programmes et consultation des détails

La page Programmes propose quatre cartes et des filtres de catégorie. Chaque carte articule un titre, une description, des étiquettes et une action. L’ouverture d’une fenêtre de détail permet de consulter davantage d’informations et d’accéder à la préinscription.

Ce dispositif présente une vue d’ensemble avant le détail. Il limite la quantité de texte affichée simultanément, mais ajoute une interaction : il faut ouvrir puis fermer une fenêtre pour revenir à la comparaison. La visibilité du bouton de fermeture, le retour au contexte de lecture et l’utilisation au clavier constituent donc des points à vérifier.

Les quatre cartes correspondent à la Section Coranique, à la Section Majaliss, au Primaire accéléré et au Primaire normal. La confirmation de quatre sections rend cohérents le compteur et le titre de cette page. Les deux programmes primaires doivent être différenciés dans leur contenu, en plus de l’affichage des durées de trois et six ans. La capture du détail coranique documente l’état ouvert de la fenêtre ; elle ne démontre pas à elle seule le bon fonctionnement de tous ses contrôles.

#### 4.3.3 Boutons, champs et repères visuels

Les captures de préinscription montrent une différenciation entre le bouton principal doré et le bouton de retour plus discret. Cette différence de traitement met en évidence la poursuite du parcours, tout en conservant une possibilité de revenir à l’étape précédente. Les libellés changent selon l’action : passer à l’étape suivante, vérifier le dossier ou envoyer la préinscription.

Les champs sont regroupés sous un titre d’étape, avec des libellés placés au-dessus des zones de saisie. Les espacements séparent les groupes d’informations. Les cartes de choix et les cases sélectionnées utilisent une bordure, une couleur ou une marque pour rendre leur état visible. Ces traitements donnent une cohérence au formulaire ; leur lisibilité sur téléphone, avec un fort agrandissement ou avec des technologies d’assistance reste à examiner.

### 4.4 Parcours de préinscription et retours à l’utilisateur

#### 4.4.1 Choisir une section

Le premier écran présente quatre sections : Coranique, Majaliss, Primaire accéléré et Primaire Classique (normal). Les libellés ont été harmonisés avec la précision apportée par l’étudiant, et les durées des sections primaires sont de trois et six ans. La capture actualisée de la figure 5.1 montre cette organisation : chaque carte porte une étiquette de section, les deux cartes primaires indiquent leur durée et leur description précise que leurs programmes sont distincts.

Ce premier choix donne un contexte à la demande. La suite du formulaire doit conserver ce choix et le rappeler avant l’envoi, afin que la personne puisse vérifier à quelle offre sa préinscription se rapporte. La figure 5.1 illustre l’écran de sélection et la figure 5.6 montre le parcours retenu dans le récapitulatif.

#### 4.4.2 Répartir la saisie en étapes

Après le choix initial, le formulaire affiche une progression en cinq étapes : identité, projet, découverte de la Daara, information sur les documents, puis vérification du dossier. Le découpage présente successivement les informations demandées. Le titre de chaque écran et l’indicateur de progression servent de repères dans cette séquence.

L’étape d’identité rassemble les coordonnées ; celle du projet propose un niveau d’étude et un message libre. La question sur la manière dont la personne a connu la Daara est facultative. Son titre « Vos parcours », visible dans la capture, décrit imparfaitement la question affichée : un intitulé plus précis pourrait mieux annoncer le contenu de cette étape. Il s’agit d’un point d’amélioration relevé à la lecture de l’interface, sans essai utilisateur associé.

L’écran consacré aux documents indique qu’aucune pièce n’est demandée à ce stade et que la Daara précisera les besoins éventuels. Cette information évite de laisser croire que le formulaire attend un téléversement. La pertinence de consacrer une étape entière à cette seule consigne pourrait cependant être examinée : elle rend l’information visible, mais ajoute une transition au parcours.

#### 4.4.3 Relire et corriger avant l’envoi

Le récapitulatif regroupe les informations en blocs : identité et coordonnées, projet, parcours choisi et consignes sur les documents. Des commandes de modification sont présentes. Cette composition permet de retrouver une catégorie d’information sans relire tout le formulaire dans son ordre de saisie.

La capture montre toutefois que le texte libre de motivation est résumé par la mention « Renseignées ». L’écran confirme donc la présence d’un message, mais ne permet pas d’en relire le contenu directement. Pour offrir une relecture complète, une évolution pourrait afficher ce texte ou proposer un accès explicite à sa consultation. Les commandes de modification visibles n’ont pas fait l’objet d’un scénario manuel spécifique consigné.

La zone de consentement précède le bouton final. Une explication indique ensuite que la Daara appellera pour communiquer les étapes suivantes, sans annoncer de délai précis. Cette position rapproche l’engagement de la personne et l’explication de la suite de la démarche.

#### 4.4.4 Confirmer la réception sans annoncer une admission

L’écran de réussite associe une marque de validation au titre « Préinscription reçue ! » et à un texte annonçant un appel téléphonique. Il indique que la première démarche est terminée et décrit la suite attendue. La confirmation observée porte sur la préinscription ; elle ne signifie pas que la personne est définitivement inscrite.

La version initiale promettait un contact WhatsApp sous 48 à 72 heures et proposait des offres non confirmées. La correction a porté sur les choix de formation, le numéro de téléphone demandé et le message de confirmation. Cette évolution illustre le lien entre rédaction et conception d’interface : le texte d’un bouton ou d’un message détermine ce que l’utilisateur comprend de l’action accomplie.

Le parcours jusqu’à la confirmation a été effectué par l’étudiant et documenté par huit captures, reproduites au chapitre 5 sans retouche. L’étudiant confirme le caractère fictif des données utilisées. Ce parcours apporte une observation de fonctionnement, sans constituer une évaluation auprès des publics ciblés.

### 4.5 Contexte technique : transmission et conservation des demandes

Lorsque la personne envoie un formulaire, l’interface transmet les informations à l’API Laravel. Le serveur vérifie les données, enregistre les demandes acceptées dans MySQL et renvoie une réponse que l’interface traduit en confirmation ou en message d’erreur. Ces fonctions soutiennent les démarches présentées dans les écrans.

Le formulaire de candidature permet également de transmettre des pièces, contrairement à la préinscription. Les documents sont destinés à une consultation par des personnes autorisées dans l’espace de gestion. Les conditions d’utilisation de ce parcours doivent encore être confirmées par la Daara.

Le traitement informatique et le rappel téléphonique correspondent à deux étapes distinctes du service. La réception d’une demande par l’application ne prouve pas qu’un membre de l’équipe a déjà pris contact. L’interface doit conserver cette distinction dans ses messages. Les résultats des vérifications techniques sont exposés au chapitre 5.

### 4.6 Adaptation des interfaces et points de contrôle

Le projet comporte des règles de mise en page pour différentes tailles d’écran. Leur objectif est de réorganiser les contenus, les contrôles et la navigation lorsque l’espace disponible change. Les captures fournies documentent l’accueil sur ordinateur et dans un cadre de téléphone. Sur mobile, le texte et les actions précèdent la photographie ; le bouton du menu est visible, mais le menu est fermé. Cet état ne suffit pas à valider la navigation mobile ni l’ensemble des pages.

L’examen des interfaces doit porter sur des éléments concrets : longueur des titres, lisibilité des libellés, place des boutons, défilement nécessaire pour atteindre la fin du formulaire et visibilité des messages. Une composition équilibrée sur grand écran peut demander une autre répartition sur un écran étroit. Les champs présentés côte à côte doivent notamment conserver un ordre de lecture compréhensible après réorganisation.

Le code comporte des libellés et des indications accessibles pour plusieurs contrôles, notamment la sélection du parcours et la progression du formulaire. La navigation au clavier, la perception du focus, l’affichage des erreurs et le comportement avec un lecteur d’écran restent à vérifier. Ces points prolongent l’analyse graphique, car ils concernent l’accès aux informations et aux actions.

### 4.7 Présentation de l’espace d’administration

L’espace de gestion comprend une page de connexion, une liste de dossiers et une page de détail. La liste permet de filtrer les demandes par type, de parcourir plusieurs pages de résultats et d’ouvrir un dossier. Sa fonction visuelle principale est de rendre des demandes repérables, puis de présenter leurs informations dans un espace de consultation.

La palette et la marque maintiennent une continuité avec le site public, tandis que la structure de navigation répond aux tâches du personnel. L’analyse de cet espace porte sur la hiérarchie des informations, la compréhension des libellés et l’identification des actions disponibles. Les droits d’accès sont pris en charge par l’application, mais leur détail technique ne constitue pas l’objet principal de ce mémoire.

Les captures fournies montrent la liste des dossiers et l’écran de gestion du statut d’une candidature de démonstration. Elles permettent d’analyser la disposition des informations et la visibilité des commandes. Elles ne prouvent ni le fonctionnement des filtres et de la pagination, ni la sauvegarde d’un changement de statut, ni l’usage quotidien de cet espace par le personnel de la Daara.

### 4.8 Synthèse des réalisations et limites

La réalisation associe une identité visuelle commune, des composants partagés, des pages d’information et des formulaires organisés en étapes. La contribution en Infographie et Multimédia porte sur la composition des écrans, la hiérarchie typographique, l’usage des couleurs, les repères de navigation et la rédaction des messages qui accompagnent les démarches.

Le formulaire de préinscription a été corrigé et parcouru jusqu’à la confirmation. L’examen met aussi en évidence des améliorations possibles : vérifier la cohérence des intitulés entre les pages et les captures, préciser certains titres d’étape, rendre la relecture du message libre plus complète et clarifier la différence entre candidature et préinscription.

La qualité de ces interfaces reste à confronter aux usages réels. Le chapitre suivant présente les vérifications disponibles et les limites de l’évaluation, notamment l’absence d’essais auprès des publics ciblés et de contrôle manuel complet sur plusieurs formats d’écran.

## Chapitre 5 — Vérifications et évaluation de la solution

### 5.1 Introduction

Ce chapitre présente les parcours examinés et rend compte de leurs résultats. Il distingue trois niveaux : la présence d’une fonction dans le code, la vérification technique de son comportement et l’évaluation de son utilité par les publics. Le premier niveau est documenté par l’inspection du dépôt ; le deuxième par les tests automatisés et le parcours de préinscription réalisé dans un navigateur. Le troisième n’a pas encore été évalué auprès des publics ciblés.

Aucun test avec des apprenants, parents, étudiants ou partenaires n’a été rapporté. Les tests frontend et backend ont réussi le 30 novembre 2026 dans l’environnement local de test. Le parcours de préinscription a également été suivi dans le navigateur jusqu’à la confirmation. Plusieurs autres scénarios fonctionnels restent partiels ou non réalisés, comme le précise le tableau ci-dessous ; aucune conclusion générale sur le fonctionnement en production ou l’utilité auprès des publics n’en est tirée.

### 5.2 Périmètre de l’évaluation

L’évaluation porte sur les parcours essentiels correspondant aux objectifs du mémoire :

- découvrir les informations de présentation de la Daara ;
- comprendre les quatre sections et choisir celle qui correspond à sa demande ;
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
| VF-01 | Ouvrir la page d’accueil et suivre les liens vers Programmes, Daara, Mission et Contact. | Les pages s’ouvrent, la navigation reste cohérente et aucune page essentielle n’est introuvable. | Partiel : accueil, Programmes, Daara, Mission, Contact, Inscription, Candidature et connexion admin répondent HTTP 200. Les captures de l’accueil et de Programmes ont été examinées visuellement ; le parcours complet des liens par clic reste à vérifier. |
| VF-02 | Depuis Programmes, distinguer les quatre sections et comparer les deux sections primaires. | Quatre sections distinctes ; Primaire accéléré de trois ans et Primaire normal de six ans, avec des programmes différents. | Partiel : les captures montrent les quatre cartes et le détail ouvert de la Section Coranique. La capture actualisée du choix de préinscription, examinée le 1er décembre 2026, montre les quatre sections et les durées de trois et six ans. La fermeture de la fenêtre, les filtres et les autres détails restent à vérifier. |
| VF-03 | Envoyer une demande de contact valide avec des données fictives. | L’interface confirme l’envoi et le backend renvoie une référence ; la demande apparaît dans l’administration si l’environnement est connecté. | Partiel : l’API a répondu HTTP 200 avec une référence fictive. La répétition de la même requête et de la même clé a renvoyé la même référence ; la même clé avec un contenu différent a été refusée en HTTP 409. La confirmation visuelle et l’affichage admin n’ont pas été vérifiés. |
| VF-04 | Envoyer une préinscription complète, relire le récapitulatif et confirmer. | Le récapitulatif correspond à la saisie ; l’envoi aboutit et la confirmation décrit uniquement la suite validée par la Daara. | Parcours réalisé dans le navigateur : le récapitulatif affiche les choix saisis et l’écran de réussite indique un rappel téléphonique sans délai fixe. L’étudiant confirme que les données visibles dans les captures fournies sont fictives. |
| VF-05 | Envoyer une préinscription avec un champ requis manquant ou un consentement absent. | La demande est refusée avec un message compréhensible et aucune soumission incomplète n’est créée. | Partiel : l’API a refusé un consentement faux en HTTP 422 avec une erreur sur le champ `consent`. Le message visible dans le formulaire et l’absence d’enregistrement ont été vérifiés seulement par les validations automatisées, pas dans une session navigateur. |
| VF-06 | Envoyer une candidature avec un PDF valide, puis essayer un format interdit et un fichier trop volumineux. | Le fichier valide est associé au dossier ; les cas interdits sont refusés avec un message adapté. | Scénarios de dépôt via navigateur non réalisés. Les tests automatisés backend ont réussi et couvrent notamment les fichiers acceptés, les formats invalides et les limites de taille. |
| VF-07 | Se connecter avec un compte autorisé et consulter la liste filtrée, la pagination et le détail d’un dossier fictif. | Les dossiers s’affichent selon le filtre ; un compte non autorisé ne peut pas consulter ces données. | Partiel : la page de connexion admin répond HTTP 200 et l’API de liste refuse une requête sans jeton en HTTP 401. Les captures fournies montrent une liste et un écran de gestion du statut d’un dossier fictif. Les changements de filtre, la pagination et l’enregistrement d’un statut ne sont pas démontrés par ces images. |
| VF-08 | Essayer les actions d’administration avec et sans la permission correspondante. | L’action autorisée réussit ; l’action non autorisée est refusée et le refus est traité comme prévu. | Aucun essai manuel réalisé ; les tests automatisés backend des permissions ont réussi. |
| VF-09 | Recharger chaque page essentielle sur téléphone et ordinateur, puis ouvrir le menu mobile. | Le contenu reste lisible, les contrôles restent accessibles et aucun élément essentiel ne déborde de l’écran. | Partiel : des captures montrent l’accueil sur ordinateur et en présentation mobile, avec le menu fermé. L’ouverture du menu et le contrôle de toutes les pages sur plusieurs formats restent à effectuer. |

Les vérifications HTTP ont été réalisées sur le frontend Next.js local et l’API Laravel configurée en environnement `testing`, avec la base dédiée `daara_test_phase6` et des données fictives. Les données créées pour les vérifications HTTP automatisées, leurs notifications en file d’attente et les clés d’idempotence ont été supprimées ; aucun courriel n’a été envoyé. Une soumission créée lors du parcours manuel en navigateur reste dans la base de test en attente de confirmation avant suppression. Aucun participant réel n’a pris part à ces vérifications. Les réponses HTTP documentent le comportement des routes sollicitées, mais ne remplacent pas une manipulation complète des formulaires dans un navigateur ni une évaluation utilisateur.

Le parcours complet a été parcouru dans un navigateur et l’écran final correspond à la suite confirmée : un appel de la Daara sans délai fixe annoncé. Les captures ci-dessous documentent les étapes observées. L’étudiant confirme que les données visibles dans les captures fournies sont fictives et demande leur intégration sans retouche. Toute information officielle supplémentaire (conditions d’admission, pièces, frais et horaires) doit être validée par la Daara avant publication.

#### Captures du parcours de préinscription

Les figures suivantes proviennent de la version locale de démonstration parcourue par l’étudiant. Elles sont reproduites telles qu’il les a fournies. L’étudiant confirme que les données affichées sont fictives. Les captures documentent l’interface ; elles ne constituent pas une preuve d’essai avec des usagers.

![Choix parmi les quatre sections et durées des sections primaires](captures/choix.png)
*Figure 5.1 — Choix parmi les quatre sections : Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans. Source : capture fournie par l’étudiant, version locale de démonstration, examinée le 1er décembre 2026 ; reproduite sans retouche.*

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

Les tâches proposées peuvent être : trouver la différence entre les deux sections primaires ; identifier les pièces à préparer ; repérer comment envoyer une préinscription ; trouver comment poser une question ; expliquer ce qui se passe après l’envoi. L’observateur peut noter si la tâche est accomplie, les hésitations, les erreurs, les demandes d’aide et les commentaires spontanés. Il ne faut pas recueillir de données personnelles inutiles ni conserver les réponses sans accord.

Si aucun participant n’est disponible, le mémoire indiquera que l’évaluation utilisateur n’a pas eu lieu et présentera uniquement l’inspection et les vérifications techniques réellement réalisées. Il sera alors impossible de conclure que l’interface est facile à utiliser ou qu’elle a résolu les difficultés pour l’ensemble des publics.

### 5.7 Limites de l’évaluation

Le projet ne dispose pas, à ce stade, de mesures comparatives avant et après sa réalisation, de statistiques validées par la Daara ni de retours formalisés de ses différents publics. Le témoignage de l’étudiant éclaire le besoin à partir de son expérience, mais il ne représente pas une enquête quantitative. Les contenus visibles dans la version de démonstration ne peuvent pas servir de preuve concernant les effectifs, les tarifs, les implantations ou les résultats de l’organisme.

Les essais techniques réalisés dans un environnement local ou de démonstration ne prouvent pas le bon fonctionnement en production. La disponibilité du serveur, la configuration réelle des courriels, les procédures du personnel et la qualité du suivi après préinscription dépendent de conditions qui doivent être documentées séparément. Les limites de temps et l’absence éventuelle de participants doivent apparaître dans la conclusion.

### 5.8 Synthèse du chapitre

Les tests frontend exécutés ont réussi : 30 tests répartis dans trois fichiers. La suite backend a réussi avec 119 tests PHPUnit, 817 assertions, Pint réussi et zéro erreur PHPStan. Les essais HTTP directs ont confirmé la disponibilité des principales pages, la création de demandes fictives de contact et de préinscription, la relecture idempotente et le refus d’un consentement faux. Le formulaire de préinscription a aussi été parcouru dans un navigateur jusqu’à l’écran de confirmation. Les captures d’accueil sur ordinateur et mobile, ainsi que les écrans d’administration, ont aussi été examinés. La vérification responsive complète, le dépôt de pièces par le formulaire de candidature et une évaluation avec d’autres usagers restent à effectuer avant de conclure sur le fonctionnement global ou l’utilité de la plateforme.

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

Les informations officielles sur les conditions d’admission, les frais, les horaires, les coordonnées et les modalités de traitement des demandes restent à valider. Le formulaire de préinscription corrigé a été parcouru dans un navigateur : il présente les choix de formation, demande un numéro de téléphone et indique que la Daara appellera pour expliquer la suite, sans délai fixe annoncé. Les captures originales du parcours sont reproduites au chapitre 5, sans retouche, conformément à la confirmation de l’étudiant qu’elles affichent des données fictives.

### Perspectives

La première perspective consiste à faire valider par un responsable de la Daara les textes, les conditions d’admission, les pièces éventuellement demandées, les coordonnées et les modalités d’accueil. Le formulaire de préinscription reprend désormais les quatre sections — Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans — et précise le rappel téléphonique sans délai fixe. Les autres chiffres, tarifs, témoignages et informations de démonstration devront être retirés ou clairement signalés avant toute mise en service.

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




