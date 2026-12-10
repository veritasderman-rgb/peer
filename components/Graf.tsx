"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import s from "./Graf.module.css";

/* Grafy a tabulky ze studie překreslené z dat (content/grafy.ts), ne obrázek.
   V HTML je vše hned po načtení (i bez JS): nadpis, graf, zdroj a rozbalovací tabulka s daty.
   S JS se graf při vjetí do okna dokreslí, nad značkami se ukazuje hodnota a u čar jde zvýraznit řada. */

export type Rada = { nazev: string; barva?: string };
type Radek = {
  n: string;
  v: number[];
  b?: string; // barva pruhu
  od?: number; // pruh nezačíná v nule (vodopád)
  zvyrazni?: boolean;
  p?: string; // doplněk k hodnotě, např. podíl
  seg?: { n: string; v: number; b: string }[]; // vlastní dělení skládaného pruhu
};
type Spolecne = { nadpis?: string };
export type Panel = Spolecne &
  (
    | { typ: "pruhy"; jednotka?: string; des?: number; min?: number; max?: number; znamenko?: boolean; serie?: Rada[]; skupiny?: Rada[]; cara?: { v: number; n: string }; radky: Radek[] }
    | { typ: "sklad"; jednotka?: string; max: number; soucet?: boolean; serie: Rada[]; radky: Radek[] }
    | { typ: "body"; jednotka?: string; des?: number; min: number; max: number; nula?: boolean; serie: Rada[]; radky: Radek[] }
    | { typ: "cary"; jednotka?: string; des?: number; osaX: "rok" | "ctvrt"; min: number; max: number; vyber?: boolean; serie: (Rada & { body: [number, number][]; carkovane?: boolean })[] }
    | { typ: "rozptyl"; max: number; diagonala?: boolean; osaX: string; osaY: string; body: { n: string; x: number; y: number; zvyrazni?: boolean }[] }
    | { typ: "tabulka"; hlavicka: string[]; radky: string[][]; siroka?: boolean }
  );
export type GrafSpec = { panely: Panel[]; zdroj?: string; pozn?: string };

const INK = "#1a1a1a";
const SEDA = "#a3a3a3";
const ZLUTA = "#fec934";

/* Vlastní formát čísel, aby se text ze serveru a z prohlížeče shodoval na znak. */
function cislo(v: number, des = 0, znamenko = false) {
  const a = Math.abs(v).toFixed(des);
  const [cele, zl] = a.split(".");
  const tis = cele.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const zn = v < 0 ? "−" : znamenko && v > 0 ? "+" : "";
  return zn + tis + (zl ? "," + zl : "");
}
const sJ = (t: string, j?: string) => (j ? (j === "%" ? `${t} %` : `${t} ${j}`) : t);

function tmava(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
}

function dilky(min: number, max: number, cil = 5) {
  const hruby = (max - min) / cil;
  const rad = Math.pow(10, Math.floor(Math.log10(hruby)));
  const krok = [1, 2, 2.5, 5, 10].map((k) => k * rad).find((k) => (max - min) / k <= cil + 1) ?? rad * 10;
  const out: number[] = [];
  for (let t = Math.ceil(min / krok) * krok; t <= max + krok * 1e-6; t += krok) out.push(Math.round(t * 1e6) / 1e6);
  return out;
}
const desDilku = (t: number[]) => (t.some((x) => Math.round(x * 10) !== x * 10) ? 2 : t.some((x) => !Number.isInteger(x)) ? 1 : 0);

type Tip = { x: number; y: number; obsah: ReactNode } | null;
type UkazTip = (e: { clientX: number; clientY: number } | null, obsah?: ReactNode) => void;

function Legenda({ polozky, cara }: { polozky: Rada[]; cara?: string }) {
  return (
    <ul className={s.legenda}>
      {polozky.map((r) => (
        <li key={r.nazev}>
          <i style={{ background: r.barva ?? INK }} />
          {r.nazev}
        </li>
      ))}
      {cara && (
        <li>
          <i className={s.legCara} />
          {cara}
        </li>
      )}
    </ul>
  );
}

/* ---------- vodorovné pruhy (i záporné, skupinové a vodopád) ---------- */
function Pruhy({ p, tip }: { p: Extract<Panel, { typ: "pruhy" }>; tip: UkazTip }) {
  const vse = p.radky.flatMap((r) => r.v.map((v) => (r.od ?? 0) + v));
  const min = p.min ?? Math.min(0, ...vse);
  const max = p.max ?? Math.max(...vse);
  const poz = (v: number) => ((v - min) / (max - min)) * 100;
  const des = p.des ?? 0;
  const text = (r: Radek, v: number) => sJ(cislo(v, des, p.znamenko), p.jednotka) + (r.p ? ` (${r.p})` : "");
  const nejdelsi = Math.max(...p.radky.flatMap((r) => r.v.map((v) => text(r, v).length)));
  const jmeno = Math.max(...p.radky.map((r) => r.n.length));
  const nad = jmeno > 16;
  const t = dilky(min, max);
  const dt = desDilku(t);
  const vice = (p.serie?.length ?? 0) > 1;
  return (
    <div className={s.pruhy} data-nad={nad ? "" : undefined} style={{ "--jm": `${Math.min(jmeno, 16) * 0.56 + 0.6}em`, "--rez": `${nejdelsi * 0.56 + 0.8}em`, "--rezL": min < 0 ? `${nejdelsi * 0.56 + 0.8}em` : "0em" } as React.CSSProperties}>
      {(vice || p.skupiny || p.cara) && <Legenda polozky={vice ? p.serie! : (p.skupiny ?? [])} cara={p.cara?.n} />}
      <div className={s.plocha} aria-hidden="true">
        <div className={s.mriz}>
          {t.map((x) => (
            <span key={x} style={{ left: `${poz(x)}%` }} data-nula={x === 0 && min < 0 ? "" : undefined} />
          ))}
          {p.cara && <span className={s.cil} style={{ left: `${poz(p.cara.v)}%` }} />}
        </div>
        {p.radky.map((r) => (
          <div key={r.n} className={s.radek} data-zv={r.zvyrazni ? "" : undefined}>
            <div className={s.jm}>{r.n}</div>
            <div className={s.drahy}>
              {r.v.map((v, i) => {
                const a = r.od ?? 0;
                const b = a + v;
                const l = poz(Math.min(a, b));
                const w = Math.abs(poz(b) - poz(a));
                const barva = r.b ?? (vice ? (p.serie![i].barva ?? INK) : r.zvyrazni ? ZLUTA : INK);
                const zap = v < 0;
                const popis = `${r.n}${vice ? ` · ${p.serie![i].nazev}` : ""}: ${text(r, v)}`;
                return (
                  <div key={i} className={s.draha} onPointerMove={(e) => tip(e, popis)} onPointerLeave={() => tip(null)}>
                    <b className={s.pruh} data-zap={zap ? "" : undefined} style={{ left: `${l}%`, width: `${w}%`, background: barva, transformOrigin: zap ? "right" : "left" }} />
                    <span className={s.hod} style={zap ? { right: `${100 - l}%` } : { left: `${l + w}%` }}>
                      {text(r, v)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div className={s.osa} data-ridke={t.map((x) => cislo(x, dt)).join("").length > 14 ? "" : undefined}>
          {t.map((x) => (
            <span key={x} style={{ left: `${poz(x)}%` }}>
              {cislo(x, dt)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- skládané pruhy ---------- */
function Sklad({ p, tip }: { p: Extract<Panel, { typ: "sklad" }>; tip: UkazTip }) {
  const jmeno = Math.max(...p.radky.map((r) => r.n.length));
  const nad = jmeno > 16;
  const t = dilky(0, p.max);
  const husty = p.radky.length > 12;
  return (
    <div className={s.pruhy} data-nad={nad ? "" : undefined} data-husty={husty ? "" : undefined} style={{ "--jm": `${Math.min(jmeno, 16) * 0.56 + 0.6}em`, "--rez": p.soucet ? "4.6em" : "0.5em" } as React.CSSProperties}>
      <Legenda polozky={p.serie} />
      <div className={s.plocha} aria-hidden="true">
        <div className={s.mriz}>
          {t.map((x) => (
            <span key={x} style={{ left: `${(x / p.max) * 100}%` }} />
          ))}
        </div>
        {p.radky.map((r) => {
          const segs = r.seg ?? r.v.map((v, i) => ({ n: p.serie[i].nazev, v, b: p.serie[i].barva ?? INK }));
          const soucet = segs.reduce((a, x) => a + x.v, 0);
          return (
            <div key={r.n} className={s.radek} data-zv={r.zvyrazni ? "" : undefined}>
              <div className={s.jm}>{r.n}</div>
              <div className={s.drahy}>
                <div className={s.draha} data-sklad="">
                  <div className={s.segs}>
                    {segs.map(
                      (g) =>
                        g.v > 0 && (
                          <b
                            key={g.n}
                            style={{ width: `${(g.v / p.max) * 100}%`, background: g.b, color: tmava(g.b) ? "#fff" : "#000" }}
                            onPointerMove={(e) => tip(e, `${r.n} · ${g.n}: ${sJ(cislo(g.v), p.jednotka)}`)}
                            onPointerLeave={() => tip(null)}
                          >
                            {g.v / p.max >= (husty ? 0.09 : 0.07) ? sJ(cislo(g.v), husty ? undefined : p.jednotka) : ""}
                          </b>
                        ),
                    )}
                  </div>
                  {p.soucet && (
                    <span className={s.hod} style={{ left: `${(soucet / p.max) * 100}%` }}>
                      {sJ(cislo(soucet), p.jednotka)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div className={s.osa}>
          {t.map((x) => (
            <span key={x} style={{ left: `${(x / p.max) * 100}%` }}>
              {cislo(x)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- body na společné ose (více hodnot v řádku) ---------- */
function Body({ p, tip }: { p: Extract<Panel, { typ: "body" }>; tip: UkazTip }) {
  const poz = (v: number) => ((v - p.min) / (p.max - p.min)) * 100;
  const jmeno = Math.max(...p.radky.map((r) => r.n.length));
  const t = dilky(p.min, p.max);
  const des = p.des ?? 0;
  return (
    <div className={s.pruhy} data-husty="" style={{ "--jm": `${Math.min(jmeno, 16) * 0.56 + 0.6}em`, "--rez": "0.6em" } as React.CSSProperties}>
      <Legenda polozky={p.serie} />
      <div className={s.plocha} aria-hidden="true">
        <div className={s.mriz}>
          {t.map((x) => (
            <span key={x} style={{ left: `${poz(x)}%` }} data-nula={p.nula && x === 0 ? "" : undefined} />
          ))}
        </div>
        {p.radky.map((r) => {
          const a = Math.min(...r.v), b = Math.max(...r.v);
          const popis = (
            <>
              <b>{r.n}</b>
              {p.serie.map((sr, i) => (
                <span key={sr.nazev}>
                  <i style={{ background: sr.barva ?? INK }} />
                  {sr.nazev}: {sJ(cislo(r.v[i], des), p.jednotka)}
                </span>
              ))}
            </>
          );
          return (
            <div key={r.n} className={s.radek} data-zv={r.zvyrazni ? "" : undefined}>
              <div className={s.jm}>{r.n}</div>
              <div className={s.drahy}>
                <div className={s.draha} data-body="" onPointerMove={(e) => tip(e, popis)} onPointerLeave={() => tip(null)}>
                  <i className={s.spoj} style={{ left: `${poz(a)}%`, width: `${poz(b) - poz(a)}%` }} />
                  {r.v.map((v, i) => (
                    <b key={i} className={s.bod} style={{ left: `${poz(v)}%`, background: p.serie[i].barva ?? INK }} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        <div className={s.osa}>
          {t.map((x) => (
            <span key={x} style={{ left: `${poz(x)}%` }}>
              {cislo(x)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Šířka plátna: na serveru výchozí, v prohlížeči skutečná, aby se písmo v SVG nezmenšovalo. */
function useSirka(vychozi = 700) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(vychozi);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(280, Math.round(el.clientWidth))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

const popisX = (x: number, osa: "rok" | "ctvrt") => (osa === "rok" ? String(Math.round(x)) : `${Math.floor(x + 0.01)} Q${Math.min(4, Math.floor((x + 0.01 - Math.floor(x + 0.01)) * 4) + 1)}`);

/* ---------- čáry ---------- */
function Cary({ p, tip }: { p: Extract<Panel, { typ: "cary" }>; tip: UkazTip }) {
  const [ref, W] = useSirka();
  const [vybrana, setVybrana] = useState<string | null>(null);
  const [ix, setIx] = useState<number | null>(null);
  const H = Math.round(Math.min(420, Math.max(250, W * 0.56)));
  const konce = !p.vyber;
  const des = p.des ?? 0;
  const m = { l: 44, r: konce ? 50 : 12, t: 12, b: 28 };
  const xs0 = p.serie.flatMap((r) => r.body.map((b) => b[0]));
  const x0 = Math.floor(Math.min(...xs0)), x1 = Math.ceil(Math.max(...xs0) - 0.3);
  const X = (x: number) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (y: number) => m.t + (1 - (y - p.min) / (p.max - p.min)) * (H - m.t - m.b);
  const ty = dilky(p.min, p.max, H > 320 ? 7 : 5);
  const dty = desDilku(ty);
  const krokX = [1, 2, 5, 10].find((k) => (x1 - x0) / k <= Math.max(2, (W - m.l - m.r) / 62)) ?? 10;
  const ruzne = [...new Set(xs0)];
  const tx: number[] = ruzne.length <= 6 ? ruzne : [];
  if (!tx.length) for (let x = Math.ceil(x0 / krokX) * krokX; x <= x1; x += krokX) tx.push(x);
  const hlavni = p.serie.find((r) => r.nazev === vybrana) ?? p.serie[0];
  const osaBodu = hlavni.body.map((b) => b[0]);
  const nej = (r: { body: [number, number][] }, x: number) => {
    let best: [number, number] | null = null;
    for (const b of r.body) if (!best || Math.abs(b[0] - x) < Math.abs(best[0] - x)) best = b;
    return best && Math.abs(best[0] - x) <= 0.6 ? best : null;
  };
  const ukaz = (i: number | null, e?: { clientX: number; clientY: number }, rect?: DOMRect) => {
    setIx(i);
    if (i === null) return tip(null);
    const x = osaBodu[i];
    const radky = p.serie
      .filter((r) => !r.carkovane || nej(r, x))
      .map((r) => ({ r, b: nej(r, x) }))
      .filter((q) => q.b)
      .sort((a, b) => b.b![1] - a.b![1]);
    const kde = e ?? (rect ? { clientX: rect.left + X(x), clientY: rect.top + Y(hlavni.body[i][1]) } : null);
    tip(
      kde,
      <>
        <b>{popisX(x, p.osaX)}</b>
        {radky.map(({ r, b }) => (
          <span key={r.nazev} data-sila={p.vyber && r.nazev === vybrana ? "" : undefined}>
            <i style={{ background: p.vyber ? (r.nazev === vybrana ? INK : SEDA) : (r.barva ?? INK) }} />
            {r.nazev}: {sJ(cislo(b![1], des), p.jednotka)}
          </span>
        ))}
      </>,
    );
  };
  const pohyb = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = x0 + ((e.clientX - rect.left - m.l) / (W - m.l - m.r)) * (x1 - x0);
    let i = 0;
    osaBodu.forEach((v, k) => {
      if (Math.abs(v - x) < Math.abs(osaBodu[i] - x)) i = k;
    });
    ukaz(i, e);
  };
  const klavesa = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Escape") return;
    e.preventDefault();
    if (e.key === "Escape") return ukaz(null);
    const i = ix === null ? (e.key === "ArrowRight" ? 0 : osaBodu.length - 1) : Math.min(osaBodu.length - 1, Math.max(0, ix + (e.key === "ArrowRight" ? 1 : -1)));
    ukaz(i, undefined, e.currentTarget.getBoundingClientRect());
  };
  return (
    <div className={s.cary}>
      {p.vyber ? (
        <div className={s.vyber}>
          <span>Zvýraznit:</span>
          {p.serie.map((r) => (
            <button key={r.nazev} type="button" aria-pressed={vybrana === r.nazev} onClick={() => setVybrana(vybrana === r.nazev ? null : r.nazev)}>
              {r.nazev}
            </button>
          ))}
        </div>
      ) : (
        <Legenda polozky={p.serie} />
      )}
      <div ref={ref} className={s.platno}>
        <svg
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          tabIndex={0}
          aria-label="Čárový graf. Šipkami vlevo a vpravo se čtou hodnoty, stejná data jsou v tabulce pod grafem."
          onPointerMove={pohyb}
          onPointerLeave={() => ukaz(null)}
          onKeyDown={klavesa}
          onBlur={() => ukaz(null)}
        >
          {ty.map((y) => (
            <g key={y}>
              <line x1={m.l} x2={W - m.r} y1={Y(y)} y2={Y(y)} className={s.grid} />
              <text x={m.l - 6} y={Y(y) + 4} textAnchor="end" className={s.tik}>
                {cislo(y, dty)}
              </text>
            </g>
          ))}
          {tx.map((x) => (
            <text key={x} x={X(x)} y={H - 8} textAnchor="middle" className={s.tik}>
              {x}
            </text>
          ))}
          {ix !== null && <line x1={X(osaBodu[ix])} x2={X(osaBodu[ix])} y1={m.t} y2={H - m.b} className={s.kriz} />}
          {[...p.serie]
            .sort((a, b) => Number(a.nazev === vybrana) - Number(b.nazev === vybrana))
            .map((r) => {
              const sila = p.vyber && r.nazev === vybrana;
              const barva = p.vyber ? (sila ? INK : SEDA) : (r.barva ?? INK);
              const d = r.body.map((b, i) => `${i ? "L" : "M"}${X(b[0]).toFixed(1)} ${Y(b[1]).toFixed(1)}`).join("");
              const posl = r.body[r.body.length - 1];
              const bod = ix !== null ? nej(r, osaBodu[ix]) : null;
              return (
                <g key={r.nazev}>
                  <path d={d} fill="none" stroke={barva} strokeWidth={sila ? 3 : p.vyber ? 1.5 : 2.5} strokeLinejoin="round" strokeLinecap="round" className={r.carkovane ? s.teckovana : s.linka} pathLength={r.carkovane ? undefined : 1} />
                  {r.carkovane && r.body.slice(1).map((b) => <circle key={b[0]} cx={X(b[0])} cy={Y(b[1])} r={5} fill={barva} stroke="#fff" strokeWidth={2} className={s.teckovana} />)}
                  {konce && !r.carkovane && (
                    <text x={X(posl[0]) + 7} y={Y(posl[1]) + 4} className={s.konec}>
                      {cislo(posl[1], des)}
                    </text>
                  )}
                  {bod && (!p.vyber || sila || !vybrana) && <circle cx={X(bod[0])} cy={Y(bod[1])} r={sila || !p.vyber ? 4.5 : 3} fill={barva} stroke="#fff" strokeWidth={2} />}
                </g>
              );
            })}
        </svg>
      </div>
    </div>
  );
}

/* ---------- bodový graf ---------- */
function Rozptyl({ p, tip }: { p: Extract<Panel, { typ: "rozptyl" }>; tip: UkazTip }) {
  const [ref, W] = useSirka();
  const [akt, setAkt] = useState<number | null>(null);
  const H = Math.round(Math.min(480, Math.max(280, W * 0.72)));
  const m = { l: 40, r: 14, t: 12, b: 30 };
  const X = (x: number) => m.l + (x / p.max) * (W - m.l - m.r);
  const Y = (y: number) => m.t + (1 - y / p.max) * (H - m.t - m.b);
  const t = dilky(0, p.max, 6);
  const najdi = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left, py = e.clientY - rect.top;
    let i = -1, d = 26;
    p.body.forEach((b, k) => {
      const q = Math.hypot(X(b.x) - px, Y(b.y) - py);
      if (q < d) [i, d] = [k, q];
    });
    if (i < 0) {
      setAkt(null);
      return tip(null);
    }
    setAkt(i);
    const b = p.body[i];
    tip(
      { clientX: rect.left + X(b.x), clientY: rect.top + Y(b.y) },
      <>
        <b>{b.n}</b>
        <span>rodiče: {cislo(b.x, 1)}&nbsp;%</span>
        <span>dospělí: {cislo(b.y, 1)}&nbsp;%</span>
      </>,
    );
  };
  return (
    <div className={s.cary}>
      <p className={s.osaY}>↑ {p.osaY}</p>
      <div ref={ref} className={s.platno}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bodový graf. Stejná data jsou v tabulce pod grafem." onPointerMove={najdi} onPointerLeave={() => { setAkt(null); tip(null); }}>
          {t.map((v) => (
            <g key={v}>
              <line x1={m.l} x2={W - m.r} y1={Y(v)} y2={Y(v)} className={s.grid} />
              <line y1={m.t} y2={H - m.b} x1={X(v)} x2={X(v)} className={s.grid} />
              <text x={m.l - 6} y={Y(v) + 4} textAnchor="end" className={s.tik}>{v}</text>
              <text x={X(v)} y={H - 10} textAnchor="middle" className={s.tik}>{v}</text>
            </g>
          ))}
          {p.diagonala && <line x1={X(0)} y1={Y(0)} x2={X(p.max)} y2={Y(p.max)} className={s.diag} />}
          {p.body.map((b, i) => (
            <g key={b.n} className={s.tecka}>
              <circle cx={X(b.x)} cy={Y(b.y)} r={akt === i ? 7 : 5} fill={b.zvyrazni ? INK : ZLUTA} stroke={b.zvyrazni ? "#fff" : INK} strokeWidth={b.zvyrazni ? 2 : 1} />
              {b.zvyrazni && (
                <text x={X(b.x) + 9} y={Y(b.y) + 14} className={s.konec}>{b.n}</text>
              )}
            </g>
          ))}
        </svg>
      </div>
      <p className={s.osaXp}>{p.osaX} →</p>
    </div>
  );
}

function Tabulka({ hlavicka, radky, siroka }: { hlavicka: string[]; radky: string[][]; siroka?: boolean }) {
  return (
    <div className={s.tabObal} tabIndex={0} role="group" aria-label="Tabulka, lze posouvat do stran">
      <table className={s.tab} data-siroka={siroka ? "" : undefined}>
        <thead>
          <tr>
            {hlavicka.map((h, i) => (
              <th key={i} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {radky.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Data panelu jako tabulka: pro čtečky, vyhledávače a tisk. */
function dataPanelu(p: Panel): { hlavicka: string[]; radky: string[][] } | null {
  if (p.typ === "tabulka") return null;
  if (p.typ === "pruhy" || p.typ === "body") {
    const des = p.des ?? 0;
    const zn = p.typ === "pruhy" && p.znamenko;
    return {
      hlavicka: ["", ...(p.serie && p.serie.length > 1 ? p.serie.map((r) => r.nazev) : [p.jednotka ? `Hodnota (${p.jednotka})` : "Hodnota"])],
      radky: p.radky.map((r) => [r.n, ...r.v.map((v) => cislo(v, des, zn) + (r.p ? ` (${r.p})` : ""))]),
    };
  }
  if (p.typ === "sklad")
    return {
      hlavicka: ["", ...p.serie.map((r) => (p.jednotka ? `${r.nazev} (${p.jednotka})` : r.nazev))],
      radky: p.radky.map((r) => (r.seg ? [r.n, r.seg.map((g) => `${g.n}: ${cislo(g.v)}`).join("; "), ...p.serie.slice(1).map(() => "")] : [r.n, ...r.v.map((v) => cislo(v))])),
    };
  if (p.typ === "rozptyl") return { hlavicka: ["", p.osaX, p.osaY], radky: p.body.map((b) => [b.n, cislo(b.x, 1), cislo(b.y, 1)]) };
  const des = p.des ?? 0;
  const klic = (x: number) => popisX(x, p.osaX);
  const osy = [...new Set(p.serie.flatMap((r) => r.body.map((b) => b[0])).sort((a, b) => a - b).map(klic))];
  const mapy = p.serie.map((r) => new Map(r.body.map((b) => [klic(b[0]), cislo(b[1], des)])));
  if (p.serie.length <= 4) return { hlavicka: ["", ...p.serie.map((r) => r.nazev)], radky: osy.map((o) => [o, ...mapy.map((mp) => mp.get(o) ?? "")]) };
  return { hlavicka: ["", ...osy], radky: p.serie.map((r, i) => [r.nazev, ...osy.map((o) => mapy[i].get(o) ?? "")]) };
}

export function Graf({ spec, titulek, alt }: { spec: GrafSpec; titulek: string; alt: string }) {
  const koren = useRef<HTMLElement>(null);
  const [anim, setAnim] = useState<"0" | "1" | undefined>(undefined);
  const [tip, setTip] = useState<Tip>(null);

  useEffect(() => {
    const el = koren.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // už je vidět: nemizet a nekreslit znovu
    setAnim("0");
    const io = new IntersectionObserver(
      (z) => {
        if (!z.some((q) => q.isIntersecting)) return;
        io.disconnect();
        setAnim("1");
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ukazTip: UkazTip = (e, obsah) => {
    const el = koren.current;
    if (!e || !el || obsah === undefined) return setTip(null);
    const r = el.getBoundingClientRect();
    setTip({ x: Math.min(Math.max(e.clientX - r.left, 90), r.width - 90), y: e.clientY - r.top, obsah });
  };

  const jenTabulky = spec.panely.every((p) => p.typ === "tabulka");
  return (
    <figure ref={koren} className={s.obr} data-anim={anim} data-graf="">
      <figcaption className={s.titulek}>{titulek}</figcaption>
      {spec.panely.map((p, i) => (
        <div key={i} className={s.panel}>
          {p.nadpis && <p className={s.nadpis}>{p.nadpis}</p>}
          {p.typ === "pruhy" && <Pruhy p={p} tip={ukazTip} />}
          {p.typ === "sklad" && <Sklad p={p} tip={ukazTip} />}
          {p.typ === "body" && <Body p={p} tip={ukazTip} />}
          {p.typ === "cary" && <Cary p={p} tip={ukazTip} />}
          {p.typ === "rozptyl" && <Rozptyl p={p} tip={ukazTip} />}
          {p.typ === "tabulka" && <Tabulka {...p} />}
        </div>
      ))}
      {spec.pozn && <p className={s.pozn}>{spec.pozn}</p>}
      {spec.zdroj && <p className={s.zdroj}>Zdroj: {spec.zdroj}</p>}
      <details className={s.data}>
        <summary>{jenTabulky ? "Popis" : "Popis a data"}</summary>
        <p>{alt}</p>
        {spec.panely.map((p, i) => {
          const d = dataPanelu(p);
          return d ? (
            <div key={i}>
              {p.nadpis && spec.panely.length > 1 && <p className={s.nadpis}>{p.nadpis}</p>}
              <Tabulka {...d} siroka={d.hlavicka.length > 6} />
            </div>
          ) : null;
        })}
      </details>
      {tip && (
        <div className={s.tip} style={{ left: tip.x, top: tip.y }} role="status">
          {tip.obsah}
        </div>
      )}
    </figure>
  );
}
