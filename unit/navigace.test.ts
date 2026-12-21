import { describe, expect, it } from "vitest";
import { jeAktivni } from "@/lib/navigace";

describe("jeAktivni", () => {
  it.each([
    ["/videa", "/videa", true],
    ["/en/neco", "/en", true],
    ["/energie", "/en", false],
    ["/", "/videa", false],
    ["/videa", "/videa/detail", false],
    ["/", "/#temata", false],
    ["/#temata", "/#temata", false],
  ])("adresa %s a odkaz %s → %s", (pathname, href, vysledek) => {
    expect(jeAktivni(pathname, href)).toBe(vysledek);
  });
});
