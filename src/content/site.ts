/** Identifiants d'ancre des sections de la landing (utilisés par le header, le hero et les sections). */
export const ancres = {
  chiffres: "chiffres",
  technologies: "technologies",
  etapes: "etapes",
  travail: "recuperez-en-travaillant",
  benefices: "benefices",
  pourQui: "pour-qui",
  caracteristiques: "caracteristiques",
  faq: "faq",
  contact: "contact",
} as const;

export interface LienNavigation {
  libelle: string;
  href: string;
}

/** Titres (h2) des sections de la landing : intitulés du cadrage §4. */
export interface TitresSections {
  chiffres: string;
  technologies: string;
  etapes: string;
  travail: string;
  benefices: string;
  pourQui: string;
  caracteristiques: string;
  faq: string;
}

export interface SiteContent {
  langue: string;
  nom: string;
  titres: TitresSections;
  /** Contenu principal : cible du lien d'évitement. */
  idContenu: string;
  /** Ancres du header, dans l'ordre d'affichage. En « /#… » pour fonctionner depuis toutes les pages. */
  navigation: LienNavigation[];
  /** Ancres reprises dans le footer. */
  navigationFooter: LienNavigation[];
  /** CTA permanent : header, hero, fins de section, barre mobile. */
  ctaDevis: LienNavigation;
  /** Lien des cartes « Pour qui », même destination que le CTA. */
  lienDevis: LienNavigation;
  /** Coordonnées de contact (footer, mentions légales). */
  coordonnees: {
    email: string;
    telephone: string;
  };
}

export const site: SiteContent = {
  langue: "fr",
  nom: "RYVA",
  titres: {
    chiffres: "Chiffres clés",
    technologies: "Les technologies",
    etapes: "Comment ça fonctionne",
    travail: "Récupérez en travaillant",
    benefices: "Bénéfices mis en avant",
    pourQui: "Pour qui",
    caracteristiques: "Caractéristiques techniques",
    faq: "FAQ",
  },
  idContenu: "contenu",
  navigation: [
    { libelle: "Technologies", href: `/#${ancres.technologies}` },
    { libelle: "Fonctionnement", href: `/#${ancres.etapes}` },
    { libelle: "Bénéfices", href: `/#${ancres.benefices}` },
    { libelle: "Pour qui", href: `/#${ancres.pourQui}` },
    { libelle: "Caractéristiques", href: `/#${ancres.caracteristiques}` },
    { libelle: "FAQ", href: `/#${ancres.faq}` },
  ],
  navigationFooter: [
    { libelle: "Technologies", href: `/#${ancres.technologies}` },
    { libelle: "Fonctionnement", href: `/#${ancres.etapes}` },
    { libelle: "Caractéristiques", href: `/#${ancres.caracteristiques}` },
    { libelle: "FAQ", href: `/#${ancres.faq}` },
  ],
  ctaDevis: { libelle: "Demander un devis en 48 heures max", href: "/contact" },
  lienDevis: { libelle: "Demander un devis", href: "/contact" },
  // Le téléphone reste provisoire (collègue de Nicolas).
  coordonnees: {
    email: "contact@ryva.fr",
    telephone: "06 84 18 12 91",
  },
};
