import Link from "next/link";
import { topics } from "@/topics";
import { NahlasitChybu } from "@/components/NahlasitChybu";
import styles from "./SiteFooter.module.css";

/* Patička = mapa webu: témata, přehledy, o webu, zdroje. Autorství v jedné větě.
   Nadpisy sloupců jsou obyčejné odstavce, ne <h2>: jinak by každá stránka měla v osnově čtyři nadpisy navíc
   a úvodka dvakrát „Témata“. */
export function SiteFooter() {
  return (
    <footer className={`band-dark ${styles.footer}`}>
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pirati-logo-white.svg" alt="Pirátská strana" width={144} height={40} className={styles.logo} />
      </div>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.col}>
          <p className={styles.h}>Témata</p>
          <ol className={styles.temata}>
            {topics.map((t) => (
              <li key={t.slug}>
                <Link href={`/${t.slug}`}>{t.kratkyNazev}</Link>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.col}>
          <p className={styles.h}>Přehledy</p>
          <ul className={styles.list}>
            <li><Link href="/co-si-o-tom-myslime">Co si o tom myslíme</Link></li>
            <li><Link href="/pribeh">Příběh strategie</Link></li>
            <li><Link href="/dopad">Velký obraz</Link></li>
            <li><Link href="/videa">Videa Strategie za minutu</Link></li>
            <li><Link href="/kolik-ti-to-prinese">Kolik ti to přinese</Link></li>
            <li><Link href="/moje-obec">Můj kraj v číslech</Link></li>
          </ul>
          <p className={styles.h}>O webu</p>
          <ul className={styles.list}>
            <li><Link href="/hledat">Hledat na webu</Link></li>
            <li><Link href="/kdo-je-kdo">Kdo je kdo</Link></li>
            <li><Link href="/o-webu">O webu</Link></li>
            <li><Link href="/podklady">Podklady pro členy a novináře</Link></li>
            <li><Link href="/en" lang="en">In English</Link></li>
          </ul>
        </div>
        <div className={styles.col}>
          <p className={styles.h}>Zdroj</p>
          <ul className={styles.list}>
            <li><Link href="/hospodarska-strategie">Pilíře hospodářské strategie</Link></li>
            <li><Link href="/strategie">Plné znění strategie</Link></li>
            <li><a href="https://majak.pirati.cz/documents/647/Piratska_Hospodarska_strategie.pdf" target="_blank" rel="noreferrer">PDF strategie (99 stran)</a></li>
            <li><a href="https://www.pirati.cz/" target="_blank" rel="noreferrer">Česká pirátská strana</a></li>
            <li><a href="#cookies" data-cookie-settings>Nastavení cookies</a></li>
          </ul>
          <p className={styles.note}>
            Hospodářskou strategii 2026–2035 zpracovala Pirátská expertní ekonomická rada (PEER) ve spolupráci s Institutem π
            a dalšími odborníky. Každé číslo na webu má pod sebou zdroj.
          </p>
          <p className={styles.note}>Našel jsi chybu? Napiš nám, opravíme ji.</p>
          <NahlasitChybu kde="Patička webu" kompaktni />
        </div>
      </div>
      <div className={`wrap ${styles.pravni}`}>
        <p>
          © Piráti, 2026. <a href="https://wiki.pirati.cz/rules/prah#licence" target="_blank" rel="noreferrer">CC-BY-SA 4.0</a>. Všechna práva vyhlazena.
          Sdílejte a nechte ostatní sdílet za stejných podmínek.
        </p>
        <p>
          Zadavatel | zpracovatel: Česká pirátská strana, Na Moráni 360/3, 128 00 Praha 2, IČO 71339698. Zapsaná 17. 6. 2009
          v <a href="https://mv.gov.cz/seznam-politickych-stran?Nazev=%C4%8Cesk%C3%A1+pir%C3%A1tsk%C3%A1+strana&Stavy=1" target="_blank" rel="noreferrer">rejstříku stran a hnutí</a> Ministerstva
          vnitra pod číslem MV-39553-7/VS-2009. <a href="https://www.pirati.cz/kontakt/" target="_blank" rel="noreferrer">Kontakt</a> ·{" "}
          <a href="https://www.pirati.cz/ochrana-osobnich-udaju/" target="_blank" rel="noreferrer">Zásady ochrany osobních údajů</a>
        </p>
      </div>
    </footer>
  );
}
