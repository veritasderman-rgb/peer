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
- Témata mají `Article` s autorem a `VideoObject` s přepisem komentáře.
- `robots.txt` nikoho neblokuje.

### Zbývá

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

## Druhý audit (14. 12. 2026)

Audit hotového webu v prohlížeči: všech 50 adres ze sitemapy, úvodka a `/bydleni` na šířce 1440 a 375 px.
Každý nález byl před opravou ověřen skriptem nad produkčním buildem.

### Opraveno: SEO a GEO

- **Přesměrování z testovací adresy.** `next.config.ts` přesměruje `peer-seven-alpha.vercel.app` kódem 301 na adresu
  webu, jakmile je jiná (proměnná `NEXT_PUBLIC_SITE_URL`, nebo produkční doména projektu ve Vercelu). Do té doby nedělá nic.
- **`/en` má `<html lang="en">`.** Web má dva kořenové layouty, `app/(cs)` a `app/(en)`, se společnou kostrou
  `components/Kostra.tsx`. Adresy se nezměnily. Hlavička a patička mají na `/en` `lang="cs"`.
- **hreflang** (`cs`, `en`, `x-default`) je na české úvodce i na `/en`.
- **Data u článků.** `Article` u 14 témat má `datePublished` a `dateModified`, `Chapter` a `Report` plného znění
  `dateModified`. Data jsou z historie gitu v `data/datumy.json` (`npm run datumy`), sitemapa je používá jako `lastmod`.
- **og:url** chybělo na 8 stránkách, **og:image** na 2 a **og:site_name** na 42 (stránka s vlastním `openGraph`
  přepíše celý objekt z layoutu). Stránky teď skládají `openGraph` přes `og()` v `lib/meta.ts`.
- **Drobnosti:** odkaz na `llms.txt` v hlavičce stránky, AI roboti jmenovitě v `robots.txt`, `theme-color`,
  `apple-touch-icon`, nový `/llms-full.txt` s plným zněním, úvodka v sitemapě bez lomítka jako canonical,
  nadpisy sloupců v patičce už nejsou `<h2>`.

### Opraveno: UI

- **Čísla ve videu a v grafu na `/bydleni`** (+246 % a +188 %) jsou obě ze studie, jde o jiné ukazatele. Pod grafy je
  poznámka, co který měří. U ostatních 13 témat čísla z obrazu videa sedí s daty stránky (u eura a zdraví jen zaokrouhlení).
- **Plochy pro prst:** odkazy v patičce a pod videem mají na telefonu výšku 44 px.
- **Úvod:** jedno hlavní a jedno vedlejší tlačítko, „Začni bydlením“ a „Kdo je kdo“ jako textové odkazy.
- **Hlavička na telefonu** je na jednom řádku (logo, název, Menu vpravo), 57 px místo necelých 100.
- **Stránka tématu:** lišta „Na této stránce“ se lepí pod hlavičku a má odkaz Nahoru. Slovník na telefonu ukáže první
  tři pojmy a zbytek po kliknutí.
- **Bílý pás** nad patičkou na úvodce je pryč.
- **Velikost textu:** souvislý text v kartách a boxech má 16 px (`--s-text`), 14 px zůstalo popiskům a zdrojům.
- **Karty „Co si o tom myslíme“** mají přes obrázek štítky s tématy článku.
- Nadtitulek úvodu se nezalomí před „· PEER“, čísla v mřížce témat lícují.

### Záměrně beze změny

- **„Všechna práva vyhlazena“** v patičce není překlep ani „vyhrazena“: je to pirátská slovní hříčka, stejná věta je
  v patičce pirati.cz. S licencí CC-BY-SA se nevylučuje.
- **Žlutá `#fec934`** je Pirati Yellow podle styleguide.pirati.cz. Audit uváděl `#FEC900` z grafického manuálu; pro web
  platí styleguide. Červená `#cc0b4d` je tmavší odstín Red 600 (`#d60d53`) ze styleguide kvůli kontrastu textu.
- **Tři rodiny písma** (Bebas Neue, Roboto, Roboto Condensed) předepisuje styleguide.
- **Tmavý režim** web nemá, je to záměr.

### Zbývá

- **Finální doména.** Potvrdit `peer.pirati.cz`, přidat ji k projektu ve Vercelu (nebo nastavit `NEXT_PUBLIC_SITE_URL`).
  Canonical, sitemapa, `llms.txt` i JSON-LD se přepnou samy.
- **Po spuštění:** Search Console a Bing Webmaster Tools, Rich Results Test, Facebook Sharing Debugger.
- **Neověřeno:** tablet, ovládání jen klávesnicí, čtečka obrazovky.
- **Next.js 16.4.2** hlásí při buildu známou bezpečnostní chybu a doporučuje aktualizaci.
