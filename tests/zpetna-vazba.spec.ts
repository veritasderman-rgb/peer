import { expect, test } from "@playwright/test";
import type { NextRequest } from "next/server";
import { POST } from "../app/api/zpetna-vazba/route";

/* Issue ze zpětné vazby: text od návštěvníka nesmí nikoho zmínit ani se vykreslit jako Markdown/HTML.
   Route se volá přímo a `fetch` je nahrazený, na GitHub nic neodejde. Prohlížeč ani server test nepoužívá. */

const ZLY = [
  "@octocat #1",
  "```",
  "@octocat #1 [odkaz](https://example.com) ![x](https://example.com/x.png)",
  "`````",
  '<img src="https://example.com/y.png"> <a href="https://example.com">a</a>',
  "~~~",
  "   ````",
].join("\r\n");

/** Vrátí jen to, co GitHub interpretuje jako Markdown, tedy řádky mimo bloky kódu (pravidla CommonMark pro plot ```). */
function mimoBloky(md: string): string {
  const venku: string[] = [];
  let plot = 0;
  for (const radek of md.split(/\r\n|\r|\n/)) {
    const m = /^ {0,3}(`{3,})[ \t]*$/.exec(radek);
    if (!plot && m) plot = m[1].length;
    else if (plot && m && m[1].length >= plot) plot = 0;
    else if (!plot) venku.push(radek);
  }
  expect(plot, "neuzavřený blok kódu").toBe(0);
  return venku.join("\n");
}

async function issue(vstup: Record<string, unknown>, ua: string) {
  const puvodni = { fetch: globalThis.fetch, webhook: process.env.FEEDBACK_WEBHOOK_URL, token: process.env.GITHUB_FEEDBACK_TOKEN };
  const volani: { url: string; telo: string }[] = [];
  globalThis.fetch = async (url, init) => {
    volani.push({ url: String(url), telo: String(init?.body) });
    return new Response("{}", { status: 201 });
  };
  delete process.env.FEEDBACK_WEBHOOK_URL;
  process.env.GITHUB_FEEDBACK_TOKEN = "test";
  try {
    const pozadavek = new Request("http://localhost/api/zpetna-vazba", {
      method: "POST",
      headers: { "content-type": "application/json", "user-agent": ua },
      body: JSON.stringify(vstup),
    });
    const res = await POST(pozadavek as NextRequest);
    expect(res.status).toBe(200);
  } finally {
    globalThis.fetch = puvodni.fetch;
    for (const [klic, v] of [["FEEDBACK_WEBHOOK_URL", puvodni.webhook], ["GITHUB_FEEDBACK_TOKEN", puvodni.token]] as const) {
      if (v === undefined) delete process.env[klic];
      else process.env[klic] = v;
    }
  }
  expect(volani).toHaveLength(1);
  expect(volani[0].url).toMatch(/^https:\/\/api\.github\.com\/repos\/.+\/issues$/);
  return JSON.parse(volani[0].telo) as { title: string; body: string };
}

test("zpětná vazba: vstup od návštěvníka se v issue neinterpretuje", async () => {
  const { title, body } = await issue(
    { typ: "chybi", stranka: "/@octocat\n```\n<b>", id: "``` @octocat", hodnota: "<img src=x> #1", text: ZLY },
    "``` @octocat <img> #1",
  );

  expect(body).not.toMatch(/@(?!\u200B)/);
  expect(title).not.toMatch(/@(?!\u200B)/);
  expect(title).not.toMatch(/[\r\n]/);
  expect(title.length).toBeLessThanOrEqual(120);

  const markdown = mimoBloky(body);
  expect(markdown).not.toMatch(/[@#<>\[\]`~]|https?:/);
  expect(markdown).toContain("**Typ:** chybi");

  /* správce pořád vidí, co kdo napsal */
  expect(body).toContain('<img src="https://example.com/y.png">');
  expect(body).toContain("Hodnota: <img src=x> #1");
});

test("zpětná vazba: titulek drží limit 120 znaků", async () => {
  const { title } = await issue({ typ: "chybi", stranka: "/" + "@".repeat(199) }, "test");
  expect(title.length).toBeLessThanOrEqual(120);
  expect(title).not.toMatch(/@(?!\u200B|$)/);
});
