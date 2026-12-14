import Script from "next/script";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { webJsonLd } from "@/lib/seo";
import { pismaClassName } from "@/lib/pisma";
import { Analytics } from "@vercel/analytics/next";

/* Kostra dokumentu společná oběma kořenovým layoutům. Web má dva (app/(cs)/layout.tsx a app/(en)/layout.tsx),
   protože <html lang> jde nastavit jen v kořenovém layoutu a anglická stránka /en má mít lang="en".
   Hlavička a patička jsou česky i na /en, proto tam dostanou lang="cs" (display: contents, ať obal
   nezruší přilepení hlavičky). */
export function Kostra({ lang, children }: { lang: "cs" | "en"; children: React.ReactNode }) {
  const cesky = lang === "cs" ? undefined : "cs";
  return (
    <html lang={lang} className={pismaClassName}>
      <body>
        {/* odkaz na llms.txt pro asistenty; React značku <link> přesune do <head> */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        <JsonLd data={webJsonLd()} />
        <a className="skip" href="#obsah">{lang === "en" ? "Skip to content" : "Přeskočit na obsah"}</a>
        <div lang={cesky} style={{ display: "contents" }}>
          <SiteNav />
        </div>
        <main id="obsah" tabIndex={-1}>{children}</main>
        <div lang={cesky} style={{ display: "contents" }}>
          <SiteFooter />
        </div>
        {/* skript analytiky existuje jen na Vercelu; mimo něj (lokálně, CI) by vracel 404 */}
        {process.env.VERCEL && <Analytics />}
        {/* Google Analytics až po souhlasu návštěvníka – viz public/ga-consent.js */}
        <Script src="/ga-consent.js" data-ga-id="G-C57KBSCNGS" strategy="afterInteractive" />
      </body>
    </html>
  );
}
