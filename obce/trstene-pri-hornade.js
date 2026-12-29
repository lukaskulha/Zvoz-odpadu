/*
 * Obec Trstené pri Hornáde – data for the waste collection app.
 * One file per village. To add a village: copy this file, change everything below,
 * add it to OBCE_ZOZNAM in obce/zoznam.js and run `node scripts/check-i18n.js`.
 *
 *  D      collection days by year (from the official PDF): K = mixed waste, S = glass, P = paper,
 *         L = plastics & metals; each maps month number (1–12) to a list of days.
 *         New year: add a block for it (and its link in `pdf`); drop the old year once it is over.
 *  since  first year this village is in the app (no "new calendar" banner for it)
 *  info   "yard"  = second tab is the collection yard (Zberný dvor), needs `yard` and zd_* texts
 *         "other" = second tab is "Other waste" (no yard), needs `other` and io_* texts
 *  t      village-specific texts in ALL languages (sk, hu, en); they override i18n.js
 */
OBCE["trstene-pri-hornade"] = {
  name: { sk: "Trstené pri Hornáde", hu: "Abaújnádasd", en: "Trstené pri Hornáde" },
  okres: { sk: "Košice-okolie", hu: "Kassa-környéki", en: "Košice-okolie" },
  op: { short: "KOSIT", full: "KOSIT a.s.", site: "trsteneprihornade.sk" }, /* waste company; site = where the PDF is */
  color: "#a8324a",
  pdf: { /* link to the official calendar for each year in D */
    2027: "https://trsteneprihornade.sk/wp-content/uploads/2026/12/Zvoz-odpadu-2027-1.pdf"
  },
  since: 2027,
  daySwitch: false,
  info: "other",
  other: {
    tel: "+421556980167",
    web: "https://trsteneprihornade.sk/",
    /* one icon per io_t item */
    icons: ["bulky", "dso", "elektro", "bat", "chem", "textil", "bio", "pneu"]
  },
  D: {
    2027: {
      K: {1:[5,19],2:[2,16],3:[2,16,30],4:[13,27],5:[11,25],6:[8,22],7:[6,20],8:[3,17,31],9:[14,28],10:[12,26],11:[9,23],12:[7,21]},
      S: {1:[30],3:[19],5:[28],7:[23],9:[17],11:[26]},
      P: {1:[8],2:[5],3:[5],4:[16],5:[14],6:[5],7:[9],8:[6],9:[3],10:[1],11:[12],12:[10]},
      L: {1:[6],2:[3],3:[3,17],4:[14],5:[12],6:[9,23],7:[7],8:[4,18],9:[15],10:[13],11:[10],12:[8]}
    }
  },
  t: {
    sk: {
      io_badge: "Zbery v obci",
      io_link: "objemný, stavebný, elektro, textil…",
      io_none: "Ostatný odpad zbiera obec v určených termínoch",
      io_none_sub: "Väčšina zberov je raz alebo dvakrát do roka, drobný stavebný odpad každý mesiac.",
      io_t: ["Objemný odpad", "Drobný stavebný odpad", "Elektroodpad", "Batérie a akumulátory", "Farby, chemikálie a iný nebezpečný odpad", "Textil, odevy a obuv", "Bioodpad", "Pneumatiky a lieky"],
      io_d: [
        "Zber najmenej 2× ročne do veľkokapacitných kontajnerov na miestach, ktoré určí obec.",
        "Každú prvú stredu v mesiaci 13:00 – 17:00, miesto vám povedia na obecnom úrade. Platí sa v hotovosti podľa hmotnosti.",
        "Odvoz spred domu najmenej 2× ročne, naposledy 13. 5. 2026. Spotrebiče vyložte pred bránu až v ohlásený deň. Žiarovky a žiarivky pri ňom neberú, tie patria do predajne elektra.",
        "Zadarmo v predajniach batérií alebo pri zbere nebezpečného odpadu 2× ročne.",
        "Zber do kontajnera najmenej 2× ročne na mieste, ktoré určí obec.",
        "Zber raz ročne, naposledy 14. – 18. 12. 2026 v kultúrnom dome. Čisté a suché veci zabaľte do zaviazaných vriec do 120 litrov.",
        "Obec ho nezbiera. Kuchynský a záhradný odpad kompostujte doma.",
        "Pneumatiky zadarmo odovzdáte u predajcu pneumatík, nepotrebné lieky v lekárni."
      ],
      io_when: "Presné termíny zberov ohlasuje obec vopred na webe trsteneprihornade.sk. Otázky k zberu: obecný úrad, 055 698 01 67.",
      io_office: "Obecný úrad",
      io_addr: "Osloboditeľov 118",
      io_zip: "044 11 Trstené pri Hornáde",
      io_call: "Zavolať",
      io_web: "Web obce",
      io_foot: "Zdroj: VZN obce Trstené pri Hornáde č. 4/2024 o nakladaní s komunálnymi odpadmi a oznamy obce o zbere elektroodpadu a textilu z roku 2026. Telefón obecného úradu: 055 698 01 67.",
      foot_src: "Termíny sú prepísané z kalendára zvozu odpadu pre Trstené pri Hornáde ({pdf}). Pri pochybnostiach platí oficiálny kalendár. Bezplatná linka KOSIT: 0800 156 748."
    },
    hu: {
      io_badge: "Gyűjtések",
      io_link: "lom, építési, elektronika, textil…",
      io_none: "Az egyéb hulladékot a község kijelölt időpontokban gyűjti",
      io_none_sub: "A legtöbb gyűjtés évente egyszer vagy kétszer van, az apró építési hulladéké minden hónapban.",
      io_t: ["Lomhulladék", "Apró építési hulladék", "Elektronikai hulladék", "Elemek és akkumulátorok", "Festékek, vegyszerek és egyéb veszélyes hulladék", "Textil, ruha és cipő", "Biohulladék", "Gumiabroncsok és gyógyszerek"],
      io_d: [
        "Gyűjtés évente legalább kétszer, nagy konténerekbe, a község által kijelölt helyeken.",
        "Minden hónap első szerdáján 13:00 – 17:00, a helyszínről a községi hivatalban tájékoztatják. A díjat súly szerint, készpénzben kell fizetni.",
        "Elszállítás a ház elől évente legalább kétszer, legutóbb 2026. 5. 13-án. A készülékeket csak a meghirdetett napon tegye ki a kapu elé. Izzót és fénycsövet ilyenkor nem visznek el, azokat az elektronikai üzletben adja le.",
        "Ingyen az elemeket árusító üzletekben, vagy a veszélyes hulladék évi kétszeri gyűjtésekor.",
        "Konténeres gyűjtés évente legalább kétszer, a község által kijelölt helyen.",
        "Gyűjtés évente egyszer, legutóbb 2026. 12. 14. – 18. között a kultúrházban. A tiszta és száraz holmit legfeljebb 120 literes, bekötött zsákokba csomagolja.",
        "A község nem gyűjti. A konyhai és kerti hulladékot otthon komposztálja.",
        "A gumiabroncsokat ingyen leadhatja a gumiabroncs-kereskedőnél, a felesleges gyógyszereket a gyógyszertárban."
      ],
      io_when: "A gyűjtések pontos időpontját a község előre közzéteszi a trsteneprihornade.sk oldalon. Kérdések a gyűjtéssel kapcsolatban: községi hivatal, 055 698 01 67.",
      io_office: "Községi hivatal",
      io_addr: "Osloboditeľov 118",
      io_zip: "044 11 Trstené pri Hornáde",
      io_call: "Hívás",
      io_web: "Honlap",
      io_foot: "Forrás: Abaújnádasd (Trstené pri Hornáde) község 4/2024. sz. rendelete a kommunális hulladékról, valamint a község 2026. évi közleményei az elektronikai hulladék és a textil gyűjtéséről. A községi hivatal telefonszáma: 055 698 01 67.",
      foot_src: "Az időpontok Abaújnádasd (Trstené pri Hornáde) hulladékszállítási naptárából származnak ({pdf}). Kétség esetén a hivatalos naptár az irányadó. A KOSIT ingyenes vonala: 0800 156 748."
    },
    en: {
      io_badge: "Collections",
      io_link: "bulky, construction, electrical, textiles…",
      io_none: "The village collects other waste on set dates",
      io_none_sub: "Most collections are once or twice a year, small construction waste every month.",
      io_t: ["Bulky waste", "Small construction waste", "Electrical waste", "Batteries", "Paints, chemicals and other hazardous waste", "Textiles, clothes and shoes", "Bio waste", "Tyres and medicines"],
      io_d: [
        "Collected at least twice a year in large containers at spots set by the village.",
        "Every first Wednesday of the month 13:00 – 17:00; ask at the municipal office where. You pay in cash by weight.",
        "Picked up from your house at least twice a year, most recently on 13 May 2026. Put appliances in front of your gate only on the announced day. Light bulbs and fluorescent lamps are not taken; return them to an electrical shop.",
        "Free of charge at shops that sell batteries, or at the hazardous waste collection twice a year.",
        "Container collection at least twice a year at the spot set by the village.",
        "Collected once a year, most recently on 14 – 18 December 2026 in the community centre. Pack clean and dry items in tied bags of up to 120 litres.",
        "Not collected by the village. Compost kitchen and garden waste at home.",
        "Tyre shops take old tyres for free, pharmacies take unused medicines."
      ],
      io_when: "The village announces exact collection dates in advance on trsteneprihornade.sk. Questions about collections: municipal office, 055 698 01 67.",
      io_office: "Municipal office",
      io_addr: "Osloboditeľov 118",
      io_zip: "044 11 Trstené pri Hornáde",
      io_call: "Call",
      io_web: "Village website",
      io_foot: "Source: Trstené pri Hornáde bylaw No. 4/2024 on municipal waste and the village's 2026 notices about electrical waste and textile collections. Municipal office phone: 055 698 01 67.",
      foot_src: "Dates are transcribed from the waste collection calendar for Trstené pri Hornáde ({pdf}). If in doubt, the official calendar applies. KOSIT free line: 0800 156 748."
    }
  }
};
