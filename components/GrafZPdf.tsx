"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { bezpecneSvg } from "@/lib/bezpecne-svg";
import styles from "./GrafZPdf.module.css";

type Props = { src: string; svg?: string; titulek: string; data: string; sirka: number; vyska: number; alt: string };

/* Mapa ze strategie (grafy a tabulky kreslí komponenta Graf z dat). V HTML je obrázek s popisem (alt), nadpis a rozbalovací textový popis s daty,
   takže obsah najdou vyhledávače i čtečky. V prohlížeči se obrázek vymění za vektorové SVG vyříznuté z PDF a jeho
   prvky se vykreslují postupně podle toho, jak graf při rolování vjíždí do okna. Bez JS a při omezeném pohybu
   zůstává statický obrázek. */
export function GrafZPdf({ src, svg, titulek, data, sirka, vyska, alt }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [vektor, setVektor] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const klid = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let prvky: SVGElement[] = [];
    let ukazano = 0;
    let rafId = 0;
    let zruseno = false;

    const krok = () => {
      rafId = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / Math.max(1, Math.min(r.height, vh * 0.8))));
      const cil = Math.ceil(p * prvky.length);
      for (; ukazano < cil; ukazano++) prvky[ukazano].style.opacity = "";
      if (ukazano >= prvky.length) window.removeEventListener("scroll", naScroll);
    };
    const naScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(krok);
    };

    const io = new IntersectionObserver(
      (zaznamy) => {
        if (!zaznamy.some((z) => z.isIntersecting)) return;
        io.disconnect();
        if (!svg) {
          el.dataset.videt = "1";
          return;
        }
        fetch(svg)
          .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
          .then((text) => {
            if (zruseno) return;
            const holder = el.querySelector<HTMLDivElement>("[data-svg]");
            if (!holder) return;
            const koren = bezpecneSvg(text);
            if (!koren) {
              el.dataset.videt = "1";
              return;
            }
            holder.replaceChildren(koren);
            koren.setAttribute("aria-hidden", "true");
            koren.setAttribute("focusable", "false");
            const vb = koren.viewBox.baseVal;
            if (vb && vb.width && vb.height) el.style.aspectRatio = `${vb.width} / ${vb.height}`;
            if (!klid) {
              prvky = Array.from(koren.querySelectorAll<SVGElement>("path, use, rect, image")).filter(
                (n) => !n.closest("defs, clipPath, mask, symbol"),
              );
              for (const n of prvky) {
                n.style.opacity = "0";
                n.style.transition = "opacity 0.4s ease-out";
              }
              window.addEventListener("scroll", naScroll, { passive: true });
              requestAnimationFrame(krok);
            }
            setVektor(true);
          })
          .catch(() => {
            el.dataset.videt = "1";
          });
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      zruseno = true;
      io.disconnect();
      window.removeEventListener("scroll", naScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [svg]);

  return (
    <figure className={styles.obr}>
      <div ref={box} className={styles.box} style={{ aspectRatio: `${sirka} / ${vyska}` }} data-vektor={vektor ? "1" : undefined}>
        <Image className={styles.img} src={src} alt={alt} width={sirka} height={vyska} sizes="(max-width: 760px) 100vw, 720px" />
        <div className={styles.svg} data-svg="" />
      </div>
      <figcaption className={styles.popisek}>{titulek}</figcaption>
      <details className={styles.data}>
        <summary>Popis a data</summary>
        <p>{alt}</p>
        <p>{data}</p>
      </details>
    </figure>
  );
}
