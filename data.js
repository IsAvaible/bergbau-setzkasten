window.BERGBAU_DATA = {
  meta: {
    title: "Ausstellung im Setzkasten",
    subtitle: "Steinkohlenbergbau — Digital Exhibition Dossier",
    description:
      "An interactive curatorial guide to 24 numbered artifacts—and three unnumbered contextual pieces—from a German hard-coal mining display case (Ruhr, Saar & Aachen tradition). Click any artifact in the cabinet to inspect its history, engineering, chemistry, and Bergmannssprache.",
    imageWidth: 1400,
    imageHeight: 2812,
    svgViewBox: "0 0 1000 2000"
  },

  categories: [
    { id: "tools", label: "Tools & Extraction", german: "Gezähe & Gewinnung", accent: "brass" },
    { id: "lighting", label: "Lighting & Gas Detection", german: "Geleucht & Wetterprüfung", accent: "amber" },
    { id: "safety", label: "Safety, Blasting & Rescue", german: "Sicherheit & Grubenrettung", accent: "emerald" },
    { id: "kaue", label: "Daily Life & Waschkaue", german: "Kaue & Arbeitsalltag", accent: "slate" },
    { id: "transport", label: "Transport & Hoisting", german: "Förderung & Seilfahrt", accent: "steel" },
    { id: "culture", label: "Folk Art & Tradition", german: "Bergmannskunst & Brauchtum", accent: "crimson" }
  ],

  synthesis:
    "Taken as a whole, this Setzkasten operates as a compact, three-dimensional timeline of German Steinkohlenbergbau across nearly two centuries. Its shelves trace four interlocking revolutions: from muscle power (Keilhaue #7, Panneschöpp #2, Schlägel und Eisen #13, and pit-horse haulage #3) to compressed-air and deep-shaft mechanization (Abbauhammer #8/#12, standardized Förderwagen #14, and high-tensile Koepe winding ropes #15); from perilous open flames (Froschlampen and carbide lamps #16) to scientific gas detection and explosion-proof illumination (the Wolf benzine Wetterlampe #17 and intrinsically safe electric cap lamps #4/#5); and from rudimentary survival (hard-leather helmets #23) to systemic industrial safety and occupational hygiene (Hopcalite CO self-rescuers and Grubenwehr rebreather cartridges #18, waterproof DIN 23405 first-aid Bomben #19, padlocked non-sparking Munikisten #20, steel-toe boots #21, shin guards #24, and overhead Waschkaue hoists #22). Woven throughout the technical hardware—via carved anthracite art (#1, #6, #10), the Glückauf leather apron, and the Pöngel laundry net—is the enduring cultural pride and Kameradschaft of the miners who built industrial Germany beneath the earth.",

  tours: [
    {
      id: "light-and-gas",
      title: "From Open Flame to Intrinsic Safety",
      german: "Vom offenen Licht zum schlagwettersicheren Geleucht",
      summary:
        "Follow the life-or-death evolution of underground lighting: how open oil wicks and acetylene flames triggered firedamp explosions until Carl Wolf's wire-gauze safety lamp and intrinsically safe electric cap lamps tamed the dark.",
      stops: ["16", "17", "4", "5"],
      notes: {
        "16": "Start with centuries of open-flame illumination—iron Froschlampen and bright carbide lamps whose exposed flames ignited lethal methane (CH₄) pockets.",
        "17": "Examine Carl Wolf's double wire-gauze benzine Wetterlampe (1883/84), which quenched explosions inside the mesh while allowing deputies to measure CH₄ via the blue Aureole.",
        "4": "Move to modern personal illumination: a high-impact thermoplastic helmet keeping both hands free via an explosion-proof dual-filament cap lamp.",
        "5": "Complete the circuit at the hip: the sealed BEST MF4-8 rechargeable battery pack powered a full 8–10 hour shift with intrinsically safe current limiting."
      }
    },
    {
      id: "muscle-to-machine",
      title: "From Muscle to Compressed Air & Deep Shafts",
      german: "Von Handarbeit zu Druckluft und Schachtförderung",
      summary:
        "Trace how German hard-coal mining multiplied productivity—from hand sledges, coal picks, and horse-drawn trains to spark-free pneumatic picks and Koepe friction-hoisted steel shafts.",
      stops: ["13", "7", "2", "8", "12", "3", "14", "15"],
      notes: {
        "13": "Begin with medieval hard-rock craftsmanship: Schlägel und Eisen, hand-struck groove by groove in flickering lamp light.",
        "7": "In coal seams, the single-bladed Keilhaue undercut bedding planes so overburden pressure helped cleave the coal.",
        "2": "Once broken, coal was scooped with the dished, heart-shaped Panneschöpp—ergonomically contoured for low seams.",
        "8": "From the 1920s onward, compressed air revolutionized the face: the pneumatic Abbauhammer delivered 1,200–2,200 blows/min without electric sparks.",
        "12": "Interchangeable alloy-steel Flachmeißel bits transmitted compressive stress waves straight into natural coal cleavage planes.",
        "3": "Haulage began with pit horses pulling trains along graded narrow-gauge galleries until Tobias left Zeche General Blumenthal in 1966.",
        "14": "Standardized steel Förderwagen (DIN 20550) ran seamlessly from face loading points onto shaft cages and rotary surface tipplers.",
        "15": "At the shaft, multi-strand and triangular-strand Koepe steel winding ropes carried cages up to 1,500 meters deep."
      }
    },
    {
      id: "survival-underground",
      title: "Survival Underground: Blasting, Rescue & Trauma",
      german: "Sicherheit, Sprengwesen und Rettung unter Tage",
      summary:
        "Explore how mining engineering confronted falling rock, high explosives, blunt trauma, and invisible toxic carbon monoxide.",
      stops: ["23", "24", "20", "19", "18"],
      notes: {
        "23": "Boiled cowhide leather helmets marked the 1920s–1950s shift away from soft cloth caps—though mine humidity eventually softened leather.",
        "24": "Molded shin guards shielded the vulnerable tibia against tumbling coal chunks and sharp steel conveyor spill-plates.",
        "20": "Licensed Schießmeister carried permissible explosives on their backs inside padlocked, signal-red, non-sparking Munikisten.",
        "19": "At every district junction stood a waterproof, dustproof aluminum First-Aid Bombe (DIN 23405) ready for immediate trauma care.",
        "18": "In fires or explosions, every miner wore a Hopcalite CO self-rescuer on their belt, while Grubenwehr crews deployed 4-hour alkali rebreathers."
      }
    },
    {
      id: "kaue-and-culture",
      title: "Daily Life, Kaue & Miners' Folk Art",
      german: "Alltag in der Waschkaue und Bergmannskunst",
      summary:
        "Step into the social world of the colliery: overhead washhouse hoists, domestic laundry nets, ceremonial leather aprons, and intricate anthracite carvings.",
      stops: ["22", "21", "A", "1", "6", "10"],
      notes: {
        "22": "Every shift began and ended beneath the Kauenhaken—hoisting damp work clothes into warm ceiling rafters above the showers.",
        "21": "Miners packed dirty shirts into knotted Pöngel laundry nets tagged with their pay check number, and stepped out in steel-toe boots.",
        "A": "The Arschleder transitioned from a practical sliding and sitting guard in steep workings into proud ceremonial guild regalia inscribed with Glückauf.",
        "1": "Away from the face, skilled miners carved dense cannel coal and anthracite into figurines, headframes, and plaques.",
        "6": "Even small raw lumps of fractured coal became sculptural keepsakes bridging geology and craft.",
        "10": "This monumental carved coal bust unites ancient Carboniferous stone with the modern helmeted miner."
      }
    }
  ],

  glossary: [
    {
      term: "Abbauhammer (Pickhammer)",
      en: "Pneumatic Coal Pick",
      definition:
        "Compressed-air percussive tool operating at 4–6 bar (1,200–2,200 blows/min). Spark-free in gassy mines, it powered the mid-20th-century Ruhr coal boom before longwall plows and shearers.",
      itemIds: ["8", "12"]
    },
    {
      term: "Arschleder (Bergleder)",
      en: "Miner's Leather Seat Apron",
      definition:
        "Thick leather apron buckled around the waist over the rear to cushion sliding down steep chutes, protect against damp rock, and serve as ceremonial guild regalia.",
      itemIds: ["A"]
    },
    {
      term: "Aureole",
      en: "Methane Flame Cap / Halo",
      definition:
        "Faint blue conical halo forming above a lowered benzine safety-lamp test flame in the presence of 1–5% methane (CH₄), allowing deputies to measure firedamp visually.",
      itemIds: ["17"]
    },
    {
      term: "Bergeisen (Eisen)",
      en: "Miner's Gad / Hand Chisel",
      definition:
        "Short, pointed steel wedge held loosely on a wooden stick and struck with a Schlägel hammer to chip rock—forming half of the international mining emblem.",
      itemIds: ["13"]
    },
    {
      term: "Bergmannssprache",
      en: "Traditional Mining Jargon",
      definition:
        "Centuries-old specialized vocabulary and regional dialect (Ruhrdeutsch, Saxon, Saarland) preserving technical precision and miner solidarity.",
      itemIds: ["2", "13", "16", "21", "22"]
    },
    {
      term: "Froschlampe (Ruhrfrosch)",
      en: "Open Iron Oil-Wick Lamp",
      definition:
        "Traditional shallow oval iron pan burning rapeseed oil via a cotton wick in an upturned spout, suspended inside a U-shaped wrought-iron bow.",
      itemIds: ["16"]
    },
    {
      term: "Geleucht",
      en: "Underground Lighting Gear",
      definition:
        "Collective mining term for all illumination carried underground—from tallow and oil Frösche to carbide lamps, benzine safety lamps, and electric cap lamps.",
      itemIds: ["4", "5", "16", "17"]
    },
    {
      term: "Glückauf",
      en: "Traditional Miners' Greeting",
      definition:
        "Wishing miners a safe return ('May the seams open up safely for you and bring you back up alive'). Visible on the ceremonial Arschleder in this case.",
      itemIds: ["A", "1"]
    },
    {
      term: "Grubenwehr",
      en: "Mine Rescue Brigade",
      definition:
        "Elite volunteer underground rescue corps trained to operate 4-hour closed-circuit oxygen rebreathers inside smoke-filled, toxic, oxygen-depleted workings.",
      itemIds: ["18", "19"]
    },
    {
      term: "Hauer",
      en: "Hewers / Face Miners",
      definition:
        "Skilled underground coal-face miners who operated picks, pneumatic hammers, and extraction equipment after completing multi-year apprenticeship training.",
      itemIds: ["2", "7", "8"]
    },
    {
      term: "Kaue / Waschkaue",
      en: "Colliery Washhouse & Locker Hall",
      definition:
        "Divided into Schwarzkaue (dirty workwear) and Weißkaue (clean street clothes), where miners hoisted garments on ceiling Kauenhaken and showered after shifts.",
      itemIds: ["21", "22"]
    },
    {
      term: "Keilhaue",
      en: "Coal Pick",
      definition:
        "Traditional single-bladed curved hand pick used to undercut coal seams along bedding planes and drive timbering wedges with its flat rear poll.",
      itemIds: ["7"]
    },
    {
      term: "Koepe-Förderung",
      en: "Friction Shaft Hoisting",
      definition:
        "System invented by Carl Friedrich Koepe in 1877 on Zeche Hannover using a single grooved friction pulley and balanced tail ropes instead of massive winding drums.",
      itemIds: ["15"]
    },
    {
      term: "Lore / Förderwagen",
      en: "Rail Mine Car / Coal Tub",
      definition:
        "Narrow-gauge steel rail wagon (typically 600 mm gauge) pushed onto hoisting cages and emptied upside-down in rotary tipplers (Kreiselwipper).",
      itemIds: ["3", "14"]
    },
    {
      term: "Munikiste (Sprengstoffbehälter)",
      en: "Backpack Explosives Carrying Case",
      definition:
        "Locked, signal-red, non-sparking, antistatic backpack case used exclusively by licensed shotfirers (Schießmeister) to transport permissible explosives.",
      itemIds: ["20"]
    },
    {
      term: "Panneschöpp (Pannschüppe)",
      en: "Dished Coal Shovel",
      definition:
        "Heart-shaped, deeply dished Ruhr coal shovel ('pan-shovel'), ergonomically built to hold loose coal during low, sweeping throws in cramped seams.",
      itemIds: ["2"]
    },
    {
      term: "Pöngel",
      en: "Laundry Net / Clothes Bundle",
      definition:
        "Ruhr dialect for the knotted string sack into which miners packed dirty workwear tagged with their pay number (Lohnmarke) for colliery laundering.",
      itemIds: ["21"]
    },
    {
      term: "Schlägel und Eisen",
      en: "Hammer & Gad (Mining Emblem)",
      definition:
        "Crossed sledgehammer and chisel, standardized in DIN 21800. Upright denotes active mining; inverted 180° marks abandoned workings.",
      itemIds: ["13"]
    },
    {
      term: "Schlagwetter",
      en: "Firedamp (Explosive Methane-Air Mixture)",
      definition:
        "Mixture of methane gas (CH₄) and mine air explosive between roughly 4.4% and 16.5% by volume, historically responsible for devastating mine blasts.",
      itemIds: ["16", "17", "4", "8"]
    },
    {
      term: "Verbandbombe",
      en: "Cylindrical First-Aid Canister",
      definition:
        "Waterproof, dustproof, crush-resistant aluminum trauma cylinder (DIN 23405) stationed at underground junctions and shaft landings.",
      itemIds: ["19"]
    }
  ],

  items: [
    {
      id: "1",
      number: 1,
      german: "Kohleschnitzereien",
      english: "Coal Carvings (Set of 8)",
      category: "culture",
      era: "Late 19th – late 20th century",
      materials: "Dense hard coal (anthracite / Kännelkohle) or pressed coal-dust composite",
      jargon: ["Kohlekunst", "Kumpelkunst", "Anthrazit", "Kännelkohle"],
      hotspot: {
        type: "rect",
        rects: [{ x: 5.5, y: 2.8, w: 85.5, h: 7.5 }],
        badges: [{ x: 50, y: 6.2 }],
        crop: { x: 4, y: 1.5, w: 88, h: 10 },
        zOrder: 1
      },
      summary:
        "Eight miniature coal sculptures and relief plaques crowning the top shelf—showcasing miners' folk art carved from dense anthracite and cannel coal.",
      visual:
        "Occupying both halves of the top shelf are eight dark carved coal objects split four per bay. From left to right: (1a) standing miner figure with brimmed helmet and pick; (1b) rectangular carved plaque bearing pale incised lettering; (1c) low triangular relief resembling a stylized slag heap (Bergehalde) or coal seam outcrop; (1d) diminutive upright/kneeling figurine; (1e) tall vertical carved relief block; (1f) broad horizontal rough-hewn relief; (1g) compact square bust/emblem block; and (1h) tall vertical statuette resembling Saint Barbara or a hooded miner.",
      components: [
        { label: "Left Bay (1a–1d)", detail: "Standing miner figurine with pick, inscribed coal plaque, low slag-heap relief, and miniature kneeling/standing devotional figure." },
        { label: "Right Bay (1e–1h)", detail: "Tall vertical relief block, horizontal seam relief, compact square emblem carving, and tall Saint Barbara / miner statuette." }
      ],
      practical:
        "Purely decorative, devotional, and commemorative. Miners carved select blocks of dense coal during quiet breaks or at home after shifts using pocketknives, woodcarving chisels, files, and fine abrasives.",
      science:
        "Ordinary bituminous coal (Fettkohle) fractures easily along bedding planes and natural cleavage joints (Schlechten), crumbling under a blade. Successful carving requires homogeneous cannel coal (Kännelkohle—formed from sapropelic spores and algae lacking pronounced cleat planes) or exceptionally compact anthracite (>90% carbon, Mohs hardness ~2.5–3). Carvings were sealed with clear shellac, linseed oil, or wax to prevent dust rub-off and achieve a glossy black luster.",
      cultural:
        "Coal carving is a quintessential expression of German Bergmannskunst (miners' folk art). Carvings depicting miners at the face, Saint Barbara (patron saint of miners), headframes, and Schlägel und Eisen adorned the parlor (gute Stube) of Ruhr and Saar families and served as honored retirement gifts (Abkehr).",
      related: ["6", "10", "A", "B"]
    },
    {
      id: "2",
      number: 2,
      german: "Kohleschaufel (Panneschöpp)",
      english: "Coal Shovel (Pair)",
      category: "tools",
      era: "19th – late 20th century",
      materials: "Forged / stamped sheet steel blade with riveted socket (Tülle); ash or hickory hardwood shaft",
      jargon: ["Panneschöpp", "Pannschüppe", "Weiberarsch", "Herzschaftschaufel"],
      hotspot: {
        type: "rects",
        rects: [
          { x: 11, y: 12.2, w: 18, h: 10.5 },
          { x: 67.5, y: 12.8, w: 18, h: 10.5 }
        ],
        badges: [
          { x: 19.5, y: 17 },
          { x: 76.5, y: 17.5 }
        ],
        crop: { x: 9, y: 11, w: 78, h: 21 },
        zOrder: 1
      },
      summary:
        "Pair of full-size Ruhr coal shovels mounted in an X-cross—named Panneschöpp ('pan-shovel') for their deep, rounded, heart-shaped sheet-steel blades.",
      visual:
        "Two full-size, authentic working shovels are mounted symmetrically across the upper main compartment, blades angled upward and long wooden handles crossing near the base. Both exhibit genuine underground wear, surface oxidation, and hand-polished ash shafts, highlighting the deeply dished heart-shaped blades, raised side rims, and stamped central stiffening ribs.",
      practical:
        "The primary manual loading tool of the Hauer (hewer) and Schlepper (loader). After coal was loosened by pick, pneumatic hammer, or blasting, miners shoveled it into shaker conveyors (Schüttelrutschen), armored face conveyors (Panzerförderer), or rail mine cars (Förderwagen), and used the same shovel for stowing waste rock backfill (Versatz).",
      science:
        "The Panneschöpp is an ergonomic adaptation to cramped seams: its pointed heart tip penetrates tight coal piles with minimal thrust; the deeply dished pan profile holds ~4–6 kg per scoop without spilling sideways during low sweeping throws; and the stamped center ridge stiffens thin sheet steel to keep tool weight low across thousands of lifts per shift. Short-handled versions allowed miners to shovel while kneeling in seams under 1 m tall.",
      cultural:
        "Underground, miners humorously nicknamed the broad, rounded blade the Weiberarsch ('woman's backside'). Mining-school students (Bergschüler) celebrated the traditional Pannschüppenfest upon completing their manual underground training—ceremonially parading and 'burying' their shovel before advancing to supervisory Steiger duties.",
      related: ["7", "8", "13", "A"]
    },
    {
      id: "3",
      number: 3,
      german: "Miniatur einer untertägigen Pferdebahn",
      english: "Miniature Underground Horse-Drawn Haulage Train",
      category: "transport",
      era: "Model of mid-19th century – 1966 pit-horse era",
      materials: "Carved wood and cast metal diorama on miniature narrow-gauge track",
      jargon: ["Grubenpferd", "Pferdeförderung", "Pferdetreiber", "Holzwagen", "Tobias (1966)"],
      hotspot: {
        type: "rect",
        rects: [{ x: 18.5, y: 27.6, w: 63.5, h: 4.8 }],
        badges: [{ x: 50, y: 30.2 }],
        crop: { x: 17, y: 26, w: 67, h: 7.5 },
        zOrder: 2
      },
      summary:
        "Scale diorama depicting the underground horse-haulage era: a harnessed pit horse pulling four coal tubs and a staked timber flatcar with driver and rear attendant.",
      visual:
        "Running horizontally along the base of the upper showcase bay, this crafted miniature train arranges seven elements left to right: a harnessed pit horse (Grubenpferd), a driver seated on the front car holding the reins, four coupled coal-loaded mine cars, a staked timber flatcar (Holzwagen), and a standing rear miner walking behind with a lamp.",
      components: [
        { label: "Grubenpferd & Driver", detail: "Cold-blooded draft horse in pulling collar and harness led by a seated Pferdetreiber perched on the lead car." },
        { label: "4 Coal Cars (Förderwagen)", detail: "Coupled narrow-gauge boxy haulage tubs carrying broken hard coal toward the shaft landing." },
        { label: "Timber Flatcar & Rear Miner", detail: "Staked material wagon (Holzwagen) for wooden pit props, followed on foot by an attendant carrying a mine lamp." }
      ],
      practical:
        "Before compressed-air, trolley, and diesel locomotives mechanized main roads, sturdy horses (typically 1.45–1.60 m geldings) hauled trains of 6–15 loaded steel cars—up to 8–15 metric tons—from secondary workings to the shaft landing (Füllort). Horses lived permanently underground in vaulted brick stables near fresh intake shafts.",
      science:
        "Flanged steel wheels on narrow-gauge rails (500–600 mm) cut rolling resistance to μᵣ ≈ 0.005–0.015, letting one horse exerting ~600–800 N pull over ten times the payload possible on unpaved roads. Main galleries were deliberately sloped ~0.3%–0.5% downward toward the shaft so gravity assisted loaded trains while empty cars rolled easily uphill. Horses wore padded leather headguards against low roof timbers and did not go blind from darkness.",
      cultural:
        "Pit horses were cherished coworkers ('Kumpel auf vier Beinen') whose refusal to enter bad ground sometimes alerted crews to roof shifts or foul air. The Ruhr era famously ended on June 22–23, 1966, when 'Tobias' was hoisted to daylight from Zeche General Blumenthal (Recklinghausen) after twelve years underground.",
      related: ["14", "15", "2", "B"]
    },
    {
      id: "4",
      number: 4,
      german: "moderner Grubenhelm mit Kopflampe und",
      english: "Modern Mining Helmet with Cap Lamp",
      category: "lighting",
      era: "1960s – 2018 (modern hard-coal era)",
      materials: "Ribbed high-impact thermoplastic shell, inner webbing harness, metal bracket, sealed polycarbonate headlamp",
      jargon: ["Grubenhelm", "Kopflampe", "Geleucht", "Schlagwetterschutz"],
      hotspot: {
        type: "rect",
        rects: [{ x: 15.6, y: 37.2, w: 12.2, h: 7.8 }],
        badges: [{ x: 21.5, y: 41 }],
        crop: { x: 4, y: 36, w: 26, h: 12 },
        zOrder: 2
      },
      summary:
        "Safety-yellow ribbed thermoplastic mining hard hat fitted with an explosion-proof electric cap lamp tethered by armored cable to belt battery #5.",
      visual:
        "Mounted angled on the left wall of the middle-left bay, this full-size bright yellow ribbed hard hat carries a yellow-bezeled round electric cap lamp clipped to its forehead bracket. Its coiled black power cord passes through a side helmet guide down to battery pack #5.",
      practical:
        "Mandatory personal protective equipment for every descent (Einfahrt). Helmet colors typically coded roles in German collieries (e.g., yellow for hewers/Hauer, white for supervisors/Steiger and visitors, red for fitters or rescue specialists, varying slightly by company). Moving the light to the brow kept both hands free for pneumatic tools and machinery.",
      science:
        "Crown ribs deflect falling rock while the suspended internal cradle maintains impact clearance (DIN 23313 / EN 397). For firedamp safety (Schlagwetterschutz / ATEX Group I), the sealed headlamp contains a spring-loaded bulb-ejection/cutout mechanism: if impact shatters the outer lens, the circuit breaks instantly before the white-hot filament can ignite methane (CH₄). A twin-filament bulb provides an emergency backup beam (Notlicht).",
      cultural:
        "Together with battery #5 and leather helmet #23 below, this yellow hard hat visually anchors the postwar transition to bright, lightweight, hands-free safety engineering.",
      related: ["5", "23", "17", "10"]
    },
    {
      id: "5",
      number: 5,
      german: "dazugehörigem Akku",
      english: "Accompanying Belt Battery Pack",
      category: "lighting",
      era: "Late 20th century",
      materials: "Impact- and acid/alkali-proof molded black polymer casing, steel belt loops, sealed rechargeable cells (BEST MF4-8)",
      jargon: ["Akku", "Lampenakku", "Lampenstube", "Eigensicherheit"],
      hotspot: {
        type: "rect",
        rects: [{ x: 5, y: 41.2, w: 10.6, h: 5.5 }],
        badges: [{ x: 11.2, y: 44.3 }],
        crop: { x: 4, y: 39.5, w: 14, h: 8 },
        zOrder: 1
      },
      summary:
        "Belt-mounted BEST MF4-8 maintenance-free rechargeable cap-lamp accumulator powering headpiece #4 throughout an entire underground shift.",
      visual:
        "Resting on the shelf beside helmet #4 is a compact, full-size black rectangular belt battery housing bearing a crisp green front specification plate reading 'BEST — MAINTENANCE-FREE RECHARGEABLE BATTERY — MF4-8', with a strain-relieved top gland feeding the armored cord to #4.",
      practical:
        "Threaded onto the miner's heavy leather belt (Koppel) at the hip to keep its ~1.8–2.2 kg mass close to the body's center of gravity. At shift's end (Ausfahrt), every miner returned their lamp-and-battery assembly to a numbered charging slot in the surface Lampenstube—where nightly recharging simultaneously served as a roll-call check that all personnel were safely back above ground.",
      science:
        "Cap-lamp accumulators typically deliver ~3.6–4.0 V (e.g., 4 V / 8 Ah on maintenance-free lead-acid or NiCd designs) for 10–14 hours of steady output. Sealed valves prevent electrolyte leakage even when crawling horizontally through narrow seams, while internal current-limiting fuses ensure a crushed cable cannot generate an incendiary spark (intrinsic safety / Eigensicherheit).",
      cultural:
        "The surface Lampenstube—rows of hundreds of humming charging racks glowing green and red—was the daily threshold between daylight and subterranean work.",
      related: ["4", "17", "18"]
    },
    {
      id: "6",
      number: 6,
      german: "Kohleschnitzerei",
      english: "Coal Carving (Miniature Block)",
      category: "culture",
      era: "20th century",
      materials: "Dense hard coal (Steinkohle / anthracite)",
      jargon: ["Kohlekunst", "Steinkohle"],
      hotspot: {
        type: "rect",
        rects: [{ x: 22.8, y: 43.2, w: 6.5, h: 3.6 }],
        badges: [{ x: 26, y: 45.2 }],
        crop: { x: 21, y: 42, w: 9.5, h: 6 },
        zOrder: 3
      },
      summary:
        "Single compact block of raw hard coal featuring a small carved upright motif emerging directly from the unworked coal matrix.",
      visual:
        "Positioned tucked directly beneath yellow helmet #4, this small dark chunk contrasts rough natural cleavage planes at its base with a sculpted vertical projection at the crown.",
      practical:
        "Served as a miner's desk paperweight, shelf token, or retirement keepsake celebrating raw coal transformed into craft.",
      science:
        "Like items #1 and #10, successful carving relies on compact, low-cleat hard coal resistant to shattering under fine chisel cuts (see #1 for full material science).",
      cultural:
        "Bridges raw geology and folk artistry—echoing the larger group of eight carvings on shelf #1 and the monumental bust at #10.",
      related: ["1", "10"]
    },
    {
      id: "7",
      number: 7,
      german: "Kohlenhacke",
      english: "Coal Pick (Keilhaue)",
      category: "tools",
      era: "Medieval era – mid-20th century",
      materials: "Forged carbon-steel single-pointed head with flat hammer poll; straight ash hardwood shaft (Helm)",
      jargon: ["Keilhaue", "Spitzhaue", "Flözhaue", "schrämen", "Nacken"],
      hotspot: {
        type: "polygon",
        points: "300,708 465,714 465,744 360,750 356,1095 316,1095 316,750 300,745",
        badges: [{ x: 33.5, y: 43.5 }],
        crop: { x: 29, y: 34.5, w: 19, h: 22 },
        zOrder: 1
      },
      summary:
        "Traditional single-bladed forged coal pick (Keilhaue) used for centuries to undercut coal seams by pure muscle power before pneumatic tools arrived.",
      visual:
        "Standing tall in the narrow vertical bay beside pneumatic hammer #8, this full-size pick shows a single gently curved, tapering steel point extending right, balanced by a short flat hammer poll (Nacken) on the left, fitted onto a long straight weathered ash shaft.",
      practical:
        "The foundational extraction tool of manual mining (Handgewinnung). Hewers used the Keilhaue to undercut (schrämen) soft bands at the floor of a coal seam so overburden rock pressure (Gebirgsdruck) cracked and dropped the overhanging coal bench. The flat rear Nacken doubled as a hammer for driving wooden wedges and securing pit timbering.",
      science:
        "A concentrated kinetic wedge: swinging the ~1.5–2.5 kg head channels human muscular energy into a tiny tip area, exceeding coal's tensile/shear strength along natural cleavage planes (Schlechten). The slight inward blade arc matches the wrist's natural swing radius. Hardened steel tips dulled rapidly against pyrite nodules (Schwefelkies) or sandstone, requiring daily reforging and tempering by the colliery blacksmith (Grubenschmiede).",
      cultural:
        "Placed shoulder-to-shoulder beside pneumatic hammer #8, the Keilhaue creates a stark visual dialogue between pre-industrial handwork and 20th-century compressed-air power.",
      related: ["8", "12", "2", "13"]
    },
    {
      id: "8",
      number: 8,
      german: "Presslufthammer od. Pickhammer od. Abbauhammer",
      english: "Pneumatic Coal Pick / Air Hammer",
      category: "tools",
      era: "1920s – late 20th century (dominant Ruhr face tool 1925–1960)",
      materials: "Drop-forged alloy steel barrel and closed D-handle; hardened steel internal piston and valve; brass/steel air nipple",
      jargon: ["Abbauhammer", "Pickhammer", "Flottmann", "Rüttler", "Druckluft"],
      hotspot: {
        type: "rect",
        rects: [{ x: 35.5, y: 37.2, w: 10.5, h: 17.5 }],
        badges: [{ x: 40.8, y: 44.5 }],
        crop: { x: 34, y: 36.5, w: 14, h: 22 },
        zOrder: 1
      },
      summary:
        "Spark-free compressed-air percussive coal pick (~7–12 kg) that multiplied Ruhr hewer productivity from the 1920s through the postwar economic miracle.",
      visual:
        "Full-size, darkly patinated steel pneumatic hammer standing upright beside pick #7 with a chisel bit seated into a coal lump at the base. Clearly visible are the closed D-grip trigger handle at top, the threaded side compressed-air inlet nipple pointing left, the tapered piston barrel, and the lower bit retainer sleeve.",
      practical:
        "Connected by flexible rubber hose to the mine's compressed-air pipeline (Druckluftleitung), the Abbauhammer replaced hand picks across Ruhr faces—reaching >80% of total Ruhr coal output before full longwall mechanization with coal plows and drum shearers. Miners pressed its chisel bit into natural coal bedding planes to break off slabs directly into conveyors.",
      science:
        "Operating at 4–6 bar and ~0.8–1.4 m³/min airflow, an internal shuttle or flapper valve (Flatterventil) reciprocates a free-floating steel piston at 1,200–2,200 blows/min against the bit shank. Compressed air was chosen over electric hand motors because it was completely spark-free in explosive methane atmospheres, impervious to damp dust, and cooled the operator slightly through exhaust expansion. However, years of 20–35 Hz vibration inflicted Hand-Arm Vibration Syndrome (Weißfingerkrankheit), joint arthrosis (BK 2103), hearing loss (~110 dB), and heavy coal dust.",
      equations: [
        {
          title: "Operating Parameters (Typical Coal-Face Abbauhammer)",
          formula: "4–6 bar  |  1,200–2,200 blows/min  |  7–12 kg mass  |  ~0.8–1.4 m³/min air",
          note: "Spark-free pneumatic power eliminated motor-commutator ignition hazards in firedamp (Schlagwetter) zones."
        }
      ],
      cultural:
        "Pioneered by German firms like Heinrich Flottmann (Herne) and Hauhinco, the hammering roar of the Abbauhammer defined mid-century Ruhr mining and tripled daily output per miner during Germany's post-WWII Wirtschaftswunder.",
      related: ["12", "7", "9", "2"]
    },
    {
      id: "9",
      number: 9,
      german: "Ölkanne",
      english: "Oil Can (Small Spouted)",
      category: "lighting",
      era: "Late 19th – mid-20th century",
      materials: "Soldered galvanized tinplate (Weißblech) / sheet steel",
      jargon: ["Ölkanne", "Schmierkanne", "Lampenölkanne", "Rüböl"],
      hotspot: {
        type: "rect",
        rects: [{ x: 50.2, y: 42.5, w: 12.2, h: 6.8 }],
        badges: [{ x: 56.5, y: 46 }],
        crop: { x: 49.5, y: 41.5, w: 15.5, h: 8.5 },
        zOrder: 1
      },
      summary:
        "Compact, long-spouted tinplate oil can used underground for oiling pneumatic tools, mine-car bearings, or refilling early oil-wick lamps.",
      visual:
        "Sitting to the left of carved bust #10, this dark-patinated cylindrical sheet-metal can features a stepped filler neck with hinged lid, curved rear thumb-handle, and long slender angled pouring spout.",
      practical:
        "Point-of-use dispenser carried by fitters (Schlosser), drivers, or hewers. In earlier eras it carried rapeseed oil (Rüböl) to replenish open-flame Froschlampen (#16) mid-shift; in the mechanized era it delivered mineral lubricating oil directly into pneumatic pick (#8) air inlets, conveyor rollers, and mine-car axle bearings.",
      science:
        "The narrow tapered spout enables controlled drop-by-drop application into recessed oil cups without spilling combustible oil onto dry timber or coal dust. Tightly closing caps prevented abrasive coal grit from entering lubricants—vital because coal dust mixed with oil forms a grinding paste that rapidly scores pistons and bearings.",
      cultural:
        "Demonstrates that an underground colliery was a vast subterranean machine shop requiring constant preventative lubrication in total darkness.",
      related: ["11", "8", "16"]
    },
    {
      id: "10",
      number: 10,
      german: "Kohlenschnitzerei",
      english: "Coal Carving (Miner Bust Relief)",
      category: "culture",
      era: "Mid – late 20th century",
      materials: "Monolithic block of dense hard coal (Steinkohle / anthracite)",
      jargon: ["Kohlekunst", "Bergmannskunst", "Kumpel"],
      hotspot: {
        type: "rect",
        rects: [{ x: 61.5, y: 42.2, w: 16.5, h: 7.1 }],
        badges: [{ x: 69.5, y: 45.8 }],
        crop: { x: 60.5, y: 41, w: 18.5, h: 9 },
        zOrder: 2
      },
      summary:
        "The largest coal sculpture in the showcase: a detailed high-relief bust of a modern helmeted coal miner emerging from a raw fractured coal block.",
      visual:
        "Centered between oil cans #9 and #11, this substantial glossy black monolith frames the head and shoulders of a miner wearing a brimmed hard hat with a round brow cap lamp, carved directly out of the unworked rocky coal matrix.",
      practical:
        "Display centerpiece and prestigious retirement or jubilee trophy honoring decades of underground service.",
      science:
        "Sculpted from dense, low-cleat hard coal (see #1 for anthracite and cannel-coal fracture mechanics). Notice the contrast between the finely polished facial modeling and the raw stratified cleats left intact along the outer frame.",
      cultural:
        "Visually pairs the Carboniferous geology of the seam with the 20th-century safety-equipped miner—directly echoing helmet #4 in the adjacent bay.",
      related: ["1", "6", "4"]
    },
    {
      id: "11",
      number: 11,
      german: "Ölkanne",
      english: "Oil Can (Large Reservoir Can)",
      category: "lighting",
      era: "Early – mid-20th century",
      materials: "Heavy-gauge galvanized sheet steel / soldered tinplate",
      jargon: ["Vorratskanne", "Abfüllkanne", "Lampenstube"],
      hotspot: {
        type: "rect",
        rects: [{ x: 77.5, y: 38.8, w: 12.8, h: 10.5 }],
        badges: [{ x: 83.8, y: 44.5 }],
        crop: { x: 76.5, y: 37.5, w: 15, h: 12.5 },
        zOrder: 1
      },
      summary:
        "High-capacity galvanized steel reservoir oil can with a conical shoulder and wire-braced pouring spout for bulk underground oil supply.",
      visual:
        "Standing tall to the right of bust #10, this ~2–5 liter industrial can features a cylindrical drum body, conical tapered top leading to a wide filler neck, rear carrying handle, and thick pouring spout braced by a horizontal wire strut.",
      practical:
        "Unlike the personal pocket-sized #9 oiler, #11 functioned as a bulk transfer and refilling reservoir (Vorratskanne) used by machinists, haulage crews, and Lampenstube attendants to carry machine oil or lamp fuel to conveyor drives, hoists, and smaller cans.",
      science:
        "The soldered horizontal wire brace stabilizes the long pouring spout against bending or snapping when knocked against steel rail cars and roof props in narrow galleries (see #9 for lubricant cleanliness and fire-safety principles).",
      cultural:
        "Together, #9 and #11 illustrate the scale of underground logistics—from individual tool oiling to depot-level supply.",
      related: ["9", "8", "14"]
    },
    {
      id: "12",
      number: 12,
      german: "Flachmeißel als Vorsatzwerkzeug für den Pickhammer",
      english: "Flat Chisel Bits (Pneumatic Pick Attachments)",
      category: "tools",
      era: "1920s – late 20th century",
      materials: "Drop-forged, differentially heat-treated high-carbon / Cr-Mo alloy tool steel",
      jargon: ["Flachmeißel", "Breitmeißel", "Einsteckwerkzeug", "Bund"],
      hotspot: {
        type: "rect",
        rects: [{ x: 30.2, y: 51.2, w: 18.5, h: 7.6 }],
        badges: [{ x: 45.3, y: 55.2 }],
        crop: { x: 29.5, y: 50, w: 20, h: 9.5 },
        zOrder: 2
      },
      summary:
        "Interchangeable forged steel flat-chisel bits inserted into pneumatic pick #8 to cleave broad coal slabs cleanly along bedding planes.",
      visual:
        "Arranged along the bottom of the tall tool bay below #7 and #8 are multiple full-size insertable steel bits flanking a raw lump of coal: a stout collared flat chisel (Flachmeißel) blade-up on the right (tagged #12), a broad spade chisel beside #8's foot, and a third collared shank on the far left.",
      components: [
        { label: "Right Flat Chisel (#12)", detail: "Flared wedge blade oriented upward above a heavy collared shank (Einsteckende) with integral retaining collar (Bund)." },
        { label: "Left & Center Bits", detail: "Companion spade/chisel attachments showing worn shanks and a coal block demonstrating cleavage engagement." }
      ],
      practical:
        "While pointed moil bits (Spitzeisen) shattered hard sandstone bands, flat chisels (Flachmeißel) were driven parallel to natural bedding layers and coal cleats (Schlechten) to pry loose large, saleable lump coal rather than pulverizing it into dust.",
      science:
        "The pneumatic piston does not push steadily; it impacts the flat shank butt, sending an elastic compressive stress wave down the steel shaft at ~5,100 m/s. Differential heat treatment keeps the blade tip hard against abrasion while preserving ductile toughness in the collared shank (e.g., 22×82 mm or 25×108 mm standards) so 2,000 impacts/min neither shatter brittle steel nor mushroom the butt inside the hammer chuck.",
      cultural:
        "Hewers carried freshly forged bundles of sharpened bits into the face each shift and swapped worn ones at underground depots—sustaining a nonstop daily forging cycle at the surface blacksmith shop.",
      related: ["8", "7", "2"]
    },
    {
      id: "13",
      number: 13,
      german: "Hammer und Bergeisen (Schlegel) zum Symbol für den Bergbau arrangiert",
      english: "Hammer and Gad/Pick Arranged as the Mining Emblem",
      category: "tools",
      era: "16th century – Modern (working tools medieval – 18th c.)",
      materials: "Forged iron/steel heads on hardwood handles; painted museum inventory numbers BBM 42 034 and BBM 02 317",
      jargon: ["Schlägel und Eisen", "Fäustel", "Bergeisen", "Gezähe", "DIN 21800"],
      hotspot: {
        type: "rect",
        rects: [{ x: 5.5, y: 47.6, w: 23, h: 11.2 }],
        badges: [{ x: 17.5, y: 53.3 }],
        crop: { x: 4.5, y: 47, w: 25, h: 12.5 },
        zOrder: 1
      },
      summary:
        "Crossed miner's sledgehammer (Schlägel) and pick/gad (Bergeisen) forming the timeless mining emblem—bearing visible museum accession numbers BBM 42 034 and BBM 02 317.",
      visual:
        "Displayed in their own dedicated square niche, two full-size weathered tools cross in an X: a slender double-pointed pick (marked 'BBM 42 034' in white paint) lies in front angled top-right, while a rectangular double-faced hammer (marked 'BBM 02 317') rests behind angled top-left. Note two historical subtleties: the inventory sheet places '(Schlegel)' after Bergeisen rather than Hammer, and the cross is mirror-inverted compared to DIN 21800.",
      practical:
        "Before gunpowder blasting and coal picks, hard-rock miners (Schlägel-und-Eisen-Arbeit) held a short pointed Bergeisen loosely on a thin wooden stick in the left hand against the rock wall and struck it rhythmically with the ~1.5–2 kg Schlägel in the right hand, chipping narrow grooves millimeter by millimeter.",
      science:
        "Unlike a swung pickaxe, the traditional Bergeisen sat loosely on a slender wooden handle (Helm/Riemen) so shockwaves from hammer strikes would not snap the wood or sting the miner's wrist—the stick simply aimed the steel wedge and protected fingers from glancing blows in flickering tallow light. Under DIN 21800, the Schlägel lies in front with its head top-left and handle bottom-right (ready for the right hand to grasp in the dark).",
      cultural:
        "Documented on mining seals, boundary stones, uniforms, and colliery gates since the 14th–16th centuries, Schlägel und Eisen (⚒) is the universal badge of mining. Upright, it signifies an active colliery; rotated 180° upside-down on surveyor maps (Markscheiderkarten), it designates an abandoned or closed mine (auflässiger Bergbau).",
      related: ["7", "2", "1"]
    },
    {
      id: "14",
      number: 14,
      german: "Miniatur einen kl. Kohlewagens (Lore)",
      english: "Miniature Small Coal Mine Car (Förderwagen)",
      category: "transport",
      era: "Model of late 19th – late 20th-century steel coal tub",
      materials: "Painted matte blue-grey sheet steel body, cast-iron flanged wheels, riveted nameplate on narrow-gauge track base",
      jargon: ["Förderwagen", "Lore", "Grubenwagen", "Hunte", "Kreiselwipper"],
      hotspot: {
        type: "rect",
        rects: [{ x: 4.5, y: 59, w: 24.5, h: 9.6 }],
        badges: [{ x: 16.8, y: 63.3 }],
        crop: { x: 3.5, y: 58.2, w: 26.5, h: 11 },
        zOrder: 1
      },
      summary:
        "Precision sheet-steel scale model of a classic Ruhr narrow-gauge coal mine car (Förderwagen), likely crafted as a colliery workshop apprentice piece.",
      visual:
        "Filling the niche beneath #13, this finely engineered metal miniature rests on ballasted wooden-sleeper rails. Clearly visible are the rounded-bottom blue-grey sheet-steel tub with rolled top rim, riveted front/side builder's plate, perforated cast-iron flanged wheels (Spurkranzräder), and end coupling hooks.",
      practical:
        "The modular freight container of underground coal mining (typically 750–1,000 L up to 3,000+ L capacity). Loaded at the seam loading point, Förderwagen rolled in trains hauled by horses (#3) or locomotives to the shaft landing (Füllort), entered multi-deck cages (#15), ascended to the pithead, and rotated 360° inside surface rotary tipplers (Kreiselwipper) to dump coal into the washery.",
      science:
        "The curved tub floor eliminated sharp corners where wet coal fines could stick inside a rotary tippler, while the rolled upper rim resisted rock-fall denting. Standardization under DIN 20550 (commonly 600 mm track gauge in the Ruhr) ensured uniform wheelsets, buffer heights, and semi-automatic couplings—reducing finger-crushing coupling accidents across miles of interconnected galleries.",
      cultural:
        "Full-size retired Förderwagen filled with flowers stand today as familiar roadside monuments across Ruhr, Saar, and Aachen mining towns; precision scale models like this were prized apprentice masterpieces (Lehrlingsarbeiten) in colliery workshops.",
      related: ["3", "15", "2"]
    },
    {
      id: "15",
      number: 15,
      german: "gefasste Förderseile",
      english: "Ferruled / Mounted Hoist Rope Specimens (Set of 3)",
      category: "transport",
      era: "Late 19th century (Koepe era) – Modern",
      materials: "Cold-drawn high-tensile steel wires (~1,570–1,960+ N/mm²) over lubricated fiber/steel cores, bound in pressed steel ferrules",
      jargon: ["Förderseil", "Dreikantlitzenseil", "Rundlitzenseil", "Koepe-Förderung", "Seilfahrt"],
      hotspot: {
        type: "rect",
        rects: [{ x: 30, y: 59.5, w: 19.5, h: 9.2 }],
        badges: [{ x: 39.5, y: 62.5 }],
        crop: { x: 29.2, y: 58.8, w: 21, h: 10.6 },
        zOrder: 1
      },
      summary:
        "Three full-scale cross-sectional winding-rope samples—showing triangular-strand, cut end-face geometry, and multi-strand round hoist cables.",
      visual:
        "Occupying the central niche beside #14 are three bound ('gefasste') full-scale steel rope specimens: (left) a heavy vertical shaped-strand rope—specifically a triangular-strand (Dreikantlitzen) or flattened-strand Lang's lay construction with wide, flat bearing surfaces on a four-footed stand; (center) a short tilted cross-section revealing the symmetric ring of outer steel strands packed around the central core (Seele); and (right) a slightly slimmer multi-strand round winding rope (Rundlitzenseil).",
      components: [
        { label: "Left Vertical Specimen", detail: "Heavy shaped-strand (Dreikantlitzen / Lang's lay) shaft winding rope bound top and bottom with steel ferrules for high pulley contact area." },
        { label: "Center Cross-Section Slice", detail: "Short ferruled section angled on a wooden wedge displaying internal strand compaction around the central core (Seele)." },
        { label: "Right Vertical Specimen", detail: "Classic multi-strand round-strand steel hoist rope (Rundlitzenseil) on a matching metal base." }
      ],
      practical:
        "Suspended multi-deck cages carrying over 100 miners per trip during shift changes (Seilfahrt) and skips hoisting 20–40 tons of coal up vertical shafts 800–1,500+ m deep at speeds reaching 16–20 m/s.",
      science:
        "In 1877, Carl Friedrich Koepe pioneered friction shaft hoisting (Treibscheibenförderung) at Zeche Hannover in the Ruhr, passing the rope over a single grooved pulley via Euler–Eytelwein belt friction (T₁/T₂ ≤ e^(μα)) balanced by a tail rope (Unterseil) beneath the cages. Triangular-strand (Dreikantlitzen) ropes pack ~60%+ metallic fill and present broad flat wear faces against pulley liners, cutting contact stress and wire fatigue. Under German TAS shaft regulations, ropes required daily checks, inductive electromagnetic internal wire-break testing, safety factors of 6.5–9.5×, and mandatory retirement after 2–3 years.",
      equations: [
        {
          title: "Koepe Friction Hoist & Safety Law",
          formula: "T₁ / T₂ ≤ e^(μα)   |   Tensile grade: 1,570–1,960 N/mm²   |   Safety factor: 6.5–9.5×",
          note: "Mandatory statutory rope replacement (Seilwechsel) turned cut, ferruled segments into cherished colliery keepsakes."
        }
      ],
      cultural:
        "When a shaft rope was retired, the colliery workshop bound and polished short sections (gefasste Seilmuster) as prestigious gifts for engineers and apprentices—tangible slices of the steel thread on which every miner's life depended.",
      related: ["14", "3", "19"]
    },
    {
      id: "16",
      number: 16,
      german: "div. Grubenlampen (Karbit, Öl) alle mit offener Flamme",
      english: "Assorted Open-Flame Mine Lamps (Carbide & Oil)",
      category: "lighting",
      era: "17th century – early 20th century (outlawed in gassy coal mines 1880s–1910s)",
      materials: "Forged iron, cast/spun brass, sheet tinplate, hardwood (Blende), glass panes, cotton/hemp wicks",
      jargon: ["Froschlampe", "Ruhrfrosch", "Karbidlampe", "Freiberger Blende", "Geleucht", "Rüböl"],
      hotspot: {
        type: "rect",
        rects: [{ x: 51, y: 50.2, w: 40.5, h: 7 }],
        badges: [{ x: 71.5, y: 53.5 }],
        crop: { x: 50, y: 49.5, w: 43, h: 8.5 },
        zOrder: 1
      },
      summary:
        "Eight historic open-flame mine lamps—spanning smoky iron oil-wick Frösche, a wooden Freiberger Blende, and dazzling early-1900s acetylene carbide lamps.",
      visual:
        "Lined across the middle-right lamp shelf are eight distinct open-flame artifacts illustrating three centuries of pre-safety illumination before enclosed safety lamps (#17).",
      components: [
        { label: "1. Tall Brass/Dark Carbide Lamp (far left)", detail: "Two-chamber acetylene lamp (lower CaC₂ pot, upper water tank) with stirrup frame and decorative fleur-de-lis suspension finial." },
        { label: "2. Small Brass Reflector Carbide Lamp (front left)", detail: "Compact deputy's/cap carbide lamp with polished circular brass reflector behind the burner nozzle." },
        { label: "3. Dark Parabolic Carbide Lamp (back left)", detail: "Blackened carbide lamp fitted with a deep concave dish reflector to project a forward beam." },
        { label: "4. Iron Froschlampe (center-left)", detail: "Classic open oval iron rapeseed-oil pan with upturned wick spout suspended inside an arched wrought-iron bow with hook and chain pick." },
        { label: "5. Spouted Brass Oil Lamp (center front)", detail: "Boat-shaped brass oil reservoir (Schnauzenlampe) with curved finger handle and tapered front wick spout." },
        { label: "6. Glazed Box Lantern (center back)", detail: "Tall sheet-metal draft-shielded lantern with glass panes, curved chimney cap, and wooden grip handle." },
        { label: "7. Globular Brass Lamp (right-center)", detail: "Compact spherical/ovoid brass open-flame lamp with screw-joined body and slender wire bail." },
        { label: "8. Wooden Freiberger Blende & Mini Oil Lamp (far right)", detail: "Arched hardwood draft-shield box (Blende) paired in front with a miniature copper/brass spouted lamp showing a white cotton wick." }
      ],
      practical:
        "Hung from wooden roof props via the hook or carried by hand/chest strap, these lamps provided the miner's sole light in pitch darkness. Early oil Frösche burned smoky rapeseed oil (~0.5–1 candela); around 1900, carbide lamps delivered ~10–20 candela of brilliant white flame—greatly prized in ore, potash, and non-gassy mines.",
      science:
        "In a carbide lamp, a needle valve drips water onto solid grey calcium carbide (CaC₂) in the lower chamber, releasing flammable acetylene gas (C₂H₂) that burns brightly at a fine nozzle. Yet in hard-coal mines releasing trapped methane (CH₄), any open flame is lethal: between ~4.4% and 16.5% CH₄ in air, firedamp (Schlagwetter) detonates instantaneously—often triggering even deadlier secondary coal-dust explosions. Consequently, Prussian authorities progressively outlawed open flames in gassy Ruhr coal mines.",
      equations: [
        {
          title: "Acetylene Generation & Explosive Firedamp Range",
          formula: "CaC₂ + 2 H₂O → C₂H₂↑ + Ca(OH)₂   (ΔH ≈ −128 kJ/mol)",
          note: "Exposed oil or acetylene flames ignite methane-air mixtures (Schlagwetter) between ~4.4% and 16.5% CH₄ by volume."
        }
      ],
      cultural:
        "The Froschlampe and wooden Freiberger Blende remain the most cherished emblems of early mining heritage, still carried in ceremonial torchlight Bergparaden and displayed during traditional Christmas-Eve Mettenschichten.",
      related: ["17", "9", "4", "C"]
    },
    {
      id: "17",
      number: 17,
      german: "div. Grubenlampen (elektr., Benzin)",
      english: "Assorted Safety & Electric Mine Lamps (Benzine & Electric)",
      category: "lighting",
      era: "1880s – late 20th century",
      materials: "Brass, steel, thick borosilicate glass cylinder, double wire-gauze mesh (Drahtkorb), cast-metal battery boxes, NiCd / lead-acid cells",
      jargon: ["Sicherheitslampe", "Wetterlampe", "Wolflampe", "Aureole", "Drahtkorb", "Ableuchten"],
      hotspot: {
        type: "rect",
        rects: [{ x: 50.8, y: 59.4, w: 41.2, h: 9.3 }],
        badges: [{ x: 60.5, y: 64 }],
        crop: { x: 50, y: 58.5, w: 43.5, h: 11 },
        zOrder: 1
      },
      interactiveWidget: "aureole-simulator",
      summary:
        "Eight explosion-proof lamps tracing the leap from Carl Wolf's benzine wire-gauze Wetterlampe—used to detect methane via the blue Aureole—to sealed electric accumulator lamps.",
      visual:
        "Filling the shelf directly below #16 are eight distinct safety and electric mine lamps (plus unnumbered pewter miner figurine C standing center-right).",
      components: [
        { label: "1. Yellow-Globe Electric Signal Lamp (far left)", detail: "Rectangular steel accumulator body topped with a yellow glass dome in a protective wire cage for shaft signaling or deputy markers." },
        { label: "2. Slender Pillar Safety Lamp (second from left)", detail: "Tall narrow cylindrical metal hand lamp with vertical protector rods framing a glass tube." },
        { label: "3. Heavy Corded Cap/Belt Lamp (third from left, back)", detail: "Rugged steel/alloy battery box with coiled cable leading to a round headlamp—mid-century precursor to #4/#5." },
        { label: "4. Classic Benzine Wetterlampe (center-right, behind figurine C)", detail: "Wolf-system flame safety lamp showing fuel font (Benzintopf), thick glass cylinder behind brass/steel guard rods, and tall perforated bonnet shielding the double wire gauze." },
        { label: "5–8. Four Electric Box/Spotlight Hand Lamps (right)", detail: "Slim box handlamp, high-handle deputy's searchlight (Handscheinwerfer), compact directional inspector lamp, and square-base locomotive/inspection spotlight." }
      ],
      practical:
        "From the 1880s to the 1920s, benzine safety lamps served as miners' primary safe illumination. Once brighter electric battery lamps took over general lighting, deputies (Steiger) and ventilation officers (Wettermänner) continued carrying the benzine Wetterlampe right into the late 20th century as a live atmospheric methane and oxygen detector.",
      science:
        "Building on Humphry Davy's 1815 principle, Carl Wolf (1883/84) enclosed a clean-burning light-benzine wick flame inside a thick glass cylinder and twin concentric iron/brass wire-gauze chimneys (~144 apertures/cm²), adding an internal percussion/flint relighter and an electromagnet-only magnetic lock (Magnetverschluss). Even if methane enters and burns inside the lamp, the metal mesh conducts heat away rapidly enough to cool gas below CH₄'s auto-ignition temperature (~595–650 °C), preventing explosion outward. To test for gas (Ableuchten), the flame was turned down to a tiny non-luminous bead and raised toward the roof; buoyant CH₄ produced a faint blue conical flame cap—the Aureole—measuring 1% to 5% CH₄, while dimming/extinguishing near the floor warned of <17% O₂ or CO₂ (matte Wetter).",
      equations: [
        {
          title: "Visual Methane Reading (Aureole Scale)",
          formula: "1% CH₄: faint halo  |  2% CH₄: ~7 mm blue cone  |  3% CH₄: ~13 mm spire  |  ≥4.4% CH₄: LEL — Evacuate!",
          note: "Interactive simulator below lets you test how the Wetterlampe flame responds to rising methane or oxygen deficiency."
        }
      ],
      cultural:
        "The brass Wolf Wetterlampe is the unmistakable personal icon of the German coal miner—representing both solidarity ('Ein Licht im Dunkeln') and physics conquering invisible subterranean death.",
      related: ["16", "4", "5", "C"]
    },
    {
      id: "18",
      number: 18,
      german: "CO-Filtertasche, CO-Filter, Alkalipatrone aus einem Atemgerät, Atemmaske",
      english: "CO-Filter Pouch, CO Self-Rescuer, Alkali Cartridge & Breathing Mask",
      category: "safety",
      era: "1950s – Modern (post-1946 Grimberg disaster reforms)",
      materials: "Rubberized canvas/leather, hermetically sealed steel (Auer W 65 / Dräger FSR type), painted sheet-steel CO₂ cartridge, molded EPDM/neoprene full-face mask",
      jargon: ["CO-Selbstretter", "Filterselbstretter", "Hopkalit", "Alkalipatrone", "Atemkalk", "Grubenwehr"],
      hotspot: {
        type: "rect",
        rects: [{ x: 4, y: 69.3, w: 45.8, h: 5.5 }],
        badges: [{ x: 26.5, y: 72 }],
        crop: { x: 3, y: 68.5, w: 47.5, h: 7 },
        zOrder: 1
      },
      summary:
        "Four-piece respiratory rescue suite bridging everyday miner survival (belt-worn Hopcalite CO self-rescuer) and heavy Grubenwehr closed-circuit rebreather equipment.",
      visual:
        "Arranged sequentially left to right across the narrow shelf above #19 and #20 are all four named elements in authentic used condition.",
      components: [
        { label: "1. CO-Filtertasche (far left)", detail: "Rugged canvas-and-leather belt pouch with buckled flap shielding the self-rescuer canister from impact and corrosive mine water." },
        { label: "2. CO-Filter / CO-Selbstretter (second from left)", detail: "Upright hermetically sealed rounded-rectangular steel canister (Auer W 65 / Dräger FSR geometry) with intact top tear latch, housing a single-use mouthpiece, nose clip, and head harness." },
        { label: "3. Alkalipatrone (third from left)", detail: "Horizontal heavy cylindrical/oval steel CO₂-absorbent canister removed from a closed-circuit Grubenwehr oxygen rebreather (e.g., Dräger BG 174)." },
        { label: "4. Atemmaske (far right)", detail: "Molded black rubber full-face respirator mask (Vollmaske) with wide clear visor and side breathing/valve assembly." }
      ],
      practical:
        "Mandatory personal CO self-rescuers were carried on the belt by every miner from the 1950s onward to escape odorless carbon monoxide (CO) fire gases for 60–90 minutes toward fresh intake airways (requiring ≥17% ambient O₂). By contrast, volunteer Grubenwehr mine-rescue crews wore closed-circuit oxygen rebreathers paired with the Alkalipatrone and full-face mask for up to 4 hours of fully atmosphere-independent rescue in oxygen-free smoke.",
      science:
        "In the CO self-rescuer, inhaled air first passes through a particulate filter and desiccant drying bed (moisture instantly poisons the catalyst), then over granulated Hopcalite (MnO₂/CuO), which catalytically oxidizes lethal CO into harmless CO₂—an intensely exothermic reaction heating inhaled air to 60–90 °C+ (miners were drilled never to pull out the hot mouthpiece!). Inside a Grubenwehr rebreather's Alkalipatrone, soda lime / alkali hydroxide (Ca(OH)₂ activated with NaOH/KOH) scrubs exhaled ~4% CO₂ into solid calcium carbonate while a 200-bar oxygen cylinder replenishes O₂.",
      equations: [
        {
          title: "Self-Rescuer Hopcalite Catalysis & Rebreather CO₂ Scrubbing",
          formula: "2 CO + O₂ —(MnO₂/CuO)→ 2 CO₂  (ΔH = −566 kJ/mol)   |   CO₂ + Ca(OH)₂ → CaCO₃ + H₂O",
          note: "Strong heat generation in both units required metallic heat exchangers (self-rescuer) or ice/phase-change coolers (rebreather)."
        }
      ],
      cultural:
        "Forged from tragedy: after the 1946 Zeche Grimberg III/IV disaster killed 405 miners—mostly from CO poisoning—German mining pioneered mandatory personal self-rescuers and built the Essen Grubenwehr into a world benchmark.",
      related: ["19", "20", "5", "23"]
    },
    {
      id: "19",
      number: 19,
      german: "Erste Hilfe Behälter (Bombe)",
      english: "Underground First-Aid Container ('The Bomb')",
      category: "safety",
      era: "Mid – late 20th century (post-1970s green-cross DIN signage)",
      materials: "Heavy-gauge spun/welded aluminum cylinder, rubber gasket, toggle latches, steel carrying handles",
      jargon: ["Verbandbombe", "Sanitätsbombe", "Grubenverbandbüchse", "DIN 23405", "Heilgehilfe"],
      hotspot: {
        type: "rect",
        rects: [{ x: 4.5, y: 76.8, w: 16, h: 21.2 }],
        badges: [{ x: 12.5, y: 86.5 }],
        crop: { x: 3.5, y: 75.8, w: 18, h: 22.8 },
        zOrder: 1
      },
      summary:
        "Waterproof, crush-resistant aluminum underground trauma cylinder (DIN 23405) nicknamed 'the Bomb'—complete with legible first-responder checklists beneath its green cross.",
      visual:
        "Standing upright in the bottom-left bay (~60–75 cm tall), this battered aluminum cylinder features a hemispherical domed hinged lid with top grab loop, welded side handle, and a bold green-and-white First-Aid cross above an original emergency label titled 'Für den Nothelfer' (accident reporting items) and 'Versorgung durch den Nothelfer' (step-by-step wound, fracture, and transport care).",
      practical:
        "Stationed at every active district (Revier), shaft landing, and haulage junction alongside a steel basket stretcher (Schleifkorb, DIN 23400). Trained miner first-aiders (Heilgehilfen) rushed the Bombe directly to crush, fracture, or burn sites underground. (Distinct from the much larger 2.5 m 'Dahlbuschbombe' borehole rescue capsule of 1955/1963, though both share the miners' nickname.)",
      science:
        "Standard rectangular metal or plastic boxes rapidly rust, crush under roof falls, or admit damp coal dust. A cylindrical monocoque aluminum shell provides maximum radial crush resistance at minimum weight; its domed lid sheds dripping water and falling debris; and the clamped rubber-gasketed seal preserves sterile bandages, burn dressings, and splints for years in hot, humid mines.",
      cultural:
        "Its blunt, affectionate nickname 'Bombe' typifies the dry gallows humor and practical resilience of Ruhr and Saar mining crews.",
      related: ["18", "20", "24"]
    },
    {
      id: "20",
      number: 20,
      german: "Sprengstoffbehälter (Munikiste), wird auf dem Rücken getragen",
      english: "Backpack Explosives Carrying Case ('Ammo Box')",
      category: "safety",
      era: "Mid – late 20th century",
      materials: "Signal-red non-sparking antistatic rigid box (vulcanized fiber / reinforced polymer / rubber-lined non-sparking shell), padlock, tan leather backpack straps",
      jargon: ["Munikiste", "Sprengstofftragekasten", "Schießkiste", "Schießmeister", "Wettersprengstoff"],
      hotspot: {
        type: "rect",
        rects: [{ x: 23, y: 75.8, w: 26, h: 21.2 }],
        badges: [{ x: 35.8, y: 88.5 }],
        crop: { x: 22, y: 74.8, w: 28, h: 22.8 },
        zOrder: 1
      },
      summary:
        "Signal-red, padlocked, antistatic backpack explosives case worn exclusively by licensed shotfirers (Schießmeister) to carry blasting cartridges into stone headings.",
      visual:
        "Dominating the bottom-center-left bay, this rigid signal-red rectangular case displays a hinged top lid with recessed handle, a real padlock hanging through the front hasp, faint white stenciled warnings on the front panel, and curved tan leather shoulder straps arcing overhead.",
      practical:
        "Used by certified Schießmeister (blasters) to carry metered quantities of firedamp-safe permissible explosives (Wettersprengstoffe) from the underground explosives magazine through narrow, trackless galleries and staple-shaft ladders straight to rock-tunneling or coal faces.",
      science:
        "Under strict German explosives law (SprengG, 2. SprengV, and state Bergverordnungen), explosives and electric detonators (Zünder) were strictly forbidden from sharing an undivided compartment—detonators traveled separately in an insulated chest/hip pouch (Zündertasche). Non-sparking antistatic construction prevents electrostatic discharge or thermite sparks (avoiding rusty steel / bare aluminum contact), while hands-free backpack straps protect cartridges during ladder climbs and the personal padlock guarantees unbroken key custody.",
      cultural:
        "The Schießmeister held extraordinary legal and moral authority underground—driving miles of rock cross-cuts (Querschläge) safely through methane-bearing coal measures.",
      related: ["18", "19", "17"]
    },
    {
      id: "21",
      number: 21,
      german: "Wäschenetz (Pöngel) u. Sicherheitsschuhe",
      english: "Laundry Net (Pöngel) and Safety Boots",
      category: "kaue",
      era: "Mid – late 20th century",
      materials: "Knotted open-mesh cotton/synthetic laundry net; thick full/split-grain leather boots with cleated rubber soles, hardened steel toe caps, and steel midsoles",
      jargon: ["Pöngel", "Püngel", "Lohnmarke", "seinen Pöngel packen", "Grubensicherheitsschuhe"],
      hotspot: {
        type: "rects",
        rects: [
          { x: 50.8, y: 70.5, w: 15.2, h: 17.8 },
          { x: 51, y: 89.2, w: 15, h: 8 }
        ],
        badges: [{ x: 58.5, y: 80 }],
        crop: { x: 50, y: 69.8, w: 17, h: 27.8 },
        zOrder: 1
      },
      summary:
        "Everyday shift-end essentials in the Waschkaue: the miner's knotted Pöngel laundry net bulging with soiled clothes, paired below with heavy steel-toe leather mining boots.",
      visual:
        "Occupying the left column of the bottom-right Waschkaue bay: above hangs a large cream knotted-string mesh sack stuffed full of workwear; resting directly on the floor below is a well-worn pair of ankle-high brown/black lace-up leather safety boots.",
      components: [
        { label: "Wäschenetz (Pöngel)", detail: "Open-mesh string sack pinned shut after shifts with a numbered safety-pin tag (Lohnmarke) for colliery or home laundering." },
        { label: "Sicherheitsschuhe", detail: "Rugged ankle-high mining boots with reinforced rounded steel toe caps, speed-lacing hooks, and thick cleated soles." }
      ],
      practical:
        "Miners packed sweaty, coal-blackened undergarments and shirts into their Pöngel, sealed it with a numbered Lohnmarke safety pin, and submitted it to the colliery washery (or slung it home)—the mesh allowed hot wash water and spin-drying right through the closed sack without mixing up individual garments. High-ankle safety boots protected feet across sharp stone ballast, wet rail ties, and steel conveyor decks.",
      science:
        "German mining safety boots (DIN 23302 / EN ISO 20345 S3) integrate arched steel toe caps tested to absorb 200 Joules of impact (20 kg falling 1 m) and resist 15 kN static crush load, plus flexible spring-steel midsoles withstanding ≥1,100 N against protruding timber nails, alongside antistatic slip-resistant soles.",
      equations: [
        {
          title: "Safety Footwear Protection Standards (DIN 23302 / S3)",
          formula: "200 J impact energy  |  15 kN compression load  |  ≥1,100 N midsole puncture resistance",
          note: "Antistatic outsole dissipation prevents electrostatic spark buildup underground."
        }
      ],
      cultural:
        "The dialect word Pöngel lives on across the Ruhrgebiet in the saying 'seinen Pöngel packen' ('to pack up your bundle / call it a day'), honoring both underground labor and the Bergmannsfrauen who scrubbed coal dust from families' wash before industrial mine laundries took over.",
      related: ["22", "24", "23"]
    },
    {
      id: "22",
      number: 22,
      german: "Kauenhaken mit Arbeitskleidung",
      english: "Washhouse Clothes Hoist with Work Clothes",
      category: "kaue",
      era: "Late 19th century (1880s/90s Ruhr introduction) – 2018",
      materials: "Galvanized steel chain and four-prong hook frame with stamped soap dish, bar of soap, cotton-twill work clothes (Zwillich), and wire basket (Kauenkorb)",
      jargon: ["Kauenhaken", "Waschkaue", "Schwarzkaue / Weißkaue", "Kauenkorb", "Himmel der Bergleute"],
      hotspot: {
        type: "rect",
        rects: [{ x: 65.5, y: 69.5, w: 18.5, h: 27 }],
        badges: [{ x: 74.8, y: 75.5 }],
        crop: { x: 64.5, y: 68.8, w: 20.5, h: 28.5 },
        zOrder: 1
      },
      summary:
        "Iconic ceiling-suspended Waschkaue clothes hoist—complete with soap dish, soap bar, blue-grey cotton work clothes, and wire gear basket.",
      visual:
        "Hanging from the ceiling of the bottom-right bay on a galvanized chain, this complete Kaue hoist displays an arched top bail crowning a stamped metal dish holding a real white soap bar, four prongs draped in pale blue-grey cotton workwear and a towel, a wire-mesh Kauenkorb suspended beneath, and a dark pouch on the right hook.",
      components: [
        { label: "Kauenhaken & Soap Dish", detail: "Galvanized ceiling-chain hook assembly featuring an integral metal tray holding white washhouse soap." },
        { label: "Arbeitskleidung (Grubenzeug)", detail: "Durable cotton twill work shirt/jacket and trousers plus woven washcloth hanging from the prongs." },
        { label: "Kauenkorb", detail: "Ventilated wire-mesh basket suspended below the garments for boots, brushes, belt, or helmet." }
      ],
      practical:
        "German collieries split changing halls into a clean Weißkaue (street clothes) and dirty Schwarzkaue (underground workwear), each equipped with thousands of numbered chains padlocked to floor benches. After showering with crewmates (Buckelschrubben) post-shift, miners hoisted damp work clothes high into the warm rafters until the next shift.",
      science:
        "The Kauenhaken solved hygiene, space, and drying in one stroke: leaving tiled floors bare permitted rapid daily hosing and disinfection; warm air rising from steam pipes convectively dried soaked cotton overnight and exhausted humidity through roof lanterns—drastically curbing fungal infections and helping defeat the devastating 1890s–1900s Ruhr hookworm epidemic (Wurmkrankheit).",
      cultural:
        "Thousands of clothes hooks floating under towering steel roof trusses earned the poetic nickname 'Himmel der Bergleute' ('Miners' Heaven')—memorably preserved at UNESCO heritage site Zeche Zollverein in Essen.",
      related: ["21", "23", "24", "4"]
    },
    {
      id: "23",
      number: 23,
      german: "alter Lederhelm",
      english: "Old Hard-Leather Mining Helmet",
      category: "safety",
      era: "1920s – 1950s",
      materials: "Thick vegetable-tanned, boiled/heat-molded cowhide leather (Hartleder), stitched central crest, metal ventilation grommets",
      jargon: ["Lederhelm", "Lederkappe", "Schachthut", "Steinfall"],
      hotspot: {
        type: "rect",
        rects: [{ x: 85.2, y: 71.5, w: 10.2, h: 8 }],
        badges: [{ x: 90.3, y: 75.5 }],
        crop: { x: 84, y: 70.5, w: 12.5, h: 10 },
        zOrder: 1
      },
      summary:
        "Early 20th-century molded cowhide hard-leather helmet—marking the first generation of serious cranial rock-fall protection before moisture-proof plastics (#4).",
      visual:
        "Mounted in profile on the far-right interior wall of the Kaue compartment, showing a dark rounded boiled-leather dome, stitched top reinforcement ridge, small side ventilation eyelets, flared rear neck apron (Nackenschutz), and faint painted white numbering ('19...') along the lower rim.",
      practical:
        "Worn underground from the late 1920s through the 1950s as miners transitioned from soft peaked cloth caps (Schirmmützen) to rigid head protection against falling roof fragments (Steinfall) and low steel cross-beams.",
      science:
        "Pressed boiled leather offered vital puncture resistance and natural electrical insulation. However, in hot, humid deep workings (80–95% relative humidity, 30+ °C), sweat and dripping shaft water gradually softened, warped, and rotted organic leather—weaknesses definitively solved in the 1960s by injection-molded thermoplastics and fiberglass (#4).",
      cultural:
        "Directly links the historic felt Schachthut tradition to modern synthetic safety helmets across the diagonal of the cabinet.",
      related: ["4", "24", "22"]
    },
    {
      id: "24",
      number: 24,
      german: "Schienbeinschoner",
      english: "Miner's Shin Guard",
      category: "safety",
      era: "Mid – late 20th century",
      materials: "Molded vulcanized fiber / stiffened leather / padded composite shell with rear leather buckle straps",
      jargon: ["Schienbeinschoner", "Beinschutz", "Knieschoner", "Panzerförderer"],
      hotspot: {
        type: "rect",
        rects: [{ x: 82.5, y: 87.8, w: 12.2, h: 8 }],
        badges: [{ x: 88.5, y: 91.8 }],
        crop: { x: 81.5, y: 86.5, w: 14.5, h: 10.5 },
        zOrder: 2
      },
      summary:
        "Curved impact-absorbing shin shield worn between boot and knee to protect the exposed tibia against tumbling coal and steel conveyor edges.",
      visual:
        "Resting upright on the bottom-right corner floor directly below helmet #23, this single semi-cylindrical curved protective shield displays dark rear fastening straps protruding rightward and authentic heavy underground abrasion.",
      practical:
        "Strapped over work trousers by coal-face hewers, timbermen, and loaders (often alongside rubber knee pads, Knieschoner). Underground shin blows were notoriously frequent and painful—caused by tumbling coal slabs, flying pneumatic-pick chips, swinging timber props, or shins striking sharp steel spill-plates on shaker and armored face conveyors (Panzerförderer).",
      science:
        "Because the human tibia sits immediately beneath thin skin with almost no muscle padding, point impacts easily cause painful bone bruises, hairline fractures, or lacerations prone to coal-dust infection. The arched shell distributes localized impact forces over a broad area while interior padding damps peak deceleration.",
      cultural:
        "Paired with steel-toe boots (#21) and hard hats (#23/#4), shin guards demonstrate how mining safety broadened from catastrophic explosion prevention to holistic everyday ergonomic protection.",
      related: ["21", "23", "19", "22"]
    },
    {
      id: "A",
      number: "A",
      unnumbered: true,
      german: "Arschleder / Bergleder (unnummeriert)",
      english: "Miner's Leather Seat Apron ('Glückauf')",
      category: "culture",
      era: "Early – mid-20th century ceremonial/decorative example (working tool 16th–19th c.)",
      materials: "Light-tan split-bottom cowhide leather with rear buckle straps and black Fraktur ink artwork",
      jargon: ["Arschleder", "Bergleder", "Glückauf", "Ledersprung"],
      hotspot: {
        type: "rect",
        rects: [{ x: 36, y: 14.8, w: 26, h: 11.8 }],
        badges: [{ x: 49, y: 20.5 }],
        crop: { x: 34, y: 13.5, w: 30, h: 14 },
        zOrder: 1
      },
      summary:
        "Unnumbered contextual centerpiece hanging between crossed shovels #2: a light-tan leather Arschleder inscribed 'Glückauf' around an illustration of a glowing safety lamp and initial 'P.'",
      visual:
        "Suspended centrally on the upper back wall between the two crossed #2 shovels, this shaped split-bottom leather seat apron features dangling leg/waist straps and crisp black Fraktur lettering reading 'Glückauf' above a radiating Wolf-style safety lamp and lowercase 'p.' / 'P.'.",
      practical:
        "Originally buckled around the miner's waist covering the buttocks so he could slide down steep wooden chutes (Rutschen) into inclined seams, sit on cold wet rock without soaking his trousers, and shield against jagged strata. By the 20th century, decorated examples served strictly as ceremonial guild regalia and retirement keepsakes.",
      science:
        "Thick vegetable-tanned leather provided high abrasion resistance, low sliding friction on wet boards, and thermal insulation against chilly damp rock walls.",
      cultural:
        "Alongside Schlägel und Eisen, the Arschleder is a supreme symbol of miner identity—immortalized in the academic initiation rite of the Ledersprung ('leap over the leather apron'), where new mining students jump across an Arschleder held by elders to join the fraternity of miners.",
      related: ["2", "13", "17", "B"]
    },
    {
      id: "B",
      number: "B",
      unnumbered: true,
      german: "Zwei Zierteller mit Zechenmotiven (unnummeriert)",
      english: "Pair of Blue-and-White Commemorative Colliery Plates",
      category: "culture",
      era: "20th century",
      materials: "Glazed ceramic with cobalt-blue transfer-printed colliery landscapes and floral rims",
      jargon: ["Zierteller", "Zeche", "Förderturm", "Gute Stube"],
      hotspot: {
        type: "rects",
        rects: [
          { x: 12, y: 23.4, w: 14, h: 6.5 },
          { x: 71.5, y: 24.2, w: 13.5, h: 6.4 }
        ],
        badges: [
          { x: 18.5, y: 26.5 },
          { x: 78, y: 27.3 }
        ],
        crop: { x: 10.5, y: 22.5, w: 17, h: 8.5 },
        zOrder: 1
      },
      summary:
        "Two unnumbered Delft-style cobalt-blue ceramic wall plates framing horse train #3, depicting classic German colliery skylines with headframes and smokestacks.",
      visual:
        "Mounted symmetrically above the left and right ends of miniature horse train #3, each scalloped ceramic wall plate bears a floral border surrounding a detailed blue-and-white industrial engraving of surface pithead buildings, winding towers (Fördertürme), and boiler smokestacks.",
      practical:
        "Purely commemorative household decor hung in mining-family parlors or awarded at colliery anniversaries and jubilees.",
      science:
        "Underglaze cobalt-blue transfer printing enabled affordable mass production of intricate architectural colliery scenes for working-class households.",
      cultural:
        "Reflects deep regional pride in local collieries (Zechen)—celebrating steel headframes and steam plumes not as mere factories, but as beloved neighborhood landmarks.",
      related: ["1", "3", "A", "C"]
    },
    {
      id: "C",
      number: "C",
      unnumbered: true,
      german: "Bergmannsfigur auf Holzsockel (unnummeriert)",
      english: "Cast-Metal Miner Figurine Holding Safety Lamp",
      category: "culture",
      era: "Mid – late 20th century",
      materials: "Cast pewter/white metal alloy on turned wood plinth",
      jargon: ["Bergmannsfigur", "Kumpel", "Wetterlampe"],
      hotspot: {
        type: "rect",
        rects: [{ x: 68.5, y: 61.5, w: 5.2, h: 6.8 }],
        badges: [{ x: 71.1, y: 64.9 }],
        crop: { x: 67.2, y: 60.5, w: 8, h: 8.8 },
        zOrder: 2
      },
      summary:
        "Unnumbered miniature pewter/metal statuette standing upright among the #17 safety lamps, depicting a miner in work dress holding a Wetterlampe.",
      visual:
        "Standing center-right on shelf #17 upon a small warm wooden pedestal, this finely cast metal figurine portrays a peaked-cap miner with one hand on his hip and a miniature benzine safety lamp dangling from his left hand.",
      practical:
        "Commemorative gift or parlor trophy often inscribed for 25-year service jubilees, colliery closures, or safety awards.",
      science:
        "Pressure-cast pewter or zinc alloy captures fine miniature textures of clothing folds, boots, and the diminutive safety lamp held beside the real full-size Wolf lamp directly behind it.",
      cultural:
        "Visually humanizes the #17 lamp shelf—reminding viewers that every lamp, helmet, and tool existed to protect the living miner standing behind them.",
      related: ["17", "16", "1", "10"]
    }
  ]
};
