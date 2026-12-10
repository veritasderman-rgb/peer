/* Texty ze stránek peer.pirati.cz (úvodní stránka a /hospodarska-strategie/), doslovně.
   Text stránky Hospodářská strategie se od předmluvy v PDF (content/predmluva.ts) v několika místech liší,
   proto je tu zvlášť a nepřepisuje se. */

export const peerStrategie = {
  nadpis: "Hospodářská strategie",
  oRade: {
    nadpis: "O Pirátské expertní ekonomické radě",
    text: "Pirátská expertní ekonomická rada je odborná poradní platforma České pirátské strany, která sdružuje ekonomy a specialisty z různých oblastí hospodářské politiky. Připravuje odborné podklady a doporučení pro tvorbu ekonomické politiky České republiky s cílem přispět k dlouhodobému úspěšnému rozvoji a modernizaci české ekonomiky.",
  },
  pilire: {
    nadpis: "Pilíře hospodářské strategie pro Českou republiku na léta 2026–2035",
    odstavce: [
      "Na ekonomiku naší země není v posledních dvaceti letech moc pěkný pohled. Hospodářský růst zpomalil, ekonomické dohánění západoevropských zemí se také nesmírně zpomalilo. Krize, které čas od času nevyhnutelně přijdou, na nás dopadají hůř než na jiné. Nejsme odolní a navíc nereagujeme dobře.",
      "Jsme možná jedinou evropskou zemí, kde se reálné mzdy až v letošním roce dostávají na předcovidovou úroveň. V důležitých ekonomických parametrech se díváme na záda i Polsku a třeseme se, aby nás nepředehnalo Rumunsko. Tuto situaci nemůžeme označit jinak než za ostudnou.",
      "Proč? Svět se mění a my ne. Ekonomická nastavení, která možná byla před čtvrt stoletím funkční, přestávají mít svou sílu, nové problémy jsou stále viditelnější. Vlády České republiky ale nemají odvahu ani schopnost výrazných, odvážných transformačních kroků.",
      "Naše země přitom má na víc. Máme vzdělané lidi, průmyslovou tradici a výhodnou polohu uprostřed Evropy. Prakticky kamkoli, kam se podíváme, fungujeme pod své možnosti a doslova si šlapeme po nevyužitém potenciálu.",
      "Naším cílem je to změnit: zrychlit ekonomický růst o 1 procentní bod ročně a udělat z Česka jedno z nejlepších míst pro život, práci a podnikání v Evropě.",
      "Tato strategie ukazuje jak.",
      "Naší ideovou vizí pro českou ekonomiku je férová tržní ekonomika. Tedy ekonomika postavená primárně na svobodném trhu – ovšem nikoli zdivočelém „devadesátkovém“ trhu, ale trhu kultivovaném jasnými, stabilními a vynutitelnými pravidly.",
      "Trhu, kde o úspěchu rozhoduje kvalita nápadu, poctivost a pracovitost, nikoli politické konexe nebo dominance oligarchů. Férová tržní ekonomika dává šanci každému využít svůj talent, podporuje zdravou konkurenci a tvoří udržitelné bohatství pro celou společnost.",
    ],
  },
  zeme: {
    nadpis: "Země, která má na víc",
    odstavce: [
      "Od klasických hospodářských plánů se lišíme v jednom zásadním ohledu: pracujeme s tím nejcennějším, co Česko má, se svými lidmi.",
      "České ženy mají vyšší vzdělání než muži, přesto vydělávají výrazně méně a narážejí na bariéry, které moderní ekonomika nemůže tolerovat. Půl milionu lidí v aktivním věku uvízlo v exekuční pasti. Celá společnost platí vysokou cenu za podprůměrný zdravotní stav populace. Zdravější lidé pracují déle, jsou produktivnější a déle se o sebe postarají bez závislosti na státu.",
      "Vedle lidského potenciálu cílíme na klasická hospodářská úzká hrdla: pomalou výstavbu, závislost na dovozu fosilních paliv, slabý inovační ekosystém a zaostávající digitalizaci státu.",
      "Důležitou roli v naší strategii hrají obce, které mají přímý vliv na výstavbu i podnikání ve svém území, ale systém rozpočtového určení daní je k rozvoji nemotivuje. To chceme zásadně změnit.",
      "Představujeme zde pilíře, tedy nejdůležitější stavební prvky hospodářské strategie pro příští dekádu. Jejich cílem je odblokovat překážky a využít naše schopnosti naplno.",
      "Pokud se touto cestou vydáme, může se Česká republika stát prosperující, spokojenou zemí a ekonomickým tygrem střední Evropy!",
    ],
  },
  obsah: {
    nadpis: "Naše hospodářská strategie obsahuje",
    /* slugy = stránky plného znění /strategie/<slug>; kapitolu 1.3 má web ve třech částech */
    pilire: [
      {
        cislo: 1,
        nazev: "Využití lidského potenciálu: bydlení, vzdělání, zdravotnictví",
        kapitoly: [
          { cislo: "1.1", nazev: "Bydlení tam, kde jsou příležitosti", slugy: ["bydleni"] },
          { cislo: "1.2", nazev: "Vzdělanost jako základ ekonomické prosperity", slugy: ["vzdelanost"] },
          { cislo: "1.3", nazev: "Lidský potenciál využitý naplno", slugy: ["prace", "zeny", "exekuce"] },
          { cislo: "1.4", nazev: "Zdraví a soběstačnost přinesou silnější ekonomiku", slugy: ["zdravi"] },
        ],
      },
      {
        cislo: 2,
        nazev: "Trh a kapitál",
        kapitoly: [
          { cislo: "2.1", nazev: "Oslabení oligarchie a férové dotace", slugy: ["oligarchie"] },
          { cislo: "2.2", nazev: "Přijetí eura", slugy: ["euro"] },
          { cislo: "2.3", nazev: "Český kapitál ležící, spící", slugy: ["kapital"] },
        ],
      },
      {
        cislo: 3,
        nazev: "Moderní energetika a průmysl",
        kapitoly: [
          { cislo: "3.1", nazev: "Od montovny k vlastnímu produktu", slugy: ["prumysl"] },
          { cislo: "3.2", nazev: "Energie pro budoucnost", slugy: ["energie"] },
          { cislo: "3.3", nazev: "Inovace jako motor silné ekonomiky", slugy: ["inovace"] },
        ],
      },
      {
        cislo: 4,
        nazev: "Stát, který není brzdou, ale motorem",
        kapitoly: [
          { cislo: "4.1", nazev: "Úspěšné regiony a efektivní samospráva", slugy: ["regiony"] },
          { cislo: "4.2", nazev: "Stát jako lídr", slugy: ["stat"] },
        ],
      },
    ],
    zaver: {
      nazev: "Závěr",
      kapitoly: [
        { cislo: "", nazev: "Hospodářská strategie Pirátů – evaluace klíčových opatření", slugy: ["evaluace"] },
        { cislo: "", nazev: "Souhrnný dopad do HDP a státního rozpočtu", slugy: ["evaluace"] },
      ],
    },
  },
};

/* Úvodní stránka peer.pirati.cz */
export const peerUvod = {
  jsmePeer: {
    nadpis: "Jsme PEER. Pirátská Expertní Ekonomická Rada",
    odstavce: [
      "Tým ekonomů, podnikatelů a dalších odborníků, kteří spojují zkušenosti z byznysu, veřejné správy i akademické sféry.",
      "Sdílíme znalosti, propojujeme různé pohledy na ekonomiku a společně hledáme řešení, která obstojí nejen na papíře, ale hlavně v reálném světě.",
      "Naším cílem je převést teoretickou ekonomickou expertizu v konkrétní kroky, které Česku pomohou znovu růst a lidem přinesou vyšší životní úroveň.",
    ],
  },
  ceskoMaNaVic: {
    nadpis: "Česko má na víc!",
    odstavce: [
      "Už dvě dekády Česká republika přešlapuje na místě. Vyrábíme jako elita – jsme 7. nejsložitější ekonomika světa – ale bohatneme jen průměrně. Jako Češi jsme pracovití a šikovní. To nám nelze upřít. Ale výsledky? Nikde.",
      "V PEER víme, že naše země, Česko, má na víc. Máme vzdělané a pracovité lidi. Silnou průmyslovou tradici. Skvělou polohu uprostřed Evropy. Přesto pořád fungujeme pod své možnosti a doslova si šlapeme po štěstí a nevyužitém potenciálu. Naším cílem je proto zrychlit ekonomický růst o 1 procentní bod ročně!",
    ],
  },
  coToPrinese: {
    nadpis: "Co to přinese?",
    odstavce: [
      "Kouzlo složeného úročení znamená, že na konci dekády bude mít naše ekonomika o bilion korun ročně vyšší výkon. To je v průměru 68 000 Kč ročně navíc v peněžence každého pracujícího občana. Jeden rok přinese navíc 80 miliard, druhý rok 161 miliard, třetí 242 miliard, čtvrtý 324 miliard víc oproti původnímu růstu a tak dále.",
      "A za to se dají postavit desítky nových škol, vytvořit přes sto tisíc míst ve školkách, financovat stovky kilometrů silnic, tisíce bytů nebo zásadně posílit a modernizovat naši obranu. Díky tomu můžeme postupně udělat z Česka jedno z nejlepších míst pro život, práci a podnikání v Evropě.",
    ],
  },
  jak: {
    nadpis: "Jak?",
    uvod: "Od klasických hospodářských plánů se naše vize liší v jednom zásadním ohledu – pracujeme s tím nejcennějším, co Česko má. S lidmi.",
    predPiliri: "Strategie PEER tak stojí na čtyřech základních pilířích:",
    /* čtvrtý pilíř je na PEER bez čísla */
    pilire: [
      {
        cislo: 1,
        nazev: "1. Lidský potenciál",
        text: "Česko musí přestat stavět svou budoucnost na levné práci a začít vydělávat na nápadech, technologiích a schopných lidech. Bydlení musí být dostupné a tam, kde vznikají pracovní příležitosti.",
      },
      {
        cislo: 2,
        nazev: "2. Trh a kapitál",
        text: "Chceme férovou ekonomiku, kde mají malé i velké firmy stejnou šanci uspět, kde rozhodují nápady místo konexí. A kde je Česko připravené na vstup do eurozóny.",
      },
      {
        cislo: 3,
        nazev: "3. Energetika a moderní průmysl",
        text: "Zajistíme stabilní, čistou a dostupnou energii, která dá českým domácnostem jistotu a firmám sílu investovat do moderního průmyslu, výzkumu a inovací. Podpoříme vznik vlastních produktů a značek. Stát půjde příkladem a stane se „prvním zákazníkem“ pro inovativní řešení českých startupů.",
      },
      {
        cislo: 4,
        nazev: "Stát, který není brzdou, ale motorem",
        text: "Stát přestane lidem házet klacky pod nohy a začne jim pomáhat tvořit, stavět a podnikat. Upravíme systém tak, aby se obcím výstavba a podpora podnikání konečně vyplácely. To znamená méně byrokracie, jasná pravidla a úřady, které věci řeší rychle.",
      },
    ],
    zaPiliri: "Právě to jsou čtyři základní pilíře naší komplexní Hospodářské strategie",
  },
  mameNaTo: {
    nadpis: "Česká republika má na to být prosperující, spokojenou zemí a ekonomickým tygrem střední Evropy. Máme na to!",
    odstavce: [
      "Máme na to, abychom byli vyhledávaným centrem kreativního a inovativního byznysu.",
      "Máme na to, abychom byli důležitým evropským hráčem, o kterém ostatní mluví a chtějí ho následovat.",
      "Máme na to, abychom vytvořili spravedlivé prostředí, kde rostou dobré nápady – ať už v soukromé nebo státní sféře.",
      "Máme na to, abychom byli zemí, kde se vyplatí být pracovitý, kreativní a odvážný.",
      "Máme na to. ČESKO MÁ NA VÍC! Ale samo se to nestane. Musíme přestat přešlapovat na místě, přestat chránit staré pořádky a začít konečně dělat politiku, která vytváří podmínky pro růst. Teď.",
      "A proto tu je PEER. Pirátská Expertní Ekonomická Rada.",
    ],
  },
  experti: {
    nadpis: "Naši Experti",
    polozky: [
      "doc. Mgr. Libor Dušek, Ph.D., ekonom a akademik, garant témat dostupného bydlení a moderní infrastruktury",
      "Ing. Jiří Hlavenka, úspěšný podnikatel a investor zaštiťující okruhy digitálního státu, AI a efektivních institucí,",
      "Ing. Tereza Nislerová, M.A., MIM, ekonomka a kandidátka na primátorku Prahy, jejímiž oblastmi expertízy jsou evropská integrace & euro",
      "Mgr. Zuzana Freitas Lopesová, odbornice na mobilizaci trhu práce a rovné šance",
      "Mgr. Jan Kříž, expert na oblast vzdělávání pro budoucnost a silné regiony",
      "Václav Vislous, MSc., odborník na moderní průmysl a bezpečnou energetiku",
      "doc. Ing. Milan Damborský, Ph.D., garant kapitol o spravedlivém trhu, chytrých daních a udržitelných financích",
      "Bc. Josef Pavlovic, ekonom a manažer, bývalý náměstek ministra zdravotnictví, odpovídající za sekce zdravý národ a udržitelné důchody",
    ],
  },
};

/* Patička peer.pirati.cz */
export const peerPaticka = {
  provozovatel: "Zadavatel | zpracovatel: Česká pirátská strana",
  adresa: "Česká pirátská strana, Na Moráni 360/3, 128 00 Praha 2, IČO 71339698.",
  kontaktUrl: "https://www.pirati.cz/kontakt/",
  licenceUrl: "https://wiki.pirati.cz/rules/prah#licence",
  rejstrikUrl: "https://mv.gov.cz/seznam-politickych-stran?Nazev=%C4%8Cesk%C3%A1+pir%C3%A1tsk%C3%A1+strana&Stavy=1",
  osobniUdajeUrl: "https://www.pirati.cz/ochrana-osobnich-udaju/",
};
