import { visuels, type Visuel } from "./visuels";

export interface BlocTechnologie {
  accroche: string;
  titre: string;
  texte: string;
  visuel: Visuel;
}

export interface TechnologieContent {
  introduction: string;
  blocs: BlocTechnologie[];
}

/** Cadrage §4.3, §4.4 et §4.7 réunis en une section (session 6). Textes du document du 14 décembre 2026. */
export const technologie: TechnologieContent = {
  introduction:
    "Le cœur de la cabine, ce sont les vibrations soniques Sonic Pulse Core. La chaleur infrarouge les accompagne pour une détente complète, en 10 minutes.",
  blocs: [
    {
      accroche: "SONIC PULSE CORE",
      titre: "Vibrations soniques",
      texte:
        "La technologie vibratoire Sonic Pulse Core, brevetée par son fabricant, stimule les muscles par vibrations soniques. L'intensité et la fréquence se règlent selon la zone du corps et l'objectif de la séance. C'est le cœur de la machine : la récupération commence par les vibrations.",
      visuel: visuels.assise,
    },
    {
      accroche: "GRAPHÈNE · CÉRAMIQUE · INFRAROUGES",
      titre: "Chaleur infrarouge",
      texte:
        "Graphène, céramique et éléments chauffants infrarouges diffusent une chaleur enveloppante, réglable jusqu'à 60 °C. Quand l'infrarouge fonctionne, le cèdre rouge dégage une odeur de spa.",
      visuel: visuels.chaleur,
    },
    {
      accroche: "CÈDRE ROUGE CANADIEN",
      titre: "Construction haut de gamme",
      texte:
        "Cèdre rouge canadien, format compact de 108 × 56 × 74 cm, sur une simple prise domestique de 10 A — faible consommation, aucune installation électrique à prévoir.",
      visuel: visuels.cedre,
    },
  ],
};
