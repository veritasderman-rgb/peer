import type { Metadata } from "next";
import { og } from "@/lib/meta";
import { STRATEGIE_VYDANA, datumy } from "@/lib/datumy";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PlneZneni } from "@/components/PlneZneni";
import { predmluva } from "@/content/predmluva";
import { kapitoly, PILIRE, PDF_URL, STRATEGIE_NAZEV, sCislem } from "@/lib/strategie";
import { ORG, SITE_URL, abs } from "@/lib/site";
import styles from "./strategie.module.css";

const popis =
  "Plné znění Hospodářské strategie 2026–2035 Pirátské expertní ekonomické rady: předmluva, 14 kapitol ve čtyřech pilířích, evaluace opatření a rejstřík zdrojů.";

export const metadata: Metadata = {
  title: "Hospodářská strategie 2026–2035: plné znění",
  description: popis,
  alternates: { canonical: "/strategie" },
  openGraph: og({ type: "article", title: "Hospodářská strategie 2026–2035: plné znění", description: popis, url: "/strategie" }),
};

export default function StrategiePage() {
  const zaver = kapitoly.filter((k) => !k.pilir);
  return (
    <article className={`wrap ${styles.page}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Report",
          "@id": `${abs("/strategie")}#report`,
          name: STRATEGIE_NAZEV,
          headline: "Země, která má na víc: pilíře hospodářské strategie pro Českou republiku na léta 2026–2035",
          description: popis,
          inLanguage: "cs",
          url: abs("/strategie"),
          datePublished: STRATEGIE_VYDANA,
          dateModified: datumy.strategie,
          author: { "@type": "Organization", name: ORG.name, url: ORG.url },
          publisher: { "@id": `${SITE_URL}/#org` },
          encoding: { "@type": "MediaObject", contentUrl: PDF_URL, encodingFormat: "application/pdf" },
          hasPart: kapitoly.map((k) => ({ "@type": "Chapter", name: sCislem(k), url: abs(`/strategie/${k.slug}`) })),
        }}
      />
      <header className={styles.head}>
        <nav className={styles.crumbs} aria-label="Kde jsi">
          <ol>
            <li><Link href="/">Úvod</Link></li>
            <li aria-current="page">Plné znění strategie</li>
          </ol>
        </nav>
        <h1>Hospodářská strategie 2026–2035</h1>
        <p className={styles.lede}>
          Celý text strategie, jak ho napsala Pirátská expertní ekonomická rada (PEER) ve spolupráci s Institutem π
          a dalšími odborníky. Kapitoly mají vlastní stránky s rejstříkem zdrojů.
        </p>
        <p className={styles.actions}>
          <a className="btn" href={PDF_URL} target="_blank" rel="noreferrer">Stáhnout PDF (99 stran)</a>
          <Link className="btn secondary" href="/#temata">Témata s grafy a kalkulačkami</Link>
        </p>
      </header>

      <section className={styles.section} aria-labelledby="obsah-h">
        <h2 id="obsah-h">Obsah</h2>
        <div className={styles.obsah}>
          <ul className={styles.kapitoly}>
            <li><a href="#predmluva"><span className={styles.kapCislo} /> Země, která má na víc (předmluva)</a></li>
          </ul>
          {PILIRE.map((p) => (
            <div key={p.cislo} className={styles.pilir}>
              <h3>Pilíř {p.cislo}: {p.nazev}</h3>
              <ul className={styles.kapitoly}>
                {kapitoly.filter((k) => k.pilir === p.cislo).map((k) => (
                  <li key={k.slug}>
                    <Link href={`/strategie/${k.slug}`}><span className={styles.kapCislo}>{k.cislo}</span> {k.nazev}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul className={styles.kapitoly}>
            {zaver.map((k) => (
              <li key={k.slug}>
                <Link href={`/strategie/${k.slug}`}><span className={styles.kapCislo} /> {k.nazev}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} id="predmluva" aria-labelledby="predmluva-h">
        <h2 id="predmluva-h">Země, která má na víc</h2>
        <p className={styles.lede}>Pilíře hospodářské strategie pro Českou republiku na léta 2026–2035</p>
        <PlneZneni bloky={predmluva} zdroje={[]} prefix="predmluva" />
      </section>

      <section className={styles.section} aria-labelledby="o-peer-h">
        <h2 id="o-peer-h">O Pirátské expertní ekonomické radě</h2>
        <div className={styles.text}>
          <p>
            Pirátská expertní ekonomická rada je odborná poradní platforma České pirátské strany, která sdružuje ekonomy
            a specialisty z různých oblastí hospodářské politiky. Připravuje odborné podklady a doporučení pro tvorbu
            ekonomické politiky České republiky s cílem přispět k dlouhodobému úspěšnému rozvoji a modernizaci české
            ekonomiky.
          </p>
          <p><Link href="/kdo-je-kdo">Členové rady a jejich kapitoly</Link></p>
        </div>
      </section>
    </article>
  );
}
