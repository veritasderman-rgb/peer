"use client";

import { useEffect, useState } from "react";
import styles from "./Slovnik.module.css";

/* Na telefonu ukáže první tři pojmy a zbytek až po kliknutí (stránka tématu je tam dlouhá přes 20 obrazovek).
   Na počítači jsou vidět všechny. Všechny pojmy jsou vždy v HTML, jen se skrývají přes CSS, takže je
   vyhledávače i hledání na webu vidí. Odkaz s #slovnik (lišta „Na této stránce“, výsledky hledání) seznam rozbalí. */
const VIDET = 3;

export function Slovnik({ polozky }: { polozky: { pojem: string; vysvetleni: string }[] }) {
  const [vse, setVse] = useState(false);
  useEffect(() => {
    const podleAdresy = () => {
      if (window.location.hash === "#slovnik") setVse(true);
    };
    podleAdresy();
    window.addEventListener("hashchange", podleAdresy);
    return () => window.removeEventListener("hashchange", podleAdresy);
  }, []);
  const zbyva = polozky.length - VIDET;
  return (
    <>
      <dl className={styles.list} data-vse={vse || undefined}>
        {polozky.map((p, i) => (
          <div key={p.pojem} className={`${styles.item} ${i >= VIDET ? styles.dalsi : ""}`}>
            <dt>{p.pojem}</dt>
            <dd>{p.vysvetleni}</dd>
          </div>
        ))}
      </dl>
      {zbyva > 0 && !vse && (
        <p className={styles.vice}>
          <button type="button" className="btn secondary" onClick={() => setVse(true)}>
            Zobrazit všechny pojmy ({polozky.length})
          </button>
        </p>
      )}
    </>
  );
}
