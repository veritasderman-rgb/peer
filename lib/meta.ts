import type { Metadata, Viewport } from "next";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/* Společný základ metadat obou kořenových layoutů (app/(cs) a app/(en)).
   metadataBase dělá z relativních cest absolutní URL (OG obrázky, canonical). Adresa viz lib/site.ts. */
export const zakladMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: "website", siteName: SITE_NAME, locale: "cs_CZ" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

/* Barva lišty prohlížeče na telefonu: bílá jako hlavička webu. */
export const zakladViewport: Viewport = { themeColor: "#ffffff" };

/* Jazykové verze úvodní stránky. Google bere hreflang jen tehdy, když na sebe odkazují obě strany,
   proto stejný objekt používá česká úvodka i /en. */
export const JAZYKY = { cs: "/", en: "/en", "x-default": "/" };

/* Sdílecí obrázky generují app/opengraph-image.tsx (výchozí), app/[tema]/opengraph-image.tsx a
   app/en/opengraph-image.tsx. Leží mimo skupiny (cs) a (en) schválně: uvnitř skupiny by Next přidal k adrese
   obrázku hash a /opengraph-image i /<téma>/opengraph-image (odkazy v sitemapě, podkladech pro média
   a ve sdílených příspěvcích) by přestaly platit. Stránky proto obrázek uvádějí výslovně. */
/* Na náhledu pull requestu musí og:image mířit na náhled: relativní cestu by Next doplnil z metadataBase,
   tedy z produkce, kde je starý obrázek (u nové stránky žádný). Kanonické odkazy a og:url zůstávají produkční. */
export function zakladObrazku(env: Record<string, string | undefined> = process.env) {
  const host = env.VERCEL_ENV === "preview" ? env.VERCEL_BRANCH_URL || env.VERCEL_URL : undefined;
  return host ? `https://${host}` : "";
}
const sdileciObrazek = (url: string, alt: string) => ({ url: `${zakladObrazku()}${url}`, width: 1200, height: 630, alt, type: "image/png" });
const VYCHOZI_OBRAZEK = sdileciObrazek("/opengraph-image", "Česko má na víc! Hospodářská strategie PEER vysvětlená pro lidi");

/* openGraph stránky. Next objekt openGraph z layoutu nedědí po položkách: jakmile ho stránka nastaví, přepíše
   ho celý. Tady se proto vždy doplní název webu, jazyk a sdílecí obrázek; `url` je cesta stránky (og:url).
   `obrazek` = adresa a popis vlastního sdílecího obrázku (témata, /en); bez něj se použije výchozí. */
export function og({
  obrazek,
  ...o
}: OpenGraph & { url: string; obrazek?: { url: string; alt: string } }): OpenGraph {
  return {
    type: "website",
    siteName: SITE_NAME,
    locale: "cs_CZ",
    images: [obrazek ? sdileciObrazek(obrazek.url, obrazek.alt) : VYCHOZI_OBRAZEK],
    ...o,
  } as OpenGraph;
}
