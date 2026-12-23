/** Listes de choix du formulaire. La valeur est envoyée, le libellé est affiché. */
export const profils = [
  { valeur: "professionnel", libelle: "Professionnel" },
  { valeur: "particulier", libelle: "Particulier" },
] as const;

/** Demandé aux professionnels seulement. */
export const typesStructure = [
  { valeur: "club-sportif", libelle: "Club sportif" },
  { valeur: "salle-de-sport", libelle: "Salle de sport" },
  { valeur: "centre-de-recuperation", libelle: "Centre de récupération" },
  { valeur: "cabinet", libelle: "Cabinet" },
  { valeur: "clinique", libelle: "Clinique" },
  { valeur: "autre", libelle: "Autre" },
] as const;

export const nombresCabines = [
  { valeur: "1", libelle: "1" },
  { valeur: "2-a-5", libelle: "2 à 5" },
  { valeur: "plus-de-5", libelle: "Plus de 5" },
] as const;

export type NomChamp =
  | "nom"
  | "email"
  | "telephone"
  | "profil"
  | "typeStructure"
  | "etablissement"
  | "ville"
  | "nombreCabines"
  | "message"
  | "consentement";

export interface ContenuContact {
  /** Titre de la section et de la page /contact. */
  titre: string;
  /** Engagement de délai, visible au-dessus du formulaire. */
  engagement: string;
  champs: Record<NomChamp, string>;
  mentionFacultatif: string;
  choisir: string;
  consentement: {
    texte: string;
    lien: { libelle: string; href: string };
  };
  /** Champ piège, jamais visible : son libellé ne doit pas trahir son rôle. */
  libellePiege: string;
  envoyer: string;
  envoiEnCours: string;
  /** Écran de confirmation, à la place du formulaire. */
  succes: { titre: string; suite: string };
  erreurEnvoi: string;
  erreurConfiguration: string;
  corrigerErreurs: string;
  sansJavaScript: string;
  erreurs: {
    nomRequis: string;
    emailRequis: string;
    emailInvalide: string;
    telephoneInvalide: string;
    profilRequis: string;
    structureRequise: string;
    villeRequise: string;
    nombreRequis: string;
    consentementRequis: string;
    tropLong: string;
  };
  email: {
    sujet: string;
    titre: string;
    nonRenseigne: string;
  };
}

export const contact: ContenuContact = {
  titre: "Demander un devis",
  engagement: "Réponse sous 48 heures maximum.",
  champs: {
    nom: "Nom",
    email: "Adresse email",
    telephone: "Téléphone",
    profil: "Vous êtes",
    typeStructure: "Type de structure",
    etablissement: "Nom de l'établissement",
    ville: "Ville d'installation",
    nombreCabines: "Nombre de cabines envisagé",
    message: "Message",
    consentement: "Consentement",
  },
  mentionFacultatif: "facultatif",
  choisir: "Choisissez…",
  consentement: {
    // Texte RGPD validé par Nicolas, non relu par un juriste.
    texte: "J'accepte que les informations saisies soient utilisées pour répondre à ma demande.",
    lien: { libelle: "Politique de confidentialité", href: "/confidentialite" },
  },
  libellePiege: "Ne pas remplir",
  envoyer: "Envoyer ma demande",
  envoiEnCours: "Envoi en cours…",
  succes: {
    titre: "Votre demande a bien été envoyée.",
    suite:
      "Vous recevrez un devis détaillé sous 48 heures maximum. Il précise la machine, la livraison, l'installation, la garantie et le service après-vente, sans engagement.",
  },
  erreurEnvoi:
    "L'envoi n'a pas abouti. Réessayez dans quelques minutes.",
  erreurConfiguration:
    "Le formulaire n'est pas disponible pour le moment : votre demande n'a pas été envoyée.",
  corrigerErreurs: "Corrigez les champs signalés.",
  sansJavaScript: "Ce formulaire nécessite JavaScript.",
  erreurs: {
    nomRequis: "Indiquez votre nom.",
    emailRequis: "Indiquez votre adresse email.",
    emailInvalide: "Cette adresse email n'est pas valide.",
    telephoneInvalide: "Ce numéro contient des caractères non autorisés.",
    profilRequis: "Indiquez si vous êtes professionnel ou particulier.",
    structureRequise: "Choisissez un type de structure.",
    villeRequise: "Indiquez la ville d'installation.",
    nombreRequis: "Choisissez le nombre de cabines envisagé.",
    consentementRequis: "Votre accord est nécessaire pour envoyer la demande.",
    tropLong: "Ce texte est trop long.",
  },
  email: {
    sujet: "Demande de devis",
    titre: "Nouvelle demande de devis",
    nonRenseigne: "non renseigné",
  },
};
