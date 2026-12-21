/* Je odkaz v menu aktivní? Kotva „Témata“ na úvodní stránce se neoznačuje nikdy; jinak sedí přesná adresa
   a její podstránky, ne jen shodný začátek („/en“ není „/energie“). */
export const jeAktivni = (pathname: string, href: string) =>
  href !== "/#temata" && (pathname === href || pathname.startsWith(href + "/"));
