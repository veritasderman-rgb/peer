import Link from "next/link";
import osa from "@/data/osa.json";
import { CasovaOsa, type Milnik } from "@/components/CasovaOsa";
import styles from "./page.module.css";

/* Časová osa milníků (data/osa.json) jako sekce stránky Velký obraz (/dopad). Dřív samostatná stránka /cesta,
   ta teď přesměrovává sem (next.config.ts). Náběh přínosu je na /dopad jen jednou. */
export function CestaSekce() {
  const milniky = osa.milniky as Milnik[];
  const celkovy = osa.celkovyDopad as Milnik[];
  const pocetTemat = new Set(milniky.map((m) => m.slug)).size;
  return (
    <>
      <section className={`wrap ${styles.section}`} aria-labelledby="osa">
        <h2 id="osa">Co se stane kdy</h2>
        <p className="prose muted">
          Strategie je na deset let. Na ose je {milniky.length} datovaných milníků z {pocetTemat} témat.
        </p>
        <p className={styles.legenda}>
          <span className={`${styles.leg} ${styles.legOpatreni}`}>Opatření</span>
          <span className={`${styles.leg} ${styles.legCil}`}>Cíl</span>
          <span className={`${styles.leg} ${styles.legDopad}`}>Dopad</span>
        </p>
        <CasovaOsa milniky={milniky} celkovyDopad={celkovy} />
      </section>
    </>
  );
}
