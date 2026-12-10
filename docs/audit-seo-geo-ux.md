# Audit SEO, GEO a UX (10. 12. 2026)

Audit proběhl nad produkčním buildem: skript prošel všechny adresy ze sitemapy na šířce 390 px (titulek, popis,
canonical, počet H1, strukturovaná data, obrázky bez `alt`, sdílecí obrázek, vodorovný posun, pořadí nadpisů)
a k tomu ruční kontrola hlavních stránek na počítači a telefonu. Co šlo opravit hned, je opravené. Zbytek je
v částech „Zbývá“.

## SEO

### Opraveno

- **Celá strategie je v HTML.** `/strategie` (obsah a předmluva) a 15 stránek `/strategie/<kapitola>` s doslovným
  textem studie a rejstříkem zdrojů. Dřív bylo plné znění jen v PDF a ve sbaleném bloku na stránce tématu.
  Každá kapitola má vlastní titulek, popis, canonical, drobečky a `Chapter` + `BreadcrumbList`, obsah má `Report`.
- **Adresy z peer.pirati.cz fungují i tady**: `/hospodarska-strategie`, `/co-si-o-tom-myslime` a 8 komentářů pod
  stejnými adresami. Varianta s lomítkem na konci (tak je má PEER) přesměruje kódem 308 na verzi bez lomítka.
- **Sitemapa** má navíc 16 stránek strategie, stránku pilířů a rubriku komentářů s daty zveřejnění.
- **Popisy stránek**: 17 popisů bylo delších než 165 znaků (vyhledávač je ořízne). Zkráceny, u témat zmizel
  dovětek „S garantem kapitoly, grafy a kalkulačkou“.
- **Sdílecí obrázek** chyběl na `/pribeh`, `/strategie` a kapitolách strategie. Doplněn.
- **Přesměrování** `/jak-vznikl` → `/o-webu` (308).
- **`llms.txt`** odkazuje na plné znění po kapitolách a na komentáře.

### Zbývá

- **Přepnutí domény**: nastavit `NEXT_PUBLIC_SITE_URL=https://peer.pirati.cz`, jinak canonical a sitemapa míří na
  starou adresu. V Search Console přidat novou sitemapu.
- **Staré adresy obrázků** `peer.pirati.cz/media/images/…` po přepnutí vrátí 404. Články je mají u nás v
  `public/foto/peer/`, ale odkazy z cizích webů a sociálních sítí na původní soubory přestanou fungovat. Pokud na
  nich záleží, je potřeba soubory zkopírovat pod stejnou cestu.
- **Titulky delší než 65 znaků** mají `/zeny` (67) a `/exekuce` (77). Jsou to oficiální názvy kapitol, proto zůstaly.
- **Pořadí nadpisů** na `/dopad`: v sekci „Jak se to zaplatí“ je jednou H4 hned pod H2.
- **Datum změny** v sitemapě je u většiny stránek čas buildu. Lepší je skutečné datum poslední úpravy obsahu.
- **Komentáře** mají autora jako organizaci. Když se u citátů doplní strukturovaně jméno experta, půjdou
  dohledat i podle osob.

## GEO (odpovědi asistentů a vyhledávačů s generovanými odpověďmi)

### Stav

- Text studie je na webu doslovně, po kapitolách, s čísly zdrojů. To je hlavní předpoklad, aby se dal citovat.
- `/llms.txt` shrnuje web, všech 14 témat s hlavním číslem a garantem a všechny kapitoly plného znění.
- `/otazky` má `FAQPage`, témata `Article` s autorem a `VideoObject` s přepisem komentáře.
- `robots.txt` nikoho neblokuje.

### Zbývá

- **Osoby**: na `/kdo-je-kdo` doplnit ke každému členovi `Person` se `sameAs` (weby a sítě z `data/tym.json`).
- **Čísla jako data**: 14 hlavních čísel se zdrojem vystavit i strojově (například `/cisla.json` nebo `Dataset`).
- **Anglická verze** je jedna stránka. Pro dotazy v angličtině by pomohl aspoň překlad obsahu a předmluvy strategie.
- **Videa** jsou jen na webu. Na YouTube s přepisem by je asistenti i vyhledávání videí našli snáz.

## UX

### Opraveno

- Vzhled podle pirati.cz: bílá hlavička s logem strany, černé pásy s bílými nadpisy, žlutá jako jediný akcent.
  Fialová a barevné přechody jsou pryč.
- Postranní komentáře (bubliny) a citace garantů jsou pryč, úvod stránek je v jednom sloupci.
- Scény v příběhu mají popisek nahoře jako název grafu.
- Mapa krajů má skutečné hranice a názvy krajů přímo v mapě. Dřív to byla mřížka čtverců.
- Stránka tématu už nemá sbalené plné znění (několik tisíc slov v jednom bloku), vede na samostatnou stránku kapitoly.
- Texty: pryč jsou nadpisy typu „Tři čísla, která to vysvětlují“, nadtitulky nad nadpisy a věty, které popisují
  rozložení stránky.

### Zbývá

- **Lišta cookies** na telefonu překrývá spodní třetinu první obrazovky včetně tlačítek v úvodu. Stačil by užší
  pruh u spodního okraje.
- **Nabídka „Více“** má devět položek. Stojí za zvážení, jestli „Velký obraz“ a „Pilíře strategie“ nesloučit.
- **Stránka tématu** je na počítači dlouhá přes 13 000 px. Pomohla by lepicí navigace „Na této stránce“.
- **Názvy v mapě** na telefonu jsou malé (mapa se zmenší na šířku displeje). Kraj jde vybrat i ze seznamu nad mapou.
- **Obrázky komentářů** jsou převzaté grafiky PEER s fialovým pozadím, které se s novým vzhledem tluče.
- **Tři externí články** ve výpisu komentářů vedou na pirati.cz a nemají obrázek.
