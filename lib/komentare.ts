import { komentare, externiClanky, type Komentar, type ExterniClanek } from "@/content/komentare";

/* Rubrika „Co si o tom myslíme“: výpis /co-si-o-tom-myslime a články /co-si-o-tom-myslime/<slug>. */
export const RUBRIKA = "Co si o tom myslíme";
export const RUBRIKA_CESTA = "/co-si-o-tom-myslime";
export const RUBRIKA_POPIS =
  "Experti Pirátské expertní ekonomické rady (PEER) pravidelně komentují aktuální kroky vlády: rozpočet, energie, bydlení, vzdělávání a trh práce.";

export type { Komentar, ExterniClanek };

const odNejnovejsiho = <T extends { datum: string }>(a: T, b: T) => Date.parse(b.datum) - Date.parse(a.datum);

/** Články rubriky od nejnovějšího. */
export const serazeneKomentare: Komentar[] = [...komentare].sort(odNejnovejsiho);

export const getKomentar = (slug: string): Komentar | undefined => komentare.find((k) => k.slug === slug);

/* Témata článku jako krátké štítky na kartě ve výpisu. Grafiky rubriky jsou si podobné (portréty expertů
   na stejném pozadí), štítky karty odliší. Jsou odvozené z mezititulků článku; text článků se nemění. */
const STITKY: Record<string, string[]> = {
  "hypoteky-dukovany-a-skrty-ve-vede": ["Hypotéky", "Dukovany", "Věda"],
  "vlada-vytahuje-cenove-stropy": ["Média", "Energie", "Cenové stropy"],
  "nebezpecne-hry-o-miliardy-z-verejnych-rozpoctu": ["Zdravotnictví", "Dotace"],
  "dan-ktera-minula-cil": ["Windfall tax", "Švarcsystém", "Energie"],
  "sance-na-vzdelavani-cesko-jako-ropna-velmoc": ["Těžba", "Vzdělání"],
  "vystavba-bytu-trh-prace-zasoby-plynu": ["Bydlení", "Trh práce", "Plyn"],
  "statni-rozpocet-kosmeticke-upravy-schodku-a-skryty-dluh": ["Státní rozpočet", "Pohonné hmoty"],
  "co-rikaji-nasi-experti-z-peer-na-zpravy-poslednich-dni": ["Hypotéky", "Státní rozpočet", "Energie"],
};
export const stitkyKomentare = (slug: string): string[] => STITKY[slug] ?? [];

export const cestaKomentare = (k: Pick<Komentar, "slug">) => `${RUBRIKA_CESTA}/${k.slug}`;

/** Novější a starší článek vedle daného (pro navigaci pod textem). */
export function sousedniKomentare(slug: string): { novejsi?: Komentar; starsi?: Komentar } {
  const i = serazeneKomentare.findIndex((k) => k.slug === slug);
  if (i < 0) return {};
  return { novejsi: serazeneKomentare[i - 1], starsi: serazeneKomentare[i + 1] };
}

export type PolozkaVypisu = ({ typ: "clanek" } & Komentar) | ({ typ: "externi" } & ExterniClanek);

/** Výpis rubriky: vlastní články i odkazy na články, které vyšly na pirati.cz, od nejnovějšího. */
export const vypisRubriky: PolozkaVypisu[] = [
  ...komentare.map((k) => ({ typ: "clanek" as const, ...k })),
  ...externiClanky.map((e) => ({ typ: "externi" as const, ...e })),
].sort(odNejnovejsiho);

const MESICE = ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"];

/** „8. listopadu 2026 11:32“ z ISO data v pražském čase (čte přímo zapsaný místní čas, nezávisle na zóně serveru). */
export function datumCesky(iso: string, sCasem = true): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return iso;
  const den = `${Number(m[3])}. ${MESICE[Number(m[2]) - 1]} ${m[1]}`;
  return sCasem ? `${den} ${Number(m[4])}:${m[5]}` : den;
}
