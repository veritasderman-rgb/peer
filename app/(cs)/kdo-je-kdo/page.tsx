import type { Metadata } from "next";
import { og } from "@/lib/meta";
import Link from "next/link";
import { Garant } from "@/components/Garant";
import { JsonLd } from "@/components/JsonLd";
import { TymFoto } from "@/components/TymFoto";
import { Socialni } from "@/components/Socialni";
import tym from "@/data/tym.json";
import { garantPodleJmena } from "@/lib/garanti";
import { abs } from "@/lib/site";
import { clenove, odkazyClena } from "@/lib/tym";
import { topics } from "@/topics";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kdo je kdo: garanti strategie",
  description:
    "Osm ekonomů a odborníků PEER, kteří ručí za kapitoly hospodářské strategie 2026–2035: krátké medailonky, jejich témata, a odkazy na jejich weby a sítě.",
  alternates: { canonical: "/kdo-je-kdo" },
  openGraph: og({ title: "Kdo je kdo: garanti strategie", description: "Osm ekonomů a odborníků PEER, kteří ručí za kapitoly hospodářské strategie 2026–2035: krátké medailonky, jejich témata, a odkazy na jejich weby a sítě.", url: "/kdo-je-kdo" }),
};

/* Strukturovaná data: seznam osob s funkcí v PEER a ověřenými odkazy (stejné, jaké jsou vidět na stránce). */
const seznam = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Garanti hospodářské strategie PEER 2026–2035",
  inLanguage: "cs",
  url: abs("/kdo-je-kdo"),
  numberOfItems: clenove.length,
  itemListElement: clenove.map((c, i) => {
    const sameAs = odkazyClena(c).map((o) => o.url);
    return {
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        name: c.jmeno,
        jobTitle: c.role,
        ...(sameAs.length ? { sameAs } : {}),
      },
    };
  }),
};

export default function KdoJeKdoPage() {
  return (
    <article className={styles.page}>
      <JsonLd data={seznam} />

      <section className={`wrap ${styles.hero}`}>
        <div className={styles.heroText}>
          <h1>Kdo za strategií stojí</h1>
          <p className={styles.lede}>
            PEER je osm ekonomů a odborníků. Každý z nich ručí za určité kapitoly strategie, a proto je každé video
            i každá stránka tohoto webu podepsaná jménem garanta.
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-label="Fotka rady">
        <TymFoto priority />
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="garanti">
        <h2 id="garanti">Osm garantů</h2>
        <ul className={styles.team}>
          {clenove.map((c) => {
            const id = garantPodleJmena(c.jmeno);
            const temata = topics.filter((t) => c.temata.includes(t.slug));
            return (
              <li key={c.jmeno} className={`card ${styles.clen}`}>
                <div className={styles.head}>
                  {id && (
                    <div className={styles.avatar}>
                      <Garant kdo={id} size={72} />
                    </div>
                  )}
                  <div className={styles.who}>
                    <h3 className={`display ${styles.name}`}>{c.jmeno}</h3>
                    <p className={`muted ${styles.role}`}>{c.role}</p>
                  </div>
                </div>
                <p className={styles.bio}>{c.medailonek}</p>
                {temata.length > 0 && (
                  <p className={styles.temata}>
                    {temata.map((t) => (
                      <Link key={t.slug} href={`/${t.slug}`}>
                        {t.kratkyNazev}
                      </Link>
                    ))}
                  </p>
                )}
                <Socialni jmeno={c.jmeno} compact />
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="podpisy">
        <h2 id="podpisy">Proč jsou kapitoly podepsané</h2>
        <div className={`prose ${styles.text}`}>
          <p>
            Videa a stránky s jednotlivými tématy uvádí vždy garant příslušné kapitoly: jménem, rolí a monogramem.
            Díky tomu je vidět, kdo za čísly a návrhy ručí.
          </p>
          <p>
            Víc je na stránce{" "}
            <Link href="/o-webu">O webu</Link>.
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.last}`} aria-labelledby="rada">
        <h2 id="rada">Rada</h2>
        <div className={`prose ${styles.text}`}>
          <p>
            Pirátská expertní ekonomická rada (PEER) je tým ekonomů, podnikatelů a dalších odborníků, který zpracoval
            Hospodářskou strategii 2026–2035. Celou strategii najdeš na stránce <Link href="/strategie">Plné znění strategie</Link>.
          </p>
        </div>
        <p className={styles.actions}>
          <Link className="btn" href="/o-webu">O webu</Link>
          <Link className="btn secondary" href="/videa">Videa</Link>
        </p>
      </section>
    </article>
  );
}
