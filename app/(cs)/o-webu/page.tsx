import type { Metadata } from "next";
import { og } from "@/lib/meta";
import Link from "next/link";
import { Socialni } from "@/components/Socialni";
import { NahlasitChybu } from "@/components/NahlasitChybu";
import { clenove } from "@/lib/tym";
import { peerPaticka } from "@/content/peer-strategie";
import { KONTAKT_EMAIL } from "@/lib/site";
import { topics } from "@/topics";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "O webu",
  description: "Web převypráví Hospodářskou strategii 2026–2035 Pirátské expertní ekonomické rady. Kdo strategii napsal, odkud jsou čísla a kam nahlásit chybu.",
  alternates: { canonical: "/o-webu" },
  openGraph: og({ title: "O webu", description: "Web převypráví Hospodářskou strategii 2026–2035 Pirátské expertní ekonomické rady. Kdo strategii napsal, odkud jsou čísla a kam nahlásit chybu.", url: "/o-webu" }),
};

const initials = (jmeno: string) =>
  jmeno
    .split(" ")
    .filter(Boolean)
    .map((s) => s[0])
    .slice(0, 2)
    .join("");

export default function OWebuPage() {
  return (
    <article className={styles.page}>
      <section className={`wrap ${styles.hero}`}>
        <div className={styles.heroText}>
          <h1>O webu</h1>
          <p className={styles.lede}>
            Web převypráví Hospodářskou strategii 2026–2035 pro lidi, kteří nečtou ekonomické studie: {topics.length} témat
            s grafy, kalkulačkami a minutovými videi. Celý text strategie je na stránce{" "}
            <Link href="/strategie">Plné znění</Link>.
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="tym">
        <h2 id="tym">Kdo napsal strategii</h2>
        <p className="prose muted">
          Hospodářskou strategii 2026–2035 zpracovala Pirátská expertní ekonomická rada (PEER) ve spolupráci s Institutem π
          a dalšími odborníky. Členové rady a jejich témata:
        </p>
        <ul className={styles.team}>
          {clenove.map((c) => {
            const temata = topics.filter((t) => c.temata.includes(t.slug));
            return (
              <li key={c.jmeno} className={`card ${styles.clen}`}>
                <div className={styles.avatar} aria-hidden="true">{initials(c.jmeno)}</div>
                <div className={styles.clenBody}>
                  <p className={`display ${styles.name}`}>{c.jmeno}</p>
                  <p className={`muted ${styles.role}`}>{c.role}</p>
                  {temata.length > 0 && (
                    <p className={styles.temata}>
                      {temata.map((t) => (
                        <Link key={t.slug} href={`/${t.slug}`}>{t.kratkyNazev}</Link>
                      ))}
                    </p>
                  )}
                  <Socialni jmeno={c.jmeno} compact />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="cisla">
        <h2 id="cisla">Odkud jsou čísla</h2>
        <div className={`card ${styles.rucimeBox}`}>
          <p>
            Každé číslo na webu má pod sebou zdroj ze studie (stranu nebo kapitolu) a <Link href="/strategie">plné znění
            kapitoly</Link> s rejstříkem zdrojů je o jedno kliknutí dál. Za správnost strategie ručí její autoři.
          </p>
          <p>
            Web spravuje <a href="https://josefpavlovic.cz" target="_blank" rel="noreferrer">Josef Pavlovic</a>, člen PEER.
          </p>
          <NahlasitChybu kde="O webu" kompaktni />
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="kontakt">
        <h2 id="kontakt">Kontakt</h2>
        <div className={`card ${styles.rucimeBox}`}>
          <p>
            Ke strategii a k webu piš na <a href={`mailto:${KONTAKT_EMAIL}`}>{KONTAKT_EMAIL}</a>. Kontakty na stranu
            jsou na <a href={peerPaticka.kontaktUrl} target="_blank" rel="noreferrer">pirati.cz/kontakt</a>.
          </p>
          <p>{peerPaticka.provozovatel}</p>
          <p>
            {peerPaticka.adresa} Zapsaná 17.06. 2009 v{" "}
            <a href={peerPaticka.rejstrikUrl} target="_blank" rel="noreferrer">rejstříku stran a hnutí Ministerstva vnitra</a>{" "}
            pod číslem MV-39553-7/VS-2009.
          </p>
          <p>
            Obsah je pod licencí{" "}
            <a href={peerPaticka.licenceUrl} target="_blank" rel="noreferrer">CC-BY-SA 4.0</a>. Sdílejte a nechte ostatní
            sdílet za stejných podmínek.{" "}
            <a href={peerPaticka.osobniUdajeUrl} target="_blank" rel="noreferrer">Zásady ochrany osobních údajů</a>
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.last}`}>
        <p className={styles.actions}>
          <Link className="btn" href="/strategie">Plné znění strategie</Link>
          <Link className="btn secondary" href="/hospodarska-strategie">Pilíře strategie</Link>
          <Link className="btn secondary" href="/kdo-je-kdo">Kdo je kdo</Link>
        </p>
      </section>
    </article>
  );
}
