export interface Segment {
  titre: string;
  angle: string;
}

/** Cinq cartes, de la cible prioritaire à la moins prioritaire (document du 14 décembre 2026). */
export const segments: Segment[] = [
  {
    titre: "Sportifs de haut niveau",
    angle: "Récupération après l'effort, à domicile ou au centre d'entraînement, par tranches de 10 minutes.",
  },
  {
    titre: "Clubs sportifs",
    angle: "Un équipement de récupération dédié à vos joueurs, compact et simple à installer.",
  },
  {
    titre: "Salles de sport",
    angle: "Un service différenciant pour vos adhérents, sans travaux ni installation électrique.",
  },
  {
    titre: "Domicile et entrepreneurs",
    angle: "Récupérez en travaillant, chez vous ou au bureau, sur une simple prise domestique.",
  },
  {
    titre: "Cabinets et espaces bien-être",
    angle: "Rotation courte, encombrement maîtrisé, séances de 10 minutes.",
  },
];
