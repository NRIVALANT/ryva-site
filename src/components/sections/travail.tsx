import { Section } from "@/components/ui/section";
import { ancres, site } from "@/content/site";
import { travail } from "@/content/travail";

/** Argument clé : la séance se déroule pendant le temps de travail. */
export function Travail() {
  return (
    <Section id={ancres.travail} titre={site.titres.travail} fond="surface" colonnes>
      <p className="revele max-w-3xl texte-sous-titre text-texte">{travail.texte}</p>
    </Section>
  );
}
