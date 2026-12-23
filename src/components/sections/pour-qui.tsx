import Link from "next/link";
import { Carte } from "@/components/ui/carte";
import { Section } from "@/components/ui/section";
import { segments } from "@/content/segments";
import { ancres, site } from "@/content/site";

/** Cadrage §4.9 : cartes segmentées, chacune avec son angle et un lien vers la demande de devis. */
export function PourQui() {
  return (
    <Section id={ancres.pourQui} titre={site.titres.pourQui} fond="surface">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {segments.map((segment) => (
          <li key={segment.titre} className="revele">
            <Carte className="flex h-full flex-col">
              <h3 className="texte-sous-titre font-semibold text-texte">{segment.titre}</h3>
              <p className="mt-4 texte-corps-vitrine text-texte-secondaire">{segment.angle}</p>
              <Link
                href={site.lienDevis.href}
                className="mt-auto inline-flex min-h-11 items-end self-start pt-4 texte-corps-vitrine font-medium text-texte underline underline-offset-4 hover:text-action"
              >
                {site.lienDevis.libelle}
              </Link>
            </Carte>
          </li>
        ))}
      </ul>
    </Section>
  );
}
