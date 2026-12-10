import type { GrafSpec } from "@/components/Graf";

/* Data grafů a tabulek ze studie, klíč je název obrázku v public/strategie/grafy.
   Čísla jsou ta, která studie v grafu uvádí; kde je graf bez popisků hodnot, jsou odečtená z jeho kresby v PDF. */
export const grafy: Record<string, GrafSpec> = {
 "bydleni-1": {
  "panely": [
   {
    "typ": "cary",
    "osaX": "ctvrt",
    "min": 90,
    "max": 310,
    "serie": [
     {
      "nazev": "Realizované kupní ceny",
      "barva": "#1a1a1a",
      "body": [
       [2015.02, 100],
       [2015.31, 105],
       [2016.04, 110],
       [2016.27, 117],
       [2016.72, 125],
       [2017.18, 128],
       [2017.33, 129],
       [2017.76, 139],
       [2018.04, 146],
       [2018.3, 144],
       [2018.54, 148],
       [2019.04, 150],
       [2019.29, 159],
       [2019.54, 158],
       [2019.87, 168],
       [2020.27, 174],
       [2020.85, 196],
       [2021.02, 203],
       [2021.29, 209],
       [2021.56, 221],
       [2021.75, 228],
       [2022.5, 248],
       [2022.81, 243],
       [2023.18, 239],
       [2023.55, 233],
       [2023.75, 249],
       [2024.01, 259],
       [2024.32, 266],
       [2024.51, 272],
       [2024.74, 288]
      ]
     },
     {
      "nazev": "Nabídkové nájmy",
      "barva": "#8a4f9e",
      "body": [
       [2015.0, 111],
       [2015.27, 112],
       [2015.5, 120],
       [2015.76, 115],
       [2016.01, 120],
       [2016.26, 120],
       [2016.48, 122],
       [2016.75, 128],
       [2017.28, 132],
       [2017.51, 140],
       [2017.99, 145],
       [2018.27, 146],
       [2018.51, 151],
       [2018.97, 153],
       [2019.26, 160],
       [2019.53, 157],
       [2019.73, 159],
       [2019.99, 161],
       [2020.25, 152],
       [2020.51, 152],
       [2020.76, 150],
       [2020.96, 148],
       [2021.25, 148],
       [2021.49, 154],
       [2021.74, 155],
       [2021.98, 161],
       [2022.23, 167],
       [2022.49, 178],
       [2022.76, 180],
       [2022.97, 183],
       [2023.23, 183],
       [2023.49, 193],
       [2023.99, 196],
       [2024.21, 201],
       [2024.5, 207],
       [2024.73, 208]
      ]
     },
     {
      "nazev": "Průměrný čistý příjem domácnosti",
      "barva": "#238ecd",
      "body": [
       [2015.0, 103],
       [2015.75, 103],
       [2016.01, 108],
       [2016.76, 108],
       [2017.0, 113],
       [2017.75, 113],
       [2018.01, 119],
       [2018.77, 119],
       [2018.99, 128],
       [2019.77, 128],
       [2019.99, 137],
       [2020.76, 137],
       [2020.99, 144],
       [2021.76, 144],
       [2022.01, 158],
       [2022.76, 158],
       [2023.0, 170],
       [2023.75, 170],
       [2023.99, 182],
       [2024.75, 182]
      ]
     }
    ]
   }
  ],
  "zdroj": "ČSÚ",
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "bydleni-2": {
  "panely": [
   {
    "typ": "pruhy",
    "des": 1,
    "max": 10,
    "cara": {
     "v": 6.5,
     "n": "Cílový stav po stabilizaci trhu (6,5)"
    },
    "radky": [
     {
      "n": "Varšava",
      "v": [
       9.2
      ]
     },
     {
      "n": "Kodaň",
      "v": [
       7.3
      ]
     },
     {
      "n": "Vídeň",
      "v": [
       6.2
      ]
     },
     {
      "n": "Bratislava",
      "v": [
       4.8
      ]
     },
     {
      "n": "Praha",
      "v": [
       3.4
      ],
      "zvyrazni": true
     }
    ]
   }
  ],
  "pozn": "V Praze chybí dostatečné tempo výstavby, staví se 2,7× méně než ve Varšavě a téměř 2× méně než ve Vídni. Pro stabilizaci trhu by Praha potřebovala stavět aspoň 6,5 bytů na 1 000 obyvatel.",
  "zdroj": "Deloitte Property Index, ČSÚ, IPR Praha, Statistika Austria, GUS Polska"
 },
 "bydleni-3": {
  "panely": [
   {
    "typ": "sklad",
    "jednotka": "%",
    "max": 100,
    "serie": [
     {
      "nazev": "ostatní neobydlené byty, rodinné domy, chalupy (660 000)",
      "barva": "#a3a3a3"
     },
     {
      "nazev": "v bytových domech (200 000)",
      "barva": "#fec934"
     }
    ],
    "radky": [
     {
      "n": "860 000 neobydlených bytů v ČR",
      "v": [77, 23]
     }
    ]
   }
  ],
  "zdroj": "Analýza MM4 (2024); Sčítání lidu ČSÚ"
 },
 "bydleni-4": {
  "panely": [
   {
    "typ": "sklad",
    "jednotka": "%",
    "max": 50,
    "serie": [
     {
      "nazev": "obecní byty",
      "barva": "#fec934"
     },
     {
      "nazev": "nezisková družstva",
      "barva": "#a3a3a3"
     }
    ],
    "radky": [
     {
      "n": "Vídeň",
      "v": [25, 20]
     },
     {
      "n": "Praha",
      "v": [5, 0]
     }
    ]
   }
  ],
  "pozn": "Zatímco ve Vídni město určuje férovou cenu nájmu díky silnému fondu, u nás diktuje ceny pouze trh. Výsledek? Vídeňský průměrný nájem je v poměru k platům nižší než v Praze.",
  "zdroj": "Deloitte Property Index, ČSÚ, IPR Praha, Statistika Austria, GUS Polska"
 },
 "energie-1": {
  "panely": [
   {
    "typ": "sklad",
    "nadpis": "Energie celkem: −31 %. Spotřeba primární energie ČR (PJ)",
    "jednotka": "PJ",
    "max": 2000,
    "soucet": true,
    "serie": [
     {
      "nazev": "fosilní paliva",
      "barva": "#5c5c5c"
     },
     {
      "nazev": "bezemisní zdroje",
      "barva": "#a3a3a3"
     }
    ],
    "radky": [
     {
      "n": "2025",
      "v": [1071, 631]
     },
     {
      "n": "2030",
      "v": [852, 640]
     },
     {
      "n": "2035",
      "v": [651, 660]
     },
     {
      "n": "2040",
      "v": [481, 690]
     }
    ]
   },
   {
    "typ": "cary",
    "nadpis": "Elektřina: +40 až +55 %. Čistá spotřeba elektřiny (TWh), rozpětí scénářů ČEPS",
    "jednotka": "TWh",
    "osaX": "rok",
    "min": 0,
    "max": 100,
    "serie": [
     {
      "nazev": "horní hranice scénářů",
      "barva": "#1a1a1a",
      "body": [
       [2025, 59],
       [2030, 74],
       [2035, 82],
       [2040, 92]
      ]
     },
     {
      "nazev": "dolní hranice scénářů",
      "barva": "#8a4f9e",
      "body": [
       [2025, 59],
       [2030, 69],
       [2035, 75],
       [2040, 81]
      ]
     }
    ]
   }
  ],
  "pozn": "Spotřeba primární energie ČR: ilustrativní trajektorie dle NKEP/SEK. Čistá spotřeba elektřiny dle scénářů ČEPS. Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "energie-2": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Nový solární výkon (GW za rok)",
    "jednotka": "GW",
    "des": 2,
    "max": 1.75,
    "cara": {
     "v": 1.2,
     "n": "Potřebné tempo pro cíl 2030: ~1,2 GW/rok"
    },
    "radky": [
     {
      "n": "ČR 2023",
      "v": [
       0.97
      ]
     },
     {
      "n": "ČR 2024",
      "v": [
       1.04
      ]
     },
     {
      "n": "ČR 2025",
      "v": [
       0.7
      ],
      "zvyrazni": true
     },
     {
      "n": "Maďarsko ø 2023–25",
      "v": [
       1.6
      ]
     }
    ]
   }
  ],
  "zdroj": "Solární asociace / pv-magazine (přírůstky ČR), Ember a MAVIR (Maďarsko), NKEP (cíl 10,1 GW do 2030)"
 },
 "euro-1": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Export zboží mířícího do eurozóny (podíl na celkovém exportu v %)",
    "jednotka": "%",
    "des": 0,
    "max": 100,
    "radky": [
     {
      "n": "Česko",
      "v": [
       61
      ],
      "zvyrazni": true
     },
     {
      "n": "Rakousko",
      "v": [
       50
      ]
     },
     {
      "n": "Řecko",
      "v": [
       44
      ]
     },
     {
      "n": "Slovensko",
      "v": [
       43
      ]
     },
     {
      "n": "Dánsko",
      "v": [
       39
      ]
     }
    ]
   }
  ],
  "zdroj": "Harvard Atlas of Economic Complexity"
 },
 "euro-2": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "",
     "Česko (4,94 %)",
     "Slovensko (3,69 %)"
    ],
    "radky": [
     [
      "Měsíční splátka",
      "25 059 Kč",
      "21 607 Kč"
     ],
     [
      "Celkové úroky",
      "4 321 079 Kč",
      "3 078 421 Kč"
     ],
     [
      "Rozdíl",
      "—",
      "−1 242 657 Kč"
     ]
    ]
   }
  ]
 },
 "exekuce-1": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "",
     "2025 (data k 31. 12. 2025)",
     "2026 (data k 30. 6. 2026)"
    ],
    "radky": [
     [
      "osob v exekuci",
      "566 tis.",
      "590 tis."
     ],
     [
      "podíl osob v exekuci 15+",
      "6,5 %",
      "6,4 %"
     ],
     [
      "exekučních řízení",
      "3,1 mil.",
      "3,0 mil."
     ],
     [
      "∅ počet exekucí na osobu",
      "5,1",
      "5,1"
     ],
     [
      "celkově vymáhaná částka",
      "545 mld. Kč",
      "542 mld. Kč"
     ],
     [
      "∅ částka na osobu",
      "914 tis. Kč",
      "919 tis. Kč"
     ],
     [
      "osob se 3+ exekucemi",
      "375 tis.",
      "368 tis."
     ],
     [
      "osob s 10+ exekucemi",
      "88 tis.",
      "86 tis."
     ],
     [
      "mladých do 30 let",
      "60 tis.",
      "59 tis."
     ],
     [
      "osob nad 65 let",
      "66 tis.",
      "66 tis."
     ]
    ]
   }
  ],
  "pozn": "Pozn. 1 – data neobsahují daňové a právní exekuce vedené např. ČSSZ, FÚ, Celní správou, obcemi (cca statisíce řízení). Pozn. 2 – data obsahují i exekuce osob, které procházejí oddlužením (cca 80 tisíc), protože ty se ukončují až po úspěšném dokončení oddlužení. V případě zrušení oddlužení takové exekuce naopak pokračují.",
  "zdroj": "Exekutorská komora ČR (Centrální evidence exekucí)"
 },
 "exekuce-3": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Cíl",
     "Výchozí stav (2025)",
     "Cíl (6 let)"
    ],
    "radky": [
     [
      "Počet lidí v exekuci",
      "590 000",
      "≤ 413 000 (−30 %)"
     ],
     [
      "Roční pokles vymáhané částky",
      "~5 mld. Kč",
      "~10 mld. Kč (×2)"
     ],
     [
      "Lidé vrácení na legální trh práce",
      "—",
      "+200 000"
     ]
    ]
   }
  ]
 },
 "inovace-1": {
  "panely": [
   {
    "typ": "pruhy",
    "des": 0,
    "max": 200,
    "skupiny": [
     {
      "nazev": "Front-runner",
      "barva": "#5c5c5c"
     },
     {
      "nazev": "High-performing",
      "barva": "#a3a3a3"
     },
     {
      "nazev": "Catching-up",
      "barva": "#8a4f9e"
     },
     {
      "nazev": "Rising",
      "barva": "#fec934"
     }
    ],
    "radky": [
     {
      "n": "Estonsko",
      "v": [
       182
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Švédsko",
      "v": [
       180
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Finsko",
      "v": [
       176
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Nizozemsko",
      "v": [
       176
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Dánsko",
      "v": [
       168
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Lucembursko",
      "v": [
       167
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Irsko",
      "v": [
       150
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Francie",
      "v": [
       144
      ],
      "b": "#5c5c5c"
     },
     {
      "n": "Belgie",
      "v": [
       141
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Rakousko",
      "v": [
       129
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Kypr",
      "v": [
       125
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Malta",
      "v": [
       125
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Litva",
      "v": [
       119
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Německo",
      "v": [
       115
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "EU",
      "v": [
       113
      ],
      "b": "#1a1a1a"
     },
     {
      "n": "Portugalsko",
      "v": [
       109
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Španělsko",
      "v": [
       102
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Slovinsko",
      "v": [
       100
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Chorvatsko",
      "v": [
       90
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Česko",
      "v": [
       86
      ],
      "b": "#8a4f9e",
      "zvyrazni": true
     },
     {
      "n": "Itálie",
      "v": [
       84
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Maďarsko",
      "v": [
       84
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Polsko",
      "v": [
       81
      ],
      "b": "#8a4f9e"
     },
     {
      "n": "Řecko",
      "v": [
       79
      ],
      "b": "#fec934"
     },
     {
      "n": "Lotyšsko",
      "v": [
       77
      ],
      "b": "#fec934"
     },
     {
      "n": "Bulharsko",
      "v": [
       72
      ],
      "b": "#fec934"
     },
     {
      "n": "Slovensko",
      "v": [
       65
      ],
      "b": "#fec934"
     },
     {
      "n": "Rumunsko",
      "v": [
       52
      ],
      "b": "#fec934"
     }
    ]
   }
  ],
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "prace-1": {
  "panely": [
   {
    "typ": "pruhy",
    "jednotka": "Kč",
    "des": 0,
    "max": 60000,
    "radky": [
     {
      "n": "Německo",
      "v": [
       56800
      ]
     },
     {
      "n": "Slovinsko",
      "v": [
       31000
      ]
     },
     {
      "n": "Litva",
      "v": [
       28000
      ]
     },
     {
      "n": "Polsko",
      "v": [
       27600
      ]
     },
     {
      "n": "Chorvatsko",
      "v": [
       25500
      ]
     },
     {
      "n": "Česko",
      "v": [
       22400
      ],
      "zvyrazni": true
     },
     {
      "n": "Slovensko",
      "v": [
       21200
      ]
     },
     {
      "n": "Maďarsko",
      "v": [
       20300
      ]
     }
    ]
   }
  ],
  "zdroj": "Eurostat, směnný kurz 24,24 CZK/EUR"
 },
 "prumysl-1": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Pořadí zemí podle ekonomické komplexity a jejich HDP na obyvatele",
    "des": 0,
    "max": 175,
    "cara": {
     "v": 65,
     "n": "Průměr EU: 65"
    },
    "radky": [
     {
      "n": "1. Japonsko",
      "v": [
       57
      ]
     },
     {
      "n": "2. Švýcarsko",
      "v": [
       102
      ]
     },
     {
      "n": "3. Tchaj-wan",
      "v": [
       90
      ]
     },
     {
      "n": "4. J. Korea",
      "v": [
       65
      ]
     },
     {
      "n": "5. Singapur",
      "v": [
       164
      ]
     },
     {
      "n": "6. Německo",
      "v": [
       74
      ]
     },
     {
      "n": "7. Česko",
      "v": [
       60
      ],
      "zvyrazni": true
     },
     {
      "n": "8. Izrael",
      "v": [
       56
      ]
     }
    ]
   }
  ],
  "zdroj": "Harvard Growth Lab, Atlas of Economic Complexity (pořadí ECI, data 2024), MMF, World Economic Outlook (duben 2026)"
 },
 "prumysl-2": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Saldo prvotních důchodů (% HDP, 2025)",
    "jednotka": "%",
    "des": 1,
    "min": -6,
    "max": 4,
    "znamenko": true,
    "radky": [
     {
      "n": "Bulharsko",
      "v": [
       -5.9
      ]
     },
     {
      "n": "Česko",
      "v": [
       -4.6
      ],
      "zvyrazni": true
     },
     {
      "n": "Polsko",
      "v": [
       -3.7
      ]
     },
     {
      "n": "Slovensko",
      "v": [
       -2.8
      ]
     },
     {
      "n": "Rumunsko",
      "v": [
       -2.6
      ]
     },
     {
      "n": "Maďarsko",
      "v": [
       -2.3
      ]
     },
     {
      "n": "Nizozemsko",
      "v": [
       -1.6
      ]
     },
     {
      "n": "Rakousko",
      "v": [
       0.3
      ]
     },
     {
      "n": "Francie",
      "v": [
       1.7
      ]
     },
     {
      "n": "Dánsko",
      "v": [
       2.6
      ]
     },
     {
      "n": "Německo",
      "v": [
       3.6
      ]
     }
    ]
   }
  ],
  "zdroj": "Eurostat, Balance of Payment (červenec 2026), data 2025"
 },
 "prumysl-3": {
  "panely": [
   {
    "typ": "cary",
    "nadpis": "Výdaje na výzkum a vývoj (% HDP)",
    "jednotka": "%",
    "des": 2,
    "osaX": "rok",
    "min": 1.2,
    "max": 2.8,
    "serie": [
     {
      "nazev": "EU-27",
      "barva": "#1a1a1a",
      "body": [
       [2010, 1.95],
       [2011, 1.99],
       [2012, 2.05],
       [2013, 2.07],
       [2014, 2.08],
       [2015, 2.09],
       [2016, 2.09],
       [2017, 2.13],
       [2018, 2.16],
       [2019, 2.2],
       [2020, 2.27],
       [2021, 2.24],
       [2022, 2.21],
       [2023, 2.25],
       [2024, 2.24]
      ]
     },
     {
      "nazev": "Česko",
      "barva": "#8a4f9e",
      "body": [
       [2010, 1.3],
       [2011, 1.52],
       [2012, 1.75],
       [2013, 1.86],
       [2014, 1.93],
       [2015, 1.9],
       [2016, 1.64],
       [2017, 1.74],
       [2018, 1.87],
       [2019, 1.89],
       [2020, 1.94],
       [2021, 1.92],
       [2022, 1.88],
       [2023, 1.81],
       [2024, 1.82]
      ]
     },
     {
      "nazev": "Cíl: 2030 nad 2,1 %, 2035 2,5 % HDP",
      "barva": "#8a4f9e",
      "carkovane": true,
      "body": [
       [2024, 1.82],
       [2030, 2.1],
       [2035, 2.5]
      ]
     }
    ]
   }
  ],
  "zdroj": "Eurostat, GERD by Sector of Performance, data 2010–2024, rok 2024 jako předběžný údaj",
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "regiony-1": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Země",
     "Podíl příjmů obcí z místní ekonomiky"
    ],
    "radky": [
     [
      "Dánsko, Švédsko, Finsko, Pobaltí",
      "45–60 %"
     ],
     [
      "Německo, Polsko",
      "přes 30 %"
     ],
     [
      "Průměr EU",
      "~20–25 %"
     ],
     [
      "Česko",
      "~2 %"
     ]
    ]
   }
  ],
  "zdroj": "Druhá ekonomická transformace (2024), Hrot24 (červen 2024)"
 },
 "regiony-2": {
  "panely": [
   {
    "typ": "cary",
    "nadpis": "HDP na obyvatele / EU27 (%)",
    "jednotka": "%",
    "des": 0,
    "osaX": "rok",
    "min": 50,
    "max": 95,
    "vyber": true,
    "serie": [
     {
      "nazev": "Středočeský",
      "body": [
       [2002, 75],
       [2003, 77],
       [2004, 78],
       [2005, 78],
       [2006, 78],
       [2007, 80],
       [2008, 81],
       [2009, 79],
       [2010, 74],
       [2011, 76],
       [2012, 76],
       [2013, 76],
       [2014, 79],
       [2015, 79],
       [2016, 81],
       [2017, 83],
       [2018, 82],
       [2019, 86],
       [2020, 82],
       [2021, 79],
       [2022, 79]
      ]
     },
     {
      "nazev": "Jihočeský",
      "body": [
       [2002, 68],
       [2003, 70],
       [2004, 71],
       [2005, 73],
       [2006, 72],
       [2007, 71],
       [2008, 70],
       [2009, 73],
       [2010, 70],
       [2011, 69],
       [2012, 70],
       [2013, 71],
       [2014, 71],
       [2015, 71],
       [2016, 71],
       [2017, 73],
       [2018, 74],
       [2019, 75],
       [2020, 77],
       [2021, 73],
       [2022, 68]
      ]
     },
     {
      "nazev": "Plzeňský",
      "body": [
       [2002, 70],
       [2003, 74],
       [2004, 78],
       [2005, 76],
       [2006, 78],
       [2007, 77],
       [2008, 74],
       [2009, 78],
       [2010, 77],
       [2011, 77],
       [2012, 74],
       [2013, 79],
       [2014, 81],
       [2015, 81],
       [2016, 81],
       [2017, 83],
       [2018, 83],
       [2019, 82],
       [2020, 82],
       [2021, 81],
       [2022, 79]
      ]
     },
     {
      "nazev": "Karlovarský",
      "body": [
       [2002, 63],
       [2003, 64],
       [2004, 63],
       [2005, 62],
       [2006, 59],
       [2007, 61],
       [2008, 60],
       [2009, 63],
       [2010, 59],
       [2011, 59],
       [2012, 58],
       [2013, 59],
       [2014, 59],
       [2015, 58],
       [2016, 58],
       [2017, 59],
       [2018, 59],
       [2019, 58],
       [2020, 57],
       [2021, 55],
       [2022, 54]
      ]
     },
     {
      "nazev": "Ústecký",
      "body": [
       [2002, 60],
       [2003, 63],
       [2004, 65],
       [2005, 66],
       [2006, 65],
       [2007, 66],
       [2008, 66],
       [2009, 70],
       [2010, 65],
       [2011, 64],
       [2012, 64],
       [2013, 64],
       [2014, 64],
       [2015, 66],
       [2016, 64],
       [2017, 65],
       [2018, 64],
       [2019, 66],
       [2020, 66],
       [2021, 63],
       [2022, 63]
      ]
     },
     {
      "nazev": "Liberecký",
      "body": [
       [2002, 66],
       [2003, 64],
       [2004, 65],
       [2005, 68],
       [2006, 67],
       [2007, 65],
       [2008, 64],
       [2009, 65],
       [2010, 64],
       [2011, 64],
       [2012, 64],
       [2013, 66],
       [2014, 68],
       [2015, 68],
       [2016, 68],
       [2017, 70],
       [2018, 70],
       [2019, 71],
       [2020, 71],
       [2021, 68],
       [2022, 65]
      ]
     },
     {
      "nazev": "Královéhradecký",
      "body": [
       [2002, 67],
       [2003, 69],
       [2004, 70],
       [2005, 70],
       [2006, 68],
       [2007, 70],
       [2008, 71],
       [2009, 73],
       [2010, 71],
       [2011, 70],
       [2012, 72],
       [2013, 73],
       [2014, 74],
       [2015, 75],
       [2016, 77],
       [2017, 81],
       [2018, 81],
       [2019, 83],
       [2020, 84],
       [2021, 82],
       [2022, 78]
      ]
     },
     {
      "nazev": "Pardubický",
      "body": [
       [2002, 63],
       [2003, 66],
       [2004, 66],
       [2005, 65],
       [2006, 67],
       [2007, 69],
       [2008, 68],
       [2009, 69],
       [2010, 67],
       [2011, 69],
       [2012, 65],
       [2013, 67],
       [2014, 70],
       [2015, 70],
       [2016, 71],
       [2017, 73],
       [2018, 74],
       [2019, 73],
       [2020, 76],
       [2021, 72],
       [2022, 73]
      ]
     },
     {
      "nazev": "Vysočina",
      "body": [
       [2002, 63],
       [2003, 65],
       [2004, 65],
       [2005, 67],
       [2006, 67],
       [2007, 70],
       [2008, 67],
       [2009, 70],
       [2010, 67],
       [2011, 68],
       [2012, 69],
       [2013, 71],
       [2014, 73],
       [2015, 72],
       [2016, 72],
       [2017, 74],
       [2018, 73],
       [2019, 75],
       [2020, 78],
       [2021, 74],
       [2022, 69]
      ]
     },
     {
      "nazev": "Jihomoravský",
      "body": [
       [2002, 68],
       [2003, 72],
       [2004, 73],
       [2005, 73],
       [2006, 73],
       [2007, 76],
       [2008, 81],
       [2009, 81],
       [2010, 79],
       [2011, 79],
       [2012, 79],
       [2013, 83],
       [2014, 83],
       [2015, 84],
       [2016, 83],
       [2017, 84],
       [2018, 87],
       [2019, 88],
       [2020, 91],
       [2021, 89],
       [2022, 89]
      ]
     },
     {
      "nazev": "Olomoucký",
      "body": [
       [2002, 57],
       [2003, 60],
       [2004, 62],
       [2005, 60],
       [2006, 59],
       [2007, 60],
       [2008, 62],
       [2009, 63],
       [2010, 62],
       [2011, 63],
       [2012, 63],
       [2013, 64],
       [2014, 66],
       [2015, 67],
       [2016, 68],
       [2017, 70],
       [2018, 71],
       [2019, 72],
       [2020, 74],
       [2021, 73],
       [2022, 72]
      ]
     },
     {
      "nazev": "Zlínský",
      "body": [
       [2002, 61],
       [2003, 64],
       [2004, 64],
       [2005, 65],
       [2006, 66],
       [2007, 68],
       [2008, 72],
       [2009, 73],
       [2010, 70],
       [2011, 70],
       [2012, 70],
       [2013, 72],
       [2014, 76],
       [2015, 75],
       [2016, 76],
       [2017, 78],
       [2018, 77],
       [2019, 79],
       [2020, 79],
       [2021, 77],
       [2022, 75]
      ]
     },
     {
      "nazev": "Moravskoslezský",
      "body": [
       [2002, 57],
       [2003, 60],
       [2004, 63],
       [2005, 67],
       [2006, 66],
       [2007, 68],
       [2008, 70],
       [2009, 69],
       [2010, 68],
       [2011, 70],
       [2012, 71],
       [2013, 69],
       [2014, 72],
       [2015, 72],
       [2016, 73],
       [2017, 74],
       [2018, 75],
       [2019, 73],
       [2020, 72],
       [2021, 72],
       [2022, 71]
      ]
     }
    ]
   }
  ],
  "zdroj": "EUROSTAT (2026) Gross domestic product (GDP) at current market prices by NUTS 3 regions. Kód datasetu: nama_10r_3gdp, jednotka: PPS_HAB_EU27_2020. https://doi.org/10.2908/NAMA_10R_3GDP",
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "vzdelanost-1": {
  "panely": [
   {
    "typ": "body",
    "nadpis": "Míra účasti ve vzdělávání a péči v raném dětství (ECEC) a v primárním vzdělávání podle věku, v %, 2022",
    "jednotka": "%",
    "min": 0,
    "max": 100,
    "serie": [
     {
      "nazev": "0–2 roky",
      "barva": "#8a4f9e"
     },
     {
      "nazev": "3–5 let",
      "barva": "#a3a3a3"
     },
     {
      "nazev": "6 let",
      "barva": "#1a1a1a"
     }
    ],
    "radky": [
     {
      "n": "TUR",
      "v": [
       0,
       48,
       90
      ]
     },
     {
      "n": "LUX",
      "v": [
       0,
       89,
       99
      ]
     },
     {
      "n": "POL",
      "v": [
       2,
       89,
       99
      ]
     },
     {
      "n": "CRI",
      "v": [
       2,
       61,
       94
      ]
     },
     {
      "n": "JPN",
      "v": [
       3,
       95,
       100
      ]
     },
     {
      "n": "MEX",
      "v": [
       3,
       71,
       96
      ]
     },
     {
      "n": "FRA",
      "v": [
       3,
       100,
       99
      ]
     },
     {
      "n": "CZE",
      "v": [
       3,
       85,
       97
      ],
      "zvyrazni": true
     },
     {
      "n": "SVK",
      "v": [
       4,
       78,
       96
      ]
     },
     {
      "n": "HUN",
      "v": [
       4,
       92,
       96
      ]
     },
     {
      "n": "ITA",
      "v": [
       4,
       92,
       97
      ]
     },
     {
      "n": "COL",
      "v": [
       11,
       79,
       89
      ]
     },
     {
      "n": "IRL",
      "v": [
       15,
       93,
       99
      ]
     },
     {
      "n": "GBR",
      "v": [
       19,
       99,
       99
      ]
     },
     {
      "n": "CHL",
      "v": [
       19,
       75,
       95
      ]
     },
     {
      "n": "AUT",
      "v": [
       21,
       90,
       98
      ]
     },
     {
      "n": "OECD",
      "v": [
       24,
       86,
       97
      ]
     },
     {
      "n": "EST",
      "v": [
       26,
       91,
       94
      ]
     },
     {
      "n": "LVA",
      "v": [
       33,
       94,
       97
      ]
     },
     {
      "n": "LTU",
      "v": [
       35,
       95,
       99
      ]
     },
     {
      "n": "FIN",
      "v": [
       35,
       86,
       95
      ]
     },
     {
      "n": "DEU",
      "v": [
       39,
       93,
       97
      ]
     },
     {
      "n": "NZL",
      "v": [
       40,
       84,
       97
      ]
     },
     {
      "n": "ESP",
      "v": [
       41,
       96,
       97
      ]
     },
     {
      "n": "AUS",
      "v": [
       45,
       89,
       100
      ]
     },
     {
      "n": "SVN",
      "v": [
       46,
       92,
       98
      ]
     },
     {
      "n": "SWE",
      "v": [
       47,
       94,
       98
      ]
     },
     {
      "n": "ISL",
      "v": [
       49,
       96,
       97
      ]
     },
     {
      "n": "DNK",
      "v": [
       53,
       97,
       98
      ]
     },
     {
      "n": "ISR",
      "v": [
       56,
       98,
       96
      ]
     },
     {
      "n": "NOR",
      "v": [
       58,
       97,
       99
      ]
     },
     {
      "n": "KOR",
      "v": [
       65,
       96,
       100
      ]
     }
    ]
   }
  ],
  "zdroj": "OECD (2024), Education at a Glance 2024: OECD Indicators, OECD Publishing, Paris",
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "vzdelanost-2": {
  "panely": [
   {
    "typ": "sklad",
    "jednotka": "%",
    "max": 100,
    "serie": [
     {
      "nazev": "NEET",
      "barva": "#1a1a1a"
     },
     {
      "nazev": "zaměstnaný, nevzdělávající se",
      "barva": "#a6d0ee"
     },
     {
      "nazev": "vzdělávající se",
      "barva": "#238ecd"
     }
    ],
    "radky": [
     {
      "n": "Turecko",
      "v": [
       34,
       33,
       33
      ]
     },
     {
      "n": "Česká republika",
      "v": [
       31,
       11,
       58
      ],
      "zvyrazni": true
     },
     {
      "n": "Kolumbie",
      "v": [
       29,
       39,
       32
      ]
     },
     {
      "n": "Chile",
      "v": [
       26,
       19,
       55
      ]
     },
     {
      "n": "Brazílie",
      "v": [
       24,
       39,
       37
      ]
     },
     {
      "n": "Itálie",
      "v": [
       24,
       23,
       53
      ]
     },
     {
      "n": "Argentina",
      "v": [
       24,
       29,
       47
      ]
     },
     {
      "n": "Kostarika",
      "v": [
       23,
       27,
       50
      ]
     },
     {
      "n": "Rumunsko",
      "v": [
       22,
       28,
       50
      ]
     },
     {
      "n": "Mexiko",
      "v": [
       20,
       41,
       39
      ]
     },
     {
      "n": "Izrael",
      "v": [
       18,
       48,
       34
      ]
     },
     {
      "n": "Španělsko",
      "v": [
       17,
       22,
       61
      ]
     },
     {
      "n": "Řecko",
      "v": [
       17,
       17,
       66
      ]
     },
     {
      "n": "Bulharsko",
      "v": [
       17,
       21,
       62
      ]
     },
     {
      "n": "USA",
      "v": [
       16,
       39,
       45
      ]
     },
     {
      "n": "Francie",
      "v": [
       16,
       28,
       56
      ]
     },
     {
      "n": "Estonsko",
      "v": [
       15,
       27,
       58
      ]
     },
     {
      "n": "Průměr OECD",
      "v": [],
      "seg": [
       {
        "n": "NEET a zaměstnaní, nevzdělávající se (graf je u průměru nerozlišuje)",
        "v": 46,
        "b": "#5c5c5c"
       },
       {
        "n": "vzdělávající se",
        "v": 54,
        "b": "#238ecd"
       }
      ]
     },
     {
      "n": "Nový Zéland",
      "v": [
       14,
       57,
       29
      ]
     },
     {
      "n": "Litva",
      "v": [
       14,
       30,
       56
      ]
     },
     {
      "n": "Průměr EU25",
      "v": [],
      "seg": [
       {
        "n": "NEET a zaměstnaní, nevzdělávající se (graf je u průměru nerozlišuje)",
        "v": 65,
        "b": "#5c5c5c"
       },
       {
        "n": "vzdělávající se",
        "v": 35,
        "b": "#238ecd"
       }
      ]
     },
     {
      "n": "Maďarsko",
      "v": [
       13,
       37,
       50
      ]
     },
     {
      "n": "Slovensko",
      "v": [
       13,
       26,
       61
      ]
     },
     {
      "n": "Polsko",
      "v": [
       13,
       30,
       57
      ]
     },
     {
      "n": "Švýcarsko",
      "v": [
       12,
       35,
       53
      ]
     },
     {
      "n": "Lotyšsko",
      "v": [
       12,
       30,
       58
      ]
     },
     {
      "n": "Kanada",
      "v": [
       12,
       38,
       50
      ]
     },
     {
      "n": "Velká Británie",
      "v": [
       12,
       43,
       45
      ]
     },
     {
      "n": "Portugalsko",
      "v": [
       11,
       27,
       62
      ]
     },
     {
      "n": "Finsko",
      "v": [
       11,
       30,
       59
      ]
     },
     {
      "n": "Rakousko",
      "v": [
       11,
       41,
       48
      ]
     },
     {
      "n": "Austrálie",
      "v": [
       10,
       41,
       49
      ]
     },
     {
      "n": "Dánsko",
      "v": [
       10,
       32,
       58
      ]
     },
     {
      "n": "Belgie",
      "v": [
       10,
       22,
       68
      ]
     },
     {
      "n": "Irsko",
      "v": [
       9,
       34,
       57
      ]
     },
     {
      "n": "Slovinsko",
      "v": [
       9,
       22,
       69
      ]
     },
     {
      "n": "Německo",
      "v": [
       9,
       29,
       62
      ]
     },
     {
      "n": "Švédsko",
      "v": [
       9,
       34,
       57
      ]
     },
     {
      "n": "Norsko",
      "v": [
       7,
       28,
       65
      ]
     },
     {
      "n": "Island",
      "v": [
       6,
       38,
       56
      ]
     },
     {
      "n": "Nizozemsko",
      "v": [
       4,
       25,
       71
      ]
     }
    ]
   }
  ],
  "zdroj": "OECD (2023)",
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "vzdelanost-3": {
  "panely": [
   {
    "typ": "rozptyl",
    "nadpis": "Podíl osob ve věku 25–64 let s terciárním vzděláním a podíl osob, jejichž alespoň jeden rodič dosáhl terciárního vzdělání, v %",
    "max": 60,
    "diagonala": true,
    "osaX": "Share of adults with at least one tertiary-educated parent (%)",
    "osaY": "Share of tertiary-educated adults (%)",
    "body": [
     {
      "n": "Romania",
      "x": 3.9,
      "y": 19.1
     },
     {
      "n": "Türkiye",
      "x": 5.8,
      "y": 24.6
     },
     {
      "n": "Italy",
      "x": 6.9,
      "y": 20.1
     },
     {
      "n": "Portugal",
      "x": 9.6,
      "y": 28.3
     },
     {
      "n": "Greece",
      "x": 10.8,
      "y": 35.7
     },
     {
      "n": "Poland",
      "x": 12.3,
      "y": 32.0
     },
     {
      "n": "Croatia",
      "x": 13.2,
      "y": 23.4
     },
     {
      "n": "Slovak Republic",
      "x": 14.2,
      "y": 29.6
     },
     {
      "n": "Bulgaria",
      "x": 15.4,
      "y": 29.3
     },
     {
      "n": "Czechia",
      "x": 15.6,
      "y": 26.6,
      "zvyrazni": true
     },
     {
      "n": "Hungary",
      "x": 16.9,
      "y": 29.8
     },
     {
      "n": "Spain",
      "x": 17.8,
      "y": 41.1
     },
     {
      "n": "Slovenia",
      "x": 19.2,
      "y": 39.3
     },
     {
      "n": "France",
      "x": 23.1,
      "y": 41.3
     },
     {
      "n": "Average",
      "x": 23.8,
      "y": 37.4,
      "zvyrazni": true
     },
     {
      "n": "Latvia",
      "x": 25.7,
      "y": 39.4
     },
     {
      "n": "Austria",
      "x": 26.3,
      "y": 34.5
     },
     {
      "n": "United Kingdom",
      "x": 26.7,
      "y": 42.9
     },
     {
      "n": "Belgium",
      "x": 27.9,
      "y": 43.8
     },
     {
      "n": "Luxembourg",
      "x": 28.2,
      "y": 50.3
     },
     {
      "n": "Ireland",
      "x": 28.6,
      "y": 52.5
     },
     {
      "n": "Switzerland",
      "x": 32.1,
      "y": 47.4
     },
     {
      "n": "Lithuania",
      "x": 32.1,
      "y": 45.9
     },
     {
      "n": "Netherlands",
      "x": 32.3,
      "y": 42.9
     },
     {
      "n": "Finland",
      "x": 33.4,
      "y": 43.5
     },
     {
      "n": "Denmark",
      "x": 37.2,
      "y": 41.3
     },
     {
      "n": "Norway",
      "x": 42.6,
      "y": 47.2
     },
     {
      "n": "Estonia",
      "x": 44.7,
      "y": 40.7
     },
     {
      "n": "Sweden",
      "x": 48.9,
      "y": 48.0
     }
    ]
   }
  ],
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "zdravi-1": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Ukazatel (roky)",
     "Česko",
     "Průměr EU",
     "Nejlepší v EU (Švédsko)"
    ],
    "radky": [
     [
      "Naděje dožití — muži",
      "76,9",
      "78,7",
      "—"
     ],
     [
      "Naděje dožití — ženy",
      "82,8",
      "84,0",
      "—"
     ],
     [
      "Délka života ve zdraví (HLY) — muži",
      "61,2",
      "63,5",
      "~71,0"
     ],
     [
      "Délka života ve zdraví (HLY) — ženy",
      "62,4",
      "64,2",
      "~72,7"
     ]
    ]
   }
  ],
  "zdroj": "Eurostat, OECD/State of Health in the EU (2023–2025), ÚZIS"
 },
 "zdravi-2": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Roky prožité ve zdraví (při narození)",
    "des": 1,
    "max": 80,
    "serie": [
     {
      "nazev": "Česko",
      "barva": "#fec934"
     },
     {
      "nazev": "Průměr EU",
      "barva": "#8a4f9e"
     },
     {
      "nazev": "Švédsko (nejlepší v EU)",
      "barva": "#1a1a1a"
     }
    ],
    "radky": [
     {
      "n": "Muži",
      "v": [
       61.2,
       63.5,
       71.0
      ]
     },
     {
      "n": "Ženy",
      "v": [
       62.4,
       64.2,
       72.7
      ]
     }
    ]
   }
  ],
  "zdroj": "Eurostat (HLY), roky 2020–2022; hodnoty jsou orientační, srovnání je metodicky citlivé (subjektivní šetření EU-SILC)"
 },
 "zdravi-3": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Ukazatel",
     "Česko",
     "Průměr EU"
    ],
    "radky": [
     [
      "Podíl veřejných zdrojů na financování",
      "~85 %",
      "~81 %"
     ],
     [
      "Podíl soukromých zdrojů",
      "15 %",
      "18,7 %"
     ],
     [
      "Dobrovolné komerční připojištění",
      "0,7 %",
      "4,4 %"
     ],
     [
      "Podíl nemocniční péče na rozpočtu",
      "46,5 %",
      "36,4 %"
     ]
    ]
   }
  ],
  "zdroj": "NERV 2024 (dle Eurostatu)"
 },
 "zdravi-4": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Ukazatel",
     "Měrná jednotka",
     "2012",
     "2013",
     "2014",
     "2015",
     "2016",
     "2017",
     "2018",
     "2019",
     "2020",
     "2021",
     "2022",
     "2023",
     "2024",
     "2025"
    ],
    "radky": [
     [
      "Počet obyvatel k 31. 12.",
      "tis. osob",
      "10 516",
      "10 512",
      "10 538",
      "10 554",
      "10 579",
      "10 610",
      "10 650",
      "10 694",
      "10 702",
      "10 517",
      "10 828",
      "10 901",
      "10 910",
      "10 916"
     ],
     [
      "v tom ve věku 0–14",
      "tis. osob",
      "1 560",
      "1 577",
      "1 601",
      "1 624",
      "1 647",
      "1 671",
      "1 693",
      "1 710",
      "1 720",
      "1 694",
      "1 751",
      "1 728",
      "1 691",
      "1 647"
     ],
     [
      "v tom ve věku 15–64",
      "tis. osob",
      "7 188",
      "7 109",
      "7 057",
      "6 998",
      "6 943",
      "6 899",
      "6 870",
      "6 852",
      "6 824",
      "6 654",
      "6 869",
      "6 936",
      "6 963",
      "6 996"
     ],
     [
      "v tom ve věku 65+",
      "tis. osob",
      "1 768",
      "1 826",
      "1 880",
      "1 932",
      "1 989",
      "2 040",
      "2 087",
      "2 132",
      "2 158",
      "2 169",
      "2 208",
      "2 237",
      "2 256",
      "2 273"
     ],
     [
      "Živě narození",
      "osoby",
      "108 576",
      "106 751",
      "109 860",
      "110 764",
      "112 663",
      "114 405",
      "114 036",
      "112 231",
      "110 200",
      "111 793",
      "99 834",
      "91 149",
      "84 311",
      "77 636"
     ],
     [
      "Zemřelí",
      "osoby",
      "108 189",
      "109 160",
      "105 665",
      "111 173",
      "107 750",
      "111 443",
      "112 920",
      "112 362",
      "129 289",
      "139 891",
      "120 207",
      "112 795",
      "112 211",
      "113 337"
     ],
     [
      "Naděje dožití při narození — muži",
      "roky",
      "75,0",
      "75,2",
      "75,8",
      "75,8",
      "76,2",
      "76,0",
      "76,1",
      "76,3",
      "75,3",
      "74,1",
      "76,2",
      "76,9",
      "77,2",
      "77,5"
     ],
     [
      "Naděje dožití při narození — ženy",
      "roky",
      "80,9",
      "81,1",
      "81,7",
      "81,5",
      "82,1",
      "81,9",
      "81,9",
      "82,1",
      "81,4",
      "80,5",
      "82,0",
      "82,8",
      "83,1",
      "83,2"
     ],
     [
      "Přirozený přírůstek obyvatelstva",
      "osoby",
      "387",
      "−2 409",
      "4 195",
      "−409",
      "4 913",
      "2 962",
      "1 116",
      "−131",
      "−19 089",
      "−28 098",
      "−20 373",
      "−21 646",
      "−27 900",
      "−35 701"
     ],
     [
      "Migrační saldo",
      "osoby",
      "10 293",
      "−1 297",
      "21 661",
      "15 977",
      "20 064",
      "28 273",
      "38 629",
      "44 270",
      "26 927",
      "49 969",
      "37 065",
      "94 672",
      "36 845",
      "42 040"
     ],
     [
      "Celkový přírůstek obyvatelstva",
      "osoby",
      "10 680",
      "−3 706",
      "25 856",
      "15 568",
      "24 997",
      "31 235",
      "39 745",
      "44 139",
      "7 838",
      "21 871",
      "16 692",
      "73 026",
      "8 945",
      "6 339"
     ],
     [
      "HDP v běžných cenách*",
      "mil. Kč",
      "4 118 386",
      "4 169 011",
      "4 377 991",
      "4 651 813",
      "4 843 030",
      "5 179 334",
      "5 475 773",
      "5 888 869",
      "5 828 318",
      "6 307 755",
      "7 049 872",
      "7 659 655",
      "8 058 158",
      "8 556 452"
     ],
     [
      "Růst HDP (běžné ceny)",
      "%",
      "0,6",
      "1,2",
      "5,0",
      "6,3",
      "4,1",
      "7,0",
      "5,7",
      "7,5",
      "1,0",
      "8,2",
      "11,8",
      "8,6",
      "5,2",
      "6,2"
     ],
     [
      "Průměrná míra inflace",
      "%",
      "3,3",
      "1,4",
      "0,4",
      "0,3",
      "0,7",
      "2,5",
      "2,1",
      "2,8",
      "3,2",
      "3,8",
      "15,1",
      "10,7",
      "2,4",
      "2,5"
     ],
     [
      "Průměrný podíl nezaměstnaných osob",
      "%",
      "6,8",
      "7,7",
      "7,7",
      "6,6",
      "5,6",
      "4,3",
      "3,2",
      "2,8",
      "3,5",
      "3,8",
      "3,4",
      "3,6",
      "3,8",
      "4,4"
     ],
     [
      "Osoby ekonomicky aktivní",
      "tis. osob",
      "5 257",
      "5 306",
      "5 298",
      "5 310",
      "5 350",
      "5 377",
      "5 415",
      "5 412",
      "5 372",
      "5 364",
      "5 095",
      "5 195",
      "5 331",
      "5 404"
     ]
    ],
    "siroka": true
   }
  ],
  "zdroj": "ČSÚ, MPSV; * data ČSÚ (2026)"
 },
 "zdravi-5": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Počty klientů sociálních služeb dlouhodobé péče (65+ let). Nárůst počtu klientů v populaci 65+ let",
    "des": 0,
    "max": 350000,
    "radky": [
     {
      "n": "Existující 2024",
      "v": [
       182000
      ]
     },
     {
      "n": "Dodatečné 2035",
      "v": [
       59000
      ],
      "od": 182000
     },
     {
      "n": "Dodatečné 2040",
      "v": [
       15000
      ],
      "od": 241000
     },
     {
      "n": "Dodatečné 2050",
      "v": [
       34000
      ],
      "od": 256000
     },
     {
      "n": "Celkem",
      "v": [
       290000
      ],
      "b": "#8a4f9e"
     }
    ]
   }
  ],
  "zdroj": "Výkazy 2024, predikce ČSÚ, vlastní zpracování",
  "pozn": "Hodnoty jsou odečtené z grafu ve studii a zaokrouhlené."
 },
 "zdravi-6": {
  "panely": [
   {
    "typ": "sklad",
    "jednotka": "%",
    "max": 100,
    "serie": [
     {
      "nazev": "Pobytové",
      "barva": "#8a4f9e"
     },
     {
      "nazev": "Terénní a ambulantní",
      "barva": "#fec934"
     }
    ],
    "radky": [
     {
      "n": "Státní rozpočet kraji přerozdělovaný",
      "v": [67, 33]
     },
     {
      "n": "Krajské rozpočty",
      "v": [77, 23]
     },
     {
      "n": "Obecní rozpočty",
      "v": [51, 49]
     }
    ]
   }
  ],
  "zdroj": "Klusáček, Jan: Král je nahý. Sociální služby v Česku. Prezentace z diskusního setkání, Praha, 24. 6. 2026"
 },
 "zdravi-7": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Co je v sázce",
     "Česko"
    ],
    "radky": [
     [
      "Roční ztráta ekonomiky kvůli špatnému zdraví a předčasným úmrtím",
      "~14 % HDP / ~700 mld. Kč"
     ],
     [
      "Podíl ztracených zdravých let, který dopadá na produktivní věk",
      "62 %"
     ],
     [
      "Podíl potenciálu zlepšení řešitelný prevencí a životosprávou",
      "72 %"
     ],
     [
      "Potenciál dodatečného HDP do roku 2040",
      "~840 mld. Kč / +0,7 %"
     ],
     [
      "Návratnost investice do zdraví",
      "1,7 Kč na 1 Kč (MGI); až 10 : 1 (Lancet)"
     ]
    ]
   }
  ],
  "zdroj": "McKinsey Global Institute — „Zdraví a ekonomický růst“; Lancet"
 },
 "zdravi-8": {
  "panely": [
   {
    "typ": "sklad",
    "jednotka": "%",
    "max": 100,
    "serie": [
     {
      "nazev": "lidé v produktivním věku",
      "barva": "#8a4f9e"
     },
     {
      "nazev": "ostatní",
      "barva": "#fec934"
     }
    ],
    "radky": [
     {
      "n": "Ztracené zdravé roky života",
      "v": [62, 38]
     }
    ]
   }
  ],
  "pozn": "Většina ztráty není ve stáří: 62 % ztracených let dopadá na lidi v produktivním věku.",
  "zdroj": "McKinsey Global Institute (data – 2017)"
 },
 "zdravi-9": {
  "panely": [
   {
    "typ": "pruhy",
    "jednotka": "mld. Kč",
    "des": 2,
    "max": 10,
    "radky": [
     {
      "n": "Pobytové služby",
      "v": [
       8.45
      ],
      "p": "62 %"
     },
     {
      "n": "Terénní služby",
      "v": [
       2.61
      ],
      "p": "19 %"
     },
     {
      "n": "Ambulantní služby",
      "v": [
       2.54
      ],
      "p": "19 %"
     }
    ]
   }
  ]
 },
 "zdravi-10": {
  "panely": [
   {
    "typ": "pruhy",
    "nadpis": "Mld. Kč / rok",
    "jednotka": "mld. Kč",
    "des": 0,
    "max": 150,
    "radky": [
     {
      "n": "Přibližné výdaje na komunitní služby dlouhodobé péče v ČR (včetně PnP)",
      "v": [
       50
      ],
      "zvyrazni": true
     },
     {
      "n": "Výdaje odpovídající jiným zemím (1,5–2 % HDP)",
      "v": [
       150
      ]
     }
    ]
   }
  ],
  "pozn": "Chybí 100 mld. Kč ročně na podporu v komunitě."
 },
 "zeny-1": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Stát",
     "Průměrná mzda 2025",
     "Rozdíl v platech žen a mužů (2024)",
     "Průměrná mzda ženy*"
    ],
    "radky": [
     [
      "Litva",
      "55 677 Kč",
      "10 %",
      "52 893 Kč"
     ],
     [
      "Česko",
      "49 215 Kč",
      "18,5 %",
      "44 663 Kč"
     ],
     [
      "Polsko",
      "51 815 Kč",
      "4 %",
      "50 779 Kč"
     ],
     [
      "Rumunsko",
      "45 171 Kč",
      "3,7 %",
      "44 335 Kč"
     ]
    ]
   }
  ],
  "pozn": "* Přepočet podle průměrné mzdy a rozdílu platů žen a mužů podle Eurostatu."
 },
 "zeny-2": {
  "panely": [
   {
    "typ": "pruhy",
    "jednotka": "%",
    "des": 1,
    "min": -2,
    "max": 22,
    "radky": [
     {
      "n": "Estonsko",
      "v": [
       18.8
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Česko",
      "v": [
       18.5
      ],
      "zvyrazni": true
     },
     {
      "n": "Rakousko",
      "v": [
       17.6
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Maďarsko",
      "v": [
       16.9
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Finsko",
      "v": [
       16.3
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Slovensko",
      "v": [
       15.7
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Německo",
      "v": [
       15.6
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Dánsko",
      "v": [
       14.0
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Lotyšsko",
      "v": [
       13.9
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Řecko",
      "v": [
       13.4
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Bulharsko",
      "v": [
       12.0
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Kypr",
      "v": [
       11.8
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Francie",
      "v": [
       11.8
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Švédsko",
      "v": [
       11.2
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Nizozemsko",
      "v": [
       11.2
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "EU",
      "v": [
       11.1
      ],
      "b": "#1a1a1a"
     },
     {
      "n": "Litva",
      "v": [
       10.0
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Irsko",
      "v": [
       8.3
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Slovinsko",
      "v": [
       8.0
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Španělsko",
      "v": [
       7.3
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Portugalsko",
      "v": [
       7.0
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Chorvatsko",
      "v": [
       6.6
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Itálie",
      "v": [
       5.3
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Malta",
      "v": [
       4.9
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Polsko",
      "v": [
       4.0
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Rumunsko",
      "v": [
       3.7
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Belgie",
      "v": [
       0.7
      ],
      "b": "#a3a3a3"
     },
     {
      "n": "Lucembursko",
      "v": [
       -0.8
      ],
      "b": "#a3a3a3"
     }
    ]
   }
  ]
 },
 "zeny-3": {
  "panely": [
   {
    "typ": "body",
    "jednotka": "%",
    "des": 1,
    "min": -5,
    "max": 25,
    "nula": true,
    "serie": [
     {
      "nazev": "Veřejný sektor",
      "barva": "#8a4f9e"
     },
     {
      "nazev": "Soukromý sektor",
      "barva": "#1a1a1a"
     }
    ],
    "radky": [
     {
      "n": "Belgie",
      "v": [-0.5, 6.1]
     },
     {
      "n": "Bulharsko",
      "v": [6.7, 14.1]
     },
     {
      "n": "Česko",
      "v": [17.4, 19.6],
      "zvyrazni": true
     },
     {
      "n": "Dánsko",
      "v": [10.8, 13.5]
     },
     {
      "n": "Německo",
      "v": [10.5, 17.9]
     },
     {
      "n": "Španělsko",
      "v": [7.1, 12.2]
     },
     {
      "n": "Chorvatsko",
      "v": [3.7, 12.2]
     },
     {
      "n": "Itálie",
      "v": [2.6, 17.4]
     },
     {
      "n": "Estonsko",
      "v": [16.7, 20.5]
     },
     {
      "n": "Kypr",
      "v": [-3.5, 20.8]
     },
     {
      "n": "Lotyšsko",
      "v": [10.6, 16.1]
     },
     {
      "n": "Litva",
      "v": [7.0, 12.9]
     },
     {
      "n": "Maďarsko",
      "v": [17.3, 17.9]
     },
     {
      "n": "Nizozemsko",
      "v": [8.8, 16.5]
     },
     {
      "n": "Polsko",
      "v": [-1.2, 11.9]
     },
     {
      "n": "Portugalsko",
      "v": [7.4, 21.8]
     },
     {
      "n": "Rumunsko",
      "v": [3.8, 9.5]
     },
     {
      "n": "Slovinsko",
      "v": [13.2, 9.2]
     },
     {
      "n": "Slovensko",
      "v": [14.8, 17.2]
     },
     {
      "n": "Finsko",
      "v": [15.8, 16.9]
     },
     {
      "n": "Švédsko",
      "v": [7.5, 9.4]
     },
     {
      "n": "Island",
      "v": [7.3, 15.2]
     },
     {
      "n": "Norsko",
      "v": [6.7, 16.0]
     },
     {
      "n": "Švýcarsko",
      "v": [13.0, 16.9]
     }
    ]
   }
  ],
  "zdroj": "Evropská komise 2026"
 },
 "zeny-4": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "",
     "Na základě modelové situace",
     "Na základě reprezentativního vzorku a simulace modelem TaxBen"
    ],
    "radky": [
     [
      "− Výdaje na jedno místo ve školce za rok",
      "95 032 Kč",
      "95 032 Kč"
     ],
     [
      "+ Příjmy z daní a odvodů za rok",
      "137 106 Kč",
      "121 243 Kč"
     ],
     [
      "+ Příjmy ve formě uspořených sociálních výdajů za rok",
      "22 230 Kč",
      "20 390 Kč"
     ],
     [
      "= Čisté dopady dodatečně umístěného dítěte ve školce za rok",
      "64 304 Kč",
      "46 604 Kč"
     ]
    ]
   }
  ],
  "zdroj": "IDEA CERGE-EI (2024)"
 },
 "zeny-5": {
  "panely": [
   {
    "typ": "tabulka",
    "hlavicka": [
     "Zdroj příjmu státu",
     "Roční přínos na 1 místo"
    ],
    "radky": [
     [
      "Daň z příjmu FO + odvody (matka)",
      "~58 000–81 000 Kč"
     ],
     [
      "Daň z příjmu PO (zisk zaměstnavatele)*",
      "~54 000 Kč"
     ],
     [
      "DPH a spotřební daně",
      "~12 000–15 000 Kč"
     ],
     [
      "Celkem do veřejných rozpočtů",
      "více než 100 000 Kč"
     ],
     [
      "100 000 míst v dětských skupinách",
      "~10 000 000 000 Kč"
     ]
    ]
   }
  ],
  "pozn": "* Stát ročně vybere na dani z příjmů právnických osob 300 miliard korun. To je 100 000 korun na jednoho zaměstnance na plný úvazek. V rámci výpočtu jsme použili 54 % této hodnoty, tak aby byl odhad příjmů konzistentní s předpoklady výzkumníků Akademie věd."
 }
};
