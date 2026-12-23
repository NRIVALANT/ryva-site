export interface Caracteristique {
  libelle: string;
  valeur: string;
}

/** Cadrage §4.10. Une caractéristique sans valeur connue n'est pas affichée. */
export const specs: Caracteristique[] = [
  { libelle: "Durée d'une séance", valeur: "Par tranches de 10 minutes, jusqu'à 30 minutes" },
  { libelle: "Technologie de vibration", valeur: "Sonic Pulse Core" },
  { libelle: "Fréquences et intensité des vibrations", valeur: "réglables" },
  { libelle: "Température", valeur: "jusqu'à 60 °C, réglable" },
  { libelle: "Dimensions", valeur: "108 × 56 × 74 cm" },
  { libelle: "Alimentation", valeur: "10 A" },
  { libelle: "Construction", valeur: "cèdre rouge canadien" },
  { libelle: "Chauffage", valeur: "graphène, céramique et infrarouges" },
  {
    libelle: "Garantie",
    // Jamais « garantie 1 an » seul : garantie commerciale et garantie légale de conformité (CADRAGE §9).
    valeur: "Garantie commerciale RYVA : 1 an, sans préjudice de la garantie légale de conformité de 2 ans pour les consommateurs",
  },
];
