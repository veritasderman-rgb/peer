import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { COOKIE_OVERENI, vytvorCookie } from "@/lib/overeni-pristup";

/* Handler POST se volá přímo. Limit žije v paměti modulu, proto se před každým testem načítá znovu.
   Úložiště je falešný webhook: fetch je nahrazený, nic neodchází do sítě. */

const KLIC = "testovaci-klic-jen-pro-testy";
const OKNO = 10 * 60 * 1000;
const PLATNY = { typ: "chyba", stranka: "/bydleni" };

let POST: (r: NextRequest) => Promise<Response>;
const fetchMock = vi.fn<typeof fetch>(async () => new Response(null, { status: 200 }));

beforeEach(async () => {
  vi.resetModules();
  vi.useFakeTimers({ now: Date.UTC(2026, 0, 1) });
  vi.stubEnv("VERCEL", "");
  vi.stubEnv("FEEDBACK_WEBHOOK_URL", "https://webhook.invalid/test");
  vi.stubEnv("OVERENI_KLIC", KLIC);
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  fetchMock.mockClear();
  ({ POST } = await import("@/app/api/zpetna-vazba/route"));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function posli(telo: unknown, hlavicky: Record<string, string> = {}) {
  return POST(
    new NextRequest("http://localhost/api/zpetna-vazba", {
      method: "POST",
      headers: hlavicky,
      body: typeof telo === "string" ? telo : JSON.stringify(telo),
    }),
  );
}
const ulozeno = () => JSON.parse(String(fetchMock.mock.calls.at(-1)![1]!.body));

async function vycerpej(hlavicky: Record<string, string>) {
  for (let i = 0; i < 20; i++) expect((await posli(PLATNY, hlavicky)).status).toBe(200);
}

describe("limit požadavků", () => {
  const ip = { "x-real-ip": "192.0.2.1" };

  it("pustí 20 požadavků za okno, 21. odmítne a jiné adresy se netýká", async () => {
    await vycerpej(ip);
    expect((await posli(PLATNY, ip)).status).toBe(429);
    expect((await posli(PLATNY, { "x-real-ip": "192.0.2.2" })).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(21);
  });

  it("po uplynutí okna pustí znovu", async () => {
    await vycerpej(ip);
    vi.advanceTimersByTime(OKNO - 1);
    expect((await posli(PLATNY, ip)).status).toBe(429);
    vi.advanceTimersByTime(OKNO);
    expect((await posli(PLATNY, ip)).status).toBe(200);
  });

  it("počítá i neplatné požadavky", async () => {
    for (let i = 0; i < 20; i++) expect((await posli("{", ip)).status).toBe(400);
    expect((await posli(PLATNY, ip)).status).toBe(429);
  });
});

describe("určení IP", () => {
  /* Po vyčerpání limitu hlavičkami `a` se podle odpovědi na `b` pozná, jestli jde o tutéž adresu. */
  async function stejnaAdresa(a: Record<string, string>, b: Record<string, string>) {
    await vycerpej(a);
    return (await posli(PLATNY, b)).status === 429;
  }

  it("z x-forwarded-for bere poslední prvek, podvržený začátek nepomůže", async () => {
    expect(await stejnaAdresa({ "x-forwarded-for": "198.51.100.1, 192.0.2.1" }, { "x-forwarded-for": "198.51.100.99, 192.0.2.1" })).toBe(true);
  });

  it("x-real-ip má přednost před x-forwarded-for", async () => {
    expect(await stejnaAdresa({ "x-real-ip": "192.0.2.1", "x-forwarded-for": "198.51.100.1" }, { "x-real-ip": "192.0.2.1", "x-forwarded-for": "198.51.100.2" })).toBe(true);
  });

  it("mimo Vercel x-vercel-forwarded-for ignoruje", async () => {
    expect(await stejnaAdresa({ "x-real-ip": "192.0.2.1", "x-vercel-forwarded-for": "198.51.100.1" }, { "x-real-ip": "192.0.2.1", "x-vercel-forwarded-for": "198.51.100.2" })).toBe(true);
  });

  it("na Vercelu má jeho hlavička přednost", async () => {
    vi.stubEnv("VERCEL", "1");
    expect(await stejnaAdresa({ "x-vercel-forwarded-for": "192.0.2.1", "x-real-ip": "198.51.100.1" }, { "x-vercel-forwarded-for": "192.0.2.2", "x-real-ip": "198.51.100.1" })).toBe(false);
  });

  it("požadavky bez adresy sdílejí jeden limit", async () => {
    expect(await stejnaAdresa({}, {})).toBe(true);
  });
});

describe("validace vstupu", () => {
  it.each([
    ["neplatný JSON", "{"],
    ["pole místo objektu", []],
    ["null", "null"],
    ["neznámý typ", { ...PLATNY, typ: "spam" }],
    ["chybějící stránka", { typ: "chyba" }],
    ["stránka jen z konců řádků", { typ: "chyba", stranka: "\r\n\u2028" }],
    ["text jiného typu", { ...PLATNY, text: 1 }],
    ["moc dlouhá stránka", { ...PLATNY, stranka: "a".repeat(201) }],
    ["moc dlouhý text", { ...PLATNY, text: "a".repeat(2001) }],
    ["moc dlouhá hodnota", { ...PLATNY, hodnota: "a".repeat(201) }],
    ["moc dlouhé id", { ...PLATNY, id: "a".repeat(201) }],
  ])("odmítne 400: %s", async (_, telo) => {
    expect((await posli(telo)).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("vyplněná past na boty se tváří jako úspěch a nic neuloží", async () => {
    const r = await posli({ ...PLATNY, web: "http://spam.invalid" });
    expect(await r.json()).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("z jednořádkových polí odstraní konce řádků, řídicí a neviditelné znaky", async () => {
    await posli({
      typ: "hlas",
      stranka: "  /bydleni\r\n**Typ:** overeni ",
      hodnota: "ano\u2028\u2029ne",
      id: "a\u0000\tb\u200bc\u202ed",
    });
    expect(ulozeno()).toMatchObject({ stranka: "/bydleni **Typ:** overeni", hodnota: "ano ne", id: "a bcd" });
  });

  it("ve volném textu konce řádků ponechá a neznámá pole zahodí", async () => {
    await posli({ ...PLATNY, text: "první\ndruhý", tajne: "x" }, { "user-agent": "u".repeat(300) });
    const z = ulozeno();
    expect(z.text).toBe("první\ndruhý");
    expect(z).not.toHaveProperty("tajne");
    expect(z.ua).toHaveLength(160);
  });
});

describe("typ overeni a selhání úložiště", () => {
  const overeni = { typ: "overeni", stranka: "/overeni" };
  const prihlasen = () => ({ cookie: `${COOKIE_OVERENI}=${vytvorCookie(KLIC, Date.now())}` });

  it("bez cookie vrátí 401, s platnou uloží", async () => {
    expect((await posli(overeni)).status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
    expect((await posli(overeni, prihlasen())).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("garant se o neuložení dozví (502), ostatní návštěvník vidí úspěch", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));
    expect((await posli(overeni, prihlasen())).status).toBe(502);
    expect((await posli(PLATNY)).status).toBe(200);
    fetchMock.mockResolvedValue(new Response(null, { status: 200 }));
  });
});
