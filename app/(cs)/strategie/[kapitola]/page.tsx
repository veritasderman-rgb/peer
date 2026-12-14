import type { Metadata } from "next";
import { og } from "@/lib/meta";
import { STRATEGIE_VYDANA, datumy } from "@/lib/datumy";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PlneZneni } from "@/components/PlneZneni";
import { kapitoly, getKapitola, PILIRE, PDF_URL, STRATEGIE_NAZEV, sCislem } from "@/lib/strategie";
import { ORG, SITE_NAME, SITE_URL, abs } from "@/lib/site";
import styles from "../strategie.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return kapitoly.map((k) => ({ kapitola: k.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ kapitola: string }> }): Promise<Metadata> {
  const { kapitola } = await params;
  const k = getKapitola(kapitola);
  if (!k) return {};
  const title = `${sCislem(k)}: plné znění kapitoly`;
  return {
    title,
    description: k.popis,
    alternates: { canonical: `/strategie/${k.slug}` },
    openGraph: og({ type: "article", title, description: k.popis, url: `/strategie/${k.slug}`, authors: k.autor ? [k.autor] : undefined }),
  };
}

export default async function Page({ params }: { params: Promise<{ kapitola: string }> }) {
  const { kapitola } = await params;
  const k = getKapitola(kapitola);
  if (!k) notFound();
  const i = kapitoly.indexOf(k);
  const pred = kapitoly[i - 1];
  const dalsi = kapitoly[i + 1];
  const pilir = PILIRE.find((p) => p.cislo === k.pilir);
  const url = abs(`/strategie/${k.slug}`);
  return (
    <article className={`wrap ${styles.page}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Chapter",
              "@id": `${url}#kapitola`,
              name: sCislem(k),
              headline: k.nazev,
              description: k.popis,
              inLanguage: "cs",
              url,
              datePublished: STRATEGIE_VYDANA,
              dateModified: datumy.kapitoly[k.slug] ?? STRATEGIE_VYDANA,
              isPartOf: { "@id": `${abs("/strategie")}#report`, "@type": "Report", name: STRATEGIE_NAZEV },
              author: k.autor
                ? { "@type": "Person", name: k.autor, memberOf: { "@type": "Organization", name: ORG.name } }
                : { "@type": "Organization", name: ORG.name, url: ORG.url },
              publisher: { "@id": `${SITE_URL}/#org` },
              ...(k.zdroje.length ? { citation: k.zdroje.map((z) => z.citace) } : {}),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Plné znění strategie", item: abs("/strategie") },
                { "@type": "ListItem", position: 3, name: sCislem(k), item: url },
              ],
            },
          ],
        }}
      />
      <header className={styles.head}>
        <nav className={styles.crumbs} aria-label="Kde jsi">
          <ol>
            <li><Link href="/">Úvod</Link></li>
            <li><Link href="/strategie">Plné znění strategie</Link></li>
            <li aria-current="page">{k.cislo || "Závěr"}</li>
          </ol>
        </nav>
        {pilir && <p className="muted">Pilíř {pilir.cislo}: {pilir.nazev}</p>}
        <h1>{sCislem(k)}</h1>
        <p className={styles.actions}>
          {k.tema && <Link className="btn" href={`/${k.tema}`}>Grafy, kalkulačka a video k tématu</Link>}
          <a className="btn secondary" href={PDF_URL} target="_blank" rel="noreferrer">PDF celé strategie</a>
        </p>
      </header>

      <PlneZneni bloky={k.bloky} zdroje={k.zdroje} prefix={`k${k.slug}`} />

      <nav className={styles.sousede} aria-label="Další kapitoly">
        {pred ? <Link href={`/strategie/${pred.slug}`}>← {sCislem(pred)}</Link> : <Link href="/strategie">← Obsah a předmluva</Link>}
        {dalsi ? <Link href={`/strategie/${dalsi.slug}`}>{sCislem(dalsi)} →</Link> : <Link href="/strategie">Obsah strategie →</Link>}
      </nav>
    </article>
  );
}
