import type { Metadata } from "next";
import { og } from "@/lib/meta";
import Link from "next/link";
import data from "@/data/kraje.json";
import { MapaKraju, type Kraj, type Metrika } from "@/components/MapaKraju";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Jak je na tom můj kraj",
  description:
    "Podíl lidí v exekuci, nezaměstnanost, mzdy a HDP po krajích na jednoduché mapě. Vyber svůj kraj, porovnej ho s průměrem ČR a uvidíš, co s tím chce udělat strategie.",
  alternates: { canonical: "/moje-obec" },
  openGraph: og({ title: "Jak je na tom můj kraj", description: "Podíl lidí v exekuci, nezaměstnanost, mzdy a HDP po krajích na jednoduché mapě. Vyber svůj kraj, porovnej ho s průměrem ČR a uvidíš, co s tím chce udělat strategie.", url: "/moje-obec" }),
};

/* Mapa krajů z data/kraje.json. Studie má čísla po krajích jen v obrázcích, proto jsou čísla z veřejných zdrojů
   a u každé metriky je řečeno, odkud jsou (zeStudie, zdroj). */
export default function MojeObecPage() {
  const kraje = data.kraje as Kraj[];
  const metriky = data.metriky as Metrika[];
  const temata = Array.from(new Map(metriky.map((m) => [m.tema, m.temaNazev])).entries());

  return (
    <article className={styles.page}>
      <section className={`wrap ${styles.hero}`}>
        <div className={styles.heroText}>
          <h1>Jak je na tom můj kraj</h1>
          <p className={styles.lede}>
            Exekuce, nezaměstnanost, mzdy a HDP pro každý ze čtrnácti krajů. Vyber svůj a porovnej ho s průměrem ČR.
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="mapa">
        <h2 id="mapa">Mapa krajů</h2>
        <p className="prose muted">
          Barva ukazuje hodnotu: čím tmavší kraj, tím vyšší číslo.
        </p>
        <MapaKraju kraje={kraje} metriky={metriky} />
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="zdroje">
        <h2 id="zdroje">Odkud jsou čísla</h2>
        <div className={styles.twoCol}>
          <div className="prose">
            <p>
              Čísla na této stránce jsou z veřejných zdrojů. U každé metriky je uvedené, odkud a k jakému datu.
            </p>
          </div>
          <ul className={`card ${styles.zdroje}`}>
            {metriky.map((m) => (
              <li key={m.id}>
                <h3>{m.nazev}</h3>
                <p>
                  <span className={`${styles.stitek} ${m.zeStudie ? styles.stitekStudie : styles.stitekZdroj}`}>
                    {m.zeStudie ? "ze studie" : "aktuální data zdroje, ne ze studie"}
                  </span>
                </p>
                <p>
                  <a href={m.zdrojUrl} rel="noopener noreferrer">
                    {m.zdrojNazev}
                  </a>
                  <span className="muted">, {m.zdroj.slice(m.zdroj.indexOf(", ") + 2)}</span>
                </p>
                <p className="muted">{m.poznamka}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.last}`} aria-labelledby="temata">
        <h2 id="temata">Co s tím strategie dělá</h2>
        <p className="prose">
          Každé téma, ke kterému se tu čísla vážou, má vlastní stránku s opatřeními a cíli.
        </p>
        <ul className={styles.links}>
          {temata.map(([slug, nazev]) => (
            <li key={slug}>
              <Link href={`/${slug}`} className={`card ${styles.link}`}>
                <span className="display">{nazev}</span>
                <span className="muted">Opatření, cíle a čísla ze studie →</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/dopad#osa" className={`card ${styles.link}`}>
              <span className="display">Cesta do 2035</span>
              <span className="muted">Kdy se co má stát →</span>
            </Link>
          </li>
        </ul>
      </section>
    </article>
  );
}
