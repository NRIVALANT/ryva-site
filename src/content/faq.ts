export interface QuestionFaq {
  question: string;
  reponse: string;
}

/**
 * Cadrage §4.11. Chaque réponse reprend docs/SOURCE-PRODUIT.md ou une indication de Nicolas, sans extrapolation.
 * Les contre-indications ne sont jamais rédigées par le développement : elles viennent du fabricant.
 */
export const faq: QuestionFaq[] = [
  {
    question: "Combien de temps dure une séance ?",
    reponse: "Une séance se fait par tranches de 10 minutes, jusqu'à 30 minutes maximum, selon vos besoins et votre emploi du temps.",
  },
  {
    question: "Peut-on travailler pendant la séance ?",
    reponse:
      "Oui. Vous êtes assis dans la cabine, la tête à l'extérieur de la zone chauffée et les mains libres : ordinateur portable, téléphone et lecture restent possibles pendant toute la séance.",
  },
  {
    question: "À qui s'adresse la cabine ?",
    reponse:
      "Aux sportifs de haut niveau, aux clubs et salles de sport qui veulent équiper leur espace récupération, et aux particuliers qui veulent récupérer à domicile.",
  },
  {
    question: "Jusqu'à quelle température la cabine chauffe-t-elle ?",
    reponse: "La température est réglable jusqu'à 60 °C.",
  },
  {
    question: "Peut-on adapter la séance ?",
    reponse:
      "Oui. L'intensité des vibrations, leur fréquence et la température se règlent grâce aux commandes situées à l'extérieur.",
  },
  {
    question: "Quelle installation électrique faut-il prévoir ?",
    reponse:
      "La cabine fonctionne sur une prise domestique de 10 A, ce qui facilite l'installation dans une maison, une salle de sport ou un espace professionnel.",
  },
  {
    question: "Quelle place faut-il prévoir ?",
    reponse: "La cabine mesure 108 × 56 × 74 cm.",
  },
  {
    question: "À quelle fréquence l'utiliser ?",
    reponse: "Le fabricant recommande une utilisation régulière.",
  },
  {
    question: "Quel est le prix ?",
    reponse: 
      "Le prix est communiqué sur devis, sous 48 heures maximum. Le devis détaille la machine, la livraison, l'installation, la garantie et le service après-vente, sans engagement.",
  },
  {
    question: "Quelles sont les conditions de livraison, d'installation et de service après-vente ?",
    reponse: 
      "Livraison, installation et mise en service sont précisées dans votre devis, avec les conditions de garantie et de service après-vente. Demandez votre devis : réponse sous 48 heures maximum.",
  },
  {
    question: "Quelle est la garantie ?",
    reponse:
      "Garantie commerciale RYVA : 1 an, sans préjudice de la garantie légale de conformité de 2 ans pour les consommateurs.",
  },
];
