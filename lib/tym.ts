import tym from "@/data/tym.json";

/* Členové PEER a jejich ověřené veřejné profily (data/tym.json; odkazy jen z lide.pirati.cz, pirati.cz
   nebo z osobních webů, jinak null). */
type DalsiOdkaz = { nazev: string; url: string };
/* Nepovinná pole: další ověřené profily (Threads, YouTube, Mastodon) a volný seznam `dalsi`
   (ORCID, univerzitní stránka apod.). `zdroj` je interní poznámka o ověření a nikde se nezobrazuje. */
type Volitelne = { threads?: string | null; youtube?: string | null; mastodon?: string | null; dalsi?: DalsiOdkaz[] };
export type Clen = (typeof tym.lide)[number] & Volitelne;

export const clenove: Clen[] = tym.lide;
export const tymPoznamka = tym.poznamka;

export function najdiClena(jmeno: string): Clen | undefined {
  return clenove.find((c) => c.jmeno === jmeno);
}

export const SITE: { klic: keyof Clen; label: string }[] = [
  { klic: "web", label: "Web" },
  { klic: "linkedin", label: "LinkedIn" },
  { klic: "facebook", label: "Facebook" },
  { klic: "x", label: "X" },
  { klic: "bluesky", label: "Bluesky" },
  { klic: "instagram", label: "Instagram" },
  { klic: "threads", label: "Threads" },
  { klic: "youtube", label: "YouTube" },
  { klic: "mastodon", label: "Mastodon" },
];

/** Jen vyplněné odkazy člena, v pevném pořadí; na konci položky z `dalsi` pod vlastním názvem. */
export function odkazyClena(c: Clen): { klic: string; label: string; url: string }[] {
  const site = SITE.flatMap(({ klic, label }) => {
    const v = c[klic];
    return typeof v === "string" && v ? [{ klic: klic as string, label, url: v }] : [];
  });
  const dalsi = (c.dalsi ?? []).map((o, i) => ({ klic: `dalsi-${i}`, label: o.nazev, url: o.url }));
  return [...site, ...dalsi];
}
