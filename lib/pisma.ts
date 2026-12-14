import { Bebas_Neue, Roboto, Roboto_Condensed } from "next/font/google";

/* Písma podle styleguide.pirati.cz: Bebas Neue (nadpisy), Roboto (text), Roboto Condensed (popisky, čísla).
   next/font je při buildu stáhne a servíruje z vlastní domény (žádný požadavek na Google, žádné blokující CSS);
   display: swap ukáže text hned v záložním písmu. latin-ext kvůli české diakritice. CSS proměnné --font-* se
   odvozují od tříd na <html> a používá je globals.css. */
const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", variable: "--font-bebas" });
const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-roboto",
});
const robotoCondensed = Roboto_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-roboto-condensed",
});

export const pismaClassName = `${bebas.variable} ${roboto.variable} ${robotoCondensed.variable}`;
