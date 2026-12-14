import type { Metadata } from "next";
import { og } from "@/lib/meta";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { peerStrategie, peerUvod } from "@/content/peer-strategie";
import { PDF_URL, kapitoly } from "@/lib/strategie";
import { SITE_NAME, SITE_URL, abs } from "@/lib/site";
import { topics } from "@/topics";
import sdilene from "../strategie/strategie.module.css";
import styles from "./page.module.css";

const titulek = "Hospodářská strategie 2026–2035: pilíře a obsah";
const popis =
  "Pilíře hospodářské strategie pro Českou republiku na léta 2026–2035 od Pirátské expertní ekonomické rady: úvodní text, čtyři pilíře s kapitolami, plné znění a PDF ke stažení.";

export const metadata: Metadata = {
  title: titulek,
  description: popis,
  alternates: { canonical: "/hospodarska-strategie" },
  openGraph: og({ type: "article", title: titulek, description: popis, url: "/hospodarska-strategie" }),
};

const nazevKapitoly = (slug: string) => kapitoly.find((k) => k.slug === slug)?.nazev ?? slug;

type Polozka = { cislo: string; nazev: string; slugy: string[] };

/* Řádek obsahu: název kapitoly podle PEER vede na plné znění. Kapitolu 1.3 má web ve třech částech. */
function Kapitoly({ polozky }: { polozky: Polozka[] }) {
  return (
    <ul className={sdilene.kapitoly}>
      {polozky.map((k) => (
        <li key={k.nazev}>
          <Link href={`/strategie/${k.slugy[0]}`}>
            <span className={sdilene.kapCislo}>{k.cislo}</span> {k.nazev}
          </Link>
          {k.slugy.length > 1 && (
            <p className={styles.casti}>
              Na webu ve třech částech:{" "}
              {k.slugy.map((s, i) => (
                <span key={s}>
                  {i > 0 ? ", " : ""}
                  <Link className={styles.cast} href={`/strategie/${s}`}>{nazevKapitoly(s)}</Link>
                </span>
              ))}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function HospodarskaStrategiePage() {
  const { oRade, pilire, zeme, obsah } = peerStrategie;
  const { jak, mameNaTo } = peerUvod;
  return (
    <article className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: peerStrategie.nadpis, item: abs("/hospodarska-strategie") },
          ],
        }}
      />

      <header className={`wrap ${styles.head}`}>
        <nav className={sdilene.crumbs} aria-label="Kde jsi">
          <ol>
            <li><Link href="/">Úvod</Link></li>
            <li aria-current="page">{peerStrategie.nadpis}</li>
          </ol>
        </nav>
        <h1>{peerStrategie.nadpis}</h1>
        <p className={styles.actions}>
          <Link className="btn sun" href="/strategie">Plné znění strategie</Link>
          <a className="btn secondary" href={PDF_URL} target="_blank" rel="noreferrer">Stáhnout PDF (99 stran)</a>
        </p>
      </header>

      <section className={`wrap ${styles.section}`} aria-labelledby="o-rade">
        <h2 id="o-rade">{oRade.nadpis}</h2>
        <div className={styles.text}>
          <p>{oRade.text}</p>
          <p><Link href="/kdo-je-kdo">Členové rady a jejich kapitoly</Link></p>
        </div>
        <figure className={styles.foto}>
          <Image
            src="/foto/peer/peer-strategie.webp"
            alt="Členové Pirátské expertní ekonomické rady při představení Hospodářské strategie."
            width={1430}
            height={952}
            sizes="(max-width: 1240px) 100vw, 1200px"
            priority
          />
          <figcaption>Foto: peer.pirati.cz</figcaption>
        </figure>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="pilire-uvod">
        <h2 id="pilire-uvod">{pilire.nadpis}</h2>
        <div className={styles.text}>
          {pilire.odstavce.map((o) => <p key={o}>{o}</p>)}
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="zeme">
        <h2 id="zeme">{zeme.nadpis}</h2>
        <div className={styles.text}>
          {zeme.odstavce.map((o) => <p key={o}>{o}</p>)}
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="obsah">
        <h2 id="obsah">{obsah.nadpis}</h2>
        <div className={sdilene.obsah}>
          {obsah.pilire.map((p) => {
            const kratce = jak.pilire.find((j) => j.cislo === p.cislo);
            return (
              <div key={p.cislo} className={styles.pilir}>
                <h3>Pilíř {p.cislo}: {p.nazev}</h3>
                {kratce && <p className={styles.pilirText}>{kratce.text}</p>}
                <Kapitoly polozky={p.kapitoly} />
              </div>
            );
          })}
          <div className={styles.pilir}>
            <h3>{obsah.zaver.nazev}</h3>
            <Kapitoly polozky={obsah.zaver.kapitoly} />
          </div>
        </div>
        <p className={styles.actions}>
          <Link className="btn" href="/strategie">Plné znění strategie</Link>
          <a className="btn secondary" href={PDF_URL} target="_blank" rel="noreferrer">Stáhnout PDF (99 stran)</a>
        </p>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="temata">
        <h2 id="temata">{topics.length} témat s grafy a videi</h2>
        <p className={styles.text}>
          Každé téma má vlastní stránku s čísly, kalkulačkou a minutovým videem.
        </p>
        <ol className={styles.temata}>
          {topics.map((t) => (
            <li key={t.slug}>
              <Link href={`/${t.slug}`} className="card">
                <span className={styles.temaCislo}>{t.kapitola}</span> {t.kratkyNazev}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={`band-dark ${styles.band}`} aria-labelledby="mame-na-to">
        <div className="wrap">
          <h2 id="mame-na-to" className={styles.bandTitle}>{mameNaTo.nadpis}</h2>
          <div className={styles.text}>
            {mameNaTo.odstavce.map((o) => <p key={o}>{o}</p>)}
          </div>
          <p className={styles.actions}>
            <Link className="btn sun" href="/strategie">Plné znění strategie</Link>
            <Link className="btn secondary" href="/kdo-je-kdo">Kdo je kdo</Link>
          </p>
        </div>
      </section>
    </article>
  );
}
