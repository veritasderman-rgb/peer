import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_OVERENI, PLATNOST_S, stejne, vytvorCookie } from "@/lib/overeni-pristup";

/* Vstup garantů odkazem /overeni?klic=<OVERENI_KLIC>: správný klíč se vymění za podepsanou cookie a přesměruje se
   na čistou adresu, aby klíč nezůstal v adresním řádku a historii. Cookie se při renderu stránky nastavit nedá, proto proxy.
   Tady se nic nepovoluje: přístup kontroluje sama stránka a /api/zpetna-vazba. */
export function proxy(request: NextRequest) {
  const klic = process.env.OVERENI_KLIC;
  const zadany = request.nextUrl.searchParams.get("klic");
  if (!klic || zadany === null || !stejne(zadany, klic)) return NextResponse.next();

  const cil = request.nextUrl.clone();
  cil.search = "";
  const odpoved = NextResponse.redirect(cil, 303);
  odpoved.headers.set("cache-control", "no-store");
  odpoved.cookies.set(COOKIE_OVERENI, vytvorCookie(klic, Date.now()), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/", // čte ji i /api/zpetna-vazba
    maxAge: PLATNOST_S,
  });
  return odpoved;
}

export const config = { matcher: "/overeni" };
