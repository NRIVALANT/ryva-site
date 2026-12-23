import { SectionContact } from "@/components/contact/section-contact";
import { Benefices } from "@/components/sections/benefices";
import { Caracteristiques } from "@/components/sections/caracteristiques";
import { ChiffresCles } from "@/components/sections/chiffres-cles";
import { Devise } from "@/components/sections/devise";
import { Etapes } from "@/components/sections/etapes";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { PourQui } from "@/components/sections/pour-qui";
import { Technologies } from "@/components/sections/technologies";
import { Travail } from "@/components/sections/travail";
import { DonneesStructurees } from "@/components/seo/donnees-structurees";
import { pages } from "@/content/seo";
import { metadonnees } from "@/lib/metadonnees";

export const metadata = metadonnees(pages.accueil);

/** Ordre des sections = ordre du cadrage §4. La conversion (§4.12) clôt la page. */
export default function Home() {
  return (
    <>
      <DonneesStructurees />
      <Hero />
      <ChiffresCles />
      <Technologies />
      <Etapes />
      <Travail />
      <Benefices />
      <PourQui />
      <Caracteristiques />
      <Faq />
      <Devise />
      <SectionContact />
    </>
  );
}
