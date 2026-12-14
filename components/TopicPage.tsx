import Link from "next/link";
import type { TopicConfig } from "@/lib/topics";
import { Garant } from "@/components/Garant";
import { garantTematu } from "@/lib/garanti";
import { PiktogramOdznak, jePiktogram } from "@/components/Piktogram";
import { BigNumber } from "@/components/BigNumber";
import { Chart } from "@/components/Chart";
import { Story } from "@/components/Story";
import { Spirala } from "@/components/Spirala";
import { OpatreniGrid } from "@/components/Opatreni";
import { Slovnik } from "@/components/Slovnik";
import { TopicVideo } from "@/components/TopicVideo";
import { Sdilet } from "@/components/Sdilet";
import { Socialni } from "@/components/Socialni";
import { NahlasitChybu } from "@/components/NahlasitChybu";
import { ZpetnaVazba } from "@/components/ZpetnaVazba";
import { PDF_URL } from "@/lib/strategie";
import styles from "./TopicPage.module.css";

const nf = new Intl.NumberFormat("cs-CZ");

/* Šablona tématu: hlavní číslo, video, příběh, příčiny, návrh, dopad, kalkulačky, garant, slovník.
   Plné znění kapitoly má vlastní stránku /strategie/<slug>. */
export function TopicPage({ t }: { t: TopicConfig }) {
  /* Na stránce tématu mluví garant té kapitoly (podle data/tym.json). */
  const kdo = garantTematu(t.slug);
  return (
    <article className={styles.page}>
      <section className={styles.heroBand} id="hook">
        <div className={`wrap ${styles.hero}`}>
        <div className={styles.heroText}>
          <nav className={styles.crumbs} aria-label="Kde jsi">
            <ol>
              <li><Link href="/">Úvod</Link></li>
              <li><Link href="/#temata">Témata</Link></li>
              <li aria-current="page">{t.kratkyNazev}</li>
            </ol>
          </nav>
          {jePiktogram(t.slug) && <PiktogramOdznak id={t.slug} size={56} className={styles.heroIkona} />}
          <p className="eyebrow">Téma {t.cislo} · Pilíř {t.pilir}</p>
          <h1 className={styles.h1}>{t.hook.h1}</h1>
          <BigNumber value={t.hook.value} decimals={t.hook.decimals} unit={t.hook.unit} label={t.hook.label} />
          <p className={styles.lede}>{t.hook.lede}</p>
          <p className="src"><b>Zdroj:</b> {t.hook.source}</p>
          <div className={styles.sdilet}>
            <Sdilet titulek={t.hook.h1} text={`${nf.format(t.hook.value)} ${t.hook.unit}: ${t.hook.label}`} />
          </div>
        </div>
        </div>
      </section>

      {/* Lišta s kotvami se lepí pod hlavičku a zůstává vidět po celou stránku (na telefonu má téma přes 20 obrazovek).
          Na úzkém displeji se posouvá do stran, odkaz Nahoru zůstává vpravo. */}
      <nav className={styles.naStrance} aria-label="Na této stránce">
        <div className={`wrap ${styles.naStranceRada}`}>
          <ul className={styles.naStranceOdkazy}>
            {t.video && <li><a href="#video">Video</a></li>}
            <li><a href="#pribeh">Příběh</a></li>
            <li><a href="#proc">Proč</a></li>
            <li><a href="#navrh">Co navrhujeme</a></li>
            <li><a href="#prinese">Co to přinese</a></li>
            {t.kalkulacky && t.kalkulacky.length > 0 && <li><a href="#spocitej">Kalkulačka</a></li>}
            <li><a href="#slovnik">Slovník</a></li>
            <li><Link href={`/strategie/${t.slug}`}>Plné znění</Link></li>
          </ul>
          <a className={styles.nahoru} href="#hook"><span aria-hidden="true">↑</span> Nahoru</a>
        </div>
      </nav>

      {t.video && (
        <section className={`wrap ${styles.section}`} id="video" aria-labelledby="video-h">
          <h2 id="video-h">{t.kratkyNazev} za minutu</h2>
          <TopicVideo
            wide={t.video.wide}
            reel={t.video.reel}
            poster={t.video.poster}
            titulek={t.video.titulek}
            popis={t.video.popis}
            titulky={t.video.titulky}
            prepis={t.video.prepis}
          />
        </section>
      )}

      {t.srovnani && (
        <section className={`wrap ${styles.section}`} aria-labelledby="srovnani">
          <h2 id="srovnani">{t.srovnani.nadpis}</h2>
          <div className={styles.twoCol}>
            {t.srovnani.grafy.map((g, i) => <Chart key={i} spec={g} />)}
          </div>
          {t.srovnani.poznamka && <p className="src">{t.srovnani.poznamka}</p>}
        </section>
      )}

      <section className={`wrap ${styles.section}`} id="pribeh" aria-labelledby="pribeh-h">
        <h2 id="pribeh-h">{t.pribehNadpis}</h2>
        <Story steps={t.steps} />
      </section>

      <section className={`wrap ${styles.section}`} id="proc" aria-labelledby="proc-h">
        <h2 id="proc-h">Proč to tak je</h2>
        <p className="prose muted">{t.proc.uvod}</p>
        <Spirala kroky={t.proc.retezec} loop={t.proc.loop} />
        {t.proc.dalsi.length > 0 && (
          <div className={styles.causeGrid}>
            {t.proc.dalsi.map((p) => (
              <div key={p.nazev} className={`card ${styles.cause}`}>
                <h3>{p.nazev}</h3>
                <p className="muted">{p.popis}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {t.cisla && (
        <section className={`wrap ${styles.section}`} aria-labelledby="cisla">
          <h2 id="cisla">{t.cisla.nadpis}</h2>
          <div className={styles.threeCol}>
            {t.cisla.grafy.map((g, i) => <Chart key={i} spec={g} />)}
          </div>
          {t.cisla.poznamka && <p className="src">{t.cisla.poznamka}</p>}
        </section>
      )}

      <section className={`wrap ${styles.section}`} id="navrh" aria-labelledby="navrh-h">
        <h2 id="navrh-h">Co navrhujeme</h2>
        <p className="prose muted">{t.opatreniUvod}</p>
        <OpatreniGrid polozky={t.opatreni} />
      </section>

      <section className={`wrap ${styles.section}`} id="prinese" aria-labelledby="prinese-h">
        <div className={styles.twoCol}>
          <div>
            <h2 id="prinese-h">Co to přinese</h2>
            <ul className={styles.goals}>
              {t.cile.map((c) => (
                <li key={c.cil}>
                  <span className={`display ${styles.goalValue}`}>{typeof c.hodnota === "number" ? nf.format(c.hodnota) : c.hodnota}</span>
                  <span className={styles.goalUnit}>{c.jednotka}</span>
                  <span className="muted">{c.cil}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`card ${styles.cost}`} id="stoji">
            <h3>A co to stojí</h3>
            {t.stoji.odstavce.map((o, i) => <p key={i}>{o}</p>)}
          </div>
        </div>
      </section>

      {t.kalkulacky && t.kalkulacky.length > 0 && (
        <section className={`wrap ${styles.section}`} id="spocitej" aria-labelledby="spocitej-h">
          <h2 id="spocitej-h">Spočítej si</h2>
          <div className={styles.twoCol}>
            {t.kalkulacky.map((K, i) => <K key={i} />)}
          </div>
        </section>
      )}

      <section className={`wrap ${styles.section}`} aria-labelledby="kdo">
        <h2 id="kdo">Garant kapitoly</h2>
        <div className={`card ${styles.garant}`}>
          <Garant kdo={kdo} size={72} />
          <div>
            <p className={`display ${styles.garantName}`}>{t.garant.jmeno}</p>
            <p className="muted">{t.garant.role}, člen Pirátské expertní ekonomické rady</p>
            <Socialni jmeno={t.garant.jmeno} />
          </div>
        </div>
        <NahlasitChybu kde={`${t.kratkyNazev} (/${t.slug})`} />
      </section>

      <section className={`wrap ${styles.section}`} id="plne-zneni" aria-labelledby="plne-h">
        <h2 id="plne-h">{t.plneZneniNadpis}</h2>
        <p className="prose">
          Celý text kapitoly s rejstříkem zdrojů ({t.zdroje.length}) je na samostatné stránce.
        </p>
        <p className={styles.actions}>
          <Link className="btn" href={`/strategie/${t.slug}`}>Číst plné znění kapitoly</Link>
          <a className="btn secondary" href={PDF_URL} target="_blank" rel="noreferrer">PDF celé strategie (99 stran)</a>
        </p>
      </section>

      <section className={`wrap ${styles.section}`} id="slovnik" aria-labelledby="slovnik-h">
        <h2 id="slovnik-h">Slovník</h2>
        <p className="prose muted">Pojmy z kapitoly vysvětlené jednou větou.</p>
        <Slovnik polozky={t.slovnik} />
      </section>

      <section className={`wrap ${styles.section} ${styles.outro}`}>
        {jePiktogram(t.slug) ? <PiktogramOdznak id={t.slug} size={72} varianta="zluty" /> : <Garant kdo={kdo} size={72} />}
        <div>
          <p className="display" style={{ fontSize: "var(--s2)" }}>{t.dalsi ?? "Další témata"}</p>
          <p className="muted">
            Vyber si další téma na <Link href="/#temata">úvodní stránce</Link>, nebo se podívej, <Link href="/kdo-je-kdo">kdo je kdo</Link> mezi autory strategie.
          </p>
        </div>
      </section>
      <section className={`wrap ${styles.sdiletKonec}`}>
        <Sdilet titulek={t.hook.h1} text={`${nf.format(t.hook.value)} ${t.hook.unit}: ${t.hook.label}`} />
      </section>
      <section className={`wrap ${styles.zpetnaVazba}`}>
        <ZpetnaVazba stranka={t.slug} />
      </section>
    </article>
  );
}
