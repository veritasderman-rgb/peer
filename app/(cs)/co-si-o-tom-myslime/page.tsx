import type { Metadata } from "next";
import { og } from "@/lib/meta";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RUBRIKA, RUBRIKA_CESTA, RUBRIKA_POPIS, cestaKomentare, datumCesky, serazeneKomentare, vypisRubriky, stitkyKomentare } from "@/lib/komentare";
import { ORG, SITE_NAME, SITE_URL, abs } from "@/lib/site";
import styles from "./komentare.module.css";

export const metadata: Metadata = {
  title: RUBRIKA,
  description: RUBRIKA_POPIS,
  alternates: { canonical: RUBRIKA_CESTA },
  openGraph: og({ title: RUBRIKA, description: RUBRIKA_POPIS, url: RUBRIKA_CESTA }),
};

/* Štítky s tématy článku přes spodní okraj obrázku: karty mají podobné grafiky, štítky je odliší. */
function Stitky({ slug }: { slug: string }) {
  const stitky = stitkyKomentare(slug);
  if (!stitky.length) return null;
  return (
    <ul className={styles.stitky} aria-label="Témata článku">
      {stitky.map((s) => <li key={s}>{s}</li>)}
    </ul>
  );
}

export default function KomentarePage() {
  const url = abs(RUBRIKA_CESTA);
  return (
    <div className={`wrap ${styles.page}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${url}#rubrika`,
              name: RUBRIKA,
              description: RUBRIKA_POPIS,
              inLanguage: "cs",
              url,
              isPartOf: { "@id": `${SITE_URL}/#web` },
              publisher: { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: ORG.name, url: ORG.url },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: serazeneKomentare.map((k, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: k.titulek,
                  url: abs(cestaKomentare(k)),
                })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
                { "@type": "ListItem", position: 2, name: RUBRIKA, item: url },
              ],
            },
          ],
        }}
      />
      <header className={styles.head}>
        <nav className={styles.crumbs} aria-label="Kde jsi">
          <ol>
            <li><Link href="/">Úvod</Link></li>
            <li aria-current="page">{RUBRIKA}</li>
          </ol>
        </nav>
        <h1>{RUBRIKA}</h1>
        <p className={styles.lede}>
          Experti Pirátské expertní ekonomické rady pravidelně hodnotí aktuální kroky vlády a říkají, co by udělali jinak.
        </p>
      </header>

      <ul className={styles.karty}>
        {vypisRubriky.map((p, i) => (
          <li key={p.typ === "clanek" ? p.slug : p.url}>
            <article className={`card ${styles.karta}`}>
              {p.typ === "clanek" ? (
                <div className={styles.fotoObal}>
                  <Image
                    src={p.obrazek.src}
                    alt=""
                    width={p.obrazek.sirka}
                    height={p.obrazek.vyska}
                    sizes="(max-width: 760px) 100vw, (max-width: 1140px) 50vw, 380px"
                    priority={i < 2}
                    className={styles.kartaFoto}
                  />
                  <Stitky slug={p.slug} />
                </div>
              ) : (
                <Image
                  src="/foto/peer-tym.jpg"
                  alt=""
                  width={1430}
                  height={875}
                  sizes="(max-width: 760px) 100vw, (max-width: 1140px) 50vw, 380px"
                  className={styles.kartaFoto}
                />
              )}
              <div className={styles.kartaText}>
                <time className={styles.datum} dateTime={p.datum}>{datumCesky(p.datum)}</time>
                <h2>
                  {p.typ === "clanek" ? (
                    <Link href={cestaKomentare(p)}>{p.titulek}</Link>
                  ) : (
                    <a href={p.url} target="_blank" rel="noreferrer">{p.titulek}</a>
                  )}
                </h2>
                <p>{p.perex}</p>
                {p.typ === "clanek" ? (
                  <Link className={styles.vice} href={cestaKomentare(p)} aria-label={`Číst dále: ${p.titulek}`}>Číst dále →</Link>
                ) : (
                  <p className={styles.zdroj}>Článek na pirati.cz, otevře se v novém okně.</p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className={styles.actions}>
        <Link className="btn" href="/strategie">Naše hospodářská strategie</Link>
        <Link className="btn secondary" href="/kdo-je-kdo">Kdo je kdo v PEER</Link>
      </p>
    </div>
  );
}
