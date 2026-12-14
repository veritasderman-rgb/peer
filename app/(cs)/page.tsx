import type { Metadata } from "next";
import { JAZYKY, og } from "@/lib/meta";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";
import Link from "next/link";
import Image from "next/image";
import { PiktogramOdznak, jePiktogram } from "@/components/Piktogram";
import { TopicVideo } from "@/components/TopicVideo";
import { TymFoto } from "@/components/TymFoto";
import { uvodVideo } from "@/topics";
import { getTopic } from "@/topics";
import { Situace } from "@/components/Situace";
import { buildSituaceView } from "@/lib/situace-view";
import { peerUvod } from "@/content/peer-strategie";
import { RUBRIKA, RUBRIKA_CESTA, cestaKomentare, datumCesky, serazeneKomentare, stitkyKomentare } from "@/lib/komentare";
import sdilene from "./co-si-o-tom-myslime/komentare.module.css";
import styles from "./page.module.css";

/* Úvodka dědí titulek a popis z layoutu; openGraph je tu kvůli og:url. Jazykové verze viz lib/meta.ts. */
export const metadata: Metadata = {
  alternates: { canonical: "/", languages: JAZYKY },
  openGraph: og({ title: SITE_NAME, description: SITE_DESCRIPTION, url: "/" }),
};

const impacts = [
  { value: "+1 p. b.", label: "růstu ročně" },
  { value: "1 bilion Kč", label: "vyšší výkon ekonomiky ročně na konci dekády" },
  { value: "68 000 Kč", label: "ročně navíc na pracujícího" },
];

const topicList = [
  { n: 1, slug: "bydleni", title: "Bydlení tam, kde jsou příležitosti", hook: "15 ročních platů na byt" },
  { n: 2, slug: "vzdelanost", title: "Vzdělanost", hook: "4 % dětí do 3 let ve školce" },
  { n: 3, slug: "prace", title: "Práce a mzdy", hook: "Minimální mzda 43 % průměru" },
  { n: 4, slug: "zeny", title: "Ženy na trhu práce", hook: "Mzdový rozdíl 18,5 %" },
  { n: 5, slug: "exekuce", title: "Exekuce", hook: "590 000 lidí" },
  { n: 6, slug: "zdravi", title: "Zdraví a péče", hook: "700 mld. Kč ročně" },
  { n: 7, slug: "oligarchie", title: "Oligarchie a férové dotace", hook: "20–30 mld. Kč dotací ročně" },
  { n: 8, slug: "euro", title: "Euro", hook: "1,24 mil. Kč na hypotéce" },
  { n: 9, slug: "kapital", title: "Spící kapitál", hook: "4 000 mld. Kč na účtech" },
  { n: 10, slug: "prumysl", title: "Od montovny k vlastnímu produktu", hook: "340 mld. Kč dividend" },
  { n: 11, slug: "energie", title: "Energie", hook: "262 mld. Kč za dovoz paliv" },
  { n: 12, slug: "inovace", title: "Inovace", hook: "131 startupů na milion obyvatel" },
  { n: 13, slug: "regiony", title: "Úspěšné regiony", hook: "2 % příjmů obcí z místní ekonomiky" },
  { n: 14, slug: "stat", title: "Stát jako lídr", hook: "18 % státních služeb digitálně" },
];
/* tři nejnovější komentáře rubriky */
const komentare = serazeneKomentare.slice(0, 3);
/* Karta je aktivní, jakmile téma existuje v registru. */
const topics = topicList.map((t) => ({ ...t, href: getTopic(t.slug) ? `/${t.slug}` : undefined }));

export default function Home() {
  return (
    <>
      <section className={`band-dark ${styles.hero}`}>
        <div className="wrap">
          <p className={styles.kicker}>Hospodářská strategie <span className={styles.spolu}>2026–2035 · PEER</span></p>
          <h1 className={styles.heroTitle}>Česko má na víc!</h1>
          <div className={styles.heroRow}>
            <div className={styles.heroText}>
              <p className={styles.lead}>
                Vyrábíme jako elita, jsme 7. nejsložitější ekonomika světa. Bohatneme ale jen průměrně.
                Pirátská expertní ekonomická rada napsala plán, jak zrychlit růst o 1 procentní bod ročně.
              </p>
              <div className={styles.actions}>
                <Link className="btn sun" href="/pribeh">Přečti si příběh</Link>
                <Link className="btn secondary" href="/strategie">Plné znění strategie</Link>
              </div>
              {/* jedno hlavní a jedno vedlejší tlačítko; další cesty jen jako odkazy, ať úvod na telefonu nezabere celou obrazovku */}
              <p className={styles.dalsiCesty}>
                <Link href="/bydleni">Začni bydlením</Link>
                <Link href="/kdo-je-kdo">Kdo je kdo</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="jsme-peer">
        <h2 id="jsme-peer">{peerUvod.jsmePeer.nadpis}</h2>
        <div className={styles.peer}>
          <div className={styles.peerText}>
            {peerUvod.jsmePeer.odstavce.map((o) => <p key={o}>{o}</p>)}
            <p className={styles.actions}>
              <Link className="btn" href="/kdo-je-kdo">Kdo je kdo</Link>
              <Link className="btn secondary" href="/hospodarska-strategie">Hospodářská strategie</Link>
            </p>
          </div>
          <TymFoto>Pirátská expertní ekonomická rada se strategií.</TymFoto>
        </div>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="komentare">
        <h2 id="komentare">{RUBRIKA}</h2>
        <p className={`prose ${styles.depthIntro}`}>
          Experti PEER pravidelně komentují, co dělá vláda a co se děje v ekonomice.
        </p>
        <ul className={styles.komentare}>
          {komentare.map((k) => (
            <li key={k.slug} className={styles.komentarItem}>
              <Link href={cestaKomentare(k)} className={`card ${styles.komentar}`}>
                <span className={sdilene.fotoObal}>
                  <Image
                    src={k.obrazek.src}
                    alt=""
                    width={k.obrazek.sirka}
                    height={k.obrazek.vyska}
                    sizes="(max-width: 700px) 100vw, 380px"
                    className={styles.komentarFoto}
                  />
                  {/* témata článku: grafiky rubriky jsou si podobné, štítky karty odliší */}
                  <span className={sdilene.stitky}>
                    {stitkyKomentare(k.slug).map((s) => <span key={s}>{s}</span>)}
                  </span>
                </span>
                <time className={styles.komentarDatum} dateTime={k.datum}>{datumCesky(k.datum, false)}</time>
                <h3>{k.titulek}</h3>
                <p>{k.perex}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.vice}>
          <Link className="btn" href={RUBRIKA_CESTA}>Více článků</Link>
        </p>
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="uvodni-video">
        <h2 id="uvodni-video">Celá strategie v jednom videu</h2>
        <p className={`prose ${styles.depthIntro}`}>
          Co je špatně, proč, co navrhujeme a co to přinese. Namluvené, s titulky. Každé ze 14 témat má pak vlastní minutu.
        </p>
        <TopicVideo {...uvodVideo} />
      </section>

      <section className={`wrap ${styles.section}`} aria-labelledby="situace">
        <h2 id="situace">Vyber, co se tě týká</h2>
        <p className={`prose ${styles.depthIntro}`}>
          Strategie má čtrnáct kapitol. Tebe se ale netýkají všechny stejně. Řekni, v jaké jsi situaci, a vybereme
          ti, co z ní pro tebe plyne.
        </p>
        <Situace data={buildSituaceView()} />
      </section>

      <section className={`band-dark ${styles.band}`} aria-labelledby="prinos">
        <div className="wrap">
          <h2 id="prinos" className={styles.bandTitle}>Co to přinese</h2>
          <ul className={styles.impacts}>
            {impacts.map((i) => (
              <li key={i.value} className={styles.impact}>
                <span className={`display ${styles.impactValue}`}>{i.value}</span>
                <span className={styles.impactLabel}>{i.label}</span>
              </li>
            ))}
          </ul>
          <div className={styles.bandText}>
            {peerUvod.coToPrinese.odstavce.map((o) => <p key={o}>{o}</p>)}
          </div>
          <p className={`src ${styles.bandSrc}`}>
            Zdroj: Hospodářská strategie PEER, souhrnný dopad (s. 88); peer.pirati.cz.
          </p>
        </div>
      </section>

      <section className={`wrap ${styles.section} ${styles.last}`} aria-labelledby="temata">
        <h2 id="temata">Témata</h2>
        <ol className={styles.topics}>
          {topics.map((t) => {
            const inner = (
              <>
                <span className={`num ${styles.topicNum}`}>{t.n}</span>
                <div className={styles.topicBody}>
                  <h3>{t.title}</h3>
                  <p className={`num ${styles.hook}`}>{t.hook}</p>
                  {t.href ? null : <p className={styles.soon}>připravujeme</p>}
                </div>
                {t.href && jePiktogram(t.slug) ? <PiktogramOdznak id={t.slug} size={52} /> : null}
              </>
            );
            return (
              <li key={t.n} className={styles.topicItem}>
                {t.href ? (
                  <Link href={t.href} className={`card ${styles.topic} ${styles.active}`}>
                    {inner}
                  </Link>
                ) : (
                  <div className={`card ${styles.topic} ${styles.disabled}`}>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

    </>
  );
}
