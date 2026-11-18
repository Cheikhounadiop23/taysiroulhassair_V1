// Témoignages publiés sur le site.
//
// Chaque entrée est un témoignage RÉEL, donné par la personne nommée, qui a
// accepté par écrit que son nom, sa citation et sa photo soient publiés. Ne
// jamais y mettre un texte rédigé à sa place, un nom inventé ou une photo de
// banque d'images : c'est ce que le registre de dette (DT-10) a fait retirer.
//
// - `citation` : les mots de la personne, relus et validés par elle.
// - `photo` : un fichier local sous `public/temoignages/` (ex.
//   `/temoignages/prenom-nom.jpg`), jamais une URL externe.
// - `accord` : date et support de l'accord écrit (ex. « email du 2026-12-01 »).
//   L'accord lui-même est conservé hors du dépôt.
//
// Une section dont la liste est vide n'est pas affichée.

export type Temoignage = {
  nom: string;
  role: string;
  citation: string;
  photo?: string;
  /** Club ou association (vie associative). */
  association?: string;
  /** Promotion, ex. « Promo 2021 » (alumni). */
  promo?: string;
  /** Fait vérifié qui complète le portrait (alumni). */
  detail?: string;
  accord: { date: string; support: string };
};

/** Page d'accueil, section « Paroles d'alumni ». */
export const temoignagesAccueil: Temoignage[] = [];

/** Page Vie associative, section « Ce que disent nos membres ». */
export const temoignagesMembres: Temoignage[] = [];

/** Page Actualités, section « Portraits alumni ». */
export const portraitsAlumni: Temoignage[] = [];

export const toutesLesListes = {
  temoignagesAccueil,
  temoignagesMembres,
  portraitsAlumni,
};
