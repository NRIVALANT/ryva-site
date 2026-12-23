export interface PageSeo {
  chemin: "/" | "/contact" | "/mentions-legales" | "/confidentialite";
  titre: string;
  description: string;
}

/** Titres et descriptions rédigés à la main, un jeu par page (CADRAGE §8). */
export const pages = {
  accueil: {
    chemin: "/",
    titre: "Cabine RYVA | Vibrations soniques et chaleur infrarouge",
    // Composée à partir du sous-titre du hero (document du 14 décembre 2026).
    description: "Vibrations soniques et chaleur infrarouge jusqu'à 60 °C, par tranches de 10 minutes. Pour les sportifs de haut niveau, les clubs, les salles de sport et le domicile.",
  },
  contact: {
    chemin: "/contact",
    titre: "Demander un devis | RYVA",
    description: "Demandez un devis pour la cabine RYVA : réponse sous 48 heures maximum.",
  },
  mentionsLegales: {
    chemin: "/mentions-legales",
    titre: "Mentions légales | RYVA",
    description: "Éditeur, hébergeur et informations légales du site de la cabine RYVA.",
  },
  confidentialite: {
    chemin: "/confidentialite",
    titre: "Politique de confidentialité | RYVA",
    description: "Traitement des données saisies dans le formulaire de contact du site RYVA.",
  },
} as const satisfies Record<string, PageSeo>;

/** Image de partage (Open Graph). La devise est sous sa forme de référence (CHARTE). */
export const partage = {
  devise: "RECOVER . PERFORM . REPEAT.",
  alt: "Logotype RYVA et devise « RECOVER . PERFORM . REPEAT. » sur fond sombre",
  locale: "fr_FR",
};

/** Nom du produit dans les données structurées. */
export const nomProduit = "Cabine RYVA";
