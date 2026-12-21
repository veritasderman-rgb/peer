import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/* Přístup ke skryté stránce /overeni a k záznamům typu "overeni" v /api/zpetna-vazba.
   Čistý modul bez závislosti na Next: tajný klíč, čas i režim dostává parametrem, takže jde testovat samostatně.
   Hodnota cookie je `<expirace>.<HMAC>`: samotný klíč v ní není a změna OVERENI_KLIC zneplatní všechny vydané cookie. */

export const COOKIE_OVERENI = "overeni";
export const PLATNOST_S = 30 * 24 * 60 * 60;

const otisk = (s: string) => createHash("sha256").update(s, "utf8").digest();

/** Porovnání v konstantním čase; otisky mají stejnou délku, takže neprozradí ani délku klíče. */
export function stejne(a: string, b: string): boolean {
  return timingSafeEqual(otisk(a), otisk(b));
}

const podpis = (klic: string, expirace: number) =>
  createHmac("sha256", klic).update(`overeni:v1:${expirace}`, "utf8").digest("base64url");

/** Hodnota cookie s platností od `ted` (ms). */
export function vytvorCookie(klic: string, ted: number): string {
  const expirace = Math.floor(ted / 1000) + PLATNOST_S;
  return `${expirace}.${podpis(klic, expirace)}`;
}

export function platnaCookie(klic: string, hodnota: string | undefined, ted: number): boolean {
  const m = /^(\d{1,12})\.([\w-]{43})$/.exec(hodnota ?? "");
  if (!m) return false;
  const expirace = Number(m[1]);
  return stejne(m[2], podpis(klic, expirace)) && expirace * 1000 > ted;
}

/** Bez klíče je v produkci zavřeno (chybějící nastavení nesmí stránku otevřít), při vývoji otevřeno. */
export function maPristup(o: { klic: string | undefined; cookie: string | undefined; produkce: boolean; ted: number }): boolean {
  if (!o.klic) return !o.produkce;
  return platnaCookie(o.klic, o.cookie, o.ted);
}
