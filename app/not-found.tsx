import Link from "next/link";
import { topics } from "@/topics";

/* 404: rada PEER nabídne témata místo prázdné stránky. */
export default function NotFound() {
  return (
    <section className="wrap" style={{ paddingBlock: "3rem 4rem", display: "grid", gap: "1.5rem" }}>
      <h1>Tahle stránka tu není</h1>
      <p style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {topics.map((t) => (
          <Link key={t.slug} className="btn secondary" href={`/${t.slug}`}>
            {t.kratkyNazev}
          </Link>
        ))}
      </p>
      <p>
        <Link className="btn" href="/">Na úvodní stránku</Link>
      </p>
    </section>
  );
}
