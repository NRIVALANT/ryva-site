import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { logos } from "@/lib/marque";
import { LienBouton } from "@/components/ui/lien-bouton";
import { MenuMobile } from "./menu-mobile";

/**
 * Header sticky en pastille flottante (direction B). Opaque par défaut ; translucide uniquement si le navigateur sait flouter l'arrière-plan,
 * ce qui garantit le contraste du texte (texte sur fond : 17:1, et au pire plus de 10:1 à 85 % sur blanc).
 * Le CTA du header apparaît dès 768 px ; en dessous, la barre fixe du bas fait office de CTA permanent.
 */
export function Header() {
  const logo = logos.logotypeBlanc;
  return (
    <header className="sticky top-0 z-40 mx-auto max-w-7xl px-4 pt-3 sm:px-6">
      <div className="relative flex h-16 items-center justify-between gap-4 rounded-lg border border-bordure bg-fond px-4 supports-[backdrop-filter]:bg-fond/85 supports-[backdrop-filter]:backdrop-blur">
        <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
          <Image
            src={logo.src}
            width={logo.largeur}
            height={logo.hauteur}
            alt={ui.header.ariaAccueil}
            sizes="11rem"
            loading="eager"
            className="h-8 w-auto"
          />
        </Link>

        <nav aria-label={ui.header.ariaNavigation} className="hidden xl:block">
          <ul className="flex items-center gap-5 [scroll-target-group:auto]">
            {site.navigation.map((lien) => (
              <li key={lien.href}>
                <a
                  href={lien.href}
                  className="inline-flex min-h-11 items-center texte-corps text-texte transition-colors hover:text-action [&:target-current]:text-action"
                >
                  {lien.libelle}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MenuMobile
            liens={site.navigation}
            libelle={ui.header.menu.libelle}
            ariaOuvrir={ui.header.menu.ouvrir}
            ariaFermer={ui.header.menu.fermer}
            ariaNavigation={ui.header.ariaNavigation}
          />
          <div className="hidden md:block">
            <LienBouton href={site.ctaDevis.href}>{site.ctaDevis.libelle}</LienBouton>
          </div>
        </div>
      </div>
    </header>
  );
}
