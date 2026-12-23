import { ancres, site, type LienNavigation } from "./site";

export interface HeroContent {
  surtitre: string;
  titre: string;
  sousTitre: string;
  ctaPrincipal: LienNavigation;
  ctaSecondaire: LienNavigation;
  /** Ligne affichée sous les boutons. */
  reassurance: string;
}

/** Cadrage §4.1. */
export const hero: HeroContent = {
  surtitre: "CABINE RYVA",
  titre: "La récupération par vibrations soniques et chaleur infrarouge",
  sousTitre:
    "Des séances par tranches de 10 minutes, jusqu'à 30 minutes, qui combinent les vibrations soniques Sonic Pulse Core et une chaleur infrarouge réglable jusqu'à 60 °C, dans une cabine compacte en cèdre rouge canadien qui se branche sur une prise domestique. Pour les sportifs de haut niveau, les clubs, les salles de sport — et à domicile, pour récupérer sans arrêter de travailler.",
  ctaPrincipal: site.ctaDevis,
  ctaSecondaire: {
    libelle: "Découvrir la technologie",
    href: `#${ancres.technologies}`,
  },
  reassurance: "Prix, livraison et garantie précisés dans le devis, sans engagement.",
};
