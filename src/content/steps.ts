export interface Etape {
  numero: string;
  titre: string;
  texte: string;
}

/** Cadrage §4.5 : les quatre étapes. */
export const steps: Etape[] = [
  {
    numero: "01",
    titre: "Installez-vous",
    texte:
      "Entrez dans la cabine et prenez place. Son format demi-corps laisse la tête à l'extérieur de la zone chauffée. Vous restez assis, la tête à l'extérieur de la zone chauffée et les mains libres : ordinateur, téléphone, lecture, tout reste possible pendant la séance.",
  },
  {
    numero: "02",
    titre: "Réglez votre séance",
    texte:
      "Ajustez l'intensité des vibrations, leur fréquence et la température, jusqu'à 60 °C, grâce aux commandes situées à l'extérieur.",
  },
  {
    numero: "03",
    titre: "Les vibrations et la chaleur",
    texte:
      "Les vibrations soniques sont conçues pour stimuler les muscles à différentes fréquences tandis que les éléments chauffants au graphène, à la céramique et aux infrarouges produisent une chaleur profonde.",
  },
  {
    numero: "04",
    titre: "La séance",
    texte:
      "Une séance se fait par tranches de 10 minutes, jusqu'à 30 minutes maximum. Une utilisation régulière est recommandée, notamment pour les sportifs et pour le bien-être général.",
  },
];
