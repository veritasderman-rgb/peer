import { notFound } from "next/navigation";

/* Adresy, které neodpovídají žádné stránce (např. /a/b), mají dostat českou 404 z app/(cs)/not-found.tsx.
   Web má dva kořenové layouty, takže bez této záchytné cesty by Next vrátil svou výchozí anglickou 404. */
export default function Zbytek() {
  notFound();
}
