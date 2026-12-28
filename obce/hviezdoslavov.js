/*
 * Obec Hviezdoslavov – data for the waste collection app (waste company: Marius Pedersen).
 * The official calendar is a colour-coded year overview, so it is transcribed differently from the KOSIT villages:
 *
 *  D      K   = mixed waste, every 2 weeks (all grey days)
 *         K28 = mixed waste, every 4 weeks (grey days with a WHITE number; the household chooses, see freqSwitch)
 *         K6  = mixed waste, 6 times a year (grey days with a RED number; new from 7 January 2027)
 *         B   = garden/bio waste (brown), P = paper (blue), L = plastics, metals, cartons (yellow, "trojzber")
 *         B2  = first days of two-day bio collections (brown pairs with WHITE numbers): the bin must be out on the
 *               first day and is emptied once in the two days; B lists only the first day
 *         No S: glass is not collected from homes, it goes into containers in the streets (see io_d).
 *         Days are for 120 l and 240 l bins; 1100 l containers of apartment blocks have their own days.
 *  until  last day of the published calendar when it does not cover the whole last year in D (2027: first half only);
 *         when the second half is out, add its days to 2027 and remove `until`
 *  outBy  bins must be out by this time (minutes after midnight), so reminders are only offered for the day before
 *  since  first year this village is in the app (no "new calendar" banner for it)
 *  info   "other" = second tab is "Other waste", needs `other` and io_* texts
 *  t      village-specific texts in ALL languages (sk, hu, en); they override i18n.js
 */
OBCE.hviezdoslavov = {
  name: { sk: "Hviezdoslavov", hu: "Vörösmajor", en: "Hviezdoslavov" },
  okres: { sk: "Dunajská Streda", hu: "Dunaszerdahelyi", en: "Dunajská Streda" },
  op: { short: "Marius Pedersen", full: "Marius Pedersen, a.s.", site: "hviezdoslavov.sk" },
  color: "#0f7f86",
  pdf: { /* link to the official calendar for each year in D */
    2026: "https://www.hviezdoslavov.sk/data/page/hviezdoslavov.sk/3007/harmonogram-vyvozu-odpadov-na-rok-2026.pdf",
    2027: "https://www.hviezdoslavov.sk/data/news_files/hviezdoslavov.sk/147076/harmonogram-vyvozu-odpadov-obec-hviezdoslavov-120l-240l-nadoby-i-polrok-2027.pdf"
  },
  since: 2026,
  until: "2027-06-30",
  outBy: 300,
  daySwitch: false,
  freqSwitch: true,
  info: "other",
  other: {
    tel: "+421315625035",
    web: "https://www.hviezdoslavov.sk/",
    icons: ["olej", "sklo", "elektro", "textil", "bio", "bulky", "chem", "dso", "pneu"]
  },
  D: {
    2026: {
      K: {1:[8,22],2:[5,19],3:[5,19],4:[2,16,30],5:[14,28],6:[11,25],7:[9,23],8:[6,20],9:[3,17],10:[1,15,29],11:[12,26],12:[10,23]},
      K28: {1:[8],2:[5],3:[5],4:[2,30],5:[28],6:[25],7:[23],8:[20],9:[17],10:[15],11:[12],12:[10]},
      B: {1:[15],2:[12,25],3:[12,26],4:[9,23],5:[7,13,21],6:[4,18],7:[2,16,30],8:[13,27],9:[10,24],10:[8,22,28],11:[5,11,19],12:[17]},
      B2: {2:[25],5:[13],10:[28],11:[11]},
      P: {1:[7],3:[4],4:[1],5:[6],6:[3],7:[1],9:[2],10:[7],12:[2]},
      L: {1:[21],2:[18],3:[18],4:[22],5:[20],6:[17],7:[15],8:[19],9:[16],10:[21],11:[18],12:[16]}
    },
    2027: {
      K: {1:[7,21],2:[4,18],3:[4,18],4:[1,15,29],5:[13,27],6:[10,24]},
      K28: {1:[7],2:[4],3:[4],4:[1,29],5:[27],6:[24]},
      K6: {2:[18],4:[15],6:[10]},
      B: {2:[11],3:[11,25],4:[8,22],5:[6,20],6:[3,17]},
      P: {1:[6],2:[3],3:[3],4:[7],5:[5],6:[2]},
      L: {1:[27],2:[24],3:[24],4:[21],5:[19],6:[16,30]}
    }
  },
  t: {
    sk: {
      put_out: "Nádoby a vrecia musia byť vonku najneskôr o 5:00 ráno, preto ich vyložte radšej večer vopred.",
      guide_K_yes: ["neseparovateľný odpad", "znečistený komunálny odpad"],
      guide_K_no: ["plasty", "papier", "sklo", "kovy", "zelený odpad", "nebezpečný odpad"],
      guide_B_yes: ["zelený odpad zo záhrady", "zvyšky ovocia a zeleniny", "tráva", "lístie", "konáre a vetvičky", "orezy zo stromov a kríkov", "burina", "slama a seno", "piliny a hobliny", "kvety"],
      guide_B_no: ["kuchynský a reštauračný odpad", "zvyšky jedál a potravín", "exkrementy zvierat", "uhynuté zvieratá"],
      guide_P_yes: ["noviny a časopisy", "reklamné letáky", "katalógy", "papierová lepenka", "kartóny", "zošity", "papierové vrecká", "obálky", "plagáty", "krepový, baliaci a kancelársky papier"],
      guide_P_no: ["nápojové kartóny", "povoskovaný, mokrý a mastný papier", "papier na pečenie", "plienky", "alobal", "lepiaca páska", "tapety", "kovové a plastové súčasti"],
      guide_L_yes: ["plastové fľaše od nápojov, drogérie a kozmetiky", "číre a farebné fólie", "opláchnuté tégliky", "polystyrén", "igelitové tašky a vrecká", "plechovky a konzervy", "kovové vrchnáky", "klince, sponky a kľúče", "krabice od mlieka a džúsov"],
      guide_L_no: ["obaly znečistené chemikáliami a olejmi", "guma", "molitan", "znečistené plechovky", "papier a lepenka"],
      tip_K: "Vykladajte len v termínoch svojej frekvencie. Vývoz navyše vám obec doúčtuje.",
      tip_B: "Patrí do hnedej nádoby. Zvyšky jedla sem nepatria, tie sa zbierajú osobitne každú stredu.",
      tip_P: "Papier patrí do modrej nádoby, krabice poskladajte alebo roztrhajte.",
      tip_L: "Vyložte len vrecia, z nádob plasty nevyvezú. Vrecia musia byť žlté a priehľadné, čierne neodvezú.",
      io_badge: "Zbery v obci",
      io_link: "sklo, kuchynský, elektro, objemný…",
      io_none: "Zberný dvor je cez zimu zatvorený",
      io_none_sub: "O otvorení v roku 2027 bude obec informovať. Ostatný odpad sa zbiera takto:",
      io_t: ["Kuchynský odpad a olej", "Sklo", "Elektroodpad a batérie", "Textil a šatstvo", "Tráva, lístie a konáre", "Objemný odpad", "Chemikálie a iný nebezpečný odpad", "Stavebný odpad", "Pneumatiky"],
      io_d: [
        "Zber každú stredu skoro ráno. Nádobu na kuchynský odpad vyložte večer vopred pred dom, nádobu na olej až keď je plná.",
        "Do zelených nádob na uliciach Školská, Pri Hájovni a Poľná, na Pažiti (za cirkevnou školou) a v časti Záhrady.",
        "Drobná elektronika a batérie patria do červeno-bieleho kontajnera za obecným úradom, Hlavná 8/10. Televízory, monitory a žiarivky doň nepatria.",
        "Kontajnery Ekocharita: Pri Hájovni, Poľná, na Pažiti a v časti Záhrady.",
        "Okrem hnedej nádoby aj na zberný dvor (cesta smer Mierovo, od Seneckej cesty), keď je otvorený. Trávu, lístie a konáre rozdeľte zvlášť.",
        "Obec organizuje zber na zbernom dvore, naposledy 13. 10. 2026. Nábytok berú len rozložený. Mimo zberu ho za poplatok prijme dvor Marot Eko, Po – Pia 7:00 – 15:00.",
        "Pri zbere na zbernom dvore, naposledy 13. 10. 2026. Chemikálie musia byť v pôvodných neporušených obaloch.",
        "Na dvor spoločnosti Marot Eko podľa jej cenníka, Po – Pia 7:00 – 15:00, v sobotu po dohode.",
        "V pneuservise alebo u predajcu pneumatík."
      ],
      io_when: "Termíny zberov ohlasuje obec na hviezdoslavov.sk. Otázky k odpadu: zelená linka obce 0910 559 993, v pracovné dni 7:30 – 15:30.",
      io_office: "Obecný úrad",
      io_addr: "Hlavná 8/10",
      io_zip: "930 41 Hviezdoslavov",
      io_call: "Zavolať",
      io_web: "Web obce",
      io_foot: "Zdroj: web obce Hviezdoslavov (odvoz odpadov, zberný dvor, zoznam ulíc s nádobami, jesenný zber 2026), stav k decembru 2026. Telefón obecného úradu: 031 562 50 35.",
      foot_src: "Termíny sú prepísané z harmonogramu Marius Pedersen pre obec Hviezdoslavov ({pdf}) a platia pre nádoby 120 l a 240 l. Pri pochybnostiach platí oficiálny harmonogram. Zelená linka obce: 0910 559 993."
    },
    hu: {
      put_out: "Az edényeknek és zsákoknak legkésőbb reggel 5:00-kor kint kell lenniük, ezért inkább előző este tegye ki őket.",
      guide_K_yes: ["nem szelektálható hulladék", "szennyezett kommunális hulladék"],
      guide_K_no: ["műanyag", "papír", "üveg", "fém", "zöldhulladék", "veszélyes hulladék"],
      guide_B_yes: ["kerti zöldhulladék", "gyümölcs- és zöldségmaradék", "fű", "lomb", "ágak és gallyak", "fák és bokrok nyesedéke", "gyom", "szalma és széna", "fűrészpor és forgács", "virágok"],
      guide_B_no: ["konyhai és éttermi hulladék", "ételmaradék", "állati ürülék", "állati tetemek"],
      guide_P_yes: ["újságok és folyóiratok", "szórólapok", "katalógusok", "hullámpapír", "kartondobozok", "füzetek", "papírzacskók", "borítékok", "plakátok", "krepp-, csomagoló- és irodai papír"],
      guide_P_no: ["italos kartondobozok", "viaszos, nedves és zsíros papír", "sütőpapír", "pelenkák", "alufólia", "ragasztószalag", "tapéta", "fém és műanyag részek"],
      guide_L_yes: ["italos, drogériás és kozmetikai műanyag flakonok", "átlátszó és színes fóliák", "kiöblített poharak", "polisztirol", "műanyag táskák és zacskók", "fém- és konzervdobozok", "fém kupakok", "szögek, kapcsok és kulcsok", "tejes és gyümölcsleves dobozok"],
      guide_L_no: ["vegyszerrel és olajjal szennyezett csomagolás", "gumi", "szivacs", "szennyezett fémdobozok", "papír és karton"],
      tip_K: "Csak a saját gyakoriságának megfelelő napokon tegye ki. A pluszürítést a község utólag kiszámlázza.",
      tip_B: "A barna edénybe való. Az ételmaradék nem ide tartozik, azt külön gyűjtik minden szerdán.",
      tip_P: "A papír a kék edénybe való, a dobozokat hajtsa össze vagy tépje szét.",
      tip_L: "Csak zsákot tegyen ki, az edényekből nem ürítik ki. A zsáknak sárgának és átlátszónak kell lennie, a feketét nem viszik el.",
      io_badge: "Gyűjtések",
      io_link: "üveg, konyhai, elektronika, lom…",
      io_none: "A hulladékudvar télen zárva van",
      io_none_sub: "A 2027. évi nyitásról a község ad tájékoztatást. Az egyéb hulladékot így gyűjtik:",
      io_t: ["Konyhai hulladék és étolaj", "Üveg", "Elektronikai hulladék és elemek", "Textil és ruha", "Fű, lomb és gallyak", "Lomhulladék", "Vegyszerek és egyéb veszélyes hulladék", "Építési hulladék", "Gumiabroncsok"],
      io_d: [
        "Gyűjtés minden szerdán kora reggel. A konyhai hulladék edényét előző este tegye ki a ház elé, az olajos edényt csak akkor, ha megtelt.",
        "A zöld edényekbe a Školská, Pri Hájovni és Poľná utcában, a Pažiťon (az egyházi iskola mögött) és a Záhrady településrészen.",
        "Az apró elektronika és az elemek a községi hivatal mögötti piros-fehér konténerbe valók, Hlavná 8/10. Televízió, monitor és fénycső nem kerülhet bele.",
        "Ekocharita konténerek: Pri Hájovni, Poľná, Pažiť és a Záhrady településrész.",
        "A barna edényen kívül a hulladékudvarba is vihető (a Mierovo felé vezető út, a Senecká út felől), ha nyitva van. A füvet, a lombot és a gallyakat válogassa külön.",
        "A község a hulladékudvarban szervez gyűjtést, legutóbb 2026. 10. 13-án. Bútort csak szétszerelve vesznek át. A gyűjtésen kívül díj ellenében a Marot Eko telepe fogadja, H – P 7:00 – 15:00.",
        "A hulladékudvarban szervezett gyűjtéskor, legutóbb 2026. 10. 13-án. A vegyszereknek eredeti, sértetlen csomagolásban kell lenniük.",
        "A Marot Eko telepére, a cég árlistája szerint, H – P 7:00 – 15:00, szombaton megbeszélés szerint.",
        "Gumiszervizben vagy gumiabroncs-kereskedőnél."
      ],
      io_when: "A gyűjtések időpontját a község a hviezdoslavov.sk oldalon teszi közzé. Hulladékkal kapcsolatos kérdések: a község zöld vonala 0910 559 993, munkanapokon 7:30 – 15:30.",
      io_office: "Községi hivatal",
      io_addr: "Hlavná 8/10",
      io_zip: "930 41 Hviezdoslavov",
      io_call: "Hívás",
      io_web: "Honlap",
      io_foot: "Forrás: Vörösmajor (Hviezdoslavov) község honlapja (hulladékszállítás, hulladékudvar, a gyűjtőedények utcái, 2026. őszi gyűjtés), 2026. decemberi állapot. A községi hivatal telefonszáma: 031 562 50 35.",
      foot_src: "Az időpontok a Marius Pedersen Hviezdoslavov községre vonatkozó naptárából származnak ({pdf}), és a 120 és 240 literes edényekre érvényesek. Kétség esetén a hivatalos naptár az irányadó. A község zöld vonala: 0910 559 993."
    },
    en: {
      put_out: "Bins and bags must be out by 5:00 in the morning, so it is best to put them out the evening before.",
      guide_K_yes: ["waste that cannot be sorted", "dirty municipal waste"],
      guide_K_no: ["plastics", "paper", "glass", "metals", "green waste", "hazardous waste"],
      guide_B_yes: ["green garden waste", "fruit and vegetable scraps", "grass", "leaves", "branches and twigs", "tree and shrub cuttings", "weeds", "straw and hay", "sawdust and shavings", "flowers"],
      guide_B_no: ["kitchen and restaurant waste", "leftover food", "animal excrement", "dead animals"],
      guide_P_yes: ["newspapers and magazines", "leaflets", "catalogues", "cardboard", "cartons", "notebooks", "paper bags", "envelopes", "posters", "crepe, wrapping and office paper"],
      guide_P_no: ["beverage cartons", "waxed, wet and greasy paper", "baking paper", "nappies", "aluminium foil", "adhesive tape", "wallpaper", "metal and plastic parts"],
      guide_L_yes: ["plastic drink, toiletry and cosmetic bottles", "clear and coloured films", "rinsed pots", "polystyrene", "plastic bags", "cans and food tins", "metal lids", "nails, staples and keys", "milk and juice cartons"],
      guide_L_no: ["packaging dirty with chemicals and oils", "rubber", "foam", "dirty cans", "paper and cardboard"],
      tip_K: "Put it out only on the days for your chosen frequency. The village charges for extra collections.",
      tip_B: "Goes into the brown bin. Leftover food does not belong here; it is collected separately every Wednesday.",
      tip_P: "Paper goes into the blue bin; fold or tear up boxes.",
      tip_L: "Put out bags only, bins will not be emptied. Bags must be yellow and see-through; black ones will not be taken.",
      io_badge: "Collections",
      io_link: "glass, kitchen, electrical, bulky…",
      io_none: "The recycling yard is closed for winter",
      io_none_sub: "The village will announce the 2027 opening. Other waste is collected like this:",
      io_t: ["Kitchen waste and oil", "Glass", "Electrical waste and batteries", "Textiles and clothes", "Grass, leaves and branches", "Bulky waste", "Chemicals and other hazardous waste", "Construction waste", "Tyres"],
      io_d: [
        "Collected every Wednesday early in the morning. Put the kitchen waste bin in front of your house the evening before, the oil container only when it is full.",
        "Into the green containers in Školská, Pri Hájovni and Poľná streets, at Pažiť (behind the church school) and in the Záhrady area.",
        "Small electronics and batteries go into the red and white container behind the municipal office, Hlavná 8/10. No TVs, monitors or fluorescent lamps.",
        "Ekocharita containers: Pri Hájovni, Poľná, Pažiť and the Záhrady area.",
        "Besides the brown bin, also to the recycling yard (road to Mierovo, from Senecká road) when it is open. Keep grass, leaves and branches separate.",
        "The village organises a collection at the recycling yard, most recently on 13 October 2026. Furniture must be taken apart. At other times the Marot Eko yard accepts it for a fee, Mon – Fri 7:00 – 15:00.",
        "At the collection in the recycling yard, most recently on 13 October 2026. Chemicals must be in their original undamaged packaging.",
        "To the Marot Eko yard according to its price list, Mon – Fri 7:00 – 15:00, Saturday by arrangement.",
        "At a tyre service or tyre shop."
      ],
      io_when: "The village announces collection dates on hviezdoslavov.sk. Questions about waste: the village green line 0910 559 993, working days 7:30 – 15:30.",
      io_office: "Municipal office",
      io_addr: "Hlavná 8/10",
      io_zip: "930 41 Hviezdoslavov",
      io_call: "Call",
      io_web: "Village website",
      io_foot: "Source: the Hviezdoslavov village website (waste collection, recycling yard, list of streets with containers, autumn 2026 collection), as of December 2026. Municipal office phone: 031 562 50 35.",
      foot_src: "Dates are transcribed from the Marius Pedersen calendar for Hviezdoslavov ({pdf}) and apply to 120 l and 240 l bins. If in doubt, the official calendar applies. Village green line: 0910 559 993."
    }
  }
};
