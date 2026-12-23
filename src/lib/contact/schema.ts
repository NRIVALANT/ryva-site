import { z } from "zod";
import { contact, nombresCabines, profils, typesStructure, type NomChamp } from "../../content/contact";

/** Schéma unique, partagé par le formulaire (navigateur) et la Server Action (serveur). */

const e = contact.erreurs;
const choixParmi = (options: readonly { valeur: string }[], message: string) =>
  z.string().refine((v) => options.some((o) => o.valeur === v), message);

export const schemaContact = z.object({
  nom: z.string().trim().min(1, e.nomRequis).max(100, e.tropLong),
  email: z
    .string()
    .trim()
    .min(1, e.emailRequis)
    .max(254, e.tropLong)
    .regex(z.regexes.email, e.emailInvalide),
  telephone: z
    .string()
    .trim()
    .max(30, e.tropLong)
    .regex(/^[0-9+().\s-]*$/, e.telephoneInvalide),
  profil: choixParmi(profils, e.profilRequis),
  typeStructure: z.string(),
  etablissement: z.string().trim().max(150, e.tropLong),
  ville: z.string().trim().min(1, e.villeRequise).max(100, e.tropLong),
  nombreCabines: choixParmi(nombresCabines, e.nombreRequis),
  message: z.string().trim().max(3000, e.tropLong),
  consentement: z.boolean().refine((v) => v === true, e.consentementRequis),
}).superRefine((d, contexte) => {
  // Un particulier n'a pas de structure à indiquer.
  if (d.profil !== "particulier" && !typesStructure.some((t) => t.valeur === d.typeStructure)) {
    contexte.addIssue({ code: "custom", path: ["typeStructure"], message: e.structureRequise });
  }
}).transform((d) =>
  d.profil === "particulier" ? { ...d, typeStructure: "", etablissement: "" } : d,
);

export type DonneesContact = z.infer<typeof schemaContact>;

export type ErreursContact = Partial<Record<NomChamp, string>>;

export function donneesDepuisFormData(formData: FormData): DonneesContact {
  const texte = (nom: string) => {
    const v = formData.get(nom);
    return typeof v === "string" ? v : "";
  };
  return {
    nom: texte("nom"),
    email: texte("email"),
    telephone: texte("telephone"),
    profil: texte("profil"),
    typeStructure: texte("typeStructure"),
    etablissement: texte("etablissement"),
    ville: texte("ville"),
    nombreCabines: texte("nombreCabines"),
    message: texte("message"),
    consentement: formData.get("consentement") === "on",
  };
}

/** Première erreur de chaque champ. */
export function erreursParChamp(erreur: z.ZodError): ErreursContact {
  const erreurs: ErreursContact = {};
  for (const probleme of erreur.issues) {
    const champ = probleme.path[0] as NomChamp;
    erreurs[champ] ??= probleme.message;
  }
  return erreurs;
}
