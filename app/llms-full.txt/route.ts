import type { Blok } from "@/lib/topics";
import { SITE_NAME, abs } from "@/lib/site";
import { kapitoly, sCislem, PDF_URL, STRATEGIE_NAZEV } from "@/lib/strategie";

/* llms-full.txt: plné znění strategie v jednom textovém souboru (Markdown) pro asistenty, kteří chtějí celý
   zdroj najednou. Stejný text jako na /strategie/<kapitola>, včetně rejstříku zdrojů; čísla v hranatých
   závorkách odkazují na zdroje pod kapitolou. Krátká mapa webu je v /llms.txt. */
export const dynamic = "force-static";

function blok(b: Blok): string {
  switch (b.typ) {
    case "h3":
      return `### ${b.text}`;
    case "p":
      return b.text;
    case "ul":
      return b.polozky.map((p) => `- ${p}`).join("\n");
    case "ol":
      return b.polozky.map((p, i) => `${i + 1}. **${p.nazev}** ${p.text}`).join("\n");
    case "obr":
      return `[Obrázek: ${b.titulek}] ${b.alt}`;
  }
}

export function GET() {
  const lines: string[] = [
    `# ${STRATEGIE_NAZEV}: plné znění`,
    "",
    `> Doslovné znění studie Pirátské expertní ekonomické rady (PEER) po kapitolách, jak je na webu „${SITE_NAME}“.`,
    `> Web: ${abs("/strategie")} · PDF: ${PDF_URL} · Stručná mapa webu: ${abs("/llms.txt")}`,
    "",
  ];
  for (const k of kapitoly) {
    lines.push(`## ${sCislem(k)}`, "", `Adresa: ${abs(`/strategie/${k.slug}`)}${k.autor ? ` · Garant: ${k.autor}` : ""}`, "");
    for (const b of k.bloky) lines.push(blok(b), "");
    if (k.zdroje.length) {
      lines.push("#### Zdroje", "", ...k.zdroje.map((z) => `[${z.index}] ${z.citace}`), "");
    }
  }
  /* nezlomitelné mezery z typografie webu jsou v prostém textu zbytečné */
  return new Response(lines.join("\n").replace(/ /g, " "), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
