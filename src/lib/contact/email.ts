import { contact, nombresCabines, profils, typesStructure } from "../../content/contact";
import type { DonneesContact } from "./schema";

/** Échappe tout contenu saisi avant insertion dans le HTML de l'email. */
export function echapperHtml(texte: string): string {
  return texte
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Retire retours à la ligne et caractères de contrôle : obligatoire pour le sujet et les en-têtes. */
export function surUneLigne(texte: string): string {
  return texte.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();
}

const libelleDe = (options: readonly { valeur: string; libelle: string }[], valeur: string) =>
  options.find((o) => o.valeur === valeur)?.libelle ?? valeur;

export interface EmailDemande {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}

export function construireEmail(d: DonneesContact): EmailDemande {
  const profil = libelleDe(profils, d.profil);
  const structure = libelleDe(typesStructure, d.typeStructure);
  const vide = contact.email.nonRenseigne;

  const lignes: [string, string][] = [
    [contact.champs.nom, d.nom],
    [contact.champs.email, d.email],
    [contact.champs.telephone, d.telephone || vide],
    [contact.champs.profil, profil],
    ...(d.profil === "particulier"
      ? []
      : ([
          [contact.champs.typeStructure, structure],
          [contact.champs.etablissement, d.etablissement || vide],
        ] as [string, string][])),
    [contact.champs.ville, d.ville],
    [contact.champs.nombreCabines, libelleDe(nombresCabines, d.nombreCabines)],
    [contact.champs.message, d.message || vide],
  ];

  const text = [
    contact.email.titre,
    "",
    ...lignes.map(([libelle, valeur]) => `${libelle} : ${valeur}`),
  ].join("\n");

  const html = [
    `<h1>${echapperHtml(contact.email.titre)}</h1>`,
    ...lignes.map(
      ([libelle, valeur]) =>
        `<p><strong>${echapperHtml(libelle)} :</strong><br>${echapperHtml(valeur).replace(/\r?\n/g, "<br>")}</p>`,
    ),
  ].join("\n");

  return {
    subject: surUneLigne(`${contact.email.sujet} : ${d.nom} (${structure || profil})`),
    text,
    html,
    replyTo: surUneLigne(d.email),
  };
}
