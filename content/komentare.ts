/* Rubrika „Co si o tom myslíme“: komentáře expertů PEER k aktuálnímu dění, doslovně převzaté z peer.pirati.cz
   (adresy /co-si-o-tom-myslime/<slug> zůstávají stejné). Texty se neupravují; pořadí = od nejnovějšího. */
import type { Blok } from "@/lib/topics";

/* Citát experta: řádek se jménem a rolí, pod ním jeho slova (i ve více odstavcích). */
export type KomentarBlok =
  | Extract<Blok, { typ: "h3" | "p" | "ul" }>
  | { typ: "citat"; kdo: string; odstavce: string[] };

export type Komentar = {
  slug: string;
  titulek: string;
  /* datum a čas zveřejnění (ISO 8601, pražský čas) */
  datum: string;
  perex: string;
  obrazek: { src: string; sirka: number; vyska: number; alt: string };
  bloky: KomentarBlok[];
};

/* Články ze stejné rubriky, které vyšly jinde (pirati.cz): ve výpisu jsou jako odkaz ven. */
export type ExterniClanek = { url: string; titulek: string; datum: string; perex: string };

export const komentare: Komentar[] = [
  {
    "slug": "hypoteky-dukovany-a-skrty-ve-vede",
    "titulek": "Dražší hypotéky kvůli státním dluhům, zpoždění a mlžení kolem Dukovan a nesmyslné škrty ve špičkové vědě",
    "datum": "2026-11-08T11:32:00+01:00",
    "perex": "Podívejte se na další díl naší pravidelné rubriky „Co si o tom myslíme“, kde experti hodnotí aktuální kroky vlády.",
    "obrazek": {
      "src": "/foto/peer/co-si-o-tom-myslime-1.webp",
      "sirka": 1400,
      "vyska": 900,
      "alt": "Grafika rubriky s logem PEER: portréty tří mužů na tmavém pozadí, dva z nich mají brýle."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Zdražené hypotéky a úvěry: Účet za vládní dluhy"
      },
      {
        "typ": "p",
        "text": "Česká národní banka zvýšila základní úrokovou sazbu na 4 %, což znamená dražší úvěry pro firmy i hypotéky pro rodiny. Proč k tomu došlo? Podle našich expertů za to může i neschopnost vlády krotit rekordní schodky, na které ČNB musí reagovat."
      },
      {
        "typ": "citat",
        "kdo": "Jiří Hlavenka, investor a podnikatel:",
        "odstavce": [
          "„ČNB zvýšila sazbu na dvouletý rekord. Za toto zdražení života všem je potřeba ‚poděkovat‘ i vládě. Jak řekl sám guvernér, jedním z důvodů je neschopnost krotit rozpočtové schodky. Pokud vláda bezuzdně napouští stovky miliard do ekonomiky na dluh, je logickým úkolem ČNB toto zase krotit. Takže, pane Babiši, “děkujeme”."
        ]
      },
      {
        "typ": "citat",
        "kdo": "Milan Damborský, makroekonom:",
        "odstavce": [
          "„Za deficit státní rozpočtu plánovaný na rok 2027 platíme už nyní. Jedním z důvodů, proč ČNB přistoupila ke zvýšení úrokové míry, je zvýšená dynamika úvěrů a dluhové financování zvýšených veřejných výdajů přispívají k růstu množství peněz v ekonomice. Zvýšení úrokové sazby není jen důsledek aktuálního hospodaření státu, ale také výhledu na příštích 12 až 18 měsíců. Za budoucí vládní sekeru tak začínáme platit už nyní nižšími soukromými investicemi, zpomalením ekonomického růstu a v té souvislosti také nižším daňovým výnosem.”"
        ]
      },
      {
        "typ": "h3",
        "text": "Miliardové riziko jménem Dukovany"
      },
      {
        "typ": "p",
        "text": "Korejská KHNP ukončila jednání se stavebními firmami ohledně nových bloků v Dukovanech, protože se nepohodli, kdo ponese riziko za prodražení stavby. Souhlas z Bruselu se navíc posouvá a Komise pochybuje, zda není česká státní podpora příliš štědrá."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, ekonom a expert na energetiku:",
        "odstavce": [
          "„Tenhle film už Evropa viděla v Británii, Francii i Finsku. Termíny se odkládaly, ceny rostly a vlády mlžily. Korejci se teď s dodavateli přetahují o to, kdo má držet černého Petra za riziko prodražení stavby. Každý rok zpoždění přitom nakonec zaplatíme my všichni. Vláda by měla aspoň jasně říct, jaký úrok jí elektrárna z těch stovek miliard půjčky jednou zaplatí.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Škrty, které dusí budoucnost české vědy"
      },
      {
        "typ": "p",
        "text": "V návrhu rozpočtu chybí peníze na prestižní granty ERC CZ. Ty přitom pomáhají českým vědcům dosáhnout na evropské financování a vytvářejí prostředí pro návrat špičkových mozků ze zahraničí do Česka."
      },
      {
        "typ": "citat",
        "kdo": "Jan Kříž, odborník na školství:",
        "odstavce": [
          "„To, že vláda i při tak obrovském celkovém deficitu chce škrtat zrovna v tomto programu, je naprosto nepochopitelné. Tyto granty k nám pomáhají stahovat špičkové vědce a přinášejí dodatečné peníze a prestiž z Evropy. Bez podpory špičkové vědy se česká ekonomika nikdy neposune k modelu s vyšší přidanou hodnotou, který jediný nám zajistí prosperitu. Stále je ale naděje, že při projednávání rozpočtu se peníze ještě najdou. Držme si palce.“"
        ]
      }
    ]
  },
  {
    "slug": "vlada-vytahuje-cenove-stropy",
    "titulek": "Vláda vytahuje cenové stropy",
    "datum": "2026-11-01T14:56:00+01:00",
    "perex": "Útoky na nezávislá média, hrozba skokového zdražení energií a vláda, která místo hledání řešení raději vytahuje cenové stropy. Podívejte se na další díl naší rubriky „Co si o tom myslíme“, kde experti hodnotí aktuální dění.",
    "obrazek": {
      "src": "/foto/peer/co-si-o-tom-myslime-1.webp",
      "sirka": 1400,
      "vyska": 900,
      "alt": "Grafika rubriky s logem PEER: portréty tří mužů na tmavém pozadí, dva z nich mají brýle."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Nezávislá média jako pilíř vzdělanosti"
      },
      {
        "typ": "p",
        "text": "Zatímco vláda se zabývá zásahy do veřejnoprávních médií, zapomíná na jejich klíčovou roli. Ta totiž nespočívá jen ve zpravodajství, ale také ve vzdělávání společnosti, udržování informační soudržnosti a podpoře inovací."
      },
      {
        "typ": "citat",
        "kdo": "Jan Kříž, odborník na školství:",
        "odstavce": [
          "„Nezávislá a dostatečně financovaná veřejnoprávní média jsou pro naši prosperitu zásadní. Projekty podporující vzdělávání pomáhají udržovat informační soudržnost společnosti a šířit nové znalosti. Na univerzitách velmi oceňujeme například dlouhodobou skvělou práci redakce vědy České televize, která je na špičkové evropské úrovni. Mnozí zahraniční vědci se dokonce podivují, jaký prostor k popularizaci vědy v Česku díky ní máme. Oslabovat tento pilíř znamená ohrozit náš inovační potenciál.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Prudké zdražení energií a chybějící systémový plán"
      },
      {
        "typ": "p",
        "text": "Ceny elektřiny a plynu na burzách skokově rostou a domácnostem hrozí nárůst plateb až o desítky tisíc korun ročně. Vláda ale místo přípravy cílených ochranných opatření pro ty nejzranitelnější ignoruje nutnost transformace energetiky."
      },
      {
        "typ": "citat",
        "kdo": "Jiří Hlavenka, investor a podnikatel:",
        "odstavce": [
          "„Cena elektřiny a plynu prudce roste, roční kontrakt na burze je na dvojnásobku z léta. Uklidnění na Blízkém východě je nepravděpodobné, takže účty domácností mohou stoupnout až o polovinu. Má vláda pro lidi nějaký koncepční plán? Nikoli. Je nutné situaci okamžitě analyzovat a připravit adresnou finanční pomoc pro chudší rodiny, které si takový skok nemohou dovolit. Dlouhodobě pak musíme snížit závislost na dováženém plynu. Urychlené budování obnovitelných zdrojů, zejména větrných elektráren, by omezilo počet hodin, kdy o drahé elektřině rozhoduje právě plyn.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Cenové stropy jako plošná brzda místo volantu"
      },
      {
        "typ": "p",
        "text": "Vláda sice mluví o záchraně, ale místo koncepčních kroků se jí zalíbilo určovat ceny diktátem. Po palivech chce mít možnost plošně zastropovat i elektřinu, a to bez schválení Parlamentem. Tím ale neřeší příčiny a odrazuje investory."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, ekonom a expert na energetiku:",
        "odstavce": [
          "„Místo řešení příčin drahých energií vláda jen přesouvá účet na výrobce. Nejlépe to ukazuje plyn, který u nás cenu elektřiny často určuje. Jeho cena raketově roste, ale dlouhodobý kontrakt na LNG z USA dodnes nemá podpis. Místo strategie pro nové zdroje a cílené pomoci lidem hledá ministr spásu v úředním diktování cen. Jenže cenový strop má být nouzová brzda, ne volant. Česko potřebuje přilákat do energetiky nový kapitál na výstavbu zdrojů. Kdo ale vsadí miliardy na projekt s návratností v desítkách let, když mu vláda může zisky seškrtat jedním usnesením? Diktováním cen shora dostupnou elektřinu dlouhodobě nevyrobíme.“"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a doporučeních najdete v naší hospodářské strategii a energetickém manifestu. Souhlasíte s našimi experty? Které z těchto tří témat teď pálí vás osobně nejvíc? Dejte nám vědět"
      }
    ]
  },
  {
    "slug": "nebezpecne-hry-o-miliardy-z-verejnych-rozpoctu",
    "titulek": "Nebezpečné hry o miliardy z veřejných rozpočtů",
    "datum": "2026-10-25T10:13:00+01:00",
    "perex": "Zatímco veřejným prostorem hýbe nestandardní jednání o rušení poplatků, zároveň se rozehrávají nebezpečné hry o miliardy z veřejných rozpočtů. Ať už jde o snahu velkého byznysu ovládnout zdravotní pojišťovny, nebo o nekonečný dotační střet zájmů Andreje Babiše.",
    "obrazek": {
      "src": "/foto/peer/co-si-o-tom-myslime-2.webp",
      "sirka": 1400,
      "vyska": 900,
      "alt": "Grafika rubriky s logem PEER: portréty dvou mužů na tmavém pozadí, jeden v černém roláku, druhý v modrém saku."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Skrytá privatizace zdravotnictví na obzoru?"
      },
      {
        "typ": "p",
        "text": "Do připomínkového řízení se dostala novela zákona o veřejném zdravotním pojištění (č. 48), která mění pravidla hry. Nově by správní rady zdravotních pojišťoven měly mít vždy 9 členů, a hned 3 z nich by volili zaměstnavatelé čistě podle toho, kolik peněz do dané pojišťovny přinášejí. Zní to nenápadně, ale ďábel se skrývá v detailu."
      },
      {
        "typ": "citat",
        "kdo": "Josef Pavlovic, expert na zdravotní politiku a důchody:",
        "odstavce": [
          "„Je to obrovské riziko. Největší firmy se mohou snadno domluvit na několika kandidátech a dosadit si do rad pojišťoven vlastní lidi. Ti tam pak nebudou hájit zájmy pacientů, ale byznysové zájmy svých korporací - ať už jde o lukrativní smlouvy, výběrová řízení nebo toky peněz. Tohle vnímáme jako velmi nebezpečný první krok k privatizaci zdravotnictví skrze vliv soukromého kapitálu na veřejné rozpočty. Náš cíl je jasný: nedovolit, aby o miliardách ve zdravotnictví rozhodovaly velké firmy. Peníze z pojištění musí jít primárně do lepší a dostupnější péče pro lidi, nikoliv na účty spřátelených holdingů.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Dotační král Babiš a jeho střet zájmů"
      },
      {
        "typ": "p",
        "text": "Evropská unie nadále odmítá uvěřit, že se Andrej Babiš převedením svých firem do svěřenských fondů zbavil střetu zájmů. Ve hře jsou tak opět miliardy z evropských dotací, které bude v nejhorším případě muset doplácet český stát, na což doplatí především malí čeští zemědělci."
      },
      {
        "typ": "citat",
        "kdo": "Jiří Hlavenka, investor a podnikatel:",
        "odstavce": [
          "„Tento příběh nikdy neskončí - logicky, neboť dokud Andrej Babiš má nějakou míru kontroly či vlastnictví u svých firem a současně je ve vysoké státní funkci, střet zájmů ani zmizet nemůže. A je jedno, do kolika mezičlánků Babiš ‚zabalí‘ svoje firmy, nikdy tím nezakryje to, že je koncovým beneficientem a že si pro ně může snadno zabezpečovat prospěch. Evropská unie správně chápe jeho svěřenské fondy jen jako další z právních kliček. Jak dlouho budeme ještě jako republika sledovat tuto ostudnou hru?“"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a doporučeních najdete na našem webu a v naší hospodářské strategii. Souhlasíte s našimi experty? Které z těchto témat teď pálí vás osobně nejvíc?"
      }
    ]
  },
  {
    "slug": "dan-ktera-minula-cil",
    "titulek": "Daň, která minula cíl, tichá podpora švarcsystému a účty za elektřinu, ze kterých mrazí.",
    "datum": "2026-10-18T10:13:00+02:00",
    "perex": "Podívejte se na další díl naší rubriky „Co si o tom myslíme“, kde experti hodnotí aktuální přešlapy vlády.",
    "obrazek": {
      "src": "/foto/peer/co-si-o-tom-myslime-3.webp",
      "sirka": 1400,
      "vyska": 900,
      "alt": "Grafika rubriky s logem PEER: portréty ženy s dlouhými světlými vlasy a muže ve vínovém tričku na tmavém pozadí."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Windfall tax: Uhlobaroni v klidu, vláda nahání ujetý vlak"
      },
      {
        "typ": "p",
        "text": "Vláda slibovala, že ti, kdo na energetické krizi extrémně vydělali, se podělí s těmi, kteří ji platí. Zní to fér, že? Jenže než ministři stihli zacílit daň na ropné rafinerie, trh se otočil a díky drahé dopravě i surové ropě se výdělky evropských rafinerií prakticky vypařily."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, ekonom a expert na energetiku:",
        "odstavce": [
          "„Vláda nahání vlak, který už dávno ujel a ti, kteří na krizi skutečně vydělávají, se jí smějí za zády. Zatímco rodiny platí za proud násobně víc než loni, majitelé uhelných elektráren mají nečekané žně. Nemuseli pro to ani hnout prstem. Je zarážející, že zrovna tyto zisky nechávají vládu chladnou. Pokud má platit, že kdo z krize těží bez vlastní zásluhy, měl by přispět lidem, kteří to celé platí, pak to musí platit pro každého - ať už zpracovává ropu, nebo pálí uhlí.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Vláda potichu posiluje švarcsystém"
      },
      {
        "typ": "p",
        "text": "Ministerstvo chystá změnu, která jde přesně opačným směrem, než by měla. Místo omezení švarcsystému, který státní kasu stojí miliardy, ho vláda usnadňuje. Změna definice “závislé práce“ jde na ruku velkým korporacím a bere lidem ochranu."
      },
      {
        "typ": "citat",
        "kdo": "Zuzana Freitas Lopesová, expertka na sociální politiku:",
        "odstavce": [
          "„Cílem směrnice EU bylo švarcsystém omezit, naše vláda ho ale novou definicí naopak legalizuje. Kritizované kličky přitom škrtlo už i Slovensko. Analytici z PAQ Research spočítali, že úprava legalizuje činnost více než 50 tisíc lidí. Výsledek? Státní rozpočet přijde na odvodech odhadem o 6,6 miliardy korun. Hrozí navíc dominový efekt – další zaměstnanci se ocitnou pod tlakem, aby přešli ‘na fakturu‘, čímž přijdou o veškerou ochranu zákoníku práce. Nabízí se tak palčivá otázka: Čí zájmy tu vláda vlastně hájí?“"
        ]
      },
      {
        "typ": "h3",
        "text": "Energetické déjà vu: Proč je v Německu levněji?"
      },
      {
        "typ": "p",
        "text": "Představte si pekaře, který ve čtyři ráno roztápí pece a s hrůzou myslí na další účet. Všude slyší, že za drahou elektřinu může burza v Lipsku a že nás Němci vysávají. Skutečnost je ale jinde."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, ekonom a expert na energetiku:",
        "odstavce": [
          "„Němci nejsou tak fikaní, že by nám kradli levný proud. Jen v posledních letech masivně staví nové obnovitelné zdroje, zatímco my přešlapujeme na místě. Když už u nás stát vypíše aukci na podporu větrníků, udělá to tak amatérsky, že se přihlásí jen ti, co už mají skoro postaveno, a bez konkurence si zkrátka řeknou o maximum. Dokud nezačneme řešit skutečné příčiny drahé elektřiny u nás, budou se nůžky mezi českými a německými cenami jen dál rozevírat.“"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a doporučeních najdete v naší Hospodářské strategii a Manifestu energetické bezpečnosti. Souhlasíte s našimi experty? Který z těchto tří vládních kroků vás osobně štve nejvíc? Dejte nám vědět do komentářů."
      }
    ]
  },
  {
    "slug": "sance-na-vzdelavani-cesko-jako-ropna-velmoc",
    "titulek": "Připraví vláda silné ročníky o šanci na vzdělání a stane se Česko ropnou velmocí?",
    "datum": "2026-10-12T10:13:00+02:00",
    "perex": "Podívejte se na čerstvé zhodnocení aktuálních kroků vlády přímo od našich expertů v rubrice „Co si o tom myslíme“.",
    "obrazek": {
      "src": "/foto/peer/dsc-1626.webp",
      "sirka": 1600,
      "vyska": 1067,
      "alt": "Tři muži stojí v kavárně a baví se, dva z nich drží výtisk Hospodářské strategie."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Česko jako těžařská velmoc?"
      },
      {
        "typ": "p",
        "text": "Premiér tento týden prohlásil, že bychom měli těžit ropu a plyn a být soběstační. Přitom skutečně soběstačnými se staneme díky rozvoji jádra a obnovitelných zdrojů, nikoli návratem k fosilní minulosti."
      },
      {
        "typ": "citat",
        "kdo": "Jiří Hlavenka, investor a podnikatel:",
        "odstavce": [
          "„Soudím, že předseda vlády trpí bludem, že jsme Saudská Arábie či Rusko s nekonečnými ložisky ropy a plynu. Ve skutečnosti máme zásoby velmi malé a technicky navíc téměř nevytěžitelné. Těžba zabezpečuje asi 1% naší spotřeby a dramaticky zvýšit nejde. Nedávno objevené “obří” nové ložisko u Kyjova by pokrylo naši spotřebu ropy na tři týdny. Neznalost zásadních energetických faktů je u předsedy vlády ČR skutečně zarážející. Co všechno dalšího ten pán ještě neví?”"
        ]
      },
      {
        "typ": "h3",
        "text": "Další ztracená generace?"
      },
      {
        "typ": "p",
        "text": "Zveřejněný návrh státního rozpočtu i přes obří schodek neobsahuje dost financí pro vysoké školy, na které ale nyní míří nejpočetnější populační ročníky posledních dekád."
      },
      {
        "typ": "citat",
        "kdo": "Jan Kříž, odborník na školství",
        "odstavce": [
          "„Česká ekonomika k prosperitě potřebuje více vysokoškoláků. To vidíme v úspěšných, bohatých zemích. V těchto letech máme vzhledem k demografii na dlouho poslední okno příležitosti zvýšit absolutní počet nových vysokoškolských absolventů, protože se na univerzity dostávají nejsilnější ročníky od začátku 90. let. Tato kohorta to měla těžké od školek po střední školy. A teď to vypadá, že český stát ku škodě maturantům i ekonomice nezvládne tuhle příležitost využít ani v cílové rovince. Jak říkají rektoři - pokud vysoké školy nedostanou více peněz, šance na přijetí na vysokou školu budou klesat a s tím se bude rozplývat i šance na vyšší ekonomický růst pramenící ze vzdělané společnosti.”"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a doporučeních najdete v naší hospodářské strategii. Souhlasíte s našimi experty?"
      }
    ]
  },
  {
    "slug": "vystavba-bytu-trh-prace-zasoby-plynu",
    "titulek": "Jak odblokovat výstavbu bytů, proč vláda podkopává trh práce a máme před zimou opravdu dost plynu?",
    "datum": "2026-10-04T10:13:00+02:00",
    "perex": "Jak odblokovat výstavbu bytů, proč vláda podkopává trh práce a máme před zimou opravdu dost plynu? Podívejte se na čerstvé zhodnocení přímo od expertů.",
    "obrazek": {
      "src": "/foto/peer/dsc-2331.webp",
      "sirka": 1600,
      "vyska": 1067,
      "alt": "Muž v šedém saku s výtiskem Hospodářské strategie v ruce mluví a gestikuluje na panelové debatě, za ním sedí další dva řečníci před stěnou s logy Institutu π."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Pirátský návrh na peníze obcím"
      },
      {
        "typ": "p",
        "text": "Piráti přišli s jasným návrhem na podporu bytové výstavby a odblokování averze řady obcí vůči novým bytům. Bytová výstavba dnes obcím přináší hlavně náklady na novou infrastrukturu, ale žádné rychlé nové příjmy, kterými by mohly tyto výdaje pokrýt. To je jedna z příčin nedostatečné výstavby. Výsledek? Méně bytů, vyšší ceny."
      },
      {
        "typ": "citat",
        "kdo": "Libor Dušek, ekonom, Univerzita Karlova.",
        "odstavce": [
          "„Řešení je přímočaré: Obec dostane přímo do rozpočtu 3 000–5 000 Kč za metr čtvereční nové výstavby, podle velikosti obce. Kraje dostanou 500 Kč za m². Zdrojem peněz je DPH, kterou stát vybere z nové výstavby a už dnes přerozděluje obcím a krajům přes rozpočtové určení daní. Návrh zákona už Piráti předložili ve Sněmovně.",
          "Stovka nových bytů Praze tak přinese 30 milionů korun, menší obec získá za 10 bytů 1,8 milionu. Bez čekání na dotace radnice dostanou okamžité peníze na školy, chodníky či kanalizaci. Zavádíme standard běžný ve světě: obec, která rozvoj umožní, z něj musí také profitovat. Návrh nezvyšuje výdaje státního rozpočtu. Mění ale, za co obce peníze dostávají. Cílem není nasypat na problém více peněz, ale změnit motivace obcí.”"
        ]
      },
      {
        "typ": "h3",
        "text": "Snížení podpory v nezaměstnanosti"
      },
      {
        "typ": "p",
        "text": "Koncem srpna vláda překotně schválila úpravu podpory v nezaměstnanosti a podpory při rekvalifikaci. Ta snižuje výši podpory v prvních třech měsících z 80 na 65 % průměrného měsíčního čistého výdělku nebo vyměřovacího základu."
      },
      {
        "typ": "citat",
        "kdo": "Zuzana Freitas Lopesová, expertka na sociální politiku",
        "odstavce": [
          "„Nízká nezaměstnanost v ČR není výhra, náš trh práce je totiž zamrzlý. Lidé se bojí měnit zaměstnání a firmám chybí odborníci. Změnit to mělo nedávné zvýšení podpory v nezaměstnanosti v prvních 3 měsících. Cílem bylo dát lidem jistotu, aby se nebáli najít si lepší práci nebo se překvalifikovat, a následným postupným snižováním částky je motivovat k rychlému návratu na trh.",
          "Současný vládní plán na snížení podpory je ale podle odborníků krok zpět. Na kulatém stolu, který se tento týden konal ve sněmovně pod záštitou Olgy Richterové, se shodli, že jde o nepromyšlené rozhodnutí nepodložené daty. Naruší se tím rovnováha mezi ochranou zaměstnanců a flexibilitou firem. Vláda navíc argumentuje krátkodobou úsporou, ale ignoruje dlouhodobé příjmy státu z vyšších odvodů, které by lidé díky lepším mzdám v nové práci platili. Rozhodovat se má podle dat, ne pocitů. Doufáme, že vláda krok přehodnotí.”"
        ]
      },
      {
        "typ": "h3",
        "text": "Naplněnost plynových zásobníků před zimou"
      },
      {
        "typ": "p",
        "text": "České zásobníky plynu vstupují do topné sezony plné zhruba ze 77 %, o 17 procentních bodů méně než loni. Podle ministra průmyslu nedostatek nehrozí. Německo mezitím své státní firmě nařídilo plyn do zásobníků dokoupit."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, ekonom a expert na energetiku",
        "odstavce": [
          "„S českými zásobami plynu je to jako s chytrou horákyní. Nejsou malé, ale ani velké. Nejsou státní, ale ani soukromé. A jestli jsou bezpečné? Premiér varuje, že v zimě bude s plynem obrovský problém, jeho ministr uklidňuje, že nedostatek nehrozí. Plynu máme teoreticky dost, ale jen pokud nepřijde tuhá zima, nic se nestane s plynovodem z Německa a obchodníci plyn ze státních zásobníků neprodají za lepší cenu do ciziny. Domácnosti chrání zákon, pro firmy stát dlouhodobé kontrakty na LNG nezajistil. A proč nejsou zásobníky plnější? Plyn na zimu je dnes levnější než ten okamžitý, takže skladovat se nevyplatí. Trh krizové zásoby zkrátka nevyřeší. Němci to uznali a plyn cíleně dokupují, my spoléháme na počasí. Je to levnější. Stejně jako nemít pojištěný dům. Vyplácí se to přesně do chvíle, než začne hořet.”"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a řešeních najdete v naší hospodářské strategii. Souhlasíte s našimi experty?"
      }
    ]
  },
  {
    "slug": "statni-rozpocet-kosmeticke-upravy-schodku-a-skryty-dluh",
    "titulek": "Státní rozpočet. Kosmetické úpravy schodku a skrytý dluh",
    "datum": "2026-09-29T10:13:00+02:00",
    "perex": "Jak si vláda stojí při řešení státního rozpočtu a drahých pohonných hmot? Podívejte se na čerstvé zhodnocení přímo od expertů z naší Pirátské expertní ekonomické rady (PEER)",
    "obrazek": {
      "src": "/foto/peer/dsc-1960.webp",
      "sirka": 1600,
      "vyska": 1067,
      "alt": "Muž v modré košili s výtiskem Hospodářské strategie a žena v červených šatech se na sebe usmívají u stolu v kavárně."
    },
    "bloky": [
      {
        "typ": "p",
        "text": "Vláda představila upravený návrh státního rozpočtu, kde se schodek nepatrně snížil, ale reálně problémy stále neřeší. Zátěž se navíc přesouvá na ty nejzranitelnější, zatímco skutečné příjmové reformy, které by státu přinesly desítky miliard, chybí."
      },
      {
        "typ": "citat",
        "kdo": "Jiří Hlavenka, investor a podnikatel:",
        "odstavce": [
          "„Po zjevně velmi usilovné práci se vládě podařilo snížit schodek rozpočtu z 389 na 386 miliard a všichni jsou nadmíru spokojení. Jako obvykle na úkor těch nejzranitelnějších. Vláda navíc schovává další rozpočtové mínus o velikosti cca 150 miliard, další navýšení dluhu státu.",
          "Připomínám, že jen jediný z našich návrhů Hospodářské strategie by dokázal státu vrátit cca 50 miliard příjmů, a to každoročně: postačí, když urychleně oddlužíme třetinu lidí, kteří bezúčelně prodlévají v exekucích, kterou nikdy nejsou schopní splatit, a dostat je zpět do ekonomicky aktivního života, do ‚bílé‘ ekonomiky.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Pohonné hmoty. Zastropování marží lidem nepomůže"
      },
      {
        "typ": "p",
        "text": "Vláda reaguje na drahá paliva znovuzavedením stropu na marže čerpadlářů a snížením daně z nafty. Opatření sice nezpůsobí kolaps jako v Maďarsku, ale paradoxně mine ty, kteří pomoc potřebují nejvíce a už tak musí obracet každou korunu."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, analytik:",
        "odstavce": [
          "„Vláda od 1. října znovu stropuje marže čerpacích stanic a snížuje daň z nafty. Reagovat je správně a je dobře, že nesáhla po maďarském pevném stropu, po kterém zůstaly prázdné stojany. Jenže rodině s benzínovým autem, která už teď šetří a jezdí tankovat na nejlevnější pumpu ve městě, strop marží nepřinese ani korunu, protože taková pumpa prodává pod limitem už dnes. Stát tak podporuje hlavně ty, kteří cenu neřeší a tankují na drahých dálnicích.",
          "Místo plošného zlevňování každého litru dává větší smysl vrátit lidem napřímo peníze, které stát kvůli vyšším cenám vybere navíc na DPH. Přesně to navrhujeme už od jara v Manifestu energetické bezpečnosti.“"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a doporučeních najdete v naší hospodářské strategii a energetickém manifestu."
      },
      {
        "typ": "p",
        "text": "Souhlasíte s našimi experty? Které z těchto témat teď pálí vás osobně nejvíc?"
      }
    ]
  },
  {
    "slug": "co-rikaji-nasi-experti-z-peer-na-zpravy-poslednich-dni",
    "titulek": "Co říkají naši experti z PEER na zprávy posledních dní?",
    "datum": "2026-09-23T10:09:00+02:00",
    "perex": "Uplynulý týden přinesl hned několik zásadních témat, která se dotknou peněženek většiny z nás. Zeptali jsme se expertů z naší Pirátské expertní ekonomické rady (PEER), jak aktuální vývoj hodnotí. Tady je jejich pohled na věc.",
    "obrazek": {
      "src": "/foto/peer/dsc-2042.webp",
      "sirka": 1600,
      "vyska": 1067,
      "alt": "Skupina lidí stojí u řečnického pultu s logem Pirátů před stěnou s nápisem Pirátská expertní ekonomická rada, tři z nich drží výtisk Hospodářské strategie."
    },
    "bloky": [
      {
        "typ": "h3",
        "text": "Hypotéky. Proč jsou pořád tak drahé?"
      },
      {
        "typ": "p",
        "text": "Sen o vlastním bydlení se prodražuje a úrokové sazby hypoték zůstávají pro mnoho rodin neúnosně vysoko. Zatímco jinde v Evropě sazby klesají, u nás se drží nahoře a stále stoupají. Proč?"
      },
      {
        "typ": "citat",
        "kdo": "Jiří Hlavenka, investor a podnikatel:",
        "odstavce": [
          "„Vysoké úroky jsou přímým důsledkem nepřijetí eura a vysokého schodku státního rozpočtu. Tak trestají trhy vládu za její nezodpovědný přístup - účet ovšem zaplatí čeští občané ze svého, a bude je to stát mnoho miliard korun navíc.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Státní rozpočet. Sekera roste, ale do budoucnosti se neinvestuje"
      },
      {
        "typ": "p",
        "text": "Vláda řeší návrh rozpočtu na příští rok s rekordně obřím deficitem. Místo toho, aby si stát půjčoval na investice, které nás posunou vpřed, reálně škrtá v klíčových oblastech."
      },
      {
        "typ": "citat",
        "kdo": "Jan Kříž, analytik, expert na školství:",
        "odstavce": [
          "„Je nepřijatelné, že při tak obřím deficitu se výdaje na školství reálně propadají stále níž. Právě vzdělaní a podnikaví lidé mohou Česku přinést budoucí prosperitu. Pokud už musí být deficitní rozpočet, je důležité, za co ty vypůjčené peníze utratíme.“"
        ]
      },
      {
        "typ": "h3",
        "text": "Energie. Účet za roky ignorování modernizace"
      },
      {
        "typ": "p",
        "text": "Ceny energií a pohonných hmot dál silně dopadají na české domácnosti, obzvlášť na ty nízkopříjmové. Ceny pohonných hmot místy šplhají až na 52 Kč za litr. Ceny plynu rostou do závratných výšin."
      },
      {
        "typ": "citat",
        "kdo": "Václav Vislous, ekonom:",
        "odstavce": [
          "„Zdražení plynu je jako bouřka: nezastavíte ji. V březnu jsme proto vládě předložili plán, jak se na ni připravit, a ona místo toho zařízla území pro nové větrníky a soláry na desetinu. Teď vláda chce cenové stropy, které ale náklad na energie nesníží, jen změní to, kdo ten účet ve finále zaplatí.“"
        ]
      },
      {
        "typ": "p",
        "text": "Více o našich plánech a doporučeních najdete v naší hospodářské strategii a energetickém manifestu. Které z těchto tří témat teď pálí vás osobně nejvíc?"
      }
    ]
  }
];

export const externiClanky: ExterniClanek[] = [
  {
    "url": "https://www.pirati.cz/jak-pirati-pracuji/tento-rozpocet-opravdu-neni-pro-mlade-piratska-mlada-vlada-kritizuje-rozpocet-a-zada-investice-do-bydleni-a-vzdelani/",
    "titulek": "Tento rozpočet opravdu není pro mladé. Pirátská Mladá vláda kritizuje rozpočet a žádá investice do bydlení a vzdělání",
    "datum": "2026-09-21T18:37:00+02:00",
    "perex": "Vláda Andreje Babiše schválila návrh státního rozpočtu na rok 2027 se schodkem 386 miliard korun. Pirátská Mladá vláda kritizuje, že ani při druhém nejvyšším plánovaném deficitu v historii samostatného Česka, vláda dostatečně neinvestuje do oblastí, které zásadně ovlivní budoucnost mladé generace. Požadují především posílení dostupného bydlení a vysokých škol a dlouhodobější hospodářskou politiku."
  },
  {
    "url": "https://www.pirati.cz/jak-pirati-pracuji/pirati-predstavuji-novou-expertni-ekonomickou-radu-peer-prichazi-s-hospodarskou-strategii-a-s-planem-jak-z-ceska-udelat-v-ekonomice-evropskeho-tygra/",
    "titulek": "Piráti představují novou expertní ekonomickou radu PEER. Přichází s hospodářskou strategií a s plánem, jak z Česka udělat v ekonomice evropského tygra",
    "datum": "2026-09-02T12:13:00+02:00",
    "perex": "Piráti sestavili Pirátskou Expertní Ekonomickou Radu PEER – nový tým významných ekonomů, podnikatelů a dalších odborníků na ekonomickou a byznysovou problematiku, který bude dlouhodobým expertním zázemím Pirátské strany pro modernizaci české ekonomiky. Prvním krokem této rady je představení přelomové Hospodářské strategie pro roky 2026–2035. Tento komplexní dokument, vypracovaný špičkovými ekonomy, podnikateli a akademiky má ambiciózní cíl: vyvést Česko z pasti levné práce a zrychlit hospodářský růst o jeden procentní bod oproti současnému stavu. To by na konci dekády znamenalo o bilion korun vyšší výkon ekonomiky a v průměru 68 000 Kč ročně navíc v peněžence každého pracujícího Čecha."
  },
  {
    "url": "https://www.pirati.cz/jak-pirati-pracuji/cesko-ma-na-vic-pirati-predstavi-unikatni-piratskou-expertni-ekonomickou-radu-peer-a-novy-plan-jak-znovu-nastartovat-ceskou-ekonomiku/",
    "titulek": "Česko má na víc. Piráti představí unikátní Pirátskou expertní ekonomickou radu PEER a nový plán, jak znovu nastartovat českou ekonomiku",
    "datum": "2026-08-28T10:21:00+02:00",
    "perex": "Jak vymanit Česko z ekonomického přešlapování na místě a znovu z něj udělat jednu z nejúspěšnějších zemí Evropy? Piráti představí PEER – Pirátskou expertní ekonomickou radu – a spolu s ní i komplexní hospodářskou strategii, jejímž cílem je zrychlit růst české ekonomiky až o jeden procentní bod ročně a postupně zvýšit životní úroveň lidí."
  }
];
