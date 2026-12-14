import type { Metadata } from "next";
import { og } from "@/lib/meta";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { RUBRIKA, RUBRIKA_CESTA, cestaKomentare, datumCesky, getKomentar, serazeneKomentare, sousedniKomentare } from "@/lib/komentare";
import { ORG, SITE_NAME, SITE_URL, abs } from "@/lib/site";
import styles from "../komentare.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return serazeneKomentare.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const k = getKomentar(slug);
  if (!k) return {};
  const cesta = cestaKomentare(k);
  const obrazek = { url: k.obrazek.src, width: k.obrazek.sirka, height: k.obrazek.vyska, alt: k.obrazek.alt };
  return {
    title: k.titulek,
    description: k.perex,
    alternates: { canonical: cesta },
    openGraph: og({
      type: "article",
      title: k.titulek,
      description: k.perex,
      url: cesta,
      publishedTime: k.datum,
      modifiedTime: k.datum,
      section: RUBRIKA,
      authors: [ORG.name],
      images: [obrazek],
    }),
    twitter: { card: "summary_large_image", title: k.titulek, description: k.perex, images: [obrazek] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const k = getKomentar(slug);
  if (!k) notFound();
  const { novejsi, starsi } = sousedniKomentare(k.slug);
  const url = abs(cestaKomentare(k));
  const org = { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: ORG.name, url: ORG.url };
  return (
    <article className={`wrap ${styles.page} ${styles.clanek}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: k.titulek,
              description: k.perex,
              inLanguage: "cs",
              url,
              mainEntityOfPage: url,
              datePublished: k.datum,
              dateModified: k.datum,
              articleSection: RUBRIKA,
              image: { "@type": "ImageObject", url: abs(k.obrazek.src), width: k.obrazek.sirka, height: k.obrazek.vyska },
              author: org,
              publisher: org,
              isPartOf: { "@id": `${SITE_URL}/#web` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
                { "@type": "ListItem", position: 2, name: RUBRIKA, item: abs(RUBRIKA_CESTA) },
                { "@type": "ListItem", position: 3, name: k.titulek, item: url },
              ],
            },
          ],
        }}
      />
      <header className={styles.head}>
        <nav className={styles.crumbs} aria-label="Kde jsi">
          <ol>
            <li><Link href="/">Úvod</Link></li>
            <li><Link href={RUBRIKA_CESTA}>{RUBRIKA}</Link></li>
            <li aria-current="page">{datumCesky(k.datum, false)}</li>
          </ol>
        </nav>
        <h1>{k.titulek}</h1>
        <p className={styles.datum}>
          <time dateTime={k.datum}>{datumCesky(k.datum)}</time>
        </p>
      </header>

      <figure className={styles.foto}>
        <Image
          src={k.obrazek.src}
          alt={k.obrazek.alt}
          width={k.obrazek.sirka}
          height={k.obrazek.vyska}
          sizes="(max-width: 928px) 100vw, 896px"
          priority
        />
      </figure>

      <div className={styles.telo}>
        {k.bloky.map((b, i) => {
          if (b.typ === "h3") return <h2 key={i}>{b.text}</h2>;
          if (b.typ === "p") return <p key={i}>{b.text}</p>;
          if (b.typ === "ul")
            return (
              <ul key={i}>
                {b.polozky.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            );
          return (
            <figure key={i} className={styles.citat}>
              <figcaption>{b.kdo}</figcaption>
              <blockquote>
                {b.odstavce.map((o, j) => <p key={j}>{o}</p>)}
              </blockquote>
            </figure>
          );
        })}
      </div>

      <p className={styles.actions}>
        <Link className="btn" href="/strategie">Naše hospodářská strategie</Link>
        <Link className="btn secondary" href={RUBRIKA_CESTA}>Zpět na všechny komentáře</Link>
      </p>

      <nav className={styles.sousede} aria-label="Další komentáře">
        {starsi ? <Link href={cestaKomentare(starsi)}>← {starsi.titulek}</Link> : <span />}
        {novejsi ? <Link href={cestaKomentare(novejsi)}>{novejsi.titulek} →</Link> : <span />}
      </nav>
    </article>
  );
}
