import type { NextConfig } from "next";

/* Testovací adresa na vercel.app. Jakmile má web vlastní doménu (NEXT_PUBLIC_SITE_URL, nebo produkční doména
   projektu ve Vercelu), přesměruje se z ní všechno kódem 301, ať ji vyhledávače neindexují jako duplikát.
   Dokud je testovací adresa sama adresou webu, nepřesměruje se nic. Náhledy pull requestů mají jiné adresy. */
const STARE_ADRESY = ["peer-seven-alpha.vercel.app"];
const webUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
const zeStarychAdres = webUrl
  ? STARE_ADRESY.filter((host) => new URL(webUrl).host !== host).map((host) => ({
      source: "/:cesta*",
      has: [{ type: "host" as const, value: host }],
      destination: `${webUrl}/:cesta*`,
      statusCode: 301 as const,
    }))
  : [];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* Skrytá stránka /overeni čte docs/k-overeni.md za běhu; na Vercelu musí být soubor ve funkci. */
  outputFileTracingIncludes: { "/overeni": ["./docs/k-overeni.md"] },
  /* Stránka „Proč bobr“ zanikla s výměnou maskota za avatary garantů. Cesta do 2035 a Jak se to zaplatí
     jsou teď sekce stránky Velký obraz (/dopad). */
  /* Bezpečnostní hlavičky pro všechny cesty. Plná CSP (script-src apod.) tu záměrně není: web načítá GA4
     přes public/ga-consent.js a Vercel Analytics. Web sám sebe nikde nevkládá do iframe, proto DENY. */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...zeStarychAdres,
      { source: "/proc-bobr", destination: "/kdo-je-kdo", permanent: true },
      { source: "/jak-vznikl", destination: "/o-webu", permanent: true },
      { source: "/cesta", destination: "/dopad#osa", permanent: true },
      { source: "/zaplaceni", destination: "/dopad#zaplaceni", permanent: true },
      { source: "/otazky", destination: "/dopad", permanent: true },
      { source: "/argumentar", destination: "/podklady", permanent: true },
    ];
  },
};

export default nextConfig;
