import { describe, expect, it } from "vitest";
import { hledej, kmen, normalizuj, priprav, tokenizuj, uryvek, zvyrazni, type Zaznam } from "@/lib/hledani";

const z = (url: string, titulek: string, text: string, typ: Zaznam["typ"] = "tema"): Zaznam => ({ url, titulek, text, typ });
const index = priprav([
  z("/a", "Exekuce", "Jak na dluhy."),
  z("/b", "Bydlení", "Hypotéky a exekucí ubyde."),
  z("/c", "Čísla", "Celkem 242 bytů."),
]);
const adresy = (dotaz: string) => hledej(index, dotaz).map((v) => v.zaznam.url);

describe("hledání", () => {
  it("normalizuje diakritiku, velikost písmen a nezlomitelnou mezeru", () => {
    expect(normalizuj("Žluťoučký\u00a0KŮŇ")).toBe("zlutoucky kun");
  });

  it("tokenizuje na unikátní slova od nejdelšího", () => {
    expect(tokenizuj("byt, Bydlení byt!")).toEqual(["bydleni", "byt"]);
  });

  it("zkracuje kmen jen u delších slov, čísla nechá", () => {
    expect([kmen("byty"), kmen("dluhy"), kmen("hypoteka"), kmen("2026")]).toEqual(["byty", "dluh", "hypote", "2026"]);
  });

  it("shodu v titulku řadí před shodu v textu", () => {
    expect(adresy("exekuce")).toEqual(["/a", "/b"]);
  });

  it("vyžaduje všechna slova dotazu a čísla hledá jen celá", () => {
    expect(adresy("hypoteka exekuce")).toEqual(["/b"]);
    expect(adresy("hypoteka lod")).toEqual([]);
    expect(adresy("2")).toEqual([]);
    expect(adresy("242")).toEqual(["/c"]);
    expect(adresy("  ")).toEqual([]);
  });

  it("zvýrazní původní text s diakritikou", () => {
    expect(zvyrazni("Levná Hypotéka dnes", ["hypoteka"])).toEqual([
      { text: "Levná ", zvyrazneno: false },
      { text: "Hypotéka", zvyrazneno: true },
      { text: " dnes", zvyrazneno: false },
    ]);
  });

  it("úryvek ořízne kolem shody a doplní výpustky", () => {
    const text = `${"slovo ".repeat(60)}hypotéka ${"slovo ".repeat(60)}`;
    const segmenty = uryvek(text, ["hypoteka"], 60);
    expect(segmenty[0].text).toBe("…");
    expect(segmenty.at(-1)!.text).toBe("…");
    expect(segmenty.filter((s) => s.zvyrazneno).map((s) => s.text)).toEqual(["hypotéka"]);
  });
});
