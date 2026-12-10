import type { Blok } from "./topics";
import { topics } from "@/topics";
import { evaluace, souhrnnyDopad } from "@/content/evaluace";

/* Plné znění strategie jako HTML: /strategie (obsah a předmluva) a /strategie/<slug> (kapitoly).
   Text je doslovný přepis PDF; PDF zůstává jako odkaz. */
export const PDF_URL = "https://majak.pirati.cz/documents/647/Piratska_Hospodarska_strategie.pdf";
export const STRATEGIE_NAZEV = "Hospodářská strategie 2026–2035";

export const PILIRE = [
  { cislo: 1, nazev: "Využití lidského potenciálu: bydlení, vzdělání, zdravotnictví" },
  { cislo: 2, nazev: "Trh a kapitál" },
  { cislo: 3, nazev: "Moderní energetika a průmysl" },
  { cislo: 4, nazev: "Stát, který není brzdou, ale motorem" },
];

export type Kapitola = {
  slug: string;
  /* číslo kapitoly v PDF, u závěru prázdné */
  cislo: string;
  pilir?: number;
  nazev: string;
  popis: string;
  bloky: Blok[];
  zdroje: { index: number; citace: string }[];
  /* stránka tématu s grafy, kalkulačkou a videem */
  tema?: string;
  autor?: string;
};

/* první odstavec kapitoly, zkrácený na délku meta popisu */
function perex(bloky: Blok[]): string {
  const p = bloky.find((b) => b.typ === "p");
  const text = p && p.typ === "p" ? p.text.replace(/\[\d+(?:,\s*\d+)*\]/g, "") : "";
  if (text.length <= 155) return text;
  const cut = text.slice(0, 154);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–-]+$/, "") + "…";
}

/* Kapitolu 1.3 má PDF jako jeden celek; web ji dělí na Práci, Ženy a Exekuce, proto má každá část vlastní stránku. */
const zTemat: Kapitola[] = topics.map((t) => ({
  slug: t.slug,
  cislo: t.kapitola,
  pilir: Number(t.kapitola[0]),
  nazev: t.nazev,
  popis: perex(t.plneZneni),
  bloky: t.plneZneni,
  zdroje: t.zdroje,
  tema: t.slug,
  autor: t.garant.jmeno,
}));

export const kapitoly: Kapitola[] = [
  ...zTemat,
  {
    slug: "evaluace",
    cislo: "",
    nazev: "Evaluace klíčových opatření a souhrnný dopad",
    popis: "Devatenáct klíčových opatření strategie s vyčísleným i nevyčísleným dopadem a souhrnný dopad do HDP a státního rozpočtu.",
    bloky: [...evaluace, { typ: "h3", text: "Souhrnný dopad do HDP a státního rozpočtu" }, ...souhrnnyDopad],
    zdroje: [],
  },
];

export const getKapitola = (slug: string) => kapitoly.find((k) => k.slug === slug);

/* název s číslem kapitoly, např. „1.1 Bydlení tam, kde jsou příležitosti“ */
export const sCislem = (k: Kapitola) => (k.cislo ? `${k.cislo} ${k.nazev}` : k.nazev);
