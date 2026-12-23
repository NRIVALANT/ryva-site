export interface Benefice {
  titre: string;
  texte: string;
}

export interface BeneficesContent {
  liste: Benefice[];
  /** Mention de réserve obligatoire, affichée en pied de section et rappelée dans le footer. */
  reserve: string;
}

/** Textes fournis par Nicolas (document du 14 décembre 2026), non relus par un juriste. */
export const benefits: BeneficesContent = {
  liste: [
    {
      titre: "Confort après l'effort",
      texte:
        "Les vibrations soniques accompagnent la récupération musculaire après l'entraînement ou la compétition.",
    },
    {
      titre: "Détente et sommeil",
      texte:
        "L'association des vibrations et de la chaleur infrarouge favorise la détente et la qualité du sommeil.",
    },
    {
      titre: "Jambes légères, confort au quotidien",
      texte: "Une sensation de légèreté et de confort, séance après séance.",
    },
    {
      titre: "10 minutes qui ne coûtent pas de temps",
      texte:
        "Assis, mains libres, vous travaillez pendant que la cabine s'occupe de votre récupération.",
    },
  ],
  reserve:
    "La cabine RYVA est un équipement de récupération et de bien-être. Elle ne constitue pas un dispositif de traitement et ne se substitue ni à un avis médical, ni à un suivi médical ou paramédical. En cas de doute sur votre état de santé, demandez l'avis de votre médecin avant utilisation.",
};
