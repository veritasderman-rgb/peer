import { describe, expect, it } from "vitest";
import { povolenyAtribut, povolenyPrvek } from "@/lib/bezpecne-svg";

/* Pravidla čističe SVG; průchod skutečným DOMParserem ověřuje tests/svg.spec.ts. */
describe("pravidla čištění SVG", () => {
  it("nepustí skripty ani vložené HTML", () => {
    for (const p of ["script", "foreignObject", "style", "a", "image", "animate", "set", "iframe"]) expect(povolenyPrvek(p)).toBe(false);
    for (const p of ["svg", "g", "path", "use", "text", "defs"]) expect(povolenyPrvek(p)).toBe(true);
  });

  it("nepustí obsluhy událostí ani vnější odkazy", () => {
    for (const a of ["onload", "onclick", "ONERROR", "style"]) expect(povolenyAtribut(a, "alert(1)")).toBe(false);
    for (const h of ["javascript:alert(1)", " JavaScript:alert(1)", "data:image/svg+xml,x", "https://example.org/a.svg#x"]) {
      expect(povolenyAtribut("href", h)).toBe(false);
      expect(povolenyAtribut("href", h, "http://www.w3.org/1999/xlink")).toBe(false);
    }
    expect(povolenyAtribut("fill", "url(https://example.org/x)")).toBe(false);
    expect(povolenyAtribut("fill", "u\\72l(https://example.org/x)")).toBe(false);
  });

  it("pustí kreslicí atributy a odkazy dovnitř obrázku", () => {
    expect(povolenyAtribut("d", "M 0 0 L 1 1 Z")).toBe(true);
    expect(povolenyAtribut("fill", "url(#prechod-1)")).toBe(true);
    expect(povolenyAtribut("href", "#glyph-0-1", "http://www.w3.org/1999/xlink")).toBe(true);
  });
});
