"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import mapa from "@/data/kraje-mapa.json";
import styles from "./MapaKraju.module.css";

/* Mapa krajů se skutečnými hranicemi (NUTS 3, Eurostat GISCO; cesty v data/kraje-mapa.json generuje
   jednorázový převod z GeoJSON). Barva kraje = hodnota vybrané metriky (pětistupňová stupnice,
   rovnoměrné pásy mezi nejnižší a nejvyšší hodnotou ze čtrnácti krajů). */

export type Kraj = { id: string; nazev: string; nuts: string };

export type Metrika = {
  id: string;
  slug: string;
  tema: string;
  temaNazev: string;
  nazev: string;
  jednotka: string;
  desetiny: number;
  kompaktDelitel?: number;
  kompaktJednotka?: string;
  popis: string;
  zdrojNazev: string;
  zdrojUrl: string;
  zdroj: string;
  zeStudie: boolean;
  poznamka: string;
  narodni: number;
  narodniPopis: string;
  lepsiJe: "min" | "max";
  strategie: string;
  hodnoty: Record<string, number>;
};

type Props = { kraje: Kraj[]; metriky: Metrika[] };

const STORAGE_KEY = "peer-moje-kraj";
const KROKU = 5;
type Tvar = { d: string; x: number; y: number };
const TVARY = mapa.kraje as Record<string, Tvar>;

/* Krátké názvy do mapy a ruční posun popisku tam, kde těžiště nesedí (Středočeský kraj má uprostřed Prahu). */
const POPISKY: Record<string, { nazev: string; dx?: number; dy?: number }> = {
  KVK: { nazev: "Karlovarský", dy: -4 },
  ULK: { nazev: "Ústecký", dx: -8 },
  LBK: { nazev: "Liberecký", dy: 4 },
  HKK: { nazev: "Královéhradecký", dy: 8 },
  PLK: { nazev: "Plzeňský" },
  PHA: { nazev: "Praha" },
  STC: { nazev: "Středočeský", dx: 20, dy: 62 },
  PAK: { nazev: "Pardubický", dy: 6 },
  OLK: { nazev: "Olomoucký", dx: -12, dy: 30 },
  JHC: { nazev: "Jihočeský" },
  VYS: { nazev: "Vysočina" },
  JHM: { nazev: "Jihomoravský", dy: -6 },
  ZLK: { nazev: "Zlínský" },
  MSK: { nazev: "Moravskoslezský", dy: -8 },
};

const NBSP = " ";

function cislo(v: number, desetiny: number): string {
  const [cele, zlomek] = Math.abs(v).toFixed(desetiny).split(".");
  const skupiny = cele.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return (v < 0 ? "−" : "") + (zlomek ? `${skupiny},${zlomek}` : skupiny);
}

/* Plná hodnota: „5,5 %“, „46 877 Kč“. */
function plna(m: Metrika, v: number): string {
  return `${cislo(v, m.desetiny)}${NBSP}${m.jednotka}`;
}

/* Krátká hodnota do mapy a legendy: „5,5 %“, „46,9“ (tisíce Kč). */
function kratka(m: Metrika, v: number): string {
  if (m.kompaktDelitel) return cislo(v / m.kompaktDelitel, 1);
  return `${cislo(v, m.desetiny)}${NBSP}${m.jednotka}`;
}

function krok(m: Metrika, v: number, min: number, max: number): number {
  if (max === min) return 0;
  return Math.min(KROKU - 1, Math.floor(((v - min) / (max - min)) * KROKU));
}

/* Pořadí od nejlepšího (1) podle toho, zda je lepší nižší, nebo vyšší hodnota. */
function poradi(m: Metrika, id: string): number {
  const v = m.hodnoty[id];
  return (
    1 +
    Object.values(m.hodnoty).filter((x) => (m.lepsiJe === "min" ? x < v : x > v)).length
  );
}

function srovnani(m: Metrika, v: number): { text: string; smer: "lepsi" | "horsi" | "stejne" } {
  const diff = v - m.narodni;
  const abs = Math.abs(diff);
  if (Number(abs.toFixed(m.desetiny)) === 0) return { text: "na úrovni průměru ČR", smer: "stejne" };
  const jedn = m.jednotka === "%" ? "p. b." : m.jednotka;
  const lepsi = (m.lepsiJe === "max") === diff > 0;
  return {
    text: `o ${cislo(abs, m.desetiny)}${NBSP}${jedn} ${diff > 0 ? "nad" : "pod"} průměrem ČR`,
    smer: lepsi ? "lepsi" : "horsi",
  };
}

export function MapaKraju({ kraje, metriky }: Props) {
  const [metrikaId, setMetrikaId] = useState(metriky[0].id);
  const [krajId, setKrajId] = useState<string | null>(null);

  /* Zapamatovaný kraj se čte až po načtení v prohlížeči, aby se shodoval server a první vykreslení. */
  useEffect(() => {
    try {
      const ulozeny = window.localStorage.getItem(STORAGE_KEY);
      if (ulozeny && kraje.some((k) => k.id === ulozeny)) setKrajId(ulozeny);
    } catch {
      /* úložiště může být zakázané, stránka funguje i bez něj */
    }
  }, [kraje]);

  function vyber(id: string | null) {
    setKrajId(id);
    try {
      if (id) window.localStorage.setItem(STORAGE_KEY, id);
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* viz výše */
    }
  }

  const metrika = metriky.find((m) => m.id === metrikaId) ?? metriky[0];
  const kraj = kraje.find((k) => k.id === krajId) ?? null;

  const { min, max, pasy } = useMemo(() => {
    const hodnoty = Object.values(metrika.hodnoty);
    const lo = Math.min(...hodnoty);
    const hi = Math.max(...hodnoty);
    const sirka = (hi - lo) / KROKU;
    return {
      min: lo,
      max: hi,
      pasy: Array.from({ length: KROKU }, (_, i) => ({ od: lo + i * sirka, do: lo + (i + 1) * sirka })),
    };
  }, [metrika]);

  const razeni = useMemo(
    () =>
      [...kraje].sort((a, b) =>
        metrika.lepsiJe === "min"
          ? metrika.hodnoty[a.id] - metrika.hodnoty[b.id]
          : metrika.hodnoty[b.id] - metrika.hodnoty[a.id],
      ),
    [kraje, metrika],
  );

  /* vybraný kraj se kreslí poslední, aby jeho obrys nepřekryli sousedé; Praha vždy nad Středočeským */
  const poradiKresleni = useMemo(
    () => [...kraje].sort((a, b) => Number(a.id === krajId) - Number(b.id === krajId) || Number(a.id === "PHA") - Number(b.id === "PHA")),
    [kraje, krajId],
  );

  function klavesa(e: KeyboardEvent<SVGGElement>, id: string) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      vyber(id);
    }
  }

  const zdrojStitek = (m: Metrika) => (
    <span className={`${styles.stitek} ${m.zeStudie ? styles.stitekStudie : styles.stitekZdroj}`}>
      {m.zeStudie ? "ze studie" : "aktuální data zdroje, ne ze studie"}
    </span>
  );

  return (
    <div className={styles.root}>
      <div className={styles.controls}>
        <div className={styles.chips} role="group" aria-label="Co zobrazit na mapě">
          {metriky.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`${styles.chip} ${m.id === metrika.id ? styles.chipOn : ""}`}
              aria-pressed={m.id === metrika.id}
              onClick={() => setMetrikaId(m.id)}
            >
              {m.nazev}
            </button>
          ))}
        </div>
        <label className={styles.pick}>
          <span>Tvůj kraj</span>
          <select value={krajId ?? ""} onChange={(e) => vyber(e.target.value || null)}>
            <option value="">Vyber kraj</option>
            {kraje.map((k) => (
              <option key={k.id} value={k.id}>
                {k.nazev}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.grid}>
        <div className={`card ${styles.mapBox}`}>
          <div className={styles.mapHead}>
            <h3>{metrika.nazev}</h3>
            {zdrojStitek(metrika)}
          </div>
          <p className={styles.popis}>{metrika.popis}</p>

          <svg
            className={styles.svg}
            viewBox={`-6 -6 ${mapa.w + 12} ${mapa.h + 12}`}
            role="group"
            aria-label={`Mapa krajů ČR: ${metrika.nazev}. Barva kraje udává hodnotu.`}
          >
            {poradiKresleni.map((k) => {
              const t = TVARY[k.id];
              const v = metrika.hodnoty[k.id];
              const st = krok(metrika, v, min, max);
              const vybrany = k.id === krajId;
              return (
                <g
                  key={k.id}
                  className={`${styles.tile} ${styles[`step${st}`]} ${vybrany ? styles.tileOn : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={vybrany}
                  aria-label={`${k.nazev}: ${plna(metrika, v)}, ${poradi(metrika, k.id)}. z ${kraje.length} od nejlepšího`}
                  onClick={() => vyber(k.id)}
                  onKeyDown={(e) => klavesa(e, k.id)}
                >
                  {vybrany ? <path className={styles.ring} d={t.d} /> : null}
                  <path className={styles.bg} d={t.d} fillRule="evenodd" />
                </g>
              );
            })}
            {/* popisky nad všemi kraji, pro čtečky skryté (název a hodnotu nese tlačítko kraje) */}
            <g aria-hidden="true">
              {kraje.map((k) => {
                const t = TVARY[k.id];
                const p = POPISKY[k.id];
                const st = krok(metrika, metrika.hodnoty[k.id], min, max);
                const x = t.x + (p.dx ?? 0);
                const y = t.y + (p.dy ?? 0);
                const praha = k.id === "PHA";
                return (
                  <g key={k.id} className={`${styles.popisek} ${styles[`step${st}`]}`}>
                    {praha ? null : (
                      <text className={styles.label} x={x} y={y - 6} textAnchor="middle">
                        {p.nazev}
                      </text>
                    )}
                    <text className={praha ? styles.valuePraha : styles.value} x={x} y={praha ? y + 6 : y + 20} textAnchor="middle">
                      {kratka(metrika, metrika.hodnoty[k.id])}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
          <p className={styles.mapZdroj}>Hranice krajů: {mapa.zdroj}</p>

          <div className={styles.legend}>
            <p className={styles.legendTitle}>
              {metrika.kompaktDelitel ? `Hodnota v mapě: ${metrika.kompaktJednotka} měsíčně` : `Hodnota v mapě: ${metrika.jednotka}`}
              {" · tmavší = vyšší hodnota · "}
              {metrika.lepsiJe === "min" ? "lepší je nižší" : "lepší je vyšší"}
            </p>
            <ol className={styles.swatches} aria-label="Stupnice barev">
              {pasy.map((p, i) => (
                <li key={i} className={`${styles.swatch} ${styles[`step${i}`]}`}>
                  <span className={styles.swatchColor} aria-hidden="true" />
                  <span className={styles.swatchText}>
                    {kratka(metrika, p.od).replace(`${NBSP}${metrika.jednotka}`, "")}
                    {"–"}
                    {kratka(metrika, p.do).replace(`${NBSP}${metrika.jednotka}`, "")}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={`card ${styles.detail}`} aria-live="polite">
          {kraj ? (
            <>
              <div className={styles.detailHead}>
                <h3 className={styles.detailName}>{kraj.nazev}</h3>
                <button type="button" className={styles.forget} onClick={() => vyber(null)}>
                  Zapomenout kraj
                </button>
              </div>
              <ul className={styles.rows}>
                {metriky.map((m) => {
                  const v = m.hodnoty[kraj.id];
                  const sr = srovnani(m, v);
                  return (
                    <li key={m.id} className={`${styles.row} ${m.id === metrika.id ? styles.rowOn : ""}`}>
                      <div className={styles.rowTop}>
                        <button type="button" className={styles.rowName} onClick={() => setMetrikaId(m.id)}>
                          {m.nazev}
                        </button>
                        <span className={`num ${styles.rowValue}`}>{plna(m, v)}</span>
                      </div>
                      <p className={styles.rowSub}>
                        <span className={styles[sr.smer]}>{sr.text}</span>
                        {" · "}
                        <span className="num">
                          {poradi(m, kraj.id)}. z {kraje.length}
                        </span>{" "}
                        od nejlepšího
                      </p>
                      <p className={styles.rowNar}>
                        ČR: <span className="num">{plna(m, m.narodni)}</span> ({m.narodniPopis})
                      </p>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.strategie}>
                <h4>Co s tím chce strategie: {metrika.nazev.toLowerCase()}</h4>
                <p>{metrika.strategie}</p>
                <Link href={`/${metrika.tema}`} className={styles.temaLink}>
                  Celé téma: {metrika.temaNazev} →
                </Link>
              </div>
            </>
          ) : (
            <div className={styles.empty}>
              <h3 className={styles.detailName}>Vyber svůj kraj</h3>
              <p>
                Klepni na kraj v mapě nebo ho vyber ve výběru nahoře. Uvidíš jeho čísla vedle průměru ČR a to, co s nimi
                chce udělat strategie. Vybraný kraj se ukládá jen ve tvém prohlížeči.
              </p>
              <p className={styles.rowNar}>
                Nejlepší a nejhorší kraj pro „{metrika.nazev.toLowerCase()}“:{" "}
                <b>{razeni[0].nazev}</b> ({plna(metrika, metrika.hodnoty[razeni[0].id])}) a{" "}
                <b>{razeni[razeni.length - 1].nazev}</b> ({plna(metrika, metrika.hodnoty[razeni[razeni.length - 1].id])}).
              </p>
            </div>
          )}
        </div>
      </div>

      <details className={`card ${styles.tabulka}`}>
        <summary>Všech čtrnáct krajů v tabulce</summary>
        <div className={styles.tableWrap}>
          <table>
            <caption className="sr-only">Hodnoty metrik podle krajů, řazeno podle vybrané metriky: {metrika.nazev}</caption>
            <thead>
              <tr>
                <th scope="col">Kraj</th>
                {metriky.map((m) => (
                  <th scope="col" key={m.id} className={m.id === metrika.id ? styles.colOn : undefined}>
                    {m.nazev}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {razeni.map((k) => (
                <tr key={k.id} className={k.id === krajId ? styles.trOn : undefined}>
                  <th scope="row">{k.nazev}</th>
                  {metriky.map((m) => (
                    <td key={m.id} className={`num ${m.id === metrika.id ? styles.colOn : ""}`}>
                      {plna(m, m.hodnoty[k.id])}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className={styles.trNar}>
                <th scope="row">Celá ČR</th>
                {metriky.map((m) => (
                  <td key={m.id} className="num">
                    {plna(m, m.narodni)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

export default MapaKraju;
