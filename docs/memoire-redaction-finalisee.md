# Mémoire de fin d’études — Identité visuelle et interfaces web de Daara Taysiroul Hassir

## Pages liminaires

### Page de garde

**INSTITUT SUPÉRIEUR D’INFORMATIQUE DE DIOURBEL (ISI)**  
**Licence 3 — Infographie et Multimédia**

**MÉMOIRE DE FIN D’ÉTUDES**

**Conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir**

Présenté par : **[Nom et prénom de l’auteur]**  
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

Ce mémoire porte sur la conception de l’identité visuelle et des interfaces d’une plateforme web d’information et de préinscription pour Daara Taysiroul Hassir, institution islamique située à Touba, au Sénégal. Le projet est né de l’initiative de l’auteur, ancien talibé de l’établissement, à partir de difficultés observées dans les démarches sur papier et les échanges à distance. La démarche associe un témoignage rétrospectif, l’analyse du dépôt logiciel, l’examen des interfaces et des vérifications techniques locales. La réalisation comprend une identité visuelle dominée par le vert sombre et l’or, une présentation des quatre sections, des formulaires et un espace d’administration. Les choix graphiques organisent les niveaux de lecture et différencient les actions ; le parcours de préinscription répartit la saisie en étapes et annonce un rappel téléphonique sans délai fixe. Le parcours manuel a atteint l’écran de confirmation et les suites automatisées ont réussi : 30 tests frontend et 119 tests backend. L’analyse relève toutefois des limites de relecture, de terminologie et de vérification de l’accessibilité. En l’absence d’essais auprès des publics ciblés, le travail établit une réalisation graphique et fonctionnelle sans démontrer une amélioration mesurée des inscriptions ou de l’accès à l’information.

**Mots-clés :** identité visuelle ; interface web ; expérience utilisateur ; préinscription ; Daara ; Touba.

### Abstract

This dissertation examines the visual identity and interface design of an information and pre-registration website for Daara Taysiroul Hassir, an Islamic institution in Touba, Senegal. The author, a former learner at the institution, initiated the project in response to difficulties observed in paper-based registration and remote communication. The approach combines a retrospective account, a review of the software repository, interface inspection and local technical checks. The implementation includes a dark green and gold visual identity, a presentation of four educational sections, public forms and an administration area. The design establishes a reading hierarchy and distinguishes user actions. Pre-registration is organised into successive steps and announces a telephone follow-up without a fixed response time. The manual walkthrough reached the confirmation screen, and the automated suites passed with 30 frontend tests and 119 backend tests. The analysis also identifies limitations in message review, terminology and accessibility verification. Since no evaluation with the intended users was conducted, the study demonstrates an implemented visual and functional proposal without establishing a measured improvement in registration or access to information.

**Keywords:** visual identity; web interface; user experience; pre-registration; Daara; Touba.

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

### Liste des tableaux

- Tableau 1.1 — Offre de formation rapportée.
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
  - 1.2 Offre de formation rapportée
  - 1.3 Fonctionnement antérieur des démarches
  - 1.4 Difficultés constatées par l’auteur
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
  - 5.6 Portée de l’évaluation et protocole complémentaire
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

Le présent mémoire porte sur Daara Taysiroul Hassir, institution islamique située à Touba, au Sénégal. Ancien talibé de cet établissement entre 2010 et 2021, j’ai entrepris ce projet de ma propre initiative pour répondre à un besoin d’information et de préinscription à distance. Ce travail n’est pas issu d’une commande institutionnelle. Il repose sur près d’une année de conception et de développement ; l’étude porte sur la version locale examinée à la fin de novembre et au début de décembre 2026.

Le travail s’inscrit en licence 3, filière Infographie et Multimédia, à l’Institut Supérieur d’Informatique de Diourbel (ISI). Il porte principalement sur l’identité visuelle, l’organisation de l’information et l’expérience d’interface. La réalisation comprend également l’intégration frontend, le serveur applicatif et l’administration. La conception des écrans a été effectuée directement dans l’application, sans maquettes préparatoires distinctes dans Figma ou Illustrator.

### Constat de départ et justification

Pendant ma fréquentation de la Daara, les inscriptions s’effectuaient sur place, sur dossier papier. Le téléphone et WhatsApp permettaient de demander des renseignements et d’engager certaines démarches. J’ai observé des pertes de dossiers, des réponses tardives, des difficultés de suivi des échanges et des abandons liés aux déplacements. Les trajets mobilisaient du temps et occasionnaient des frais pour les personnes concernées.

Ces observations constituent un témoignage rétrospectif fondé sur plus de dix années de présence à la Daara. Elles éclairent l’origine du besoin, sans en mesurer la fréquence : aucun relevé statistique des pertes, des retards ou des abandons n’a été constitué. L’étude distingue donc ce retour d’expérience des résultats vérifiables dans l’application.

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

- décrire le fonctionnement antérieur et les besoins rapportés par l’auteur ;
- identifier les publics de la plateforme et leurs principales attentes ;
- concevoir l’identité visuelle et organiser les contenus du site ;
- réaliser les interfaces publiques, les formulaires et l’espace
  d’administration ;
- expliquer comment les choix graphiques et les interactions accompagnent les
  démarches, en situant brièvement leur fonctionnement technique ;
- examiner les fonctionnalités au moyen de scénarios vérifiables et préciser
  les limites de l’évaluation, aucun test utilisateur n’ayant été réalisé dans le cadre de l’étude.

### Périmètre et délimitations

Le périmètre couvre la vitrine publique, les pages d’information, les parcours
de contact et de préinscription, les formulaires de candidature et d’adhésion,
ainsi que l’espace d’administration. Le dépôt contient un frontend Next.js, une
API Laravel et une base MySQL. Le mémoire décrit ces éléments pour rendre compte
de la contribution de l’auteur en Infographie et Multimédia, en conservant la
conception visuelle et l’expérience des publics comme axes principaux.

Le projet est encore en cours. Aucun test auprès d’apprenants, de parents, d’étudiants ou de partenaires n’a été réalisé dans le cadre de l’étude. Les résultats ne mesurent donc ni la satisfaction des utilisateurs ni une amélioration effective du processus. Les statistiques, coordonnées, actualités,
partenaires, témoignages et campus de démonstration du site ne sont pas considérés comme des faits institutionnels.

Les montants, statistiques et coordonnées de démonstration servent à illustrer le fonctionnement du prototype. Ils n’établissent ni les tarifs ni les résultats ni les contacts officiels de l’établissement.

### Démarche méthodologique

La démarche articule trois matériaux complémentaires. Le témoignage rétrospectif de l’auteur situe le besoin dans son expérience de talibé entre 2010 et 2021. L’examen du dépôt logiciel décrit l’organisation des pages, des formulaires et des composants graphiques. Enfin, l’analyse des captures et les vérifications consignées permettent d’étudier les interfaces et certains comportements de l’application. Cette combinaison relie le contexte, les choix de conception et les réalisations observables.

Les captures réalisées par l’auteur montrent les interfaces intégrées au site et sont reproduites sans retouche aux chapitres 3 et 5.
Elles illustrent la hiérarchie visuelle, les parcours et les états du formulaire ;
elles ne sont pas présentées comme des résultats de tests utilisateurs.

Les vérifications portent sur un environnement local de démonstration. Le parcours de préinscription a été effectué par l’auteur dans un navigateur jusqu’à la confirmation ; les tests automatisés ont été exécutés le 30 novembre 2026. Les captures complémentaires ont été examinées jusqu’au 1er décembre 2026. Aucun protocole d’évaluation auprès des publics ciblés n’a été réalisé. Cette délimitation fixe la portée des résultats présentés au chapitre 5.

### Annonce du plan

Le mémoire s’organise en cinq chapitres. Le premier présente la Daara, le
fonctionnement antérieur, les publics et le besoin à l’origine du projet. Le
deuxième formalise les besoins et les parcours. Le troisième décrit la
conception visuelle, l’organisation des contenus et le fonctionnement général.
Le quatrième expose la réalisation graphique, l’intégration des interfaces et
les contributions de l’auteur. Le cinquième présente les vérifications effectuées, les résultats
disponibles et les limites de l’évaluation. La conclusion générale répond à la problématique et expose les perspectives.

## Chapitre 1 — Contexte, besoins et étude de l’existant

### 1.1 Présentation de l’organisme

Daara Taysiroul Hassir est une institution islamique située à Touba, au Sénégal. Elle constitue le terrain d’étude de ce projet de communication numérique. La connaissance de l’établissement repose sur le parcours de l’auteur, qui l’a fréquenté comme talibé de 2010 à 2021, puis a entrepris la réalisation de la plateforme.

Les informations retenues pour présenter l’institution sont distinguées des contenus de démonstration du site. L’histoire détaillée, les effectifs, les implantations secondaires et les coordonnées officielles ne sont pas établis par les documents disponibles. L’analyse se concentre sur l’offre de formation rapportée, les démarches connues et les besoins auxquels le projet cherche à répondre.

### 1.2 Offre de formation rapportée

Selon les informations rapportées par l’auteur, la Daara comprend **quatre sections distinctes** : la Section Coranique, la Section Majaliss, le Primaire accéléré et le Primaire normal, intitulé « Primaire Classique » sur le site. Le Primaire accéléré dure **trois ans**, tandis que le Primaire normal dure **six ans**. Ces deux sections ont des programmes différents ; la différence entre ces deux sections concerne à la fois leur durée et leur contenu pédagogique.

| Section | Durée rapportée | Contenu et informations disponibles |
|---|---|---|
| Section Coranique | Non confirmée | Hifz, Tajwid, récitation, éthique et initiation à la lecture arabe, selon l’auteur. |
| Section Majaliss | Non confirmée | Fiqh, Aqida, Tafsir, Hadith, langue arabe, Tassawouf et Sira, selon l’auteur. |
| Primaire accéléré | 3 ans | Programme distinct du Primaire normal ; progression, matières et volumes horaires détaillés à confirmer. |
| Primaire normal / Classique | 6 ans | Programme scolaire général, langue arabe, éducation islamique et Sira, globalement confirmés par l’auteur ; répartition détaillée à valider. |

Les quatre cartes de la page Programmes correspondent à cette organisation. Les durées et les contenus rapportés ici proviennent des indications de l’auteur ; les conditions d’admission, la liste officielle des pièces, les frais et les coordonnées de contact restent **non confirmés** tant que leurs détails n’ont pas été fournis et validés. Aucun montant, critère d’âge ou document obligatoire ne doit être déduit des exemples du prototype.

### 1.3 Fonctionnement antérieur des démarches

D’après le témoignage de l’auteur, les personnes intéressées pouvaient demander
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

### 1.4 Difficultés constatées par l’auteur

Pendant sa fréquentation de la Daara, l’auteur dit avoir constaté des pertes
de dossiers, des réponses tardives, des abandons liés aux déplacements, ainsi
que du temps et des frais de transport et des difficultés à suivre les
échanges. Ces observations motivent le projet de numérisation et de présentation
en ligne.

Ces constats reposent sur le témoignage personnel de l’auteur et sur sa connaissance de la Daara entre 2010 et 2021. Aucune fréquence n’est avancée : le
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
proviennent des réponses de l’auteur ; elles n’ont pas encore été hiérarchisées
par des entretiens ou des tests avec les publics concernés.

### 1.6 Origine et état du projet

Le développement résulte d’une initiative personnelle de l’auteur, engagée depuis près d’un an au moment de l’étude. La réalisation couvre l’identité visuelle, les interfaces publiques, les formulaires et l’espace d’administration, ainsi que leur intégration technique. Le dépôt réunit un frontend Next.js, une API Laravel et une base MySQL.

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
autorisés de consulter et traiter les dossiers. Ces constats décrivent les
fonctionnalités visibles ou présentes dans le code, sans établir à eux seuls
que le service est déployé ou utilisé par l’organisme.

Les contenus de démonstration permettent de présenter la mise en page et le comportement des interfaces. Les chiffres, coordonnées, actualités, partenaires, témoignages et implantations illustratives ne sont pas retenus comme des informations institutionnelles. Cette distinction sépare l’analyse du dispositif de communication de la validation éditoriale nécessaire à son exploitation.

### 1.8 Synthèse du chapitre

Daara Taysiroul Hassir est située à Touba et propose, selon les informations
communiquées par l’auteur, quatre sections distinctes. Le
projet, lancé à son initiative et encore en cours, vise à présenter l’organisme
et à faciliter les contacts et les préinscriptions. Le parcours cible combine
une préinscription en ligne, un appel de la Daara et une inscription définitive
sur place.

Les besoins issus de cette expérience orientent la conception vers trois priorités : rendre l’offre lisible, faciliter le premier contact et expliquer la préinscription. Le chapitre suivant les traduit en exigences fonctionnelles et visuelles.

## Chapitre 2 — Analyse et spécification des besoins

### 2.1 Introduction

Après la présentation du contexte et de l’existant, ce chapitre transforme les besoins relevés en exigences compréhensibles et vérifiables. L’analyse porte sur les personnes qui consultent le site, celles qui envoient une demande et les membres habilités à traiter les dossiers. Elle prend en compte la vocation du projet : présenter la Daara, rendre ses informations plus faciles à consulter et proposer un premier contact à distance avant l’inscription définitive sur place.

Les besoins exposés ci-dessous proviennent des informations données par l’auteur et de l’examen du dépôt logiciel. Ils ne sont pas issus d’entretiens avec les différents publics ni d’une validation formelle par un responsable de la Daara. Les exigences constituent donc une spécification de travail ; les règles réelles de l’établissement devront être confirmées avant toute mise en service.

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

Les priorités des quatre premiers acteurs sont rapportées par l’auteur. Le besoin d’administration est déduit des fonctionnalités présentes dans le dépôt. Le rôle exact du personnel, les niveaux d’autorisation et les procédures de suivi restent à documenter auprès de la Daara.

### 2.4 Parcours principaux

#### 2.4.1 Consultation et choix d’un parcours

Le visiteur arrive sur le site, repère la présentation de la Daara, puis consulte les quatre sections : Coranique, Majaliss, Primaire accéléré et Primaire normal. Il doit pouvoir distinguer les deux sections primaires, dont les programmes diffèrent et dont les durées sont respectivement de trois et six ans. Les conditions d’admission, pièces, frais et coordonnées non documentés restent signalés comme non confirmés ; la structure de l’interface ne suffit pas à établir leur caractère officiel.

#### 2.4.2 Préinscription

Le futur apprenant ou son représentant sélectionne le parcours souhaité, renseigne les champs demandés, vérifie les informations dans l’écran de révision, puis envoie la demande. Le site doit confirmer clairement si l’envoi a réussi et indiquer la suite connue : la Daara recontacte la personne par téléphone. Les justificatifs ne sont pas téléversés au cours de cette étape. La personne se rend ensuite à la Daara pour finaliser son inscription suivant les instructions reçues.

#### 2.4.3 Contact et demandes complémentaires

Le visiteur choisit le moyen de contact proposé, décrit brièvement sa demande et transmet ses coordonnées. Le formulaire doit indiquer les champs obligatoires, les informations à fournir et le résultat de l’envoi. Les délais de réponse ne doivent pas être promis tant qu’un engagement de service n’a pas été défini par la Daara.

#### 2.4.4 Traitement administratif

Le parcours administratif prévu commence par l’authentification, puis donne accès à la liste et au détail des demandes selon les autorisations du compte. Les écrans observés présentent notamment un statut de dossier et une commande de modification. Ces possibilités applicatives sont distinctes de l’organisation réelle du travail à la Daara : la répartition des responsabilités et les modalités du rappel ne sont pas documentées comme une procédure institutionnelle.

### 2.5 Exigences fonctionnelles

Les identifiants ci-dessous servent à relier les besoins aux écrans et aux vérifications de la solution. « Présent dans le dépôt » signifie que la fonction a été repérée dans le code ou l’interface ; cela ne certifie pas son déploiement ni son fonctionnement en production.

| ID | Exigence | Priorité | État constaté et limites |
|---|---|---|---|
| EF-01 | Présenter la Daara et permettre d’accéder aux rubriques publiques depuis une navigation compréhensible. | Essentielle | Pages accessibles lors des essais HTTP ; inspection visuelle documentée pour l’accueil et les programmes. |
| EF-02 | Présenter les quatre sections et distinguer les programmes primaires. | Essentielle | Quatre cartes de formation ; Primaire accéléré de trois ans et Primaire normal de six ans. Les programmes détaillés et conditions d’admission restent à valider. |
| EF-03 | Permettre de trouver les conditions, documents et modalités nécessaires avant de se déplacer. | Essentielle | Informations officielles incomplètes ; les données de démonstration ne constituent pas des conditions d’admission. |
| EF-04 | Permettre l’envoi d’une préinscription avec choix du parcours et saisie des informations prévues. | Essentielle | Parcours valide réalisé dans le navigateur jusqu’à la confirmation ; l’auteur a indiqué avoir utilisé des données fictives. |
| EF-05 | Permettre au candidat de relire sa demande avant l’envoi. | Essentielle | Récapitulatif observé dans le navigateur et comparé visuellement aux informations saisies pendant le parcours. |
| EF-06 | Confirmer le résultat de l’envoi et informer la personne de la suite réelle de la démarche. | Essentielle | Message de confirmation observé : annonce un appel téléphonique sans délai précis. Les messages d’erreur restent à vérifier manuellement. |
| EF-07 | Permettre une demande de contact et afficher les indications de saisie nécessaires. | Essentielle | Formulaire présent et soumission API vérifiée ; confirmation visuelle non évaluée dans un parcours complet. |
| EF-08 | Permettre le dépôt de pièces dans le parcours de candidature si celui-ci est conservé. | Selon le périmètre livré | Zone de dépôt visible et validations couvertes par les tests backend ; parcours manuel de dépôt non exécuté. |
| EF-09 | Permettre une demande d’adhésion à un club si cette démarche est conservée. | Complémentaire | Formulaire repéré ; usage et procédure à confirmer auprès de la Daara. |
| EF-10 | Permettre aux personnes habilitées de consulter les demandes et d’effectuer les actions prévues par leur rôle. | Essentielle pour l’administration | Liste et gestion du statut visibles ; tests backend des permissions réussis, vérification manuelle des actions partielle. |
| EF-11 | Signaler au visiteur lorsqu’un contenu est une donnée de démonstration. | Essentielle en démonstration | Avertissements présents ; leur visibilité complète sur tous les écrans n’a pas été contrôlée. |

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

### 2.7 Règles de gestion et limites des informations disponibles

Les règles connues à partir des réponses de l’auteur sont les suivantes :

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

Le chapitre suivant présente la conception de la solution : organisation de l’information, identité visuelle, interfaces et architecture générale. Il explique comment les besoins spécifiés ici ont été traduits dans le projet, en distinguant les choix réalisés des points encore à valider.
## Chapitre 3 — Conception de la solution

### 3.1 Introduction

Ce chapitre étudie la traduction des besoins en une organisation de l’information, une identité visuelle et des interfaces. La conception a été menée directement dans le site : les composants, les feuilles de style et les écrans constituent les supports de la réalisation. Les captures des chapitres 3 et 5 présentent donc des interfaces intégrées, et non des maquettes préparatoires.

L’analyse distingue les caractéristiques visibles de l’interface, les intentions de conception et les effets qui nécessiteraient une évaluation auprès des utilisateurs. Elle porte sur le prototype local, indépendamment d’un éventuel déploiement institutionnel.

### 3.2 Principes et démarche de conception

La conception vise à rendre les formations repérables, donner au site une identité reconnaissable, proposer des parcours de contact et de préinscription compréhensibles, et maintenir une cohérence entre pages publiques, formulaires et administration.

En l’absence de documents préparatoires, la démarche peut être reconstituée à partir des besoins et de la version réalisée : identifier les publics et leurs attentes ; organiser les contenus ; déterminer les parcours de navigation ; appliquer une direction graphique ; intégrer les interfaces et leurs interactions. Cette reconstitution ne signifie pas que chaque étape a été formalisée par un document au moment du développement. Le mémoire s’appuie sur les écrans réalisés, le code et les explications de l’auteur. Cette orientation rejoint le principe d’une conception centrée sur les personnes et leur contexte d’usage décrit par ISO 9241-210, sans permettre de revendiquer une conformité formelle à cette norme (ISO, 2019).

### 3.3 Organisation de l’information et navigation

Le site public regroupe les contenus en rubriques : accueil, programmes, mission, présentation de la Daara, bibliothèque, vie associative, actualités et contact. La page d’accueil oriente le visiteur vers les formations et les démarches. Le pied de page reprend des liens vers les rubriques et des informations pratiques. La navigation comprend un lien vers la candidature et un menu adapté aux petits écrans.

La préinscription et la candidature possèdent des pages dédiées et leur propre en-tête. L’espace d’administration est séparé de la navigation publique ; il propose une barre latérale sur grand écran et une barre supérieure sur écran mobile. Cette séparation distingue les tâches des visiteurs de celles du personnel habilité.

La hiérarchie des contenus doit mettre en avant les informations nécessaires au choix d’une formation : description des sections et parcours, conditions d’admission, documents, modalités de contact et étapes de préinscription. Les informations non confirmées, notamment les tarifs, horaires et coordonnées, doivent être validées ou rester explicitement signalées comme données de démonstration.

La page Programmes présente quatre cartes correspondant aux sections Coranique, Majaliss, Primaire accéléré et Primaire normal. Les durées de trois et six ans différencient les sections primaires, dont les programmes sont distincts. Cette organisation se retrouve dans l’écran de choix de préinscription (figure 5.1). La continuité des intitulés entre information et démarche constitue un repère pour le visiteur.

### 3.4 Identité visuelle

L’identité visuelle conçue pour le projet repose sur un ensemble d’éléments récurrents :

- un logo au format SVG réutilisé dans l’en-tête, les pages de démarche et l’espace d’administration ;
- le nom de la Daara présenté en français et en arabe ;
- des fonds vert très sombre, des accents dorés et des textes clairs ;
- un motif géométrique discret en arrière-plan de certaines pages ;
- des titres décoratifs et des éléments graphiques associés à un univers institutionnel et islamique.

Les styles utilisent notamment les couleurs #080f0b, #0c1a0e, #c8a94b et #e6c97a. Le contraste entre surfaces sombres et détails dorés distingue les titres, les actions, les bordures et certains ornements. Le motif géométrique est réalisé avec des formes fines et apparaît à faible opacité afin de rester en arrière-plan.

La feuille globale définit également des variables pour les fonds sombres, les surfaces de cartes, les nuances de vert, les accents dorés, les textes et les bordures. Ces variables donnent une base récurrente aux composants, même si les styles sont répartis entre la feuille générale et des modules propres à certains écrans. La palette peut donc être décrite comme une direction commune, sans conclure à une normalisation complète de tous les styles.

| Élément graphique observé | Rôle dans l’interface | Enjeu de lisibilité et d’usage |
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

Le texte d’interface doit conserver une place suffisante face à cette dimension décorative. Les indications telles que le caractère facultatif d’une question, les consignes sur les documents ou la suite de la préinscription conditionnent la compréhension de la démarche. Leur lisibilité compte autant que celle du titre. L’examen porte donc sur la relation entre identité graphique et contenu utile à la tâche, sans attribuer aux couleurs une signification symbolique que l’auteur n’a pas explicitée.

#### 3.4.2 Composition, espaces et continuité visuelle

Les captures montrent des contenus centrés, des champs alignés et des espaces séparant les étapes de lecture. L’identité et les coordonnées sont réparties en groupes ; le récapitulatif reprend ces informations dans des blocs distincts. Les bordures et les variations de fond délimitent les zones sans introduire une nouvelle page pour chaque information.

Les espaces libres contribuent à distinguer les groupes, mais leur quantité doit être rapportée au contexte d’usage. L’étape consacrée aux documents contient peu de texte et laisse une large surface vide dans la capture sur ordinateur. Cette observation invite à examiner la densité de l’écran et l’utilité de cette étape, sans conclure qu’elle provoque une difficulté chez les usagers.

L’identité est reprise dans les pages publiques, les formulaires autonomes et l’administration. Les styles ne sont toutefois pas entièrement centralisés : le site public utilise principalement une feuille globale, tandis que les formulaires et l’administration ont leurs propres modules de styles. La continuité graphique repose ainsi sur des principes communs, avec des variations adaptées à la consultation publique, à la saisie et au traitement administratif.

#### 3.4.3 Relation entre photographie, identité et contenu

La photographie de l’accueil introduit une représentation du lieu dans une composition jusque-là structurée par les textes et les signes graphiques. Sur ordinateur, elle occupe la partie droite de l’écran, tandis que le nom, la présentation et les appels à l’action se situent à gauche. Cette répartition donne à l’image une fonction de présentation et laisse aux textes la responsabilité d’expliquer l’objet du site et les démarches proposées.

Le dégradé sombre crée une transition entre les deux parties. Il atténue progressivement certains détails photographiques au voisinage du texte et reprend les teintes dominantes de l’interface. L’image s’inscrit ainsi dans la composition générale, avec un traitement cohérent avec la palette. Cette continuité visuelle ne garantit cependant pas la lisibilité de tous les éléments superposés : les liens de navigation, placés sur une zone où la luminosité de la photographie varie, appellent une attention particulière.

Le cadrage participe lui aussi à la hiérarchie. La photographie conserve des repères architecturaux reconnaissables, tandis que les titres et les boutons restent les éléments auxquels sont associées les actions. La distinction entre fonction illustrative et fonction interactive évite d’attribuer à une image décorative le rôle d’une commande. Le sens de la démarche demeure porté par des libellés explicites, indépendamment de l’interprétation du visuel.

Sur la capture mobile, la relation change : le texte et les boutons précèdent la photographie dans une composition verticale. La continuité de l’identité ne repose donc pas sur la reproduction exacte de la disposition sur ordinateur, mais sur la conservation des couleurs, des niveaux typographiques et de l’ordre des informations utiles. Cette variation montre que l’adaptation graphique concerne la hiérarchie autant que les dimensions des éléments.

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

La candidature possède un formulaire distinct et permet le dépôt de documents dans la version observée. Ces parcours répondent à des fonctions distinctes : la préinscription constitue une première manifestation d’intérêt suivie d’un appel de la Daara ; la candidature recueille les informations et pièces prévues par l’application. L’usage institutionnel de ce second parcours reste à confirmer.

Le formulaire de contact est organisé en étapes et comporte des retours visuels. Les libellés, champs obligatoires, messages de validation et d’erreur doivent guider la saisie. Les informations demandées doivent être limitées aux besoins de la démarche et accompagnées d’une explication sur leur utilisation. Dans les deux formulaires, les états de progression, de chargement, de réussite et d’échec forment une partie intégrante de l’interface : ils informent la personne de ce que l’application attend ou de ce qu’elle a reçu. Il reste à vérifier manuellement que ces retours sont visibles, compréhensibles et associés aux champs concernés dans les cas d’erreur.

### 3.6 Interfaces d’administration

L’espace d’administration reprend la marque et la palette générale tout en proposant une structure distincte du site public. La barre latérale donne accès aux dossiers et aux informations du compte ; une version mobile simplifie cette présentation. Les écrans de dossier permettent aux comptes autorisés de consulter les demandes et d’accéder aux actions disponibles dans l’application.

Les figures 3.6 et 3.7 présentent la liste des dossiers et la gestion du statut avec des données fictives. Elles montrent la place des informations, la distinction entre consultation et modification et la visibilité des commandes. L’analyse de ces écrans ne constitue pas une description des pratiques effectives du personnel de la Daara.

### 3.7 Fonctionnement technique de la plateforme

La plateforme comporte une interface visible, réalisée avec Next.js et React, et une partie serveur, développée avec Laravel, qui utilise MySQL pour conserver les demandes. L’API assure la communication entre ces deux parties. Pour le visiteur, ce fonctionnement se traduit par une suite simple : renseigner le formulaire, relire les informations, envoyer la demande et recevoir un message indiquant le résultat.

Le serveur vérifie les données reçues et les enregistre lorsqu’elles sont acceptées. L’espace d’administration permet ensuite aux personnes autorisées de consulter les demandes. Cette organisation constitue le support technique des interfaces étudiées dans ce mémoire. L’analyse porte principalement sur la manière dont les écrans expliquent les actions et leurs conséquences.

La confirmation de préinscription informe de la réception de la demande ; elle ne vaut pas admission définitive. Le rappel téléphonique demeure une intervention humaine de la Daara. Cette distinction est essentielle dans la rédaction des messages, afin que l’interface n’annonce pas une décision ou un délai que l’application ne peut garantir.

### 3.8 Adaptation, accessibilité et protection des données

Le code comporte des règles d’adaptation aux écrans, notamment pour la navigation, les formulaires et l’administration. Plusieurs composants utilisent des textes alternatifs, des libellés de formulaire et des attributs de contrôle du menu. Ces choix ne remplacent pas un audit d’accessibilité : les contrastes, parcours clavier, erreurs de formulaire, agrandissement du texte et usage sur téléphone restent à vérifier. Les critères WCAG 2.2 peuvent servir de référence pour cette vérification, sans que le présent mémoire affirme une conformité du site (W3C, 2023).

Les formulaires recueillent des données personnelles et le parcours de candidature accepte des documents. La conception de cet espace soulève donc des questions de finalité, de limitation des données collectées, de conservation et d’accès. Les captures utilisent exclusivement des données déclarées fictives. Les mécanismes applicatifs ne suffisent pas à établir la conformité juridique du service ; cette dimension relève d’une validation distincte avant sa mise en usage.

### 3.9 Analyse des captures des interfaces

Les figures suivantes documentent l’application de la direction graphique à l’accueil, aux programmes, à la candidature et à l’administration. L’analyse porte sur la composition, la hiérarchie de lecture et la visibilité des actions. Les captures sont reproduites sans retouche ; les données de formulaire et de dossier sont fictives. Le parcours détaillé de préinscription figure au chapitre 5.

![Accueil sur ordinateur : identité, photographie et appels à l’action.](captures/accueil.png)

*Figure 3.1 — Accueil sur ordinateur : identité, photographie et appels à l’action. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

Le texte occupe la partie gauche tandis que la photographie occupe la droite. Le dégradé sombre relie les deux zones et laisse ressortir les titres dorés et les boutons. Les liens de navigation superposés à la photographie demandent un contrôle de contraste.

![Accueil en présentation mobile, menu fermé.](captures/accueil-mobile.png)

*Figure 3.2 — Accueil en présentation mobile, menu fermé. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

La disposition verticale place les actions avant la photographie. Le logo et le bouton de menu restent visibles. L’encoche du cadre de téléphone masque une partie du bandeau de démonstration : cette image illustre la composition, mais ne permet pas de lire intégralement cet avertissement.

![Vue d’ensemble des quatre sections.](captures/programmes.png)

*Figure 3.3 — Vue d’ensemble des quatre sections. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

Les quatre cartes partagent une structure graphique commune, ce qui soutient leur comparaison. Leur présentation matérialise l’organisation en quatre sections. Les filtres ne sont pas visibles dans ce cadrage.

![Fenêtre de détail de la Section Coranique.](captures/programme-coranique-detail.png)

*Figure 3.4 — Fenêtre de détail de la Section Coranique. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

Le panneau développe les informations d’une section et propose une action d’inscription. Cette capture montre le passage de la synthèse au détail ; elle ne valide pas la navigation au clavier ni les autres programmes.

![Formulaire de candidature et zone de dépôt des pièces.](captures/candidature.png)

*Figure 3.5 — Formulaire de candidature et zone de dépôt des pièces. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

La vue rassemble les champs, la zone de documents, le consentement et l’action finale. Ce cadrage d’ensemble permet d’examiner l’organisation du formulaire, mais limite la lecture de ses plus petits libellés. La présence d’une zone de dépôt ne confirme pas une liste officielle de pièces obligatoires.

![Administration : liste de dossiers de démonstration.](captures/admin-liste.png)

*Figure 3.6 — Administration : liste de dossiers de démonstration. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

La liste fait apparaître une référence, un statut et une action de consultation. Les commandes de filtre et de pagination sont visibles ; aucun changement de filtre ni passage à une autre page n’est attesté par cette image.

![Administration : gestion du statut d’une candidature de démonstration.](captures/admin-detail.png)

*Figure 3.7 — Administration : gestion du statut d’une candidature de démonstration. Source : capture de l’application réalisée par l’auteur, version de démonstration, examinée le 1er décembre 2026.*

L’écran présente un choix de statut, une note facultative et un bouton d’enregistrement. Il documente la disposition de ces contrôles, sans prouver l’exécution d’une modification ni exposer l’ensemble du dossier.

### 3.10 Synthèse du chapitre

La solution associe une vitrine publique, des formulaires et un espace d’administration autour d’une identité visuelle dominée par le vert sombre et l’or, d’un logo bilingue et de typographies différenciées. Les pages orientent les visiteurs vers les formations, le contact et la préinscription. Les formulaires distinguent la préinscription de la candidature et proposent une saisie organisée en étapes.

La conception met en relation la présentation institutionnelle, le choix d’une formation et la première démarche en ligne. Ses limites concernent principalement la validation des contenus, la lisibilité de certains éléments secondaires et l’absence d’un audit complet d’accessibilité. Le chapitre suivant examine la réalisation de ces choix et leur traduction dans les interactions.

## Chapitre 4 — Réalisation graphique et intégration des interfaces

### 4.1 Introduction

Ce chapitre présente le passage des choix de conception aux écrans réalisés. Il examine la mise en place de l’identité visuelle, l’organisation des composants, le déroulement des formulaires et les messages adressés au visiteur. Les observations reposent sur les interfaces fournies par l’auteur et sur leur implémentation dans le dépôt.

La contribution en Infographie et Multimédia apparaît dans l’articulation entre présentation graphique et interaction : donner une place aux informations, différencier les actions, organiser la lecture et rendre les étapes d’une démarche compréhensibles. Les fonctions serveur sont présentées brièvement pour expliquer ce qui se passe après l’envoi d’un formulaire.

### 4.2 Outils et intégration de la direction graphique

Le frontend utilise Next.js, React et TypeScript. Les styles CSS définissent les couleurs, les polices, les espacements, les dispositions et les états visuels des éléments. Ces outils ont servi à concevoir et intégrer les interfaces directement dans le site. Aucune maquette préparatoire distincte dans Figma ou Illustrator n’a été produite, selon l’auteur.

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

Les quatre cartes correspondent à la Section Coranique, à la Section Majaliss, au Primaire accéléré et au Primaire normal. Le compteur et le titre de la page reprennent cette organisation. Les deux programmes primaires doivent être différenciés dans leur contenu, en plus de l’affichage des durées de trois et six ans. La capture du détail coranique documente l’état ouvert de la fenêtre ; elle ne démontre pas à elle seule le bon fonctionnement de tous ses contrôles.

#### 4.3.3 Boutons, champs et repères visuels

Les captures de préinscription montrent une différenciation entre le bouton principal doré et le bouton de retour plus discret. Cette différence de traitement met en évidence la poursuite du parcours, tout en conservant une possibilité de revenir à l’étape précédente. Les libellés changent selon l’action : passer à l’étape suivante, vérifier le dossier ou envoyer la préinscription.

Les champs sont regroupés sous un titre d’étape, avec des libellés placés au-dessus des zones de saisie. Les espacements séparent les groupes d’informations. Les cartes de choix et les cases sélectionnées utilisent une bordure, une couleur ou une marque pour rendre leur état visible. Ces traitements donnent une cohérence au formulaire ; leur lisibilité sur téléphone, avec un fort agrandissement ou avec des technologies d’assistance reste à examiner.

### 4.4 Parcours de préinscription et retours à l’utilisateur

#### 4.4.1 Choisir une section

Le premier écran présente quatre sections : Coranique, Majaliss, Primaire accéléré et Primaire Classique (normal). Les libellés distinguent les deux sections primaires et affichent leurs durées respectives de trois et six ans. La capture actualisée de la figure 5.1 montre cette organisation : chaque carte porte une étiquette de section, les deux cartes primaires indiquent leur durée et leur description précise que leurs programmes sont distincts.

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

Le parcours jusqu’à la confirmation a été effectué par l’auteur et documenté par huit captures, reproduites au chapitre 5 sans retouche. Les données utilisées pour cette démonstration sont fictives. Ce parcours apporte une observation de fonctionnement, sans constituer une évaluation auprès des publics ciblés.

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

Le parcours de préinscription a été effectué jusqu’à la confirmation. L’analyse met en évidence trois améliorations d’interface : préciser le titre de l’étape consacrée à la découverte de la Daara, permettre la relecture intégrale du message libre et mieux expliquer la distinction entre candidature et préinscription. Ces constats portent sur la version illustrée ; leur incidence sur l’usage demeure à évaluer.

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

Les observations établissent les résultats de scénarios précis dans l’environnement testé. Elles ne mesurent ni une évolution du nombre d’inscriptions, ni une diminution des abandons, ni la satisfaction des publics, faute de comparaison avant et après la mise en œuvre et d’enquête auprès des usagers.

### 5.3 Méthode de vérification

Les vérifications disponibles combinent l’examen du dépôt, des requêtes HTTP, des tests automatisés et un parcours manuel de préinscription. Elles ont été réalisées en environnement local avec des données fictives. Le tableau 5.1 distingue, pour chaque scénario, le résultat attendu du résultat observé. Les états partiels correspondent à des situations dans lesquelles seule une partie du parcours a été examinée.

L’inspection visuelle porte sur la hiérarchie des informations, la cohérence des termes, les retours après une action et les possibilités de correction. Ces axes rejoignent notamment les heuristiques de visibilité de l’état du système, de cohérence et de prévention des erreurs proposées par Nielsen (1994). Il s’agit ici d’une grille de lecture des écrans, et non d’un audit heuristique exhaustif. La réussite d’un scénario technique n’établit pas, à elle seule, sa compréhension par un futur apprenant ou un parent.

### 5.4 Scénarios fonctionnels et résultats observés

| Réf. | Scénario | Résultat attendu | Résultats observés les 30 novembre et 1er décembre 2026 |
|---|---|---|---|
| VF-01 | Ouvrir la page d’accueil et suivre les liens vers Programmes, Daara, Mission et Contact. | Les pages s’ouvrent, la navigation reste cohérente et aucune page essentielle n’est introuvable. | Partiel : accueil, Programmes, Daara, Mission, Contact, Inscription, Candidature et connexion admin répondent HTTP 200. Les captures de l’accueil et de Programmes ont été examinées visuellement ; le parcours complet des liens par clic reste à vérifier. |
| VF-02 | Depuis Programmes, distinguer les quatre sections et comparer les deux sections primaires. | Quatre sections distinctes ; Primaire accéléré de trois ans et Primaire normal de six ans, avec des programmes différents. | Partiel : les captures montrent les quatre cartes et le détail ouvert de la Section Coranique. La capture actualisée du choix de préinscription, examinée le 1er décembre 2026, montre les quatre sections et les durées de trois et six ans. La fermeture de la fenêtre, les filtres et les autres détails restent à vérifier. |
| VF-03 | Envoyer une demande de contact valide avec des données fictives. | L’interface confirme l’envoi et le backend renvoie une référence ; la demande apparaît dans l’administration si l’environnement est connecté. | Partiel : l’API a répondu HTTP 200 avec une référence fictive. La répétition de la même requête et de la même clé a renvoyé la même référence ; la même clé avec un contenu différent a été refusée en HTTP 409. La confirmation visuelle et l’affichage admin n’ont pas été vérifiés. |
| VF-04 | Envoyer une préinscription complète, relire le récapitulatif et confirmer. | Le récapitulatif correspond à la saisie ; l’envoi aboutit et la confirmation décrit uniquement la suite validée par la Daara. | Parcours réalisé dans le navigateur : le récapitulatif affiche les choix saisis et l’écran de réussite indique un rappel téléphonique sans délai fixe. L’auteur confirme que les données visibles dans les captures fournies sont fictives. |
| VF-05 | Envoyer une préinscription avec un champ requis manquant ou un consentement absent. | La demande est refusée avec un message compréhensible et aucune soumission incomplète n’est créée. | Partiel : l’API a refusé un consentement faux en HTTP 422 avec une erreur sur le champ `consent`. Le message visible dans le formulaire et l’absence d’enregistrement ont été vérifiés seulement par les validations automatisées, pas dans une session navigateur. |
| VF-06 | Envoyer une candidature avec un PDF valide, puis essayer un format interdit et un fichier trop volumineux. | Le fichier valide est associé au dossier ; les cas interdits sont refusés avec un message adapté. | Scénarios de dépôt via navigateur non réalisés. Les tests automatisés backend ont réussi et couvrent notamment les fichiers acceptés, les formats invalides et les limites de taille. |
| VF-07 | Se connecter avec un compte autorisé et consulter la liste filtrée, la pagination et le détail d’un dossier fictif. | Les dossiers s’affichent selon le filtre ; un compte non autorisé ne peut pas consulter ces données. | Partiel : la page de connexion admin répond HTTP 200 et l’API de liste refuse une requête sans jeton en HTTP 401. Les captures fournies montrent une liste et un écran de gestion du statut d’un dossier fictif. Les changements de filtre, la pagination et l’enregistrement d’un statut ne sont pas démontrés par ces images. |
| VF-08 | Essayer les actions d’administration avec et sans la permission correspondante. | L’action autorisée réussit ; l’action non autorisée est refusée et le refus est traité comme prévu. | Aucun essai manuel réalisé ; les tests automatisés backend des permissions ont réussi. |
| VF-09 | Recharger chaque page essentielle sur téléphone et ordinateur, puis ouvrir le menu mobile. | Le contenu reste lisible, les contrôles restent accessibles et aucun élément essentiel ne déborde de l’écran. | Partiel : des captures montrent l’accueil sur ordinateur et en présentation mobile, avec le menu fermé. L’ouverture du menu et le contrôle de toutes les pages sur plusieurs formats restent à effectuer. |

Les vérifications HTTP ont été réalisées sur le frontend Next.js local et l’API Laravel configurée en environnement de test, avec une base dédiée et des données fictives. Aucun participant extérieur ni envoi de courriel réel n’a été impliqué. Les réponses obtenues documentent le comportement des routes sollicitées ; leur portée reste distincte de celle d’une manipulation complète des formulaires dans un navigateur ou d’une évaluation utilisateur.

Le parcours de préinscription a été effectué dans un navigateur et l’écran final correspond à la suite confirmée : un appel de la Daara sans délai fixe annoncé. Les captures ci-dessous documentent les étapes observées. Les captures utilisent des données fictives et sont reproduites sans retouche. Toute information officielle supplémentaire (conditions d’admission, pièces, frais et horaires) doit être validée par la Daara avant publication.

#### Captures du parcours de préinscription

Les figures suivantes proviennent de la version locale de démonstration parcourue par l’auteur. Elles sont reproduites sans retouche. Les données affichées sont fictives. Les captures documentent l’interface ; elles ne constituent pas une preuve d’essai avec des usagers.

![Choix parmi les quatre sections et durées des sections primaires](captures/choix.png)
*Figure 5.1 — Choix parmi les quatre sections : Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans. Source : capture de l’application réalisée par l’auteur, version locale de démonstration, examinée le 1er décembre 2026 ; reproduite sans retouche.*

![Saisie des informations d’identité](captures/identites.png)
*Figure 5.2 — Étape d’identité et de coordonnées. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026 ; données déclarées fictives par l’auteur.*

![Saisie du projet](captures/projets.png)
*Figure 5.3 — Étape du projet et des motivations. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026 ; données déclarées fictives par l’auteur.*

![Choix des moyens par lesquels le candidat a connu la Daara](captures/parcours.png)
*Figure 5.4 — Question facultative sur la découverte de la Daara. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Information sur les documents à transmettre](captures/documents.png)
*Figure 5.5 — Information indiquant qu’aucune pièce n’est demandée à cette étape. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Récapitulatif de la préinscription](captures/recap.png)
*Figure 5.6 — Récapitulatif avant envoi. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026 ; données déclarées fictives par l’auteur.*

![Consentement au traitement des données et rappel téléphonique annoncé](captures/consentement.png)
*Figure 5.7 — Consentement et rappel des étapes suivant l’envoi. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

![Confirmation de la préinscription](captures/valide.png)
*Figure 5.8 — Confirmation de réception et annonce d’un appel sans délai fixe. Source : capture de la version locale de démonstration, consultée le 30 novembre 2026.*

### 5.5 Tests automatisés présents dans le dépôt

Le dépôt contient des tests frontend avec Vitest et Testing Library, ainsi que des tests backend Laravel/PHPUnit. Les tests frontend portent notamment sur le formulaire de candidature, les limites des pièces jointes, la construction de la requête multipart, les messages d’erreur, l’API d’administration et la génération des clés d’idempotence.

Le 30 novembre 2026, la commande npm.cmd test a exécuté Vitest 5.0.5 : trois fichiers de tests ont réussi, pour un total de 30 tests réussis. Ce résultat concerne les tests présents dans le frontend et ne valide pas les parcours réels avec une API et une base déployées.

Les tests backend repérés portent notamment sur les soumissions publiques, l’authentification et les permissions administratives, la consultation et la suppression des dossiers, les statuts, le téléchargement des documents, l’idempotence, les notifications, les migrations et l’environnement. Après le démarrage du service MySQL local, la commande composer qa a réussi le 30 novembre 2026 : PHPUnit a exécuté 119 tests et 817 assertions sans échec ; Pint a réussi et PHPStan a signalé zéro erreur. Ces résultats valident les contrôles automatisés exécutés dans l’environnement local et la base de test dédiée ; ils ne remplacent pas des essais de bout en bout en production.

Les tests automatisés apportent des résultats reproductibles sur les cas qu’ils couvrent. Leur réussite complète le parcours manuel et l’inspection des interfaces, mais ne couvre pas tous les enchaînements possibles entre pages, formulaires et administration. Les scénarios partiels du tableau 5.1 délimitent les vérifications restant à conduire dans la poursuite du projet.

### 5.6 Portée de l’évaluation et protocole complémentaire

Aucune évaluation auprès des futurs apprenants, des parents, des étudiants ou des partenaires n’a été réalisée dans le cadre de ce mémoire. Le parcours manuel a été effectué par l’auteur du projet, qui connaît déjà la structure et les fonctionnalités du site. Cette familiarité limite sa capacité à repérer certaines hésitations susceptibles d’apparaître lors d’une première visite. Les résultats disponibles ne permettent donc pas de conclure à la facilité d’utilisation pour l’ensemble des publics.

Une évaluation exploratoire constitue un prolongement du travail. Elle pourrait réunir des personnes représentant plusieurs publics et leur proposer des tâches concrètes : identifier les quatre sections, expliquer la différence entre les deux sections primaires, commencer une préinscription, retrouver une information de contact et décrire la suite annoncée après l’envoi. Les conditions d’observation devraient distinguer les tâches réalisables avec les informations actuelles de celles qui dépendent de contenus institutionnels encore non confirmés.

Le protocole proposé repose sur l’observation des actions, des hésitations, des demandes d’aide et des erreurs, suivie d’un court échange sur la compréhension des écrans. Le nombre et le profil des participants, le matériel utilisé, les tâches et les critères d’analyse seraient consignés. Cette démarche fournirait des indications pour améliorer les interfaces, sans conférer à un petit échantillon de convenance une représentativité statistique.

### 5.7 Limites de l’évaluation

Le projet ne dispose pas, à ce stade, de mesures comparatives avant et après sa réalisation, de statistiques validées par la Daara ni de retours formalisés de ses différents publics. Le témoignage de l’auteur éclaire le besoin à partir de son expérience, mais il ne représente pas une enquête quantitative. Les contenus visibles dans la version de démonstration ne peuvent pas servir de preuve concernant les effectifs, les tarifs, les implantations ou les résultats de l’organisme.

Les essais techniques réalisés dans un environnement local ou de démonstration ne prouvent pas le bon fonctionnement en production. La disponibilité du serveur, la configuration réelle des courriels, les procédures du personnel et la qualité du suivi après préinscription dépendent de conditions qui doivent être documentées séparément. L’absence de participants extérieurs et de suivi en situation réelle constitue une limite centrale de l’étude.

### 5.8 Synthèse du chapitre

Les tests frontend exécutés ont réussi : 30 tests répartis dans trois fichiers. La suite backend a réussi avec 119 tests PHPUnit, 817 assertions, Pint réussi et zéro erreur PHPStan. Les essais HTTP directs ont confirmé la disponibilité des principales pages, la création de demandes fictives de contact et de préinscription, la relecture idempotente et le refus d’un consentement faux. Le formulaire de préinscription a aussi été parcouru dans un navigateur jusqu’à l’écran de confirmation. Les captures d’accueil sur ordinateur et mobile, ainsi que les écrans d’administration, ont aussi été examinés. La vérification responsive complète, le dépôt de pièces par le formulaire de candidature et une évaluation avec d’autres usagers restent à effectuer avant de conclure sur le fonctionnement global ou l’utilité de la plateforme.

Une évaluation ultérieure pourra porter sur l’accès aux informations, la compréhension des parcours, l’envoi des formulaires et le traitement administratif. Les conclusions du présent travail restent limitées aux cas observés. La conclusion générale répond à la problématique, présente les contributions réalisées, reconnaît les limites du travail et propose des améliorations, notamment la validation des contenus par la Daara et une évaluation future auprès de ses publics.

## Conclusion générale

### Réponse à la problématique

Ce mémoire avait pour objectif de répondre à la question suivante : comment concevoir une identité visuelle et des interfaces web qui valorisent Daara Taysiroul Hassir et facilitent l’accès aux informations, la prise de contact et la préinscription pour ses publics ?

Le travail a abouti à un prototype de plateforme web comprenant une vitrine publique, des pages consacrées aux formations et à la présentation de la Daara, des formulaires de contact et de démarche, ainsi qu’un espace d’administration. La conception associe un logo bilingue, une palette dominée par le vert sombre et l’or, des choix typographiques différenciés et des composants réutilisés dans plusieurs espaces. La navigation et les formulaires visent à orienter le visiteur depuis la découverte de l’organisme jusqu’à l’envoi d’une demande. Le dépôt met également en œuvre un frontend Next.js et React, une API Laravel et une base de données MySQL.

Au regard de la problématique de conception, le projet propose donc une réponse concrète : réunir la présentation de l’organisme et des parcours de demande dans une même plateforme, soutenue par une identité visuelle cohérente. Il offre une base à faire évoluer avec la Daara. Toutefois, les éléments disponibles ne permettent pas d’affirmer que cette plateforme a déjà amélioré l’accès à l’information, réduit les déplacements ou facilité les inscriptions en conditions réelles. Ces effets n’ont pas été mesurés auprès des publics.

### Contributions et portée du projet

Le projet est né de l’initiative personnelle de l’auteur, ancien talibé de la Daara, à partir de son expérience entre 2010 et 2021. Son témoignage a permis de décrire les démarches auparavant réalisées sur place avec des dossiers papier, ainsi que l’usage du téléphone et de WhatsApp pour obtenir des renseignements ou engager certaines démarches. Les difficultés rapportées — dossiers perdus, réponses tardives, déplacements, frais et temps consacrés aux trajets, difficulté à suivre les échanges et abandons associés — ont motivé la recherche d’un parcours d’information et de préinscription en ligne. Elles restent présentées comme des observations personnelles, sans fréquence ni volume quantifié.

La contribution du projet couvre l’identité visuelle, les interfaces, le frontend, l’API, le backend et l’espace d’administration. Le mémoire a documenté les choix visibles dans le dépôt et les a distingués des informations officielles qui doivent encore être confirmées par l’établissement. Les données affichées comme exemples ne sont pas retenues comme des faits concernant la Daara.

### Limites du travail

Les vérifications locales et les suites de tests ont fourni des résultats favorables pour les cas exécutés. Leur portée demeure limitée : le parcours manuel a été effectué par l’auteur et aucune évaluation auprès des futurs apprenants, des parents, des étudiants ou des partenaires n’a été réalisée. La compréhension des interfaces, le suivi effectif des demandes et le fonctionnement en production restent donc distincts des résultats techniques obtenus. Les captures illustrent le prototype avec des données fictives, sans constituer une observation de son usage institutionnel.

Les informations officielles sur les conditions d’admission, les frais, les horaires, les coordonnées et les modalités de traitement des demandes restent à valider. Le formulaire de préinscription corrigé a été parcouru dans un navigateur : il présente les choix de formation, demande un numéro de téléphone et indique que la Daara appellera pour expliquer la suite, sans délai fixe annoncé. Les captures originales du parcours sont reproduites au chapitre 5, sans retouche, avec les données fictives utilisées pour la démonstration.

### Perspectives

La première perspective consiste à faire valider par un responsable de la Daara les textes, les conditions d’admission, les pièces éventuellement demandées, les coordonnées et les modalités d’accueil. Le formulaire de préinscription reprend désormais les quatre sections — Coranique, Majaliss, Primaire accéléré de trois ans et Primaire normal de six ans — et précise le rappel téléphonique sans délai fixe. Les autres chiffres, tarifs, témoignages et informations de démonstration devront être retirés ou clairement signalés avant toute mise en service.

La deuxième perspective porte sur la poursuite de la vérification de la solution : exécuter les scénarios fonctionnels de bout en bout ; vérifier l’affichage sur téléphone et ordinateur ; puis examiner l’accessibilité, la confidentialité et la protection des pièces. Si le calendrier et les autorisations le permettent, une évaluation exploratoire avec des personnes représentant les publics concernés permettrait de repérer des difficultés de compréhension et d’améliorer les parcours. Les résultats devront préciser le nombre et le profil des participants, la méthode suivie et les limites de l’échantillon.

En conclusion, ce mémoire présente une plateforme conçue pour répondre à un besoin observé et une contribution multidisciplinaire portée par l’auteur. Sa valeur actuelle tient aux interfaces et aux fonctions présentes dans le dépôt, ainsi qu’à la base de travail qu’elles offrent. La validation des contenus par la Daara, les corrections identifiées et les évaluations futures permettront de déterminer dans quelle mesure cette proposition peut répondre aux besoins de ses publics dans son usage réel.
## Bibliographie et webographie

### Références méthodologiques et normes

- Commission des Données Personnelles du Sénégal (CDP). (2008). *Loi n° 2008-12 du 25 janvier 2008 portant sur la protection des données à caractère personnel*. Textes législatifs officiels de la CDP. https://www.cdp.sn/legislation/textes-legislatifs (consulté le 30 novembre 2026). 
- International Organization for Standardization (ISO). (2019). *ISO 9241-210:2019 — Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems*. https://www.iso.org/standard/77520.html (consulté le 30 novembre 2026). Résumé public de la norme.
- Nielsen, J. (1994, révision éditoriale en 2024). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/ (consulté le 30 novembre 2026).
- World Wide Web Consortium (W3C). (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. Recommandation du 5 octobre 2023 ; version courante consultée le 30 novembre 2026. https://www.w3.org/TR/WCAG22/

### Documentation technique officielle

- Laravel. (s. d.). *Laravel 13.x Documentation — Validation*. https://laravel.com/framework/docs/validation/latest (consulté le 30 novembre 2026).
- Laravel. (s. d.). *Laravel 13.x Documentation — File Storage*. https://laravel.com/framework/docs/filesystem (consulté le 30 novembre 2026).
- MySQL. (s. d.). *MySQL 8.4 Reference Manual — START TRANSACTION, COMMIT, and ROLLBACK Statements*. https://dev.mysql.com/doc/refman/8.4/en/commit.html (consulté le 30 novembre 2026).
- Next.js. (s. d.). *Documentation officielle — App Router*. Vercel. https://nextjs.org/docs/app (consulté le 30 novembre 2026).

### Sources propres à l’étude

- Auteur du projet. (2010–2021 ; témoignage recueilli en 2026). Observations rétrospectives de son expérience de talibé à Daara Taysiroul Hassir. Témoignage personnel non publié ; les difficultés rapportées sont présentées sans fréquence ni volume mesuré.
- Dépôt logiciel du projet Daara Taysiroul Hassir. (version consultée le 30 novembre 2026). Code source et documentation interne conservés dans le répertoire de travail de l’auteur. Source primaire pour les fonctions visibles dans le dépôt ; ne prouve pas leur déploiement ni leur usage par la Daara.
- *Rapport de certification — Carnet / Grand Livre*. (2025–2026). Filière Développement web, ISI Diourbel. Document pédagogique non publié utilisé comme référence de structure.
