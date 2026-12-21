import { describe, expect, it } from "vitest";
import { PLATNOST_S, maPristup, platnaCookie, stejne, vytvorCookie } from "@/lib/overeni-pristup";

const KLIC = "testovaci-klic-jen-pro-testy";
const TED = Date.UTC(2026, 0, 1);
const KONEC = TED + PLATNOST_S * 1000;

describe("cookie pro /overeni", () => {
  const cookie = vytvorCookie(KLIC, TED);
  const [expirace, podpis] = cookie.split(".");

  it("má tvar <expirace>.<podpis> a neobsahuje klíč", () => {
    expect(cookie).toMatch(/^\d+\.[\w-]{43}$/);
    expect(Number(expirace)).toBe(TED / 1000 + PLATNOST_S);
    expect(cookie).not.toContain(KLIC);
  });

  it("platí do expirace, od okamžiku expirace už ne", () => {
    expect(platnaCookie(KLIC, cookie, TED)).toBe(true);
    expect(platnaCookie(KLIC, cookie, KONEC - 1)).toBe(true);
    expect(platnaCookie(KLIC, cookie, KONEC)).toBe(false);
  });

  it("neprojde po změně klíče", () => {
    expect(platnaCookie("jiny-testovaci-klic", cookie, TED)).toBe(false);
  });

  it.each([
    ["prodloužená expirace", `${Number(expirace) + 1}.${podpis}`],
    ["pozměněný podpis", `${expirace}.${podpis[0] === "A" ? "B" : "A"}${podpis.slice(1)}`],
    ["zkrácený podpis", cookie.slice(0, -1)],
    ["přípona", `${cookie}x`],
    ["bez podpisu", expirace],
    ["samotný klíč", KLIC],
    ["prázdná", ""],
    ["chybějící", undefined],
  ])("neprojde: %s", (_, hodnota) => {
    expect(platnaCookie(KLIC, hodnota, TED)).toBe(false);
  });
});

describe("maPristup", () => {
  it("bez klíče je v produkci zavřeno a při vývoji otevřeno", () => {
    for (const klic of [undefined, ""]) {
      expect(maPristup({ klic, cookie: undefined, produkce: true, ted: TED })).toBe(false);
      expect(maPristup({ klic, cookie: undefined, produkce: false, ted: TED })).toBe(true);
    }
  });

  it("s klíčem vyžaduje platnou cookie i při vývoji", () => {
    for (const produkce of [true, false]) {
      expect(maPristup({ klic: KLIC, cookie: undefined, produkce, ted: TED })).toBe(false);
      expect(maPristup({ klic: KLIC, cookie: vytvorCookie(KLIC, TED), produkce, ted: TED })).toBe(true);
    }
  });
});

describe("stejne", () => {
  it("porovná i řetězce různé délky", () => {
    expect(stejne("abc", "abc")).toBe(true);
    expect(stejne("abc", "abd")).toBe(false);
    expect(stejne("abc", "abcd")).toBe(false);
  });
});
