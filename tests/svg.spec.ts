import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

/* Mapy ze strategie (components/GrafZPdf): SVG se před vložením do stránky čistí (lib/bezpecne-svg). */
const MAPY = [
  { stranka: "/strategie/exekuce", svg: "/strategie/grafy/exekuce-2.svg" },
  { stranka: "/strategie/oligarchie", svg: "/strategie/grafy/oligarchie-1.svg" },
];

async function otevriMapu(page: Page, stranka: string) {
  await page.goto(stranka);
  const vrstva = page.locator("[data-svg]");
  await vrstva.locator("xpath=..").scrollIntoViewIfNeeded();
  await expect(vrstva.locator("> svg")).toBeAttached();
  return vrstva;
}

for (const { stranka, svg } of MAPY) {
  test(`${svg} projde čištěním beze ztrát`, async ({ page }) => {
    const zdroj = readFileSync(`public${svg}`, "utf8");
    const vrstva = await otevriMapu(page, stranka);
    const rozdil = await vrstva.evaluate((el, text) => {
      /* prvky a jejich atributy kromě těch, které na kořen a vykreslované tvary přidává komponenta */
      const otisk = (koren: Element) =>
        [koren, ...koren.querySelectorAll("*")].map((n) =>
          [n.localName, ...Array.from(n.attributes, (a) => a.name).filter((a) => !["style", "aria-hidden", "focusable"].includes(a) && !a.startsWith("xmlns"))].sort().join(" "),
        );
      const puvodni = otisk(new DOMParser().parseFromString(text, "image/svg+xml").documentElement);
      const vlozene = otisk(el.firstElementChild!);
      return { puvodni: puvodni.length, vlozene: vlozene.length, lisi: puvodni.filter((p, i) => p !== vlozene[i]).length };
    }, zdroj);
    expect(rozdil.vlozene).toBe(rozdil.puvodni);
    expect(rozdil.lisi).toBe(0);
  });
}

test("škodlivé části SVG se do stránky nedostanou", async ({ page }) => {
  const zle = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10 10" onload="window.zle=1">
    <script>window.zle=2</script>
    <foreignObject><img xmlns="http://www.w3.org/1999/xhtml" src="x" onerror="window.zle=3"/></foreignObject>
    <img xmlns="http://www.w3.org/1999/xhtml" src="x" onerror="window.zle=4"/>
    <a href="javascript:window.zle=5"><text>odkaz</text></a>
    <g onclick="window.zle=6"><use xlink:href="javascript:window.zle=7"/><use href="https://example.org/a.svg#x"/></g>
    <path id="ok" d="M0 0h10v10z" onmouseover="window.zle=8"/>
  </svg>`;
  await page.route("**/strategie/grafy/exekuce-2.svg", (route) => route.fulfill({ contentType: "image/svg+xml", body: zle }));
  const vrstva = await otevriMapu(page, "/strategie/exekuce");

  await expect(vrstva.locator("path#ok")).toBeAttached();
  await expect(vrstva.locator("script, foreignObject, img, a")).toHaveCount(0);
  const nebezpecne = await vrstva.evaluate((el) =>
    [...el.querySelectorAll("*")].flatMap((n) => Array.from(n.attributes, (a) => `${a.name}=${a.value}`)).filter((a) => /^on|javascript:|https:/i.test(a)),
  );
  expect(nebezpecne).toEqual([]);
  expect(await page.evaluate(() => (window as { zle?: number }).zle)).toBeUndefined();
});
