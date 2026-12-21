/* SVG map jsou pevné soubory v public/strategie (vyříznuté z PDF), od uživatelů nikdy nepocházejí.
   Do stránky se přesto nevkládají jako HTML: rozeberou se jako XML a projdou jen vyjmenované prvky
   a atributy. Když mapa po nové konverzi o něco přijde, doplňte to do seznamů níže. */
const SVG_NS = "http://www.w3.org/2000/svg";
const XLINK_NS = "http://www.w3.org/1999/xlink";
const XMLNS_NS = "http://www.w3.org/2000/xmlns/";

const PRVKY = new Set(
  "svg g defs symbol use path rect circle ellipse line polyline polygon text tspan clipPath mask linearGradient radialGradient stop title desc".split(" "),
);

const ATRIBUTY = new Set(
  (
    "id viewBox preserveAspectRatio version width height x y dx dy x1 y1 x2 y2 cx cy r rx ry d points transform " +
    "fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit " +
    "stroke-dasharray stroke-dashoffset opacity clip-path clip-rule mask font-family font-size font-weight font-style " +
    "text-anchor dominant-baseline letter-spacing offset stop-color stop-opacity gradientUnits gradientTransform " +
    "clipPathUnits maskUnits"
  ).split(" "),
);

export const povolenyPrvek = (nazev: string) => PRVKY.has(nazev);

export function povolenyAtribut(nazev: string, hodnota: string, ns: string | null = null) {
  if (ns === XMLNS_NS) return true;
  /* Odkaz jen dovnitř téhož obrázku (<use href="#…">), tedy žádné javascript:, data: ani cizí adresy. */
  if (nazev === "href") return (ns === null || ns === XLINK_NS) && hodnota.startsWith("#");
  if (ns !== null || !ATRIBUTY.has(nazev)) return false;
  /* Zpětné lomítko by v CSS hodnotě umělo schovat „url(“. */
  if (hodnota.includes("\\")) return false;
  return !/url\(/i.test(hodnota) || /^url\(#[\w.:-]+\)$/.test(hodnota);
}

function vycisti(prvek: Element) {
  for (const a of Array.from(prvek.attributes)) {
    if (!povolenyAtribut(a.localName, a.value, a.namespaceURI)) prvek.removeAttributeNode(a);
  }
  for (const dite of Array.from(prvek.children)) {
    if (dite.namespaceURI === SVG_NS && povolenyPrvek(dite.localName)) vycisti(dite);
    else dite.remove();
  }
}

/* Vrátí vyčištěný kořen <svg> připravený ke vložení do stránky, nebo null, když text není platné SVG.
   Jen pro prohlížeč (DOMParser). */
export function bezpecneSvg(text: string): SVGSVGElement | null {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  const koren = doc.documentElement;
  if (koren.namespaceURI !== SVG_NS || koren.localName !== "svg" || doc.getElementsByTagName("parsererror").length) return null;
  vycisti(koren);
  return document.importNode(koren, true) as Element as SVGSVGElement;
}
