import { expect, test, type Page } from "@playwright/test";

/* Smoke testy nad produkčním buildem (`next build && next start -p 3310`).
   Seznam stránek je napsaný natvrdo: Playwright nezná alias `@/` z Nextu, takže registr témat neimportujeme.
   Přibyde-li téma nebo stránka, doplň je sem (a hlídá to i test sitemapy). */

const STATIC = [
  "/", "/pribeh", "/videa", "/dopad", "/kolik-ti-to-prinese", "/moje-obec",
  "/en", "/kdo-je-kdo", "/o-webu", "/strategie", "/strategie/bydleni", "/strategie/evaluace", "/hledat",
  "/co-si-o-tom-myslime", "/co-si-o-tom-myslime/dan-ktera-minula-cil",
];
/* podklady pro členy a novináře: fungují, ale nejsou v sitemapě ani ve vyhledávačích (noindex) */
const INTERNI = ["/podklady", "/pro-media", "/pro-sdileni"];
const SLUGS = [
  "bydleni", "vzdelanost", "prace", "zeny", "exekuce", "zdravi", "oligarchie",
  "euro", "kapital", "prumysl", "energie", "inovace", "regiony", "stat",
];
const TOPICS = SLUGS.map((s) => `/${s}`);
const VEREJNE = [...STATIC, ...TOPICS];
const PAGES = [...VEREJNE, ...INTERNI];

/* Známé nezávadné hlášky (varování Nextu o preloadu, které se objevuje i v dev režimu). */
const IGNORED = [/preload/i];
const ignored = (text: string) => IGNORED.some((re) => re.test(text));

/** Otevře stránku a po celou dobu sbírá console.error a pageerror. */
async function open(page: Page, path: string) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !ignored(m.text())) problems.push(`console.error: ${m.text()}`);
  });
  page.on("pageerror", (e) => {
    if (!ignored(e.message)) problems.push(`pageerror: ${e.message}`);
  });
  const res = await page.goto(path, { waitUntil: "load" });
  return { res, problems };
}

test.describe("HTML stránky (viewport 400 px)", () => {
  test.use({ viewport: { width: 400, height: 800 } });

  for (const path of PAGES) {
    test(`${path}: 200, h1, canonical, bez chyb a bez horizontálního posunu`, async ({ page }) => {
      const { res, problems } = await open(page, path);
      expect(res?.status(), "HTTP status").toBe(200);

      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

      /* Chvíli počkáme, ať doběhne hydratace a případné chyby z ní. */
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(overflow.scroll, `scrollWidth ${overflow.scroll} > clientWidth ${overflow.client}`).toBeLessThanOrEqual(overflow.client);

      expect(problems, problems.join("\n")).toEqual([]);
    });
  }
});

test.describe("technické soubory", () => {
  test("/robots.txt odkazuje na sitemapu", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    expect(await res.text()).toMatch(/sitemap\.xml/);
  });

  test("/sitemap.xml obsahuje všechny veřejné stránky a žádné interní", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const xml = await res.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    for (const path of VEREJNE) expect(locs, `chybí ${path}`).toContain(path);
    for (const path of INTERNI) expect(locs, `nemá tam být ${path}`).not.toContain(path);
  });

  test("zrušené stránky /cesta a /zaplaceni přesměrují na sekce Velkého obrazu", async ({ request }) => {
    for (const [z, kam] of [["/cesta", "/dopad#osa"], ["/zaplaceni", "/dopad#zaplaceni"]]) {
      const res = await request.get(z, { maxRedirects: 0 });
      expect(res.status(), z).toBe(308);
      expect(res.headers()["location"], z).toBe(kam);
    }
  });

  test("/llms-full.txt má plné znění všech kapitol", async ({ request }) => {
    const res = await request.get("/llms-full.txt");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toMatch(/^text\/plain/);
    const text = await res.text();
    for (const slug of [...SLUGS, "evaluace"]) expect(text, slug).toContain(`/strategie/${slug}`);
  });

  test("/apple-icon je obrázek", async ({ request }) => {
    const res = await request.get("/apple-icon");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toMatch(/^image\/png/);
  });

  test("/llms.txt se vrací jako text", async ({ request }) => {
    const res = await request.get("/llms.txt");
    expect(res.status()).toBe(200);
    expect((await res.text()).trim().length).toBeGreaterThan(100);
  });

  for (const path of ["/opengraph-image", "/bydleni/opengraph-image"]) {
    test(`${path} je obrázek`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toMatch(/^image\//);
      expect((await res.body()).length).toBeGreaterThan(1000);
    });
  }
});

test.describe("metadata pro vyhledávače a sdílení", () => {
  test("každá veřejná stránka má og:url, og:image, název webu a odkaz na llms.txt", async ({ request }) => {
    const chyby: string[] = [];
    for (const path of VEREJNE) {
      const html = await (await request.get(path)).text();
      for (const [co, re] of [
        ["og:url", /property="og:url"/],
        ["og:image", /property="og:image"/],
        ["og:site_name", /property="og:site_name"/],
        ["llms.txt", /rel="alternate"[^>]*href="\/llms\.txt"/],
      ] as const) {
        if (!re.test(html)) chyby.push(`${path}: chybí ${co}`);
      }
    }
    expect(chyby, chyby.join("\n")).toEqual([]);
  });

  test("/en má lang=en a jazykové verze na sebe odkazují z obou stran", async ({ page }) => {
    for (const [path, lang] of [["/", "cs"], ["/en", "en"]]) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      for (const hreflang of ["cs", "en", "x-default"]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`), `${path} ${hreflang}`).toHaveCount(1);
      }
    }
  });

  test("témata a kapitoly mají ve strukturovaných datech datum zveřejnění i změny", async ({ request }) => {
    const chyby: string[] = [];
    for (const path of [...TOPICS, "/strategie", "/strategie/bydleni", "/strategie/evaluace"]) {
      const html = await (await request.get(path)).text();
      const bloky = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      const uzly = bloky.flatMap((b) => b["@graph"] ?? [b]).filter((n) => /^(Article|Chapter|Report)$/.test(n["@type"]));
      if (uzly.length === 0) chyby.push(`${path}: žádný Article, Chapter ani Report`);
      for (const n of uzly) if (!n.datePublished || !n.dateModified) chyby.push(`${path}: ${n["@type"]} bez data`);
    }
    expect(chyby, chyby.join("\n")).toEqual([]);
  });

  test("adresa o více částech, která neexistuje, vrací českou 404", async ({ page }) => {
    const res = await page.goto("/neco/co/neni");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Tahle stránka tu není" })).toBeVisible();
  });
});

test.describe("stránka tématu", () => {
  test("/bydleni: video má titulky a jsou tam tlačítka sdílení", async ({ page }) => {
    await page.goto("/bydleni");
    await expect(page.locator("video").first()).toBeAttached();
    await expect(page.locator("video track").first()).toBeAttached();
    await expect(page.getByText("Sdílet:").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Kopírovat odkaz" }).first()).toBeVisible();
  });

  test("/bydleni na telefonu: lišta s kotvami zůstává vidět a slovník se rozbalí", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/bydleni");
    const lista = page.getByRole("navigation", { name: "Na této stránce" });
    await page.evaluate(() => window.scrollTo(0, 6000));
    await expect(lista).toBeInViewport();
    /* hlavička a lišta se vejdou do 120 px (dřív měla hlavička sama skoro 100 px) */
    const spodek = await lista.evaluate((el) => el.getBoundingClientRect().bottom);
    expect(spodek).toBeLessThanOrEqual(120);
    const pojmy = page.locator("#slovnik dt");
    const tlacitko = page.getByRole("button", { name: /Zobrazit všechny pojmy/ });
    await tlacitko.scrollIntoViewIfNeeded();
    await expect(pojmy.nth(3)).toBeHidden();
    await expect(async () => {
      await tlacitko.click({ timeout: 1000 });
      await expect(pojmy.nth(3)).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 10_000 });
  });

  test("každé téma má video s titulky a sdílení", async ({ page }) => {
    const chyby: string[] = [];
    for (const path of TOPICS) {
      await page.goto(path);
      if ((await page.locator("video track").count()) === 0) chyby.push(`${path}: video bez <track>`);
      if ((await page.getByText("Sdílet:").count()) === 0) chyby.push(`${path}: chybí „Sdílet:“`);
    }
    expect(chyby, chyby.join("\n")).toEqual([]);
  });
});

test.describe("404 a interakce", () => {
  test("/neexistuje vrací 404 s nadpisem a odkazy na úvod a témata", async ({ page }) => {
    const res = await page.goto("/neexistuje");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Tahle stránka tu není" })).toBeVisible();
    const odkaz = page.locator(['a[href="/"]', ...TOPICS.map((t) => `a[href="${t}"]`)].join(", ")).first();
    await expect(odkaz).toBeVisible();
  });

  test("úvodka: „Mám malé děti“ ukáže aspoň jednu kartu", async ({ page }) => {
    await page.goto("/");
    const chip = page.getByRole("button", { name: "Mám malé děti" });
    await chip.scrollIntoViewIfNeeded();
    /* Před hydratací by klik nic neudělal, proto opakujeme, dokud se chip nepřepne. */
    await expect(async () => {
      await chip.click();
      await expect(chip).toHaveAttribute("aria-pressed", "true", { timeout: 1000 });
    }).toPass({ timeout: 10_000 });
    await expect(page.locator("li.card").first()).toBeVisible();
    expect(await page.locator("li.card").count()).toBeGreaterThanOrEqual(1);
  });
});
