# Mémoire de fin d’études — Identité visuelle et interfaces web de Daara Taysiroul Hassir

## Pages liminaires

### Page de garde

**INSTITUT SUPÉRIEUR D’INFORMATIQUE DE DIOURBEL (ISI)**  
**Licence 3 — Infographie et Multimédia**

**MÉMOIRE DE FIN D’ÉTUDES**

**Conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir**

Présenté par : **[Nom et prénom]**  
Sous la direction de : **[Nom et fonction de l’encadrant académique]**  
Structure d’étude : **Daara Taysiroul Hassir — Touba, Sénégal**

Année universitaire : **[à confirmer auprès de l’ISI]**  
Date de soutenance : **[à compléter]**

### Dédicace

À mon père, **[Nom du père]**, et à ma mère, **[Nom de la mère]**, mes premiers soutiens et les artisans silencieux de mon parcours.

Vous avez donné de votre force, de votre temps et parfois de votre repos. Jour après jour, nuit après nuit, vous avez travaillé et consenti tant de sacrifices pour que je puisse apprendre, avancer et bâtir mon avenir. Dans les moments de doute, votre amour, votre confiance et l’espoir que vous avez toujours placé en moi m’ont aidé à poursuivre ma route et à croire que je pouvais atteindre les sommets.

Aujourd’hui, au terme de ce parcours, je sais que cette réussite ne m’appartient pas à moi seul. Chaque page de ce mémoire porte aussi l’empreinte de vos efforts et de tout ce que vous avez fait grandir en moi de bon et de beau. Je vous offre ce travail avec une immense reconnaissance et tout mon amour. Qu’il soit une source de joie pour vous et le témoignage, si modeste soit-il, de ma gratitude. Je vous aime profondément.

### Remerciements

Je remercie **[nom de l’encadrant académique]** pour son accompagnement et ses orientations tout au long de ce travail. J’adresse également mes remerciements à **[personnes de la Daara ayant apporté des informations ou une aide, avec leur accord]** pour les échanges qui ont contribué à la compréhension du besoin. Je remercie enfin **[famille, proches, camarades ou autres personnes à mentionner]** pour leur soutien durant ma formation et la réalisation de ce projet.

### Résumé

Ce mémoire porte sur la conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir, institution islamique située à Touba, au Sénégal. Ancien talibé de cet établissement, j’ai initié le projet à partir des difficultés observées dans les inscriptions sur papier et les échanges à distance. La démarche associe l’analyse des besoins, l’idéation, la conception graphique, les maquettes, le prototypage, l’intégration et les vérifications fonctionnelles. L’identité est formalisée dans une charte Figma de quinze planches : déclinaisons du logo, palette, typographies, règles d’usage et applications sur différents supports. Les maquettes sur ordinateur et mobile présentent l’accueil, les programmes et la préinscription ; le prototype permet de parcourir les étapes avec des données fictives préremplies. Le site développé comprend les quatre sections, les formulaires et un espace d’administration. Mis en ligne sur Vercel et Railway, il assure la transmission des demandes à une API Laravel et à une base MySQL. Les vérifications ont confirmé le contact jusqu’à sa consultation administrative, la confirmation d’une préinscription, l’envoi d’une candidature avec un PDF fictif et la navigation mobile. Les suites automatisées ont enregistré 35 tests frontend et 119 tests backend réussis. Le projet réunit ainsi une identité visuelle documentée, un prototype de présentation des parcours et une plateforme web accessible en ligne.

Mots-clés : identité visuelle ; charte graphique ; maquette ; prototypage ; expérience utilisateur ; préinscription.

### Abstract

This dissertation examines the visual identity and interface design of an information and pre-registration website for Daara Taysiroul Hassir, an Islamic institution in Touba, Senegal. As a former learner, I initiated the project in response to difficulties observed in paper-based registration and remote communication. The approach combines needs analysis, ideation, graphic design, mockups, prototyping, interface implementation and functional checks. A fifteen-board Figma brand guide documents logo variations, colours, typography, usage rules and applications across different media. Desktop and mobile mockups present the homepage, educational programmes and pre-registration; the prototype demonstrates the successive steps using prefilled fictitious data. The developed website includes four educational sections, public forms and an administration area. Deployed on Vercel and Railway, it sends requests to a Laravel API and a MySQL database. Checks confirmed the contact workflow through to administrative consultation, a pre-registration confirmation, an application submitted with a fictitious PDF attachment and mobile navigation. The automated suites recorded 35 passing frontend tests and 119 passing backend tests. The project brings together a documented visual identity, a prototype illustrating user journeys and an Internet-accessible web platform.

Keywords: visual identity; brand guidelines; mockup; prototyping; user experience; pre-registration.

### Sigles et abréviations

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

### Liste des figures

- Figure 2.1 — Diagramme des cas d’utilisation.
- Figure 3.1 — Accueil sur ordinateur : composition de la zone d’introduction.
- Figure 3.2 — Accueil mobile : ordre de lecture et adaptation verticale.
- Figure 3.3 — Programmes : filtres et quatre cartes de formation.
- Figure 3.4 — Fiche détaillée de la Section Coranique dans le prototype.
- Figure 3.5 — Préinscription : choix parmi les quatre sections.
- Figure 3.6 — Préinscription : identité et coordonnées du candidat fictif.
- Figure 3.7 — Récapitulatif : identité, message intégral et section choisie.
- Figure 3.8 — Récapitulatif : consignes, consentement et action d’envoi.
- Figure 3.9 — Confirmation de la préinscription dans le prototype.
- Figure 3.10 — Déclinaisons du logo sur fonds clair et sombre.
- Figure 3.11 — Palette chromatique de la charte graphique.
- Figure 3.12 — Familles typographiques de la charte graphique.
- Figure 3.13 — Protection et règles d’utilisation du logo.
- Figure 3.14 — Papeterie administrative et carte de visite.
- Figure 3.15 — Principes graphiques des interfaces web.
- Figure 3.16 — Schéma relationnel simplifié de la base de données.
- Figure 4.1 — Accueil sur ordinateur : identité, photographie et appels à l’action.
- Figure 4.2 — Accueil en présentation mobile, menu fermé.
- Figure 4.3 — Vue d’ensemble des quatre sections.
- Figure 4.4 — Fenêtre de détail de la Section Coranique.
- Figure 4.5 — Formulaire de candidature : informations du candidat.
- Figure 4.6 — Administration : liste de dossiers de démonstration.
- Figure 4.7 — Administration : gestion du statut d’une candidature de démonstration.
- Figure 4.8 — Menu mobile ouvert, sans cadre de téléphone.
- Figure 5.1 — Choix parmi les quatre sections : Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans.
- Figure 5.2 — Étape d’identité et de coordonnées.
- Figure 5.3 — Étape du projet et des motivations.
- Figure 5.4 — Question facultative sur la découverte de la Daara.
- Figure 5.5 — Information indiquant qu’aucune pièce n’est demandée à cette étape.
- Figure 5.6 — Récapitulatif avant envoi.
- Figure 5.7 — Consentement et rappel des étapes suivant l’envoi.
- Figure 5.8 — Confirmation de réception et annonce d’un appel sans délai fixe.
- Figure 5.9 — Zone de dépôt des pièces et consentement de candidature.
- Figure 5.10 — Confirmation de la candidature APP-2026-2454 et de la pièce reçue.

### Liste des tableaux

- Tableau 1.1 — Organisation de l’offre de formation.
- Tableau 2.1 — Acteurs et besoins.
- Tableau 2.2 — Exigences fonctionnelles.
- Tableau 2.3 — Exigences non fonctionnelles.
- Tableau 3.1 — Éléments graphiques observés et enjeux de lisibilité.
- Tableau 5.1 — Scénarios de vérification fonctionnelle et résultats observés.

### Table des matières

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
  - 1.2 Organisation de l’offre de formation
  - 1.3 Fonctionnement antérieur des démarches
  - 1.4 Difficultés observées sur le terrain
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
  - 2.7 Règles de gestion et limites des informations disponibles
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
  - 3.9 Synthèse du chapitre
- Chapitre 4 — Réalisation graphique et intégration des interfaces
  - 4.1 Introduction
  - 4.2 Outils et intégration de la direction graphique
  - 4.3 Réalisation des pages et des composants visuels
  - 4.4 Parcours de préinscription et retours à l’utilisateur
  - 4.5 Contexte technique : transmission et conservation des demandes
  - 4.6 Adaptation des interfaces et points de contrôle
  - 4.7 Présentation de l’espace d’administration
  - 4.8 Analyse des captures du site réalisé
  - 4.9 Synthèse des réalisations
- Chapitre 5 — Vérifications et évaluation de la solution
  - 5.1 Introduction
  - 5.2 Périmètre de l’évaluation
  - 5.3 Méthode de vérification
  - 5.4 Scénarios fonctionnels et résultats observés
  - 5.5 Tests automatisés présents dans le dépôt
  - 5.6 Portée de l’évaluation et protocole complémentaire
  - 5.7 Limites de l’évaluation
  - 5.8 Synthèse du chapitre
- Conclusion générale
  - Réponse à la problématique
  - Contributions et portée du projet
  - Limites du travail
  - Perspectives
- Bibliographie et webographie
  - Ouvrages de conception graphique et d’interface
  - Références méthodologiques et normes
  - Documentation technique officielle
  - Sources propres à l’étude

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

Le présent mémoire porte sur Daara Taysiroul Hassir, institution islamique située à Touba, au Sénégal. Ancien talibé de cet établissement pendant plus de dix ans, j’ai entrepris ce projet de ma propre initiative pour répondre à un besoin d’information et de préinscription à distance. Ce travail n’est pas issu d’une commande institutionnelle. Il repose sur près d’une année de conception et de développement ; l’étude couvre la réalisation locale, sa mise en ligne et les vérifications complémentaires en production.

Le travail s’inscrit en licence 3, filière Infographie et Multimédia, à l’Institut Supérieur d’Informatique de Diourbel (ISI). Il porte principalement sur l’identité visuelle, l’organisation de l’information et l’expérience d’interface. La réalisation comprend également l’intégration frontend, le serveur applicatif et l’administration. La conception initiale des écrans a été effectuée directement dans l’application. La formalisation dans Figma rassemble désormais les maquettes, le prototype de préinscription et une charte graphique dédiée à l’identité visuelle et à ses déclinaisons.

### Constat de départ et justification

Pendant ma fréquentation de la Daara, les inscriptions s’effectuaient sur place, sur dossier papier. Le téléphone et WhatsApp permettaient de demander des renseignements et d’engager certaines démarches. J’ai observé des pertes de dossiers, des réponses tardives, des difficultés de suivi des échanges et des abandons liés aux déplacements. Les trajets mobilisaient du temps et occasionnaient des frais pour les personnes concernées.

Ces observations personnelles, issues de mon parcours pendant plus de dix ans, situent les difficultés auxquelles le projet cherche à répondre. Elles orientent le choix de proposer une première démarche en ligne et un suivi des demandes dans l’administration.

La réponse proposée associe une information accessible en ligne et un formulaire de préinscription. Après l’envoi, un appel téléphonique de la Daara est prévu pour expliquer les étapes suivantes ; l’inscription définitive reste effectuée sur place. Le formulaire ne demande aucun téléversement de pièce à ce stade et n’annonce aucun délai fixe de rappel.

### Problématique

À partir de ce constat, la problématique retenue est la suivante :

> **Comment concevoir une identité visuelle et des interfaces web qui valorisent Daara Taysiroul Hassir et facilitent l’accès aux informations, le choix d’une formation, la prise de contact et la préinscription ?**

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

- décrire le fonctionnement antérieur et les besoins que j’ai identifiés ;
- identifier les publics de la plateforme et leurs principales attentes ;
- formaliser l’identité visuelle dans une charte graphique et organiser les contenus du site ;
- composer les maquettes sur ordinateur et mobile et relier les écrans du parcours de préinscription dans un prototype ;
- réaliser les interfaces publiques, les formulaires et l’espace
  d’administration ;
- expliquer comment les choix graphiques et les interactions accompagnent les
  démarches, en situant brièvement leur fonctionnement technique ;
- examiner les fonctionnalités au moyen de scénarios vérifiables et préciser
  la portée des résultats obtenus.

### Périmètre et délimitations

Le périmètre couvre la vitrine publique, les pages d’information, les parcours
de contact et de préinscription, les formulaires de candidature et d’adhésion,
ainsi que l’espace d’administration. Le dépôt contient un frontend Next.js, une
API Laravel et une base MySQL. Le mémoire décrit ces éléments pour rendre compte
de ma contribution en Infographie et Multimédia, en conservant la
conception visuelle et l’expérience des publics comme axes principaux.

Le périmètre de l’étude réunit la charte graphique, les maquettes et le prototype Figma, la réalisation du site et sa mise en ligne. Les contrôles portent sur les interfaces, les essais locaux et les démarches vérifiées dans l’environnement déployé. L’évaluation de son usage par les publics fait partie des prolongements présentés au chapitre 5.

Les captures présentent les interfaces et les données fictives utilisées pour les essais. Les informations pratiques non confirmées sont signalées dans les pages concernées.

### Démarche méthodologique

Ma démarche prend appui sur mon expérience de plus de dix ans à la Daara, sur l’analyse des besoins et sur les vérifications réalisées pendant le projet. Le travail s’organise autour de plusieurs activités complémentaires :

1. **Compréhension du besoin et idéation.** Identifier les publics, les difficultés des démarches existantes et les informations à rendre accessibles ; définir une réponse associant une vitrine institutionnelle et une première démarche à distance.
2. **Conception de l’identité et de l’information.** Définir une direction graphique, organiser les rubriques et hiérarchiser les contenus. La charte rassemble le logo, ses déclinaisons, les couleurs, les typographies et leurs usages.
3. **Conception des maquettes.** Composer les écrans sur ordinateur et mobile, puis préciser la place des contenus, les composants et les états utiles à la navigation et aux formulaires.
4. **Prototypage.** Relier les écrans maquettés pour présenter les déplacements entre les programmes et les étapes de préinscription. Les données préremplies servent à simuler la démarche.
5. **Intégration des interfaces.** Traduire les compositions en pages et composants web, avec une adaptation à la largeur de l’écran.
6. **Développement technique.** Relier les formulaires à l’API Laravel, à MySQL et à l’espace d’administration pour traiter et conserver les demandes.
7. **Vérifications, corrections et mise en ligne.** Contrôler les parcours, corriger les défauts repérés, déployer la plateforme et reprendre les essais dans l’environnement public.

Cet enchaînement constitue le fil de présentation du mémoire. Dans la réalisation, ces activités se sont nourries d’allers-retours : les premiers écrans ont été conçus directement dans l’application, puis les maquettes, le prototype et la charte ont formalisé et enrichi les choix du projet dans Figma. L’intégration et les essais ont également conduit à ajuster des libellés, la relecture des formulaires et la navigation.

Les exports Figma du chapitre 3 documentent la conception ; les captures du chapitre 4 montrent l’application développée ; le chapitre 5 présente les essais et leurs résultats. Les tests du site utilisent des données fictives. Les journaux techniques conservés avec le projet permettent de retrouver les opérations et leurs environnements sans alourdir le récit par des dates exactes.

### Annonce du plan

Le mémoire s’organise en cinq chapitres. Le premier présente la Daara, le
fonctionnement antérieur, les publics et le besoin à l’origine du projet. Le
deuxième formalise les besoins et les parcours. Le troisième décrit la
conception visuelle, l’organisation des contenus et le fonctionnement général.
Le quatrième expose la réalisation graphique, l’intégration des interfaces et
mes contributions. Le cinquième présente les vérifications effectuées, les résultats
disponibles et les limites de l’évaluation. La conclusion générale répond à la problématique et expose les perspectives.

## Chapitre 1 — Contexte, besoins et étude de l’existant

### 1.1 Présentation de l’organisme

Daara Taysiroul Hassir est une institution islamique située à Touba, au Sénégal. Elle constitue le terrain d’étude de ce projet de communication numérique. Je connais cet établissement pour l’avoir fréquenté comme talibé pendant plus de dix ans. Cette expérience a motivé la réalisation de la plateforme.

La présentation de l’institution porte sur ses quatre sections, ses démarches d’inscription et les besoins d’information des publics. Ces éléments constituent le contexte de la conception graphique et fonctionnelle.

### 1.2 Organisation de l’offre de formation

La Daara comprend **quatre sections distinctes** : la Section Coranique, la Section Majaliss, le Primaire accéléré et le Primaire normal. Le Primaire accéléré dure **trois ans**, tandis que le Primaire normal dure **six ans**. Ces deux sections ont des programmes différents ; la différence entre ces deux sections concerne à la fois leur durée et leur contenu pédagogique.

| Section | Durée | Contenu et informations disponibles |
|---|---|---|
| Section Coranique | Non confirmée | Hifz, Tajwid, récitation, éthique et initiation à la lecture arabe. |
| Section Majaliss | Non confirmée | Fiqh, Aqida, Tafsir, Hadith, langue arabe, Tassawouf et Sira. |
| Primaire accéléré | 3 ans | Programme distinct du Primaire normal ; progression, matières et volumes horaires détaillés à confirmer. |
| Primaire normal | 6 ans | Programme scolaire général, langue arabe, éducation islamique et Sira ; répartition détaillée à valider. |

J’ai repris cette organisation dans les quatre cartes de la page Programmes. Le nom de chaque section et la durée des deux programmes primaires constituent les premiers repères de comparaison. Les informations pratiques sont regroupées à proximité des démarches.

### 1.3 Fonctionnement antérieur des démarches

Lorsque je fréquentais la Daara, les personnes intéressées pouvaient demander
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

### 1.4 Difficultés observées sur le terrain

Pendant ma fréquentation de la Daara, j’ai constaté des pertes
de dossiers, des réponses tardives, des abandons liés aux déplacements, ainsi
que du temps et des frais de transport et des difficultés à suivre les
échanges. Ces observations motivent le projet de numérisation et de présentation
en ligne.

Ces constats sont issus de mon expérience pendant plus de dix ans. Ils m’ont permis de cerner un besoin concret d’accès à l’information et de suivi des démarches.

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
priorité est de découvrir la Daara, sa mission et ses formations. J’ai retenu ces priorités à partir de ma connaissance de l’établissement. Des échanges avec les publics concernés permettront d’en préciser la hiérarchie lors de la poursuite du projet.

### 1.6 Origine et état du projet

J’ai entrepris ce projet de ma propre initiative et consacré près d’une année à sa conception et à son développement au moment de cette étude. Le travail rassemble une charte d’identité visuelle, des maquettes, un prototype de préinscription, les interfaces publiques, les formulaires et l’espace d’administration. L’application mise en ligne associe un frontend Next.js, une API Laravel et une base MySQL.

La contribution en Infographie et Multimédia se manifeste dans plusieurs dimensions : identité visuelle, hiérarchie des contenus, navigation,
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
autorisés de consulter et traiter les dossiers. Le déploiement de la plateforme et le test du formulaire de contact complètent cette description fonctionnelle ; leurs résultats figurent au chapitre 5.

Les pages Actualités, Partenaires et Bibliothèque présentent un message d’attente éditoriale. Les chiffres, témoignages et partenaires fictifs ont été retirés ; les pages de formation reprennent les quatre sections et les durées confirmées.

### 1.8 Synthèse du chapitre

Daara Taysiroul Hassir est située à Touba et propose quatre sections distinctes. Le projet que j’ai initié vise à présenter l’organisme
et à faciliter les contacts et les préinscriptions. Le parcours cible combine
une préinscription en ligne, un appel de la Daara et une inscription définitive
sur place.

Les besoins issus de cette expérience orientent la conception vers trois priorités : rendre l’offre lisible, faciliter le premier contact et expliquer la préinscription. Le chapitre suivant les traduit en exigences fonctionnelles et visuelles.

## Chapitre 2 — Analyse et spécification des besoins

### 2.1 Introduction

Après la présentation du contexte et de l’existant, ce chapitre transforme les besoins relevés en exigences compréhensibles et vérifiables. L’analyse porte sur les personnes qui consultent le site, celles qui envoient une demande et les membres habilités à traiter les dossiers. Elle prend en compte la vocation du projet : présenter la Daara, rendre ses informations plus faciles à consulter et proposer un premier contact à distance avant l’inscription définitive sur place.

J’ai établi les besoins à partir de mon expérience à la Daara et de l’analyse des démarches à proposer sur le site. Ils constituent le cadre de conception des interfaces et de la plateforme. Leur mise en application institutionnelle implique de préciser avec les responsables les procédures d’admission et le traitement des demandes.

### 2.2 Périmètre fonctionnel

La solution étudiée comprend deux espaces complémentaires. L’espace public présente la Daara et ses formations, oriente les visiteurs et leur permet d’envoyer des demandes au moyen de formulaires. L’espace d’administration est destiné aux personnes autorisées à consulter et traiter les demandes reçues. Le dépôt comprend un frontend Next.js, une API Laravel et une base de données MySQL ; ces éléments constituent le support technique des interfaces analysées aux chapitres 3 et 4.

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

J’ai distingué les besoins des visiteurs de ceux de la gestion administrative pour organiser les deux espaces de l’application. Cette répartition permet de relier chaque public aux informations et aux actions qui le concernent. La définition des responsabilités du personnel relève ensuite de l’organisation de la Daara.

#### 2.3.1 Cas d’utilisation

Le diagramme distingue les démarches du visiteur et les actions de l’administrateur. Les profils de futur apprenant, parent, étudiant et partenaire partagent les fonctions publiques. L’administration regroupe les opérations sur les demandes ; les droits du compte déterminent les actions accessibles.

![Diagramme des cas d’utilisation](figures/cas-utilisation.png)

*Figure 2.1 — Diagramme des cas d’utilisation. Source : analyse des routes et des interfaces du projet.*

### 2.4 Parcours principaux

#### 2.4.1 Consultation et choix d’un parcours

Le visiteur arrive sur le site, repère la présentation de la Daara, puis consulte les quatre sections : Coranique, Majaliss, Primaire accéléré et Primaire normal. Il doit pouvoir distinguer les deux sections primaires, dont les programmes diffèrent et dont les durées sont respectivement de trois et six ans. Les conditions d’admission, pièces, frais et coordonnées non documentés restent signalés comme non confirmés ; leur publication dépend des informations transmises par l’établissement.

#### 2.4.2 Préinscription

Le futur apprenant ou son représentant sélectionne le parcours souhaité, renseigne les champs demandés, vérifie les informations dans l’écran de révision, puis envoie la demande. Le site doit confirmer clairement si l’envoi a réussi et indiquer la suite connue : la Daara recontacte la personne par téléphone. Les justificatifs ne sont pas téléversés au cours de cette étape. La personne se rend ensuite à la Daara pour finaliser son inscription suivant les instructions reçues.

#### 2.4.3 Contact et demandes complémentaires

Le visiteur choisit le moyen de contact proposé, décrit brièvement sa demande et transmet ses coordonnées. Le formulaire doit indiquer les champs obligatoires, les informations à fournir et le résultat de l’envoi. Les délais de réponse ne doivent pas être promis tant qu’un engagement de service n’a pas été défini par la Daara.

#### 2.4.4 Traitement administratif

Le parcours administratif commence par l’authentification, puis donne accès à la liste et au détail des demandes selon les autorisations du compte. Les commandes permettent de filtrer les dossiers, parcourir les résultats, télécharger une pièce et mettre à jour le statut d’une candidature.

### 2.5 Exigences fonctionnelles

Les identifiants ci-dessous relient les besoins aux écrans et aux vérifications de la solution. Les résultats des contrôles locaux et en production sont présentés au chapitre 5.

| ID | Exigence | Priorité | Réalisation et vérification |
|---|---|---|---|
| EF-01 | Présenter la Daara et permettre d’accéder aux rubriques publiques depuis une navigation compréhensible. | Essentielle | Navigation vers Programmes, Mission, Daara et Contact vérifiée en production. |
| EF-02 | Présenter les quatre sections et distinguer les programmes primaires. | Essentielle | Quatre cartes ; deux sections primaires distinctes, de trois et six ans. Filtres et détails vérifiés. |
| EF-03 | Permettre de trouver les conditions, documents et modalités nécessaires avant de se déplacer. | Essentielle | Les pages signalent les informations pratiques en attente de validation institutionnelle. |
| EF-04 | Permettre l’envoi d’une préinscription avec choix du parcours et saisie des informations prévues. | Essentielle | Parcours en ligne suivi jusqu’à la confirmation après redéploiement : PRE-2026-6195. |
| EF-05 | Permettre au candidat de relire sa demande avant l’envoi. | Essentielle | Message complet et choix de section relus dans le récapitulatif ; possibilité de correction testée localement. |
| EF-06 | Confirmer le résultat de l’envoi et informer la personne de la suite réelle de la démarche. | Essentielle | Confirmation visible ; annonce d’un rappel téléphonique sans délai fixe. |
| EF-07 | Permettre une demande de contact et afficher les indications de saisie nécessaires. | Essentielle | Contact envoyé et consulté dans l’administration : MSG-20261203-4560. |
| EF-08 | Permettre le dépôt de pièces dans le parcours de candidature si celui-ci est conservé. | Selon le périmètre livré | PDF fictif accepté en production : APP-2026-2454. Format interdit et taille excessive refusés dans le formulaire. |
| EF-09 | Permettre une demande d’adhésion à un club si cette démarche est conservée. | Complémentaire | Formulaire repéré ; usage et procédure à confirmer auprès de la Daara. |
| EF-10 | Permettre aux personnes habilitées de consulter les demandes et d’effectuer les actions prévues par leur rôle. | Essentielle pour l’administration | Liste, détail et droits contrôlés ; filtres et pagination couverts par les tests locaux du serveur et de l’interface. |
| EF-11 | Signaler au visiteur lorsqu’un contenu est une donnée de démonstration. | Essentielle en démonstration | Bandeau de démonstration visible dans les captures actualisées sur ordinateur et mobile. |

### 2.6 Exigences non fonctionnelles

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

Ces exigences servent de critères de contrôle et ne désignent pas toutes des résultats déjà obtenus. Le chapitre 5 précise les vérifications réalisées et regroupe les points restant à examiner.

### 2.7 Règles de gestion et limites des informations disponibles

Le parcours proposé repose sur les principes suivants :

- la préinscription en ligne constitue une première démarche et ne vaut pas inscription définitive ;
- la Daara rappelle la personne après la préinscription pour expliquer la suite ;
- l’inscription définitive s’effectue sur place ;
- les inscriptions peuvent être effectuées toute l’année ;
- l’accueil dépend de la disponibilité de l’équipe et aucun horaire fixe n’a été confirmé ;
- les pièces évoquées à titre indicatif comprennent une pièce d’identité, un diplôme ou relevé de notes et une attestation coranique facultative ; leur liste officielle reste non confirmée ;
- le formulaire de préinscription ne demande pas le téléversement de ces pièces ;
- les frais varient selon le parcours, mais leurs montants officiels ne sont pas disponibles dans les informations recueillies.

La formalisation d’une procédure institutionnelle dépend encore de plusieurs informations non établies : le nom et les coordonnées à publier, les conditions d’admission de chaque parcours, les montants et la périodicité des frais, les documents exacts, le canal et le délai de rappel, les modalités d’accueil, la personne responsable du traitement des dossiers ainsi que les mentions d’information sur les données personnelles. Les données de démonstration ne répondent pas à ces besoins de validation.

### 2.8 Synthèse des besoins et traçabilité

L’analyse fait ressortir trois besoins structurants : comprendre l’offre de formation avant de choisir, accéder aux informations pratiques avant tout déplacement et envoyer une première demande dont la suite est clairement expliquée. Pour les publics déjà inscrits, le site doit également donner accès aux informations de parcours et au calendrier lorsque ces contenus sont disponibles. Pour les partenaires, il doit présenter l’organisme, sa mission et ses formations à l’aide de contenus validés. Enfin, l’administration doit permettre aux personnes autorisées de retrouver et traiter les demandes selon une procédure à confirmer.

La traçabilité repose sur le rapprochement des exigences, des écrans et des scénarios du chapitre 5. Les exigences d’information sont examinées à travers les pages publiques ; celles de saisie et de confirmation à travers le parcours de préinscription ; celles de gestion à travers l’administration et les tests correspondants. Les captures complètent cette lecture en documentant les choix graphiques et les états visibles.

Le chapitre suivant montre comment ces besoins orientent l’identité visuelle, les maquettes, le prototype et l’organisation générale de la plateforme.
## Chapitre 3 — Conception de la solution

### 3.1 Introduction

Ce chapitre présente les choix d’organisation de l’information, d’identité visuelle et de conception des interfaces. J’ai d’abord conçu les écrans directement dans l’application, puis formalisé leur composition dans Figma. Les maquettes présentées ici donnent une vue détaillée des pages et du parcours de préinscription. Elles sont accompagnées d’extraits de la charte graphique Figma ; les captures du site réalisé sont regroupées au chapitre 4.

L’analyse suit les choix de composition, de hiérarchie et d’interaction. Les chapitres 4 et 5 présentent ensuite l’intégration, la mise en ligne et les vérifications fonctionnelles.

### 3.2 Principes et démarche de conception

La conception vise à rendre les formations repérables, donner au site une identité reconnaissable, proposer des parcours de contact et de préinscription compréhensibles, et maintenir une cohérence entre pages publiques, formulaires et administration.

J’ai conçu les interfaces directement dans l’application. Ma démarche relie l’identification des publics, l’organisation des contenus, la définition des parcours et l’intégration de la direction graphique. La prise en compte des personnes et de leur contexte d’usage fournit un repère de conception, en lien avec l’approche centrée sur l’humain présentée par ISO 9241-210 (ISO, 2019). La formalisation dans Figma prolonge cette démarche en rendant les écrans modifiables et leurs enchaînements consultables dans un prototype.

#### 3.2.1 De l’idéation aux maquettes Figma

L’idéation part du besoin identifié : permettre de découvrir la Daara, de comprendre ses quatre sections et de commencer une démarche à distance. Cette orientation conduit à privilégier une navigation lisible, des cartes de formation comparables et une préinscription progressive. La direction graphique associe une identité bilingue, des fonds sombres, des accents dorés et des titres différenciés des textes fonctionnels.

Les maquettes traduisent ces intentions en compositions précises. Elles organisent les zones de contenu, les alignements, les boutons, les champs et les états du parcours. J’ai utilisé l’assistance de ChatGPT pour leur formalisation et leur organisation dans Figma, à partir du projet. Le fichier constitue un support modifiable pour expliquer les choix et préparer leurs évolutions.

Il comprend des vues sur ordinateur de 1 440 pixels de large et des vues mobiles de 390 pixels. Les textes, boutons, cartes et icônes restent modifiables. Des composants réutilisables, des styles typographiques et des variables de couleur assurent la cohérence des écrans. Les figures ci-dessous montrent des zones sélectionnées pour conserver une lecture adaptée au mémoire. Le prototypage relie ensuite ces compositions par des interactions.

#### 3.2.2 Accueil sur ordinateur et mobile

![Accueil sur ordinateur : composition de la zone d’introduction](figures/figma/maquette-figma-01.png)

*Figure 3.1 — Accueil sur ordinateur : composition de la zone d’introduction. Source : projet, export Figma.*

La composition sur ordinateur répartit le contenu en deux zones : la présentation de la Daara à gauche et la photographie à droite. Le dégradé sombre relie la photographie au fond et accompagne la continuité de la palette. Le nom en arabe, le titre français et les boutons constituent des niveaux de lecture distincts. Le bouton principal donne accès à la préinscription ; l’action secondaire conduit aux programmes.

![Accueil mobile : ordre de lecture et adaptation verticale](figures/figma/maquette-figma-02.png)

*Figure 3.2 — Accueil mobile : ordre de lecture et adaptation verticale. Source : projet, export Figma.*

Sur mobile, la présentation et les actions précèdent la photographie. Cette disposition conserve les informations utiles au premier regard et donne aux boutons la largeur nécessaire à leur repérage. Les couleurs, le logo et les familles typographiques assurent la continuité avec la version sur ordinateur. La figure montre la zone d’introduction ; le fichier Figma contient également la suite de la page.

#### 3.2.3 Catalogue et fiches détaillées des programmes

![Programmes : filtres et quatre cartes de formation](figures/figma/maquette-figma-03.png)

*Figure 3.3 — Programmes : filtres et quatre cartes de formation. Source : projet, export Figma.*

Les quatre cartes partagent la même structure : icône, nom de section, description, repère et action. Les filtres regroupent les sections en catégories Coranique, Primaire et Majaliss. Le filtre Primaire réunit deux sections distinctes : le Primaire accéléré de trois ans et le Primaire normal de six ans. La régularité de la composition facilite leur comparaison tout en conservant les différences de contenu.

![Fiche détaillée de la Section Coranique dans le prototype](figures/figma/maquette-figma-04.png)

*Figure 3.4 — Fiche détaillée de la Section Coranique dans le prototype. Source : projet, export Figma.*

La fiche associe une présentation et une liste d’enseignements à un bloc de repères et à une action de préinscription. Le prototype présente cette information dans un écran dédié, alors que le site réalisé ouvre une fenêtre superposée, illustrée en figure 4.4. Le contenu et la destination de l’action restent cohérents entre les deux représentations. Les durées ou modalités inconnues sont indiquées comme à confirmer auprès de la Daara.

#### 3.2.4 Parcours de préinscription

Le parcours commence par le choix de la section, puis se poursuit en cinq étapes : identité, projet, découverte de la Daara, information sur les documents et vérification du dossier. La confirmation intervient après l’envoi. Les écrans du projet et de la découverte complètent les vues sélectionnées ici ; l’étape documentaire explique qu’aucun fichier n’est demandé à ce stade.

![Préinscription : choix parmi les quatre sections](figures/figma/maquette-figma-05.png)

*Figure 3.5 — Préinscription : choix parmi les quatre sections. Source : projet, export Figma.*

Le premier écran reprend les mêmes noms de sections que le catalogue. Il explique la portée de la démarche avant la saisie : la préinscription constitue un premier contact, sans dépôt de pièces et sans admission définitive. Chaque carte conduit au parcours correspondant. Les figures suivantes illustrent la branche du Primaire accéléré.

![Préinscription : identité et coordonnées du candidat fictif](figures/figma/maquette-figma-06.png)

*Figure 3.6 — Préinscription : identité et coordonnées du candidat fictif. Source : projet, export Figma.*

Le nom de la section choisie reste visible au-dessus des champs. Les libellés sont placés au-dessus des zones de saisie et les renseignements proches sont regroupés. Sur ordinateur, les champs courts peuvent être disposés par deux ; sur mobile, ils se succèdent verticalement. L’indicateur « Étape 1 sur 5 » situe la personne dans le parcours, tandis que les boutons distinguent le retour et la poursuite.

![Récapitulatif : identité, message intégral et section choisie](figures/figma/maquette-figma-07.png)

*Figure 3.7 — Récapitulatif : identité, message intégral et section choisie. Source : projet, export Figma.*

Le récapitulatif regroupe les informations par thème et affiche le message complet. Le nom « Primaire accéléré » correspond au choix du scénario illustré. Les liens « Modifier » ramènent aux étapes concernées. Cette organisation place la relecture avant l’engagement d’envoi et conserve une possibilité de correction. La figure présente la première partie du récapitulatif ; sa suite apparaît en figure 3.8.

![Récapitulatif : consignes, consentement et action d’envoi](figures/figma/maquette-figma-08.png)

*Figure 3.8 — Récapitulatif : consignes, consentement et action d’envoi. Source : projet, export Figma.*

La suite du récapitulatif rappelle les moyens de découverte et l’absence de pièce jointe à cette première démarche. La case de consentement précède le bouton final. Deux états sont représentés dans le prototype : avant consentement, l’action d’envoi est atténuée et inactive ; après sélection, elle devient disponible. La figure montre ce second état. Le texte voisin annonce un appel téléphonique sans délai fixe.

![Confirmation de la préinscription dans le prototype](figures/figma/maquette-figma-09.png)

*Figure 3.9 — Confirmation de la préinscription dans le prototype. Source : projet, export Figma.*

Le message « Préinscription reçue ! » clôt le parcours et explique la suite attendue. Il porte sur la réception de la demande, puis sur un appel de la Daara. Un rappel situe l’inscription définitive sur place. Les commandes de retour à l’accueil et de consultation des programmes donnent une suite possible à la navigation.

#### 3.2.5 Enchaînements et périmètre du prototype

Le prototype Figma présente la consultation des programmes et la progression dans la préinscription. Les filtres du catalogue, les fiches détaillées et les actions du parcours sont reliés. Les quatre sections disposent de déclinaisons sur ordinateur et sur mobile. Les liens de modification et les deux états du consentement permettent de présenter la progression jusqu’à la confirmation. Le nom de la section reste visible dans l’identité et le récapitulatif.

Les formulaires utilisent des données fictives préremplies. Les interactions simulent les passages entre les étapes et les états de l’interface ; elles ne transmettent aucune demande à l’API Laravel et ne se connectent pas à MySQL. L’écran de confirmation représente donc le retour prévu dans le scénario. La transmission réelle et l’enregistrement sont examinés séparément sur le site développé, au chapitre 5.

Le périmètre maquetté ne couvre pas encore l’ensemble de l’arborescence du site. Les liens vers Actualités, Contact, Candidature et Vie associative restent sans destination dans le prototype, car les pages correspondantes n’y sont pas encore maquettées. Deux interactions dirigées vers Mission n’ont pas pu être établies : Figma les a refusées pendant le prototypage. Ces éléments délimitent la navigation disponible dans le fichier et ne décrivent pas le fonctionnement des mêmes rubriques sur le site.

Le prototype sert ainsi à présenter et à discuter les parcours construits. L’extension aux autres pages et la reprise des deux interactions vers Mission figurent parmi les améliorations à poursuivre. Le fichier Figma demeure le support modifiable des vues reproduites dans ce chapitre.

La candidature et l’administration sont présentées à partir des captures du site au chapitre 4, notamment dans les figures 4.5 à 4.7. La conception illustrée ici repose sur les maquettes Figma disponibles.

### 3.3 Organisation de l’information et navigation

Le site public regroupe les contenus en rubriques : accueil, programmes, mission, présentation de la Daara, bibliothèque, vie associative, actualités et contact. La page d’accueil oriente le visiteur vers les formations et les démarches. Le pied de page reprend des liens vers les rubriques et des informations pratiques. La navigation comprend un lien vers la candidature et un menu adapté aux petits écrans.

La préinscription et la candidature possèdent des pages dédiées et leur propre en-tête. L’espace d’administration est séparé de la navigation publique ; il propose une barre latérale sur grand écran et une barre supérieure sur écran mobile. Cette séparation distingue les tâches des visiteurs de celles du personnel habilité.

La hiérarchie des contenus doit mettre en avant les informations nécessaires au choix d’une formation : description des sections et parcours, conditions d’admission, documents, modalités de contact et étapes de préinscription. Les informations non confirmées, notamment les tarifs, horaires et coordonnées, doivent être validées ou rester explicitement signalées comme données de démonstration.

La page Programmes présente quatre cartes correspondant aux sections Coranique, Majaliss, Primaire accéléré et Primaire normal. Les durées de trois et six ans différencient les sections primaires, dont les programmes sont distincts. Cette organisation se retrouve dans l’écran de choix de préinscription (figure 5.1). La continuité des intitulés entre information et démarche constitue un repère pour le visiteur.

La hiérarchie visuelle décrite par Krug (2014) rapproche l’importance d’un contenu de sa présentation : un titre majeur, un groupe d’informations et une action doivent être repérables. Dans ce projet, les titres, les regroupements de champs et le bouton principal traduisent cette orientation. La distinction entre préinscription et candidature repose aussi sur des libellés explicites.

### 3.4 Identité visuelle

L’identité visuelle est documentée dans un fichier Figma distinct intitulé « Daara Taysiroul Hassir — Charte graphique et identité visuelle ». Ses quinze planches regroupent le logo, ses règles d’utilisation, les couleurs, les typographies, le langage graphique et les déclinaisons sur des supports imprimés et numériques. Le symbole original présenté dans le fichier est conservé ; la charte organise ses versions, ses signatures et ses applications.

L’ensemble repose sur les éléments suivants :

- un logo au format SVG réutilisé dans l’en-tête, les pages de démarche et l’espace d’administration ;
- le nom de la Daara présenté en français et en arabe ;
- des fonds vert très sombre, des accents dorés et des textes clairs ;
- un motif géométrique discret en arrière-plan de certaines pages ;
- des titres décoratifs et des éléments graphiques associés à un univers institutionnel et islamique.

La palette de la charte comprend le vert nuit #080F0B, le vert profond #0C1A0E, l’or principal #C8A94B, l’or clair #E6C97A, l’ivoire #F6F3E9 et le blanc #FFFFFF. Les fonds sombres et les ors sont également employés dans les styles du site. Le contraste entre surfaces sombres et détails dorés distingue les titres, les actions, les bordures et certains ornements. Le motif géométrique est réalisé avec des formes fines et apparaît à faible opacité afin de rester en arrière-plan.

La feuille globale définit des variables pour les fonds, les cartes, les nuances de vert, les accents dorés, les textes et les bordures. Ces variables constituent une base commune aux composants. Des modules spécifiques adaptent les formulaires et l’administration à leurs usages.

| Élément graphique observé | Rôle dans l’interface | Enjeu de lisibilité et d’usage |
|---|---|---|
| Vert très sombre et fonds voisins | Fond principal des pages et des espaces de formulaire. | Vérifier la lisibilité des textes et des éléments secondaires sur chaque écran. |
| Vert plus lumineux | Accent de certains états, éléments de navigation ou repères. | Ne pas utiliser la couleur seule pour communiquer un état. |
| Or et or clair | Titres, actions principales, bordures et détails de marque. | Contrôler le contraste des textes fins et des petits libellés. |
| Blanc et gris clair | Textes principaux et informations secondaires. | Maintenir une hiérarchie lisible entre contenu principal et aide. |
| Motif géométrique et halo décoratif | Habillage de fond, sans fonction de commande. | Préserver leur faible importance visuelle pour qu’ils ne concurrencent pas les formulaires. |

Ce tableau synthétise le rôle des couleurs dans la composition. J’ai utilisé les fonds sombres pour unifier les pages, les accents dorés pour distinguer les actions et les textes clairs pour organiser la lecture. Les règles de la charte donnent un cadre à ces choix. L’évaluation de leur lisibilité et des états interactifs est abordée dans les exigences non fonctionnelles et les contrôles du site.

Trois familles typographiques sont chargées au niveau de l’application : Jost pour les textes d’interface, Amiri pour certains contenus arabes et Cormorant Garamond pour les titres et éléments éditoriaux. Cette combinaison différencie les textes fonctionnels, l’écriture arabe et les titres. La planche typographique présente leurs rôles et leurs échantillons.

Wheeler et Meyerson (2024) abordent l’identité de marque comme un ensemble qui relie stratégie, expression visuelle et applications. Dans ce projet, j’ai traduit cette continuité par la réutilisation du logo, des couleurs et des familles typographiques sur les différents écrans.

![Déclinaisons du logo sur fonds clair et sombre](figures/figma/charte/logo.png)

*Figure 3.10 — Déclinaisons du logo sur fonds clair et sombre. Source : charte graphique du projet, export Figma.*

Les deux déclinaisons adaptent la présence du signe au fond. La version verte accompagne les documents clairs ; la version dorée s’insère dans les compositions sombres. La continuité repose sur la conservation du symbole et de ses proportions.

![Palette chromatique de la charte graphique](figures/figma/charte/couleurs.png)

*Figure 3.11 — Palette chromatique de la charte graphique. Source : charte graphique du projet, export Figma.*

La planche associe chaque teinte à ses codes pour faciliter sa réutilisation. Les verts profonds structurent les surfaces, les ors portent les accents et les fonds clairs permettent les applications documentaires. Le rôle de chaque couleur se lit ainsi dans son association aux autres teintes.

![Familles typographiques de la charte graphique](figures/figma/charte/typographies.png)

*Figure 3.12 — Familles typographiques de la charte graphique. Source : charte graphique du projet, export Figma.*

#### 3.4.1 Hiérarchie typographique et lecture

Dans les captures du formulaire, les grands titres donnent le thème de l’écran, les libellés identifient les champs et les textes d’aide expliquent les renseignements attendus. Les différences de taille, de graisse et de couleur structurent ces niveaux. Certains mots des titres sont composés en italique et en doré ; cette variation crée un accent dans le titre sans constituer une commande.

Le texte d’interface doit conserver une place suffisante face à cette dimension décorative. Les indications telles que le caractère facultatif d’une question, les consignes sur les documents ou la suite de la préinscription conditionnent la compréhension de la démarche. Leur lisibilité compte autant que celle du titre. L’examen porte donc sur la relation entre identité graphique et contenu utile à la tâche, en privilégiant leur rôle concret dans la hiérarchie et la lisibilité.

#### 3.4.2 Composition, espaces et continuité visuelle

Les captures montrent des contenus centrés, des champs alignés et des espaces séparant les étapes de lecture. L’identité et les coordonnées sont réparties en groupes ; le récapitulatif reprend ces informations dans des blocs distincts. Les bordures et les variations de fond délimitent les zones sans introduire une nouvelle page pour chaque information.

Les espaces libres séparent les groupes et marquent les transitions entre les étapes. L’écran consacré aux documents met en évidence une consigne unique : aucune pièce n’est à transmettre pendant la préinscription. Cette composition donne une place autonome à l’explication.

L’identité est reprise dans les pages publiques, les formulaires autonomes et l’administration. Les styles ne sont toutefois pas entièrement centralisés : le site public utilise principalement une feuille globale, tandis que les formulaires et l’administration ont leurs propres modules de styles. La continuité graphique repose ainsi sur des principes communs, avec des variations adaptées à la consultation publique, à la saisie et au traitement administratif.

#### 3.4.3 Relation entre photographie, identité et contenu

La photographie de l’accueil introduit une représentation du lieu dans une composition jusque-là structurée par les textes et les signes graphiques. Sur ordinateur, elle occupe la partie droite de l’écran, tandis que le nom, la présentation et les appels à l’action se situent à gauche. Cette répartition donne à l’image une fonction de présentation et laisse aux textes la responsabilité d’expliquer l’objet du site et les démarches proposées.

Le dégradé sombre crée une transition entre les deux parties. Il atténue les détails photographiques près du texte et reprend les teintes dominantes de l’interface. Le traitement relie ainsi l’image à la palette verte et dorée, tout en laissant aux titres et aux boutons le premier niveau de lecture.

Le cadrage participe lui aussi à la hiérarchie. La photographie conserve des repères architecturaux reconnaissables, tandis que les titres et les boutons restent les éléments auxquels sont associées les actions. La distinction entre fonction illustrative et fonction interactive évite d’attribuer à une image décorative le rôle d’une commande. Le sens de la démarche demeure porté par des libellés explicites, indépendamment de l’interprétation du visuel.

Sur la capture mobile, la relation change : le texte et les boutons précèdent la photographie dans une composition verticale. La continuité de l’identité ne repose donc pas sur la reproduction exacte de la disposition sur ordinateur, mais sur la conservation des couleurs, des niveaux typographiques et de l’ordre des informations utiles. Cette variation montre que l’adaptation graphique concerne la hiérarchie autant que les dimensions des éléments.

#### 3.4.4 Déclinaisons de l’identité et règles d’utilisation

La charte distingue deux versions du logo selon le fond : une version verte pour les supports blancs ou ivoire et une version dorée pour les supports sombres. Ces compositions conservent le même symbole et évitent de multiplier les signes d’identification. Le choix de la version répond à la lisibilité de l’ensemble et au contexte du support.

Une zone de protection est définie autour du logo. La planche recommande une marge correspondant au cinquième de sa largeur, afin d’éviter que les textes, bordures ou autres éléments ne viennent concurrencer sa lecture. Elle demande de conserver les proportions, de ne pas étirer ou incliner le symbole et de ne pas lui ajouter d’ombre, de contour ou d’effet décoratif. Ces règles rendent les usages reproductibles.

![Protection et règles d’utilisation du logo](figures/figma/charte/usages.png)

*Figure 3.13 — Protection et règles d’utilisation du logo. Source : charte graphique du projet, export Figma.*

Le langage graphique associe des espaces généreux, des alignements réguliers, des filets dorés et des formes géométriques simples. Les photographies occupent une fonction de présentation du lieu et sont intégrées dans une composition qui préserve la lecture des contenus. L’ensemble prolonge les principes de hiérarchie et de continuité déjà employés dans les maquettes.

#### 3.4.5 Applications sur les supports de communication

La charte étend l’identité au-delà du site. Elle contient des propositions de papier à en-tête et de carte de visite, de carte d’étudiant et de badge, de certificat, d’affiche et de brochure, de publications pour les réseaux sociaux et de signalétique. Les gabarits reprennent les mêmes couleurs, signatures et familles typographiques tout en adaptant leur composition à la fonction de chaque support.

![Papeterie administrative et carte de visite](figures/figma/charte/papeterie.png)

*Figure 3.14 — Papeterie administrative et carte de visite. Source : charte graphique du projet, export Figma.*

Le papier à en-tête réserve une zone centrale à la correspondance ; la carte de visite hiérarchise l’identité, la fonction et les coordonnées. Les autres supports suivent cette logique : une carte d’étudiant distingue l’identification, un certificat donne la priorité au nom et à l’objet de la reconnaissance, et une affiche rend immédiatement visible la démarche proposée. Les informations à personnaliser restent indiquées dans les gabarits. Ces propositions constituent des livrables graphiques ; leur impression ou leur utilisation institutionnelle n’est pas présentée comme réalisée.

#### 3.4.6 Traduction de la charte dans les interfaces

Une planche dédiée au web présente la navigation, les boutons principaux et secondaires, les champs, les cartes de programmes et un message de confirmation. Elle fait le lien entre les éléments de l’identité et les composants servant à consulter ou à saisir des informations.

![Principes graphiques des interfaces web](figures/figma/charte/interfaces.png)

*Figure 3.15 — Principes graphiques des interfaces web. Source : charte graphique du projet, export Figma.*

Dans l’exemple d’accueil sur fond sombre, l’action de préinscription se distingue par une surface dorée. Sur fond clair, la planche propose un bouton principal vert et un bouton secondaire à contour. Les libellés et les champs suivent des alignements réguliers. Cette planche expose une grammaire visuelle commune, tandis que les maquettes détaillées précisent son application dans les pages et le parcours de préinscription.

La charte inclut enfin des recommandations de préparation des fichiers : conserver un logo vectoriel, prévoir des exports numériques adaptés et vérifier les paramètres d’impression avec le prestataire. Les valeurs CMJN de la palette sont indicatives. Les gabarits doivent être adaptés au format, au profil colorimétrique et aux contraintes du support retenu.

### 3.5 Conception des interfaces publiques

#### 3.5.1 Page d’accueil

La page d’accueil combine une introduction avec des appels à l’action, une présentation de l’identité, des accès aux formations et des liens vers d’autres rubriques. Les titres, textes courts, cartes et éléments graphiques doivent permettre au visiteur de comprendre l’objet du site et de se diriger vers une formation ou une démarche. L’ordre de ces contenus joue un rôle de guidage : présenter d’abord l’organisme et sa proposition, puis donner accès aux programmes et aux démarches. Cette logique est à confronter aux priorités des futurs apprenants, des parents, des étudiants et des partenaires, qui n’ont pas encore été consultés dans le cadre d’une évaluation.

Les corrections éditoriales ont retiré les chiffres, témoignages, partenaires et annonces fictifs. La composition met en avant la présentation de la Daara et l’accès aux programmes. Les informations pratiques encore inconnues restent à confirmer auprès de l’établissement.

#### 3.5.2 Page des programmes

La page Programmes présente quatre cartes, une rangée de filtres et des fenêtres de détail. Les filtres permettent de réduire l’affichage par catégorie, tandis que chaque carte ouvre une fenêtre contenant davantage d’informations et un lien vers la préinscription. Ce choix donne accès aux détails sans obliger le visiteur à changer de page. Les cartes hiérarchisent le contenu entre un titre, une description courte, des étiquettes thématiques et une action. La structure commune des cartes présente les mêmes catégories d’information pour chaque section.

La structure reflète quatre sections distinctes. Les deux sections primaires doivent disposer de descriptions propres, avec leurs durées respectives de trois et six ans. La liste détaillée de leurs matières, leurs progressions et leurs conditions d’accès restent à valider auprès de la Daara. La présentation visuelle doit permettre de comparer les informations connues et de repérer celles qui restent non confirmées.

#### 3.5.3 Formulaires

Le formulaire de préinscription se trouve sur une page dédiée, avec une présentation de marque et une progression par étapes. Le parcours comprend le choix d’une démarche, la saisie des renseignements, des sélections complémentaires et une étape de relecture avant soumission. Les pièces prévues sont indiquées comme à transmettre plus tard ; elles ne sont pas téléversées avec la préinscription.

Les captures du chapitre 5 permettent de décrire le parcours observé plus précisément : choix d’une section ou d’un parcours ; saisie de l’identité et des coordonnées ; description du projet ou de la demande ; question facultative sur la manière dont la personne a connu la Daara ; information sur les pièces ; récapitulatif, consentement et envoi ; puis confirmation. Cette séquence répartit la saisie et rend possible une relecture avant soumission.

La candidature possède un formulaire distinct et permet le dépôt de documents dans la version observée. Ces parcours répondent à des fonctions distinctes : la préinscription constitue une première manifestation d’intérêt suivie d’un appel de la Daara ; la candidature recueille les informations et pièces prévues par l’application. L’usage institutionnel de ce second parcours reste à confirmer.

Le formulaire de contact est organisé en étapes et comporte des retours visuels. Les libellés, champs obligatoires, messages de validation et d’erreur doivent guider la saisie. Les informations demandées doivent être limitées aux besoins de la démarche et accompagnées d’une explication sur leur utilisation. Dans les deux formulaires, les états de progression, de chargement, de réussite et d’échec forment une partie intégrante de l’interface : ils informent la personne de ce que l’application attend ou de ce qu’elle a reçu.

Le découpage d’une tâche en étapes et la présentation de l’information sous forme de cartes font partie des modèles d’interaction recensés par Tidwell, Brewer et Valencia (2020). Je les mobilise ici pour expliquer deux choix : répartir la saisie de la préinscription et présenter les formations dans des cartes comparables.

### 3.6 Interfaces d’administration

L’espace d’administration reprend la marque et la palette générale tout en proposant une structure distincte du site public. La barre latérale donne accès aux dossiers et aux informations du compte ; une version mobile simplifie cette présentation. Les écrans de dossier permettent aux comptes autorisés de consulter les demandes et d’accéder aux actions disponibles dans l’application.

Les figures 4.6 et 4.7 présentent la liste des dossiers et la gestion du statut avec des données fictives. Elles montrent la place des informations, la distinction entre consultation et modification et la visibilité des commandes.

### 3.7 Fonctionnement technique de la plateforme

La plateforme comporte une interface visible, réalisée avec Next.js et React, et une partie serveur, développée avec Laravel, qui utilise MySQL pour conserver les demandes. Le frontend correspond aux écrans et aux interactions dans le navigateur ; le backend reçoit et traite les informations ; la base de données assure leur conservation. L’API, ou interface de programmation applicative, définit les échanges entre ces deux parties. Pour le visiteur, ce fonctionnement se traduit par une suite simple : renseigner le formulaire, relire les informations, envoyer la demande et recevoir un message indiquant le résultat.

Le serveur vérifie les données reçues et les enregistre lorsqu’elles sont acceptées. L’espace d’administration permet ensuite aux personnes autorisées de consulter les demandes. Cette organisation constitue le support technique des interfaces étudiées dans ce mémoire. L’analyse porte principalement sur la manière dont les écrans expliquent les actions et leurs conséquences.

La confirmation de préinscription informe de la réception de la demande ; elle ne vaut pas admission définitive. Le rappel téléphonique demeure une intervention humaine de la Daara. Cette distinction est essentielle dans la rédaction des messages, afin que l’interface n’annonce pas une décision ou un délai que l’application ne peut garantir.

#### 3.7.1 Organisation des données métier

Le schéma représente les tables utiles à la compréhension des démarches. Les contacts, préinscriptions, demandes d’activité et candidatures sont conservés séparément. Une candidature peut recevoir plusieurs pièces et plusieurs changements de statut. Chaque changement de statut est rattaché à un utilisateur administrateur.

![Schéma relationnel simplifié de la base de données](figures/schema-donnees.png)

*Figure 3.16 — Schéma relationnel simplifié de la base de données. Source : migrations Laravel du projet.*

La clé primaire identifie une ligne ; la clé étrangère relie cette ligne à son dossier ou à son auteur. La référence métier, unique, permet de retrouver une demande dans l’administration. Les fichiers restent sur le stockage privé : MySQL conserve leur nom, leur emplacement et les métadonnées de contrôle. Le schéma présente les attributs principaux et les relations utiles au mémoire.

### 3.8 Adaptation, accessibilité et protection des données

Les règles d’adaptation modifient les dispositions de navigation, de formulaire et d’administration selon la largeur de l’écran. Les textes alternatifs, les libellés et les attributs du menu donnent des repères supplémentaires. Les WCAG 2.2 constituent une référence pour prolonger les contrôles de contraste, de navigation au clavier et d’agrandissement du texte (W3C, 2023).

Les formulaires regroupent les informations nécessaires à la démarche et demandent un consentement avant l’envoi. Les pièces de candidature sont conservées dans un espace privé ; leur consultation passe par une commande réservée aux comptes habilités. La finalité de la collecte et le rôle du consentement sont expliqués à proximité de l’action d’envoi.

### 3.9 Synthèse du chapitre

La solution associe une vitrine publique, des formulaires et un espace d’administration autour d’une identité visuelle dominée par le vert sombre et l’or, d’un logo bilingue et de typographies différenciées. Les pages orientent les visiteurs vers les formations, le contact et la préinscription. Les formulaires distinguent la préinscription de la candidature et proposent une saisie organisée en étapes.

La conception met en relation la présentation institutionnelle, le choix d’une formation et la première démarche en ligne. La charte graphique documente le logo, la palette, les typographies et leurs applications. Les maquettes Figma rendent visibles les choix de composition ; le prototype illustre les enchaînements disponibles du parcours. Les captures du site documentent séparément la candidature et l’administration. Le chapitre suivant montre l’intégration de ces principes dans le site réalisé.

## Chapitre 4 — Réalisation graphique et intégration des interfaces

### 4.1 Introduction

Ce chapitre présente les interfaces développées et leur intégration dans l’application. Il examine la mise en place de l’identité visuelle, l’organisation des composants, le déroulement des formulaires et les messages adressés au visiteur. Les captures de la section 4.8 documentent le site réalisé ; la charte et les maquettes du chapitre 3 explicitent les choix visuels et les parcours.

La contribution en Infographie et Multimédia apparaît dans l’articulation entre présentation graphique et interaction : donner une place aux informations, différencier les actions, organiser la lecture et rendre les étapes d’une démarche compréhensibles. Les fonctions serveur sont présentées brièvement pour expliquer ce qui se passe après l’envoi d’un formulaire.

### 4.2 Outils et intégration de la direction graphique

Le frontend utilise Next.js, React et TypeScript. Les styles CSS définissent les couleurs, les polices, les espacements, les dispositions et les états visuels. Ces outils ont servi à concevoir puis ajuster les interfaces directement dans le site. Figma complète ce travail par les maquettes, le prototype et la charte graphique. L’intégration donne aux composants leur comportement réel : saisie des champs, validation, navigation et échanges avec le serveur.

Le logo SVG, la palette verte et dorée ainsi que les textes en français et en arabe sont repris dans plusieurs espaces. Jost est employée pour les textes d’interface, Cormorant Garamond pour des titres et Amiri pour certains contenus arabes. L’intégration associe ainsi une identité reconnaissable à une différenciation des niveaux de lecture. L’identité associe des textes français et arabes ; les commandes principales sont rédigées en français.

La navigation, le pied de page et plusieurs éléments visuels sont réutilisés. Une modification d’un composant partagé peut donc se retrouver dans plusieurs pages. Les formulaires et l’administration possèdent aussi des styles spécifiques, afin d’adapter la présentation à leurs tâches. Cette organisation demande une attention particulière à la continuité graphique : l’espacement, l’apparence des boutons et la hiérarchie des textes doivent rester cohérents lorsque le visiteur passe d’une rubrique à une démarche.

### 4.3 Réalisation des pages et des composants visuels

#### 4.3.1 Accueil et repères de navigation

L’accueil réunit une introduction, des appels à l’action et des blocs de présentation des formations et de la Daara. La navigation commune donne accès aux rubriques, tandis que le pied de page rassemble des liens et des informations pratiques. Ces éléments constituent des repères récurrents dans la consultation du site.

La hiérarchie visuelle associe des titres de grande taille, des textes de présentation et des éléments plus compacts pour les actions. Le visiteur peut ainsi identifier plusieurs niveaux d’information.

Les pages de préinscription et de candidature utilisent un en-tête propre à la démarche. Le logo maintient le lien avec l’identité générale. Le lien « Dossier avec pièces : candidature » et les textes introductifs expliquent la distinction : la préinscription est un premier contact sans document, tandis que la candidature permet de déposer des pièces.

#### 4.3.2 Cartes de programmes et consultation des détails

La page Programmes propose quatre cartes et des filtres de catégorie. Chaque carte articule un titre, une description, des étiquettes et une action. L’ouverture d’une fenêtre de détail permet de consulter davantage d’informations et d’accéder à la préinscription.

Ce dispositif présente une vue d’ensemble avant le détail. Le visiteur ouvre une section pour lire son contenu, puis ferme la fenêtre pour reprendre la comparaison. Le bouton de fermeture conserve une place stable dans l’angle supérieur.

Les quatre cartes correspondent à la Section Coranique, à la Section Majaliss, au Primaire accéléré et au Primaire normal. Le compteur et le titre de la page reprennent cette organisation. Les deux programmes primaires doivent être différenciés dans leur contenu, en plus de l’affichage des durées de trois et six ans. La capture du détail coranique documente l’état ouvert de la fenêtre.

#### 4.3.3 Boutons, champs et repères visuels

Les captures de préinscription montrent une différenciation entre le bouton principal doré et le bouton de retour plus discret. Cette différence de traitement met en évidence la poursuite du parcours, tout en conservant une possibilité de revenir à l’étape précédente. Les libellés changent selon l’action : passer à l’étape suivante, vérifier le dossier ou envoyer la préinscription.

Les champs sont regroupés sous un titre d’étape, avec des libellés placés au-dessus des zones de saisie. Les espacements séparent les groupes d’informations. Les cartes de choix et les cases sélectionnées utilisent une bordure, une couleur ou une marque pour rendre leur état visible. Ces traitements donnent des repères communs aux étapes du formulaire.

### 4.4 Parcours de préinscription et retours à l’utilisateur

#### 4.4.1 Choisir une section

Le premier écran présente quatre sections : Coranique, Majaliss, Primaire accéléré et Primaire normal. Les libellés distinguent les deux sections primaires et affichent leurs durées respectives de trois et six ans. La capture actualisée de la figure 5.1 montre cette organisation : chaque carte porte une étiquette de section, les deux cartes primaires indiquent leur durée et leur description précise que leurs programmes sont distincts.

Ce premier choix donne un contexte à la demande. La suite du formulaire doit conserver ce choix et le rappeler avant l’envoi, afin que la personne puisse vérifier à quelle offre sa préinscription se rapporte. La figure 5.1 illustre l’écran de sélection et la figure 5.6 montre le parcours retenu dans le récapitulatif.

#### 4.4.2 Répartir la saisie en étapes

Après le choix initial, le formulaire affiche une progression en cinq étapes : identité, projet, découverte de la Daara, information sur les documents, puis vérification du dossier. Le découpage présente successivement les informations demandées. Le titre de chaque écran et l’indicateur de progression servent de repères dans cette séquence.

L’étape d’identité rassemble les coordonnées ; celle du projet propose un niveau d’étude et un message libre. La question facultative sur la découverte de la Daara porte le titre « Comment nous avez-vous connus ? ». Cet intitulé annonce directement le contenu de l’étape.

L’écran consacré aux documents indique qu’aucune pièce n’est demandée à ce stade et que la Daara précisera les besoins éventuels. La consigne distingue cette première démarche de la candidature avec pièces jointes.

#### 4.4.3 Relire et corriger avant l’envoi

Le récapitulatif regroupe les informations en blocs : identité et coordonnées, projet, parcours choisi et consignes sur les documents. Des commandes de modification sont présentes. Cette composition permet de retrouver une catégorie d’information sans relire tout le formulaire dans son ordre de saisie.

Le récapitulatif affiche le texte intégral du message, y compris ses retours à la ligne. Les commandes de modification permettent de revenir à la saisie et de corriger les informations. La nouvelle capture montre le message fictif complet, ainsi que le parcours choisi et les coordonnées.

La zone de consentement précède le bouton final. Une explication indique ensuite que la Daara appellera pour communiquer les étapes suivantes, sans annoncer de délai précis. Cette position rapproche l’engagement de la personne et l’explication de la suite de la démarche.

#### 4.4.4 Confirmer la réception sans annoncer une admission

L’écran de réussite associe une marque de validation au titre « Préinscription reçue ! » et à un texte annonçant un appel téléphonique. Il indique que la première démarche est terminée et décrit la suite attendue. La confirmation observée porte sur la préinscription ; elle ne signifie pas que la personne est définitivement inscrite.

La version initiale promettait un contact WhatsApp sous 48 à 72 heures et proposait des offres non confirmées. La correction a porté sur les choix de formation, le numéro de téléphone demandé et le message de confirmation. Cette évolution illustre le lien entre rédaction et conception d’interface : le texte d’un bouton ou d’un message détermine ce que l’utilisateur comprend de l’action accomplie.

Le chapitre 5 présente les captures du parcours de préinscription et les résultats des essais. Les vues successives expliquent le passage de la sélection initiale à la confirmation.

### 4.5 Contexte technique : transmission et conservation des demandes

Lorsque la personne envoie un formulaire, l’interface transmet les informations à l’API Laravel. Le serveur vérifie les données, enregistre les demandes acceptées dans MySQL et renvoie une réponse que l’interface traduit en confirmation ou en message d’erreur. Ces fonctions soutiennent les démarches présentées dans les écrans.

Le formulaire de candidature permet également de transmettre des pièces, contrairement à la préinscription. Les documents sont destinés à une consultation par des personnes autorisées dans l’espace de gestion. Les conditions d’utilisation de ce parcours doivent encore être confirmées par la Daara.

La réception informatique et le rappel téléphonique constituent deux étapes distinctes. Le message de confirmation indique la réception de la demande ; l’équipe intervient ensuite pour expliquer les démarches à poursuivre.

#### 4.5.1 Mise en ligne de la plateforme

J’ai mis la plateforme en ligne à l’adresse https://taysiroulhassir.vercel.app. Le frontend Next.js est hébergé sur Vercel ; l’API Laravel et la base MySQL sont hébergées sur Railway. Cette répartition conserve l’organisation du projet : le navigateur affiche les interfaces, l’API traite les demandes et la base conserve les informations. La mise en ligne rend les pages accessibles au-delà de mon poste de développement.

J’ai configuré le service Laravel avec le dossier backend comme racine de déploiement et relié ce service à MySQL. J’ai autorisé l’origine du frontend dans la configuration de l’API, puis renseigné l’adresse de cette API, terminée par /api/v1, dans la variable publique NEXT_PUBLIC_API_URL de Vercel. Le frontend a ensuite été redéployé pour prendre en compte cette adresse. Les paramètres de connexion à la base restent du côté serveur.

La mise en ligne a demandé deux ajustements principaux. Le premier déploiement Vercel utilisait le préréglage Services et échouait avec l’erreur MISSING_SERVICES. Le choix du préréglage Next.js, suivi d’un déploiement par la ligne de commande après un premier échec de liaison à GitHub, a permis d’obtenir le statut Ready. Ensuite, le premier compte administrateur ayant été créé dans la base locale, j’ai créé un compte dans le service Railway à l’aide de la commande php artisan app:create-admin. La connexion à l’administration en ligne a alors fonctionné.

Ces étapes ont permis de réaliser un essai concret : envoyer une demande de renseignements depuis le site public et la consulter dans l’administration. Le protocole et le résultat de cet essai sont décrits au chapitre 5.

Un redéploiement du frontend a intégré deux corrections issues des contrôles : la normalisation de l’adresse d’API pour la préinscription et l’application effective des filtres de programmes. Une barre oblique finale dans la configuration produisait auparavant une URL contenant deux barres successives ; le formulaire retire désormais ce suffixe avant de composer l’adresse. La nouvelle version a été vérifiée sur le domaine public.

### 4.6 Adaptation des interfaces et points de contrôle

Le projet comporte des règles de mise en page qui réorganisent les contenus selon la largeur disponible. Les nouvelles captures de l’accueil sont prises directement dans le navigateur, sans cadre de téléphone. Sur mobile, le texte et les actions précèdent la photographie. L’ouverture du menu, l’accès à Programmes et la fermeture après navigation ont été vérifiés à une largeur de 390 pixels.

L’examen des interfaces doit porter sur des éléments concrets : longueur des titres, lisibilité des libellés, place des boutons, défilement nécessaire pour atteindre la fin du formulaire et visibilité des messages. Une composition équilibrée sur grand écran peut demander une autre répartition sur un écran étroit. Les champs présentés côte à côte doivent notamment conserver un ordre de lecture compréhensible après réorganisation.

Les libellés des champs et l’indicateur de progression donnent des repères à chaque étape. Les boutons principaux, les commandes de retour et les messages de confirmation conservent une hiérarchie graphique commune sur les formats examinés.

### 4.7 Présentation de l’espace d’administration

L’espace de gestion comprend une page de connexion, une liste de dossiers et une page de détail. La liste permet de filtrer les demandes par type, de parcourir plusieurs pages de résultats et d’ouvrir un dossier. Sa fonction visuelle principale est de rendre des demandes repérables, puis de présenter leurs informations dans un espace de consultation.

La palette et la marque maintiennent une continuité avec le site public, tandis que la structure de navigation répond aux tâches du personnel. L’analyse de cet espace porte sur la hiérarchie des informations, la compréhension des libellés et l’identification des actions disponibles. Les droits d’accès sont pris en charge par l’application, mais leur détail technique ne constitue pas l’objet principal de ce mémoire.

Les figures 4.6 et 4.7 illustrent cette organisation avec des données fictives. J’ai retenu ces écrans pour présenter la continuité de l’identité graphique dans l’espace de gestion et la distinction entre repérage d’une demande et modification de son statut. Les résultats des vérifications fonctionnelles sont présentés au chapitre 5.

### 4.8 Analyse des captures du site réalisé

Les figures suivantes documentent l’application de la direction graphique à l’accueil, aux programmes, à la candidature et à l’administration. L’analyse porte sur la composition, la hiérarchie de lecture et la visibilité des actions. Les captures sont reproduites sans retouche ; les données de formulaire et de dossier sont fictives. Le parcours détaillé de préinscription figure au chapitre 5.

![Accueil sur ordinateur : identité, photographie et appels à l’action.](captures/actualisees/accueil.png)

*Figure 4.1 — Accueil sur ordinateur : identité, photographie et appels à l’action. Source : capture du site en production ; données de formulaire fictives.*

Le texte occupe la partie gauche tandis que la photographie occupe la droite. Le dégradé sombre relie les deux zones et laisse ressortir les titres dorés et les boutons. Les liens de navigation superposés à la photographie demandent un contrôle de contraste.

![Accueil en présentation mobile, menu fermé.](captures/actualisees/accueil-mobile.png)

*Figure 4.2 — Accueil en présentation mobile, menu fermé. Source : capture du site en production ; données de formulaire fictives.*

La disposition verticale conserve l’ordre de lecture : identité, présentation et actions. La nouvelle capture est prise directement dans un navigateur à une largeur de 390 pixels, sans cadre de téléphone ni encoche. Le bandeau de démonstration et le bouton de menu sont visibles.

![Vue d’ensemble des quatre sections.](captures/actualisees/programmes.png)

*Figure 4.3 — Vue d’ensemble des quatre sections. Source : capture du site en production ; données de formulaire fictives.*

Les quatre cartes partagent une structure graphique commune. Leurs titres et leurs descriptions matérialisent les quatre sections, tandis que les durées distinguent le Primaire accéléré du Primaire normal. La rangée de filtres permet de cibler une catégorie.

![Fenêtre de détail de la Section Coranique.](captures/actualisees/programme-coranique-detail.png)

*Figure 4.4 — Fenêtre de détail de la Section Coranique. Source : capture du site en production ; données de formulaire fictives.*

Le panneau développe les informations de la Section Coranique et propose une action de préinscription. La commande de fermeture permet de revenir à la vue des sections. La capture rend visible cette relation entre vue d’ensemble et détail.

![Formulaire de candidature : informations du candidat.](captures/actualisees/candidature-informations.png)

*Figure 4.5 — Formulaire de candidature : informations du candidat. Source : capture du site en production ; données de formulaire fictives.*

Le formulaire rassemble les coordonnées, le parcours demandé et le message du candidat. Les champs sont regroupés sous une hiérarchie de titres et de libellés. La zone de pièces jointes et la confirmation sont présentées au chapitre 5.

![Administration : liste de dossiers de démonstration.](captures/admin-liste.png)

*Figure 4.6 — Administration : liste de dossiers de démonstration. Source : capture de l’application développée dans le cadre de ce projet, version de démonstration.*

La liste fait apparaître une référence de dossier, un statut et une action de consultation. Cette organisation donne des repères pour identifier une demande et accéder à son traitement. Les commandes de filtre et de pagination complètent cette structure.

![Administration : gestion du statut d’une candidature de démonstration.](captures/admin-detail.png)

*Figure 4.7 — Administration : gestion du statut d’une candidature de démonstration. Source : capture de l’application développée dans le cadre de ce projet, version de démonstration.*

L’écran regroupe le choix du statut, une note facultative et la commande d’enregistrement. La disposition rapproche les informations à modifier de l’action qui les confirme. Elle différencie ainsi la consultation d’un dossier et l’intervention administrative.

![Menu mobile ouvert](captures/actualisees/menu-mobile.png)

*Figure 4.8 — Menu mobile ouvert, sans cadre de téléphone. Source : capture du site en production ; données de formulaire fictives.*

Le menu rassemble les liens de navigation sur une surface adaptée à la largeur du téléphone. Le contrôle en navigateur a vérifié son ouverture puis sa fermeture après la sélection de la page Programmes.

### 4.9 Synthèse des réalisations

La réalisation associe une identité visuelle documentée dans la charte Figma, des composants partagés, des pages d’information et des formulaires organisés en étapes. Les déclinaisons imprimées et numériques élargissent cette identité à d’autres supports de communication. La contribution en Infographie et Multimédia porte sur la composition des écrans, la hiérarchie typographique, l’usage des couleurs, les repères de navigation et la rédaction des messages qui accompagnent les démarches.

Le parcours de préinscription a été effectué jusqu’à la confirmation en local. Trois améliorations ont été intégrées : un titre explicite pour la découverte du Daara, la relecture intégrale du message libre et une explication de la différence entre candidature et préinscription. Les contrôles locaux ont vérifié le texte multiligne et sa correction avant envoi. La mise en ligne a permis de valider le parcours du formulaire de contact jusqu’à la consultation du dossier dans l’administration.

La réalisation réunit ainsi l’identité graphique, les pages publiques, les formulaires et l’administration. Le chapitre suivant présente les résultats des vérifications effectuées sur ces parcours.

## Chapitre 5 — Vérifications et évaluation de la solution

### 5.1 Introduction

Ce chapitre présente les vérifications et leurs résultats : tests automatisés locaux, parcours en navigateur et essais sur le site en production. Le contact relie l’envoi public à la consultation administrative. La préinscription et la candidature ont également été contrôlées en ligne après redéploiement.

Le déploiement de la plateforme constitue une étape supplémentaire de la réalisation. Après avoir connecté le frontend Vercel à l’API et à MySQL sur Railway, j’ai envoyé un message de test et retrouvé le dossier correspondant. Les résultats sont présentés par scénario afin de préciser les fonctions effectivement examinées.

### 5.2 Périmètre de l’évaluation

L’évaluation porte sur les parcours essentiels correspondant aux objectifs du mémoire :

- découvrir les informations de présentation de la Daara ;
- comprendre les quatre sections et choisir celle qui correspond à sa demande ;
- envoyer une demande de contact ;
- compléter et relire une préinscription ;
- envoyer une candidature avec des pièces valides ou invalides ;
- consulter et traiter les dossiers dans l’administration, selon les permissions prévues ;
- vérifier l’affichage des pages et formulaires sur ordinateur et téléphone.

Les scénarios retenus relient une action à un résultat attendu : ouvrir une rubrique, retrouver une section, relire une demande, envoyer un formulaire ou consulter un dossier. L’examen du prototype porte séparément sur les transitions entre les écrans maquettés. Il ne remplace pas les essais des formulaires connectés du site.

### 5.3 Méthode de vérification

Les vérifications combinent l’examen du dépôt, les requêtes HTTP, les tests automatisés et les interactions dans Chrome. Les essais ont d’abord été conduits en local. Le test de contact en production a ensuite été consigné dans le rapport de déploiement. Les contrôles complémentaires utilisent le frontend Vercel et l’API Railway. Les formulaires sont remplis avec des données fictives et une pièce PDF portant explicitement la mention de test.

L’inspection visuelle porte sur la hiérarchie des informations, la cohérence des termes, les retours après une action et les possibilités de correction. Ces axes rejoignent les heuristiques de visibilité de l’état du système, de cohérence et de prévention des erreurs proposées par Nielsen (1994).

### 5.4 Scénarios fonctionnels et résultats observés

Les codes HTTP du tableau indiquent la réponse du serveur : 200 correspond à une requête réussie, 401 à un accès nécessitant une authentification, 409 à un conflit et 422 à des données refusées par la validation. L’idempotence désigne ici la protection contre la création répétée d’une même demande lorsque l’envoi est rejoué avec la même clé et les mêmes données.

| Réf. | Scénario | Résultat attendu | Résultats observés et environnement |
|---|---|---|---|
| VF-01 | Ouvrir la page d’accueil et suivre les liens vers Programmes, Daara, Mission et Contact. | Les pages s’ouvrent, la navigation reste cohérente et aucune page essentielle n’est introuvable. | Réussi en production : liens de navigation suivis depuis l’accueil vers Programmes, Mission, Daara et Contact. Chaque page s’ouvre et affiche son titre. |
| VF-02 | Depuis Programmes, distinguer les quatre sections et comparer les deux sections primaires. | Quatre sections distinctes ; Primaire accéléré de trois ans et Primaire normal de six ans, avec des programmes différents. | Réussi sur la version corrigée : quatre sections, filtres par catégorie et ouverture puis fermeture des quatre fiches. Les deux sections primaires indiquent trois et six ans. |
| VF-03 | Envoyer une demande de contact avec des données de test et la retrouver dans l’administration. | Le message envoyé depuis le site est enregistré et consultable par un compte autorisé. | Réussi en ligne : le message « Demande de renseignements test » a été retrouvé sous la référence MSG-20261203-4560, puis ouvert dans l’administration. Son contenu et son consentement étaient consultables. Les essais locaux avaient également vérifié la réponse HTTP 200 et les cas de répétition avec une même clé. |
| VF-04 | Envoyer une préinscription complète, relire le récapitulatif et confirmer. | Le récapitulatif correspond à la saisie ; la confirmation explique la suite de la démarche. | Réussi en ligne après redéploiement : relecture intégrale du message, consentement, envoi et écran « Préinscription reçue ! ». L’API répond HTTP 200 avec la référence PRE-2026-6195. |
| VF-05 | Envoyer une préinscription avec un champ requis manquant ou un consentement absent. | La demande est refusée avec un message compréhensible et aucune soumission incomplète n’est créée. | Consentement absent : l’envoi reste bloqué dans le navigateur. Une requête API sans e-mail ni consentement reçoit HTTP 422. Les tests locaux vérifient les refus de validation et l’absence de création correspondante. |
| VF-06 | Envoyer une candidature avec un PDF valide, puis essayer un format interdit et un fichier trop volumineux. | Le fichier valide est associé au dossier ; les cas interdits sont refusés avec un message adapté. | Réussi pour l’envoi en ligne : PDF de 629 octets accepté, dossier APP-2026-2454, réponse HTTP 200 avec métadonnées de la pièce. Le formulaire refuse un fichier TXT et un PDF de 6 Mo. La récupération administrative et la conservation après redéploiement restent à contrôler. |
| VF-07 | Se connecter avec un compte autorisé, consulter la liste, ouvrir un dossier et vérifier les filtres et la pagination. | Le compte autorisé retrouve les dossiers et consulte leurs informations. | Connexion, liste et détail du contact vérifiés en production. En local, les tests de l’API et de l’interface vérifient le filtre, les pages suivante/précédente, le retour en première page après filtrage et les boutons de fin de liste. Ces interactions restent à reproduire dans l’administration distante. |
| VF-08 | Essayer les actions d’administration avec et sans la permission correspondante. | L’action autorisée réussit ; l’action non autorisée est refusée et le refus est traité comme prévu. | Tests automatisés backend réussis pour les actions autorisées et refusées : consultation, téléchargement, changement de statut et suppression. |
| VF-09 | Vérifier l’affichage sur ordinateur et téléphone, puis ouvrir le menu mobile. | Le contenu et les contrôles restent accessibles sur les formats examinés. | Réussi pour les formats examinés : vues ordinateur à 1440 px et mobile à 390 × 844 px ; ouverture du menu, accès à Programmes puis fermeture. Aucun débordement horizontal détecté dans la vue mobile contrôlée. |

Les essais HTTP initiaux ont été réalisés sur le frontend local et l’API Laravel reliée à une base de test dédiée. Les essais en ligne utilisent, quant à eux, les services déployés sur Vercel et Railway. Cette séparation permet de distinguer les résultats locaux du parcours effectivement vérifié en ligne.

Le parcours de préinscription en ligne a atteint la confirmation après redéploiement. Les captures ci-dessous montrent les étapes de saisie et la suite annoncée : un appel téléphonique de la Daara.

#### 5.4.1 Validation du contact dans l’environnement en ligne

Le test de contact en production avait pour objectif de vérifier qu’une demande envoyée depuis le formulaire public pouvait être retrouvée et lue dans l’administration. Le frontend était déployé sur Vercel avec le statut Ready. L’API Laravel, hébergée dans le service Railway comfortable-hope, répondait à la route /api/v1/health avec le contenu {"status":"ok","database":"up"}. Ce contrôle indiquait que l’API pouvait joindre sa base MySQL au moment de l’essai.

J’ai envoyé le message « Demande de renseignements test » depuis le site https://taysiroulhassir.vercel.app. Après connexion à l’espace d’administration avec le compte créé dans l’environnement distant, j’ai retrouvé la référence MSG-20261203-4560 dans les dossiers, puis ouvert sa fiche. Le détail présentait le message et les informations de consentement.

Le résultat attendu est donc atteint pour ce parcours : la saisie sur l’interface publique est transmise à Laravel, enregistrée dans MySQL et rendue consultable dans l’administration. La vérification établit la continuité entre les deux interfaces et le stockage distant. Pour le projet, cette étape donne une application concrète au travail de conception : le formulaire public et la fiche administrative représentent les deux extrémités d’une même demande.

La réception d’une notification par e-mail reste un contrôle distinct, présenté dans les limites de l’évaluation. Le résultat du contact repose ici sur la consultation effective du dossier, et non sur un courriel de confirmation.

#### 5.4.2 Préinscription et candidature en production

Le premier essai de préinscription en production a permis de repérer une erreur d’adresse : le formulaire appelait une route contenant une double barre oblique et recevait une réponse HTTP 404. Après correction, test automatisé et redéploiement, le parcours a été repris. La relecture restitue l’intégralité du message saisi et le consentement reste nécessaire pour activer l’envoi. L’API a ensuite répondu HTTP 200 avec la référence PRE-2026-6195 ; le navigateur a affiché « Préinscription reçue ! ».

Le parcours de candidature a été vérifié avec des coordonnées fictives et un PDF de 629 octets. Le premier dossier, APP-2026-3068, a été accepté lors du premier essai. L’essai suivant le redéploiement a produit la référence APP-2026-2454. La réponse de l’API contient le nom de la pièce, son type PDF et sa taille. Dans le même formulaire, un fichier TXT et un fichier de 6 Mo ont été refusés avant l’envoi.

Ces contrôles confirment la transmission des deux démarches et l’affichage du résultat. Le dossier de candidature et le fichier de test servent de points de repère pour la vérification administrative complémentaire décrite en section 5.7.

#### Captures du parcours de préinscription

Les figures suivantes présentent le parcours vérifié en ligne. Elles montrent les libellés corrigés, le message complet dans le récapitulatif et l’écran de confirmation. Les données de test restent visibles pour documenter la cohérence entre saisie et relecture.

![Choix parmi les quatre sections et durées des sections primaires](captures/actualisees/choix.png)
*Figure 5.1 — Choix parmi les quatre sections : Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans. Source : capture du site en production ; données de formulaire fictives.*

![Saisie des informations d’identité](captures/actualisees/identites.png)
*Figure 5.2 — Étape d’identité et de coordonnées. Source : capture du site en production ; données de formulaire fictives.*

![Saisie du projet](captures/actualisees/projets.png)
*Figure 5.3 — Étape du projet et des motivations. Source : capture du site en production ; données de formulaire fictives.*

![Choix des moyens par lesquels le candidat a connu la Daara](captures/actualisees/parcours.png)
*Figure 5.4 — Question facultative sur la découverte de la Daara. Source : capture du site en production ; données de formulaire fictives.*

![Information sur les documents à transmettre](captures/actualisees/documents.png)
*Figure 5.5 — Information indiquant qu’aucune pièce n’est demandée à cette étape. Source : capture du site en production ; données de formulaire fictives.*

![Récapitulatif de la préinscription](captures/actualisees/recap.png)
*Figure 5.6 — Récapitulatif avant envoi. Source : capture du site en production ; données de formulaire fictives.*

![Consentement au traitement des données et rappel téléphonique annoncé](captures/actualisees/consentement.png)
*Figure 5.7 — Consentement et rappel des étapes suivant l’envoi. Source : capture du site en production ; données de formulaire fictives.*

![Confirmation de la préinscription](captures/actualisees/valide.png)
*Figure 5.8 — Confirmation de réception et annonce d’un appel sans délai fixe. Source : capture du site en production ; données de formulaire fictives.*

![Pièces jointes du formulaire de candidature](captures/actualisees/candidature-pieces.png)

*Figure 5.9 — Zone de dépôt des pièces et consentement de candidature. Source : capture du site en production.*

![Confirmation de la candidature avec pièce jointe](captures/actualisees/candidature-confirmee.png)

*Figure 5.10 — Confirmation de la candidature APP-2026-2454 et de la pièce reçue. Source : capture du site en production ; données fictives.*

### 5.5 Tests automatisés présents dans le dépôt

Un test automatisé exécute une vérification programmée et compare le résultat obtenu au résultat attendu. Une assertion correspond à un contrôle effectué au sein d’un test : un même test peut en comporter plusieurs. Les nombres présentés ci-dessous décrivent donc des vérifications informatiques, et non un nombre de personnes ayant essayé le site.

Le dépôt contient des tests frontend avec Vitest et Testing Library, ainsi que des tests backend Laravel/PHPUnit. Les tests frontend portent notamment sur le formulaire de candidature, les limites des pièces jointes, la construction de la requête multipart, les messages d’erreur, l’API d’administration et la génération des clés d’idempotence.

La suite frontend a réussi avec 35 tests répartis dans six fichiers. Les nouveaux contrôles portent sur les quatre sections, la relecture et la modification d’un message long, la normalisation de l’URL de préinscription, le filtrage des programmes et la pagination de l’administration. La vérification TypeScript a réussi. La compilation de production a également réussi ; elle conserve six avertissements CSS liés aux animations existantes.

Les tests backend couvrent les soumissions, l’authentification, les permissions, la consultation des dossiers, les filtres, la pagination, les statuts et le téléchargement des documents. La suite PHPUnit a de nouveau réussi : 119 tests et 817 assertions. Elle utilise une base MySQL locale dédiée aux essais. La vérification locale avait également validé Pint et PHPStan.

Les tests automatisés vérifient des comportements reproductibles : données acceptées ou refusées, références de dossier, accès autorisés et interactions de l’interface. Ils complètent les observations du navigateur et les essais sur les services déployés.

### 5.6 Portée de l’évaluation et protocole complémentaire

Les parcours contrôlés permettent d’examiner la progression, la relecture, les messages d’erreur et la confirmation. Une évaluation exploratoire auprès des publics concernés constitue la prochaine étape pour apprécier leur compréhension des écrans.

Une évaluation exploratoire constitue un prolongement du travail. Elle pourrait réunir des personnes représentant plusieurs publics et leur proposer des tâches concrètes : identifier les quatre sections, expliquer la différence entre les deux sections primaires, commencer une préinscription, retrouver une information de contact et décrire la suite annoncée après l’envoi. Les conditions d’observation devraient distinguer les tâches réalisables avec les informations actuelles de celles qui dépendent de contenus institutionnels encore non confirmés.

Le protocole proposé repose sur l’observation des actions, des hésitations, des demandes d’aide et des erreurs, suivie d’un court échange sur la compréhension des écrans. Le nombre et le profil des participants, le matériel utilisé, les tâches et les critères d’analyse seraient consignés. Cette démarche fournirait des indications pour améliorer les interfaces, sans conférer à un petit échantillon de convenance une représentativité statistique.

### 5.7 Limites de l’évaluation

Le prototype Figma couvre les parcours maquettés de l’accueil, des programmes et de la préinscription. Les pages Actualités, Contact, Candidature et Vie associative restent à maqueter et à relier ; deux interactions vers Mission restent à reprendre après leur refus par Figma. Les formulaires du prototype simulent la progression avec des données préremplies, sans connexion à une base de données. Ces limites concernent le prototype ; les résultats des essais du site sont présentés séparément en section 5.4.

Le contact a été consulté dans l’administration ; la préinscription et la candidature ont atteint leur confirmation en ligne. La récupération du PDF depuis l’administration distante, ainsi que les filtres et la pagination sur les données de production restent à vérifier. Les tests locaux couvrent notamment le téléchargement autorisé et les interactions de filtrage et de pagination. Le contrôle de l’hébergement recense un volume persistant pour MySQL, mais aucun volume attaché au service Laravel. Le code enregistre les pièces sur un disque local privé : leur conservation après remplacement du conteneur doit donc être assurée par un volume persistant ou un stockage externe, puis vérifiée. Aucun redéploiement du backend n’a été provoqué pour cet essai.

La réception effective des notifications par e-mail reste à vérifier. La configuration de la session utilisait Brevo en SMTP et Railway affichait une période d’essai. La documentation Railway précise que le SMTP sortant est désactivé pour les forfaits Trial, Free et Hobby, qui doivent utiliser une API HTTPS pour l’envoi transactionnel (Railway, s. d.). L’adaptation de Laravel à l’API HTTPS de Brevo, la configuration du traitement de la file d’attente et un essai de réception constituent donc des travaux à poursuivre ; ils n’ont pas été réalisés pendant cette session.

La version de la notice de consentement doit être rapprochée de la valeur CONSENT_VERSION, renseignée dans la configuration de production. Les responsables de la Daara doivent également valider les informations pratiques : frais, conditions d’admission, pièces, coordonnées et modalités d’accueil.

Les observations du terrain sont un retour d’expérience personnel portant sur plus de dix ans. L’étude ne comprend pas d’essai auprès des publics ciblés ni de mesure comparative du temps gagné, des inscriptions ou de la satisfaction. Un audit complet d’accessibilité prolongera les contrôles de navigation et d’affichage.

Ces limites définissent la poursuite du projet : validation institutionnelle des contenus, vérifications d’exploitation et observation des usages.

### 5.8 Synthèse du chapitre

Les vérifications confirment plusieurs résultats complémentaires : 35 tests frontend et 119 tests backend réussis, navigation et menu mobile opérationnels sur les formats examinés, formulaires de préinscription et de candidature acceptés en ligne après les corrections. Les essais ont aussi permis de résoudre un défaut de filtre et une erreur de composition de l’adresse d’API.

Le contact MSG-20261203-4560 relie une demande publique à sa consultation administrative. La préinscription PRE-2026-6195 et la candidature APP-2026-2454 confirment la réception des démarches par l’API de production. Les pièces et leur suivi administratif constituent les vérifications d’exploitation à poursuivre.

## Conclusion générale

### Réponse à la problématique

Ce mémoire avait pour objectif de répondre à la question suivante : comment concevoir une identité visuelle et des interfaces web qui valorisent Daara Taysiroul Hassir et facilitent l’accès aux informations, la prise de contact et la préinscription pour ses publics ?

Le travail a abouti à une plateforme web mise en ligne, comprenant une vitrine publique, des pages consacrées aux formations et à la présentation de la Daara, des formulaires de contact et de démarche, ainsi qu’un espace d’administration. La conception associe un logo bilingue, une palette dominée par le vert sombre et l’or, des choix typographiques différenciés et des composants réutilisés dans plusieurs espaces. La navigation et les formulaires visent à orienter le visiteur depuis la découverte de l’organisme jusqu’à l’envoi d’une demande. Le dépôt met également en œuvre un frontend Next.js et React, une API Laravel et une base de données MySQL.

Le projet apporte une réponse concrète à la problématique de conception : réunir la présentation du Daara et les premières démarches dans une plateforme dotée d’une identité commune. J’ai traduit un besoin observé sur le terrain en interfaces consultables, en parcours de préinscription et de candidature vérifiés en ligne, et en une démarche de contact validée jusqu’à l’administration. Le message de test retrouvé dans l’espace de gestion relie la conception de l’interface publique au suivi administratif des demandes.

### Contributions et portée du projet

J’ai initié ce projet à partir de mon expérience de talibé pendant plus de dix ans. Les inscriptions sur papier et les échanges par téléphone ou WhatsApp m’ont sensibilisé aux difficultés d’accès à l’information et de suivi des démarches. Cette connaissance du terrain a orienté ma proposition : associer une vitrine institutionnelle à un parcours de préinscription en ligne, puis maintenir un accompagnement humain pour la suite de l’inscription.

La contribution du projet réunit une charte graphique de quinze planches, des maquettes sur ordinateur et mobile, un prototype de préinscription et leur articulation avec le site développé. La charte formalise les déclinaisons du logo, les couleurs, les typographies, les règles d’utilisation et les applications imprimées et numériques. Les maquettes expliquent la composition ; le prototype met en scène les interactions disponibles ; les diagrammes présentent les acteurs et les données.

### Limites du travail

Les résultats et les contrôles restant à conduire sont détaillés en section 5.7. Ils orientent la poursuite du projet vers la validation institutionnelle, la conservation des pièces, les notifications et l’évaluation auprès des publics.

Le mémoire apporte ainsi une base graphique et fonctionnelle pour poursuivre l’exploitation du site avec les responsables de la Daara.

### Perspectives

La première perspective consiste à faire valider par un responsable de la Daara les textes, les conditions d’admission, les pièces éventuellement demandées, les coordonnées et les modalités d’accueil. Le formulaire de préinscription reprend désormais les quatre sections — Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans — et précise le rappel téléphonique sans délai fixe. Les chiffres, témoignages, partenaires et annonces fictifs ont été retirés du site lors des corrections éditoriales. Les contenus à publier et la version de la notice de consentement doivent être validés avec l’établissement.

La poursuite du travail graphique consiste à compléter les pages absentes du prototype, à reprendre les interactions vers Mission et à enrichir les états de formulaire utiles aux essais avec les publics. Les gabarits de communication pourront ensuite être personnalisés et préparés pour les supports retenus par la Daara.

Les perspectives techniques portent sur les vérifications d’exploitation : récupération des pièces, conservation après redéploiement et réception des notifications. Une évaluation avec les publics concernés permettra ensuite de repérer les difficultés de compréhension, de navigation et de saisie, à partir de tâches et de conditions d’observation explicites.

Ce mémoire présente ainsi une réalisation associant conception graphique, intégration des interfaces et déploiement web. La mise en ligne et la validation du contact de bout en bout constituent une étape concrète du projet. La poursuite du travail consiste à compléter les vérifications, à faire valider les informations institutionnelles et à confronter les interfaces aux usages des publics du Daara.

## Bibliographie et webographie

### Ouvrages de conception graphique et d’interface

- Krug, S. (2014). *Don’t Make Me Think, Revisited: A Common Sense Approach to Web Usability* (3e éd.). New Riders. ISBN 978-0-321-96551-6. Présentation et extraits de l’éditeur : https://www.peachpit.com/store/dont-make-me-think-revisited-a-common-sense-approach-9780321965516 ; extrait « Creating Effective Visual Hierarchies » : https://www.peachpit.com/articles/article.aspx?p=2209310.
- Tidwell, J., Brewer, C., et Valencia, A. (2020). *Designing Interfaces: Patterns for Effective Interaction Design* (3e éd.). O’Reilly Media. ISBN 978-1-492-05196-1. Présentation et sommaire de l’éditeur : https://www.oreilly.com/library/view/designing-interfaces-3rd/9781492051954/.
- Wheeler, A., et Meyerson, R. (2024). *Designing Brand Identity: A Comprehensive Guide to the World of Brands and Branding* (6e éd.). Wiley. ISBN 978-1-119-98481-8. Présentation de l’éditeur : https://www.wiley.com/en-us/shop/graphic-design/designing-brand-identity-a-comprehensive-guide-to-the-world-of-brands-and-branding-6th-edition-p-9781119984818.

### Références méthodologiques et normes

- Commission des Données Personnelles du Sénégal (CDP). (2008). *Loi n° 2008-12 du 25 janvier 2008 portant sur la protection des données à caractère personnel*. Textes législatifs officiels de la CDP. https://www.cdp.sn/legislation/textes-legislatifs. 
- International Organization for Standardization (ISO). (2019). *ISO 9241-210:2019 — Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems*. https://www.iso.org/standard/77520.html. Résumé public de la norme.
- Nielsen, J. (1994, révision éditoriale en 2024). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/.
- World Wide Web Consortium (W3C). (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. Recommandation du 5 octobre 2023. https://www.w3.org/TR/WCAG22/

### Documentation technique officielle

- Laravel. (s. d.). *Laravel 13.x Documentation — Validation*. https://laravel.com/docs/13.x/validation.
- Laravel. (s. d.). *Laravel 13.x Documentation — File Storage*. https://laravel.com/docs/13.x/filesystem.
- MySQL. (s. d.). *MySQL 8.4 Reference Manual — START TRANSACTION, COMMIT, and ROLLBACK Statements*. https://dev.mysql.com/doc/refman/8.4/en/commit.html.
- Next.js. (s. d.). *Documentation officielle — App Router*. Vercel. https://nextjs.org/docs/app.

- Railway. (s. d.). *Outbound Networking — Email delivery*. https://docs.railway.com/networking/outbound-networking#email-delivery.

### Sources propres à l’étude

- Observations personnelles de ma fréquentation de Daara Taysiroul Hassir pendant plus de dix ans. Retour d’expérience rétrospectif, non publié.
- Dépôt logiciel du projet Daara Taysiroul Hassir. Code source et documentation interne conservés avec les ressources du projet. Version locale étudiée dans ce mémoire, complétée par les contrôles en production.
- *Rapport de certification — Carnet / Grand Livre*. (2025–2026). Filière Développement web, ISI Diourbel. Document pédagogique non publié utilisé comme référence de structure.

- *Rapport de session — Déploiement de Taysiroulhassir*. (2026). Compte rendu personnel de la mise en ligne sur Vercel et Railway et du test de contact MSG-20261203-4560, non publié.
- *Corrections et contrôle local du site*. (2026). Résultats des tests frontend et du contrôle en navigateur, conservés dans les ressources du projet.

- *Contrôles complémentaires et corrections de l’encadreur*. (2026). Journaux des essais, captures actualisées, sources des figures et résultats des suites automatisées, conservés avec le projet.

- *Maquettes et prototype Figma — Daara Taysiroul Hassir*. (2026). Formalisation des interfaces après développement, avec assistance de ChatGPT. Fichier de projet : https://www.figma.com/design/01MC00eI69NifwgGkpcDUS ; vues exportées et contrôles des enchaînements conservés avec les ressources du mémoire.

- *Daara Taysiroul Hassir — Charte graphique et identité visuelle*. (2026). Fichier Figma du projet comprenant quinze planches de règles et d’applications graphiques : https://www.figma.com/design/F8PpEHx3fOE8FdrrLRrmpb .
