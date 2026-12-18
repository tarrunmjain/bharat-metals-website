// Growth batch 1 (December 2026): rich special-grade pages and missing product-form pages.
// Content rule: Bharat Metals is a Chennai dealer/stockist/supplier. Regular stock is the 200/300/400 series;
// special grades are sourced against order through the Chennai and Mumbai supply network. No manufacturer,
// fixed-price or guaranteed-stock claims.
const growthDate = "2026-12-18";

const sourcingNote =
  "Bharat Metals keeps regular stock in the common 200, 300 and 400 series grades and arranges special grades against order through its supply network in Chennai and Mumbai. Availability, make and lead time are confirmed with the quotation for the exact form, size and quantity.";

const compositionNote =
  "Typical limits as published in the common ASTM product standards for this grade. Single values are maximums unless a range is shown. Always check the Material Test Certificate supplied with the material against your purchase specification.";

const richGrades = [
  {
    slug: "ss-904l/",
    name: "SS 904L",
    h1: "SS 904L Stainless Steel Suppliers in Chennai",
    title: "SS 904L Suppliers in Chennai | UNS N08904 Sheets, Pipes, Bars",
    description: "SS 904L (UNS N08904, EN 1.4539) sheets, plates, pipes, round bars, flanges and fittings supplied from Chennai across Tamil Nadu. Send size and quantity for a quote.",
    quick: "SS 904L (UNS N08904, EN 1.4539) is a high-alloy austenitic stainless steel with about 20% chromium, 25% nickel, 4.5% molybdenum and added copper. Buyers choose it over SS 316L for sulphuric acid, phosphoric acid and chloride service. Bharat Metals supplies 904L from Chennai against order in sheets, plates, pipes, round bars, flanges and fittings.",
    overview: [
      "SS 904L sits above SS 316L and SS 317L in corrosion resistance. The high nickel and molybdenum content with added copper gives it strong resistance to dilute sulphuric acid, and the low carbon content keeps it weldable without sensitisation. It is non-magnetic and is not hardened by heat treatment.",
      "In Tamil Nadu the grade is asked for mainly by chemical and fertiliser plants, pharma and API units, desalination and sea-water handling projects, pulp and paper mills, and fabricators building heat exchangers, tanks and scrubbers for those plants."
    ],
    composition: [["Carbon (C)", "0.020 max"], ["Chromium (Cr)", "19.0 - 23.0"], ["Nickel (Ni)", "23.0 - 28.0"], ["Molybdenum (Mo)", "4.0 - 5.0"], ["Copper (Cu)", "1.0 - 2.0"], ["Manganese (Mn)", "2.00 max"], ["Silicon (Si)", "1.00 max"], ["Phosphorus (P)", "0.045 max"], ["Sulphur (S)", "0.035 max"]],
    standards: [["UNS number", "N08904"], ["EN / W.Nr.", "1.4539 (X1NiCrMoCu25-20-5)"], ["Sheets and plates", "ASTM A240 / ASME SA240"], ["Seamless and welded pipes", "ASTM A312 / ASTM B673 / ASTM B677"], ["Round bars", "ASTM B649 / ASTM A479"], ["Flanges and forged fittings", "ASTM A182 F904L"]],
    forms: ["Sheets and plates", "Seamless and welded pipes", "Tubes", "Round bars", "Flanges", "Buttweld fittings"],
    uses: "Sulphuric and phosphoric acid handling, fertiliser plants, pharma and API equipment, sea-water cooling and desalination, pulp and paper bleaching, pollution-control scrubbers, heat exchangers and process tanks.",
    faq: [
      { q: "What is SS 904L?", a: "SS 904L is a high-alloy austenitic stainless steel, UNS N08904 and EN 1.4539, with about 20% chromium, 25% nickel, 4.5% molybdenum and 1.5% copper. It is used where SS 316L does not give enough corrosion resistance." },
      { q: "Is SS 904L better than SS 316L?", a: "For acid and chloride corrosion, yes. SS 904L has much higher nickel and molybdenum plus copper, so it resists sulphuric acid, pitting and crevice corrosion better than SS 316L. It also costs considerably more, so it is chosen only where the service condition needs it." },
      { q: "Does Bharat Metals keep SS 904L in stock?", a: "SS 904L is supplied against order. Bharat Metals arranges it through its Chennai and Mumbai supply network and confirms availability, make and lead time with the quotation." },
      { q: "In which forms can SS 904L be supplied?", a: "Sheets, plates, seamless and welded pipes, tubes, round bars, flanges and buttweld fittings can be quoted. Send the standard, size, quantity and certificate requirement." },
      { q: "Can SS 904L be supplied with a Material Test Certificate?", a: "Yes. Mention the MTC requirement, for example EN 10204 3.1, and any third party inspection need when you send the enquiry." },
      { q: "Which areas does Bharat Metals supply SS 904L to?", a: "From Chennai to buyers across Tamil Nadu and nearby industrial areas in Puducherry, Andhra Pradesh, Karnataka and Kerala." }
    ]
  },
  {
    slug: "duplex-2205/",
    name: "Duplex 2205",
    h1: "Duplex 2205 Stainless Steel Suppliers in Chennai",
    title: "Duplex 2205 Suppliers in Chennai | UNS S31803 / S32205",
    description: "Duplex 2205 (UNS S31803 / S32205, EN 1.4462) plates, sheets, pipes, round bars, flanges and fittings supplied from Chennai for Tamil Nadu buyers. Request a quote.",
    quick: "Duplex 2205 (UNS S31803 / S32205, EN 1.4462) is a duplex stainless steel with about 22% chromium, 5% nickel and 3% molybdenum. Its mixed austenite-ferrite structure gives roughly twice the yield strength of SS 304 or SS 316 and much better resistance to chloride stress corrosion cracking. Bharat Metals supplies Duplex 2205 from Chennai against order.",
    overview: [
      "Duplex 2205 is the most widely used duplex grade. Because it is stronger than the 300 series, designers can often use thinner sections, and its resistance to pitting and chloride stress corrosion cracking makes it a common choice for sea water, brine and process fluids that attack SS 316L.",
      "Around Chennai and across Tamil Nadu it is asked for by desalination and water-treatment projects, port and marine fabricators, chemical and petrochemical units, pulp and paper mills, and pump, valve and shaft manufacturers."
    ],
    composition: [["Carbon (C)", "0.030 max"], ["Chromium (Cr)", "22.0 - 23.0"], ["Nickel (Ni)", "4.5 - 6.5"], ["Molybdenum (Mo)", "3.0 - 3.5"], ["Nitrogen (N)", "0.14 - 0.20"], ["Manganese (Mn)", "2.00 max"], ["Silicon (Si)", "1.00 max"], ["Phosphorus (P)", "0.030 max"], ["Sulphur (S)", "0.020 max"]],
    compositionExtra: "The table shows UNS S32205. The older UNS S31803 designation allows chromium 21.0 - 23.0, molybdenum 2.5 - 3.5 and nitrogen 0.08 - 0.20. Much material is dual certified to both.",
    standards: [["UNS number", "S32205 / S31803"], ["EN / W.Nr.", "1.4462 (X2CrNiMoN22-5-3)"], ["Sheets and plates", "ASTM A240 / ASME SA240"], ["Seamless and welded pipes", "ASTM A790"], ["Tubes", "ASTM A789"], ["Round bars", "ASTM A276 / ASTM A479"], ["Flanges and forgings", "ASTM A182 F51 / F60"], ["Buttweld fittings", "ASTM A815"]],
    forms: ["Plates and sheets", "Seamless and welded pipes", "Tubes", "Round bars and shafts", "Flanges", "Buttweld fittings"],
    uses: "Desalination and sea-water systems, water-treatment plants, marine and port equipment, chemical and petrochemical piping, pulp and paper digesters, pump shafts, valves and pressure vessels.",
    faq: [
      { q: "What is Duplex 2205?", a: "Duplex 2205 is a duplex stainless steel, UNS S31803 / S32205 and EN 1.4462, with about 22% chromium, 5% nickel and 3% molybdenum. Its structure is roughly half austenite and half ferrite." },
      { q: "What is the difference between UNS S31803 and S32205?", a: "S32205 is a tighter version of S31803 with higher minimum chromium, molybdenum and nitrogen. Most Duplex 2205 sold today meets both and is dual certified." },
      { q: "Is Duplex 2205 stronger than SS 316?", a: "Yes. The minimum yield strength of Duplex 2205 is about twice that of SS 316L, and it has better resistance to pitting and chloride stress corrosion cracking." },
      { q: "Is Duplex 2205 magnetic?", a: "Yes, it is magnetic because about half of its structure is ferrite. This is normal and is not a sign of wrong material." },
      { q: "Does Bharat Metals keep Duplex 2205 in stock?", a: "Duplex 2205 is supplied against order through the Bharat Metals supply network in Chennai and Mumbai. Availability, make and lead time are confirmed with the quotation." },
      { q: "Can Duplex 2205 be supplied with MTC?", a: "Yes. Mention the MTC requirement, for example EN 10204 3.1, and any third party inspection need in the enquiry." }
    ]
  },
  {
    slug: "super-duplex-2507/",
    name: "Super Duplex 2507",
    h1: "Super Duplex 2507 Stainless Steel Suppliers in Chennai",
    title: "Super Duplex 2507 Suppliers in Chennai | UNS S32750",
    description: "Super Duplex 2507 (UNS S32750, EN 1.4410) plates, pipes, round bars, flanges and fittings supplied from Chennai for marine, desalination and chemical buyers.",
    quick: "Super Duplex 2507 (UNS S32750, EN 1.4410) is a super duplex stainless steel with about 25% chromium, 7% nickel and 4% molybdenum. It has higher strength and better pitting resistance than Duplex 2205 and is used for sea water and aggressive chloride service. Bharat Metals supplies Super Duplex 2507 from Chennai against order.",
    overview: [
      "Super Duplex 2507 is chosen when Duplex 2205 is not enough. Its pitting resistance equivalent number is above 40, so it withstands warm sea water, brine and chloride-bearing process streams, and its high strength allows lighter piping and equipment.",
      "Typical buyers are desalination plants, offshore and port projects, chemical process units and the pump, valve and fastener makers that serve them. A related grade, UNS S32760, is also quoted against specific project specifications."
    ],
    composition: [["Carbon (C)", "0.030 max"], ["Chromium (Cr)", "24.0 - 26.0"], ["Nickel (Ni)", "6.0 - 8.0"], ["Molybdenum (Mo)", "3.0 - 5.0"], ["Nitrogen (N)", "0.24 - 0.32"], ["Manganese (Mn)", "1.20 max"], ["Silicon (Si)", "0.80 max"], ["Copper (Cu)", "0.50 max"], ["Phosphorus (P)", "0.035 max"], ["Sulphur (S)", "0.020 max"]],
    standards: [["UNS number", "S32750"], ["EN / W.Nr.", "1.4410 (X2CrNiMoN25-7-4)"], ["Sheets and plates", "ASTM A240 / ASME SA240"], ["Seamless and welded pipes", "ASTM A790"], ["Tubes", "ASTM A789"], ["Round bars", "ASTM A276 / ASTM A479"], ["Flanges and forgings", "ASTM A182 F53"], ["Buttweld fittings", "ASTM A815"]],
    forms: ["Plates and sheets", "Seamless and welded pipes", "Tubes", "Round bars", "Flanges", "Buttweld fittings"],
    uses: "Sea-water piping and desalination, offshore and port equipment, chemical process plants, heat exchangers, high-pressure pumps, valves and marine fasteners.",
    faq: [
      { q: "What is Super Duplex 2507?", a: "Super Duplex 2507 is a super duplex stainless steel, UNS S32750 and EN 1.4410, with about 25% chromium, 7% nickel, 4% molybdenum and added nitrogen." },
      { q: "What is the difference between Duplex 2205 and Super Duplex 2507?", a: "Super Duplex 2507 has more chromium, nickel, molybdenum and nitrogen. That gives it higher strength and better pitting and crevice corrosion resistance, at a higher price. It is used where Duplex 2205 is not sufficient, such as warm sea water." },
      { q: "Is F53 the same as Super Duplex 2507?", a: "ASTM A182 F53 is the forging designation for UNS S32750, so flanges and forged fittings in Super Duplex 2507 are ordered as F53." },
      { q: "Does Bharat Metals keep Super Duplex 2507 in stock?", a: "Super Duplex 2507 is supplied against order through the Bharat Metals supply network in Chennai and Mumbai. Availability, make and lead time are confirmed with the quotation." },
      { q: "Can Super Duplex 2507 be supplied with MTC?", a: "Yes. Mention the MTC requirement, for example EN 10204 3.1, and any third party inspection need in the enquiry." }
    ]
  },
  {
    slug: "17-4ph-stainless-steel/",
    name: "17-4PH",
    h1: "17-4PH Stainless Steel Round Bar Suppliers in Chennai",
    title: "17-4PH Round Bar Suppliers in Chennai | UNS S17400 / 630",
    description: "17-4PH stainless steel (UNS S17400, Type 630, EN 1.4542) round bars and plates supplied from Chennai for shafts, pump and valve parts. Share size and condition.",
    quick: "17-4PH (UNS S17400, Type 630, EN 1.4542) is a precipitation-hardening martensitic stainless steel with about 16% chromium, 4% nickel and 4% copper. It combines high strength and hardness with corrosion resistance close to SS 304. Bharat Metals supplies 17-4PH round bars and plates from Chennai against order.",
    overview: [
      "17-4PH is supplied in the solution-annealed Condition A and is then aged to conditions such as H900, H1025, H1075 or H1150 to reach the required strength and toughness. The ageing treatment is done at a low temperature, so finished parts distort very little.",
      "Machine shops and component makers in Chennai, Ambattur, Sriperumbudur, Hosur and Coimbatore ask for it mainly as round bar for shafts, pump and valve parts, gears, fasteners and tooling."
    ],
    composition: [["Carbon (C)", "0.07 max"], ["Chromium (Cr)", "15.0 - 17.5"], ["Nickel (Ni)", "3.0 - 5.0"], ["Copper (Cu)", "3.0 - 5.0"], ["Niobium + Tantalum (Nb + Ta)", "0.15 - 0.45"], ["Manganese (Mn)", "1.00 max"], ["Silicon (Si)", "1.00 max"], ["Phosphorus (P)", "0.040 max"], ["Sulphur (S)", "0.030 max"]],
    standards: [["UNS number", "S17400"], ["Common names", "17-4PH, Type 630, AISI 630"], ["EN / W.Nr.", "1.4542 (X5CrNiCuNb16-4)"], ["Round bars and forgings", "ASTM A564 Type 630"], ["Plates and sheets", "ASTM A693 Type 630"], ["Usual supply conditions", "Condition A, H900, H1025, H1075, H1150"]],
    forms: ["Round bars", "Bright and ground bars", "Plates", "Forged bars"],
    uses: "Pump and propeller shafts, valve stems and seats, gears, fasteners, moulds and tooling, oil and gas components and general high-strength machined parts.",
    faq: [
      { q: "What is 17-4PH stainless steel?", a: "17-4PH is a precipitation-hardening stainless steel, UNS S17400 or Type 630, with about 16% chromium, 4% nickel and 4% copper. It can be aged to high strength and hardness." },
      { q: "Is 17-4PH the same as SS 630?", a: "Yes. 17-4PH, Type 630, AISI 630 and UNS S17400 are names for the same grade. The EN number is 1.4542." },
      { q: "What do H900 and H1150 mean?", a: "They are ageing conditions. The number is the ageing temperature in degrees Fahrenheit. H900 gives the highest strength and hardness, and H1150 gives lower strength with better toughness." },
      { q: "Is 17-4PH magnetic?", a: "Yes. 17-4PH is martensitic and is magnetic in all conditions." },
      { q: "Does Bharat Metals keep 17-4PH in stock?", a: "17-4PH is supplied against order through the Bharat Metals supply network in Chennai and Mumbai. Send the diameter, length, quantity and required condition for a quotation." }
    ]
  },
  {
    slug: "ss-321/",
    name: "SS 321",
    h1: "SS 321 Stainless Steel Suppliers in Chennai",
    title: "SS 321 Suppliers in Chennai | Sheets, Plates, Pipes, Bars",
    description: "SS 321 (UNS S32100, EN 1.4541) titanium-stabilised stainless steel sheets, plates, pipes, tubes and round bars supplied from Chennai across Tamil Nadu.",
    quick: "SS 321 (UNS S32100, EN 1.4541) is SS 304 stabilised with titanium. The titanium prevents chromium carbide formation, so welded parts resist intergranular corrosion after service between about 425 and 850 degrees Celsius. Bharat Metals supplies SS 321 sheets, plates, pipes, tubes and round bars from Chennai.",
    overview: [
      "SS 321 is chosen when a welded component will work hot for long periods. In that temperature band ordinary SS 304 can lose corrosion resistance beside the weld, while the titanium in SS 321 keeps the chromium in solution. SS 321H is the higher-carbon version used for creep strength.",
      "Boiler and heat-exchanger fabricators around Trichy and Ranipet, exhaust and auto-component makers in the Chennai and Hosur belts, and refinery, chemical and thermal-power maintenance buyers are the usual customers."
    ],
    composition: [["Carbon (C)", "0.08 max"], ["Chromium (Cr)", "17.0 - 19.0"], ["Nickel (Ni)", "9.0 - 12.0"], ["Titanium (Ti)", "5 x (C + N) min, 0.70 max"], ["Manganese (Mn)", "2.00 max"], ["Silicon (Si)", "0.75 max"], ["Phosphorus (P)", "0.045 max"], ["Sulphur (S)", "0.030 max"]],
    standards: [["UNS number", "S32100 (321) / S32109 (321H)"], ["EN / W.Nr.", "1.4541 (X6CrNiTi18-10)"], ["Sheets and plates", "ASTM A240 / ASME SA240"], ["Seamless and welded pipes", "ASTM A312"], ["Tubes", "ASTM A213 / ASTM A269"], ["Round bars", "ASTM A276 / ASTM A479"], ["Flanges and forgings", "ASTM A182 F321"]],
    forms: ["Sheets and plates", "Seamless and welded pipes", "Tubes", "Round bars", "Flanges and fittings"],
    uses: "Exhaust manifolds and flexible bellows, boiler and heat-exchanger parts, furnace components, expansion joints, refinery piping and high-temperature chemical equipment.",
    faq: [
      { q: "What is SS 321?", a: "SS 321 is an austenitic stainless steel, UNS S32100 and EN 1.4541, similar to SS 304 with titanium added to stabilise it against intergranular corrosion after welding or high-temperature service." },
      { q: "What is the difference between SS 304 and SS 321?", a: "Both have about 18% chromium and 9 to 10% nickel. SS 321 adds titanium, which lets it be used for long periods between about 425 and 850 degrees Celsius without losing corrosion resistance beside welds." },
      { q: "What is SS 321H?", a: "SS 321H, UNS S32109, is a version of SS 321 with controlled higher carbon for better creep strength at high temperature." },
      { q: "Does Bharat Metals supply SS 321 in Chennai?", a: "Yes. SS 321 sheets, plates, pipes, tubes and round bars are supplied from Chennai. Availability for the exact size and quantity is confirmed with the quotation." },
      { q: "Can SS 321 be supplied with MTC?", a: "Yes. Mention the MTC requirement, for example EN 10204 3.1, when you send the enquiry." }
    ]
  }
];

const newForms = [
  {
    slug: "stainless-steel-hex-bars/",
    name: "Stainless Steel Hex Bars",
    short: "hex bars",
    parent: { name: "Stainless Steel Bars", slug: "stainless-steel-bars/" },
    h1: "Stainless Steel Hex Bar Suppliers in Chennai",
    title: "SS Hex Bar Suppliers in Chennai | 304, 316, 303 Hexagon Bars",
    description: "Stainless steel hex bars in SS 304, 316, 303, 202 and 410 supplied from Chennai for machine shops and fastener makers across Tamil Nadu. Send A/F size and quantity.",
    quick: "Bharat Metals supplies stainless steel hex (hexagon) bars from Chennai in SS 304, 304L, 316, 316L, 303, 202 and 410. Hex bars are sized by the distance across flats (A/F) and are bought mainly for nuts, bolts, fittings and other machined parts.",
    overview: [
      "A hex bar is a solid six-sided bar. Because the flats are already formed, machine shops use it to make nuts, bolt heads, hose and pipe fittings, valve parts and connectors with less machining and less waste than starting from round bar.",
      "Most hex bar is supplied cold drawn with a bright finish and close tolerances. SS 303 is the free-machining choice for high-volume turned parts, SS 304 and SS 316 are used where corrosion resistance matters more, and SS 410 is chosen for hardenable parts."
    ],
    specs: [["Size basis", "Distance across flats (A/F)"], ["Commonly requested sizes", "6 mm to 75 mm A/F; inch sizes on request"], ["Grades", "SS 304, 304L, 316, 316L, 303, 202, 410, 416"], ["Finish", "Cold drawn bright"], ["Lengths", "3 to 6 metre random lengths; cut pieces on request"], ["Standards", "ASTM A276 / ASTM A479 / ASTM A582 (free-machining)"], ["Documents", "Material Test Certificate on request"]],
    uses: "Nuts, bolts and special fasteners, hydraulic and pneumatic fittings, valve and pump parts, instrumentation connectors and general CNC-turned components.",
    related: [{ name: "Stainless Steel Square Bars", slug: "stainless-steel-square-bars/" }, { name: "Stainless Steel Bright Bars", slug: "stainless-steel-bright-bars/" }, { name: "Stainless Steel Rods", slug: "stainless-steel-rods/" }, { name: "SS 304 Bars", slug: "ss-304-bars/" }, { name: "SS 316 Bars", slug: "ss-316-bars/" }, { name: "SS 303", slug: "ss-303/" }],
    faq: [
      { q: "How is a stainless steel hex bar measured?", a: "A hex bar is measured across flats, written A/F. This is the distance between two opposite flat faces, which is also the spanner size of a nut made from it." },
      { q: "Which grades of SS hex bar does Bharat Metals supply?", a: "SS 304, 304L, 316, 316L, 303, 202 and 410 are the grades usually supplied. Other grades can be quoted against order." },
      { q: "Which grade is best for machining hex bar parts?", a: "SS 303 is the free-machining grade and is preferred for high-volume turned parts. SS 304 or SS 316 is used when corrosion resistance or welding is more important." },
      { q: "Can hex bars be cut to length?", a: "Yes. Cut pieces can be supplied. Mention the piece length and quantity in the enquiry." },
      { q: "Where does Bharat Metals deliver hex bars?", a: "From Chennai to machine shops and manufacturers across Tamil Nadu, including Ambattur, Guindy, Sriperumbudur, Oragadam, Hosur and Coimbatore, and to nearby states." }
    ]
  },
  {
    slug: "stainless-steel-square-bars/",
    name: "Stainless Steel Square Bars",
    short: "square bars",
    parent: { name: "Stainless Steel Bars", slug: "stainless-steel-bars/" },
    h1: "Stainless Steel Square Bar Suppliers in Chennai",
    title: "SS Square Bar Suppliers in Chennai | 304, 316, 202 Square Rods",
    description: "Stainless steel square bars and square rods in SS 304, 316, 202 and 410 supplied from Chennai for fabrication, grills and machining. Send side size and quantity.",
    quick: "Bharat Metals supplies stainless steel square bars, also called square rods, from Chennai in SS 304, 304L, 316, 316L, 202 and 410. Square bars are sized by the side dimension and are used for grills, gates, frames, machine parts and tooling.",
    overview: [
      "A square bar is a solid bar with four equal sides. Fabricators use it for grills, gates, railings, supports and architectural work, and machine shops use it for keys, brackets, fixtures and machined parts.",
      "Square bar is supplied cold drawn bright in smaller sizes and hot rolled in larger sizes. SS 202 is common for cost-sensitive indoor grills and gates, SS 304 for general fabrication and SS 316 for coastal or chemical exposure."
    ],
    specs: [["Size basis", "Side x side"], ["Commonly requested sizes", "6 mm to 100 mm square"], ["Grades", "SS 304, 304L, 316, 316L, 202, 410"], ["Finish", "Cold drawn bright; hot rolled annealed and pickled in larger sizes"], ["Lengths", "3 to 6 metre random lengths; cut pieces on request"], ["Standards", "ASTM A276 / ASTM A479"], ["Documents", "Material Test Certificate on request"]],
    uses: "Grills, gates and railings, architectural and interior work, frames and supports, machine keys, fixtures, brackets and general machined parts.",
    related: [{ name: "Stainless Steel Hex Bars", slug: "stainless-steel-hex-bars/" }, { name: "Stainless Steel Bright Bars", slug: "stainless-steel-bright-bars/" }, { name: "Stainless Steel Flats", slug: "stainless-steel-flats/" }, { name: "Stainless Steel Angles", slug: "stainless-steel-angles/" }, { name: "SS 304 Bars", slug: "ss-304-bars/" }, { name: "SS 202 Bars", slug: "ss-202-bars/" }],
    faq: [
      { q: "Is a square bar the same as a square rod?", a: "Yes. Square bar and square rod are two names for the same solid square section." },
      { q: "Which grades of SS square bar does Bharat Metals supply?", a: "SS 304, 304L, 316, 316L, 202 and 410 are usually supplied. Other grades can be quoted against order." },
      { q: "Which grade should I use for gates and grills?", a: "SS 304 is the usual choice. SS 202 is used for cost-sensitive indoor work, and SS 316 is recommended near the coast or where chemicals are present." },
      { q: "What is the difference between a square bar and a square pipe?", a: "A square bar is solid. A square pipe or tube is hollow. For hollow sections see the square and rectangular pipes page." },
      { q: "Can square bars be cut to size?", a: "Yes. Cut pieces can be supplied. Mention the piece length and quantity in the enquiry." }
    ]
  },
  {
    slug: "stainless-steel-bright-bars/",
    name: "Stainless Steel Bright Bars",
    short: "bright bars",
    parent: { name: "Stainless Steel Rods", slug: "stainless-steel-rods/" },
    h1: "Stainless Steel Bright Bar Suppliers in Chennai",
    title: "SS Bright Bar Suppliers in Chennai | 304, 316, 410 Round Bars",
    description: "Stainless steel bright round bars in SS 304, 316, 303, 410, 420 and 431, cold drawn, peeled or ground to h9 and h11, supplied from Chennai across Tamil Nadu.",
    quick: "Bharat Metals supplies stainless steel bright round bars from Chennai in SS 304, 304L, 316, 316L, 303, 202, 410, 420 and 431. Bright bars are cold drawn, peeled or centreless ground to a smooth finish and close diameter tolerance, typically h9 or h11, for shafts and machined parts.",
    overview: [
      "A bright bar starts as hot-rolled black bar and is then cold drawn, peeled or centreless ground. The result is a clean surface, accurate diameter and good straightness, so the bar can go straight into a CNC machine or be used as a shaft with little further work.",
      "Smaller diameters are usually cold drawn and larger diameters are peeled or ground. Buyers should state the tolerance class they need. h9 is the common precision tolerance, h11 is the standard drawn tolerance, and tighter classes such as h8 or h7 are ground to order."
    ],
    specs: [["Size basis", "Diameter"], ["Commonly requested sizes", "3 mm to 100 mm diameter; larger peeled sizes on request"], ["Grades", "SS 304, 304L, 316, 316L, 303, 202, 410, 416, 420, 431"], ["Process", "Cold drawn, peeled, centreless ground"], ["Tolerance", "h9 and h11 common; h8 or h7 ground to order"], ["Lengths", "3 to 6 metre random lengths; cut pieces on request"], ["Standards", "ASTM A276 / ASTM A479; EN 10278 tolerances"], ["Documents", "Material Test Certificate on request"]],
    uses: "Pump and motor shafts, valve spindles, piston rods, fasteners, textile and food machinery parts, and precision CNC-turned components.",
    related: [{ name: "Stainless Steel Rods", slug: "stainless-steel-rods/" }, { name: "Stainless Steel Hex Bars", slug: "stainless-steel-hex-bars/" }, { name: "Stainless Steel Square Bars", slug: "stainless-steel-square-bars/" }, { name: "SS 304 Round Bars Chennai", slug: "ss-304-round-bars-chennai/" }, { name: "SS 316 Round Bars Chennai", slug: "ss-316-round-bars-chennai/" }, { name: "17-4PH Round Bars", slug: "17-4ph-stainless-steel/" }],
    faq: [
      { q: "What is a stainless steel bright bar?", a: "A bright bar is a round bar that has been cold drawn, peeled or ground after hot rolling. It has a smooth bright surface and a close diameter tolerance." },
      { q: "What is the difference between a bright bar and a black bar?", a: "A black bar is hot rolled and has a rough scaled surface and wider tolerance. A bright bar is finished to a smooth surface and accurate size, so it needs less machining." },
      { q: "What do h9 and h11 tolerances mean?", a: "They are ISO tolerance classes for the bar diameter. Both are minus tolerances from the nominal size. h9 is tighter than h11. For example, on a 25 mm bar h9 allows 0 to minus 0.052 mm and h11 allows 0 to minus 0.130 mm." },
      { q: "Which grades of bright bar does Bharat Metals supply?", a: "SS 304, 304L, 316, 316L, 303, 202, 410, 420 and 431 are usually supplied. Other grades such as 17-4PH can be quoted against order." },
      { q: "Can bright bars be supplied in cut lengths?", a: "Yes. Mention the diameter, tolerance, piece length and quantity in the enquiry." }
    ]
  },
  {
    slug: "stainless-steel-seamless-pipes/",
    name: "Stainless Steel Seamless Pipes",
    short: "seamless pipes",
    pipe: true,
    parent: { name: "Stainless Steel Pipes", slug: "stainless-steel-pipes/" },
    h1: "Stainless Steel Seamless Pipe Suppliers in Chennai",
    title: "SS Seamless Pipe Suppliers in Chennai | 304, 316L ASTM A312",
    description: "Stainless steel seamless pipes in SS 304, 304L, 316, 316L, 310S and 321 to ASTM A312, Sch 10 to Sch 160, supplied from Chennai across Tamil Nadu. Request a quote.",
    quick: "Bharat Metals supplies stainless steel seamless pipes from Chennai in SS 304, 304L, 316, 316L, 310S and 321 to ASTM A312. Seamless pipe has no weld seam, so it is specified for higher pressure, higher temperature and critical process lines. Pipes are sized by nominal bore (NB) and schedule.",
    overview: [
      "Seamless pipe is made by piercing a solid billet and then rolling or drawing it to size, so the wall is uniform all round with no welded joint. This is why pressure piping, steam lines, hydraulic lines and chemical process lines usually call for seamless pipe.",
      "For low-pressure water, structural or decorative work a welded (ERW) pipe is normally enough and costs less. If your drawing or purchase specification says seamless, or the line is under pressure, order seamless."
    ],
    specs: [["Size basis", "Nominal bore (NB) and schedule"], ["Commonly requested sizes", "1/2 inch NB to 8 inch NB; larger sizes on request"], ["Schedules", "Sch 10, Sch 40, Sch 80, Sch 160"], ["Grades", "SS 304, 304L, 316, 316L, 310S, 321; duplex against order"], ["Standards", "ASTM A312 / ASME SA312; ASTM A790 for duplex"], ["Lengths", "Single or double random lengths, usually about 6 metres"], ["Ends", "Plain end or bevelled end"], ["Documents", "Material Test Certificate on request"]],
    uses: "Process and pressure piping in chemical, pharma, food and dairy plants, steam and condensate lines, hydraulic lines, boilers and heat exchangers, and oil and gas service.",
    related: [{ name: "Stainless Steel ERW Welded Pipes", slug: "stainless-steel-erw-pipes/" }, { name: "Stainless Steel Square and Rectangular Pipes", slug: "stainless-steel-square-rectangular-pipes/" }, { name: "ASTM A312 Stainless Steel Pipes Chennai", slug: "astm-a312-stainless-steel-pipes-chennai/" }, { name: "SS 304 Pipes", slug: "ss-304-pipes/" }, { name: "SS 316 Pipes", slug: "ss-316-pipes/" }, { name: "Stainless Steel Flanges", slug: "stainless-steel-flanges/" }, { name: "Stainless Steel Fittings", slug: "stainless-steel-fittings/" }],
    faq: [
      { q: "What is a seamless stainless steel pipe?", a: "A seamless pipe is made from a solid billet without any welded seam, so the wall is uniform all round. It is used for pressure, temperature and critical process service." },
      { q: "What is the difference between seamless and ERW pipe?", a: "Seamless pipe has no weld. ERW or welded pipe is formed from strip and welded along its length. Seamless handles higher pressure and costs more. Welded pipe is suitable for most low-pressure, structural and decorative work." },
      { q: "Which standard covers stainless steel seamless pipe?", a: "ASTM A312 / ASME SA312 covers seamless and welded austenitic stainless steel pipe. Duplex pipe is covered by ASTM A790." },
      { q: "What do NB and schedule mean?", a: "NB is the nominal bore, the nominal pipe size. Schedule is the wall thickness class. For the same NB, Sch 80 has a thicker wall than Sch 40, and Sch 40 is thicker than Sch 10." },
      { q: "Which grades of seamless pipe does Bharat Metals supply?", a: "SS 304, 304L, 316, 316L, 310S and 321 are usually supplied. Duplex 2205, Super Duplex 2507 and SS 904L are arranged against order." },
      { q: "Can seamless pipes be supplied with MTC?", a: "Yes. Mention the MTC requirement, for example EN 10204 3.1, and any third party inspection need in the enquiry." }
    ]
  },
  {
    slug: "stainless-steel-erw-pipes/",
    name: "Stainless Steel ERW Welded Pipes",
    short: "ERW welded pipes",
    pipe: true,
    parent: { name: "Stainless Steel Pipes", slug: "stainless-steel-pipes/" },
    h1: "Stainless Steel ERW Welded Pipe Suppliers in Chennai",
    title: "SS ERW Welded Pipe Suppliers in Chennai | 304, 316, 202",
    description: "Stainless steel ERW and welded pipes in SS 304, 304L, 316, 316L and 202 to ASTM A312 and A554, industrial and polished, supplied from Chennai across Tamil Nadu.",
    quick: "Bharat Metals supplies stainless steel ERW and welded pipes from Chennai in SS 304, 304L, 316, 316L and 202. Industrial welded pipe is supplied to ASTM A312 by nominal bore and schedule, and polished ornamental pipe to ASTM A554 by outside diameter and thickness.",
    overview: [
      "Welded pipe is made by forming stainless steel strip into a round and welding the seam along its length. It is the economical choice for water, air, low-pressure process lines, structural work, railings and furniture, and it is available in a much wider range of sizes and thin walls than seamless pipe.",
      "There are two families. Industrial pipe is ordered by NB and schedule to ASTM A312 with an annealed and pickled finish. Ornamental or polished pipe is ordered by outside diameter and wall thickness to ASTM A554 with a mirror, satin or matt finish for railings and interiors."
    ],
    specs: [["Size basis", "NB and schedule (industrial) or OD and thickness (ornamental)"], ["Commonly requested industrial sizes", "1/2 inch NB to 12 inch NB, Sch 5 to Sch 40"], ["Commonly requested ornamental sizes", "12.7 mm to 101.6 mm OD, 0.8 mm to 3 mm thickness"], ["Grades", "SS 304, 304L, 316, 316L, 202"], ["Finish", "Annealed and pickled; mirror, satin or matt polished"], ["Standards", "ASTM A312 (industrial); ASTM A554 (ornamental)"], ["Lengths", "Usually 6 metres"], ["Documents", "Material Test Certificate on request"]],
    uses: "Water and utility lines, low-pressure process piping, food and dairy lines, railings and balustrades, furniture and interiors, structural frames and general fabrication.",
    related: [{ name: "Stainless Steel Seamless Pipes", slug: "stainless-steel-seamless-pipes/" }, { name: "Stainless Steel Square and Rectangular Pipes", slug: "stainless-steel-square-rectangular-pipes/" }, { name: "Polished Stainless Steel Pipes Chennai", slug: "polished-stainless-steel-pipes-chennai/" }, { name: "SS Railing Pipes Chennai", slug: "ss-railing-pipes-chennai/" }, { name: "SS 304 Pipes", slug: "ss-304-pipes/" }, { name: "SS 202 Pipes", slug: "ss-202-pipes/" }],
    faq: [
      { q: "What is an ERW stainless steel pipe?", a: "ERW means electric resistance welded. In the trade the term is used for stainless steel pipe formed from strip and welded along its length, as opposed to seamless pipe." },
      { q: "Is welded pipe as good as seamless pipe?", a: "For water, air, low-pressure process, structural and decorative use, welded pipe is fully suitable and more economical. For high pressure, high temperature or where the specification demands it, use seamless pipe." },
      { q: "What is the difference between ASTM A312 and ASTM A554 pipe?", a: "ASTM A312 is for industrial pipe sized by nominal bore and schedule. ASTM A554 is for welded mechanical and ornamental tubing sized by outside diameter and thickness, commonly used polished for railings." },
      { q: "Which grade should I choose for railing pipe?", a: "SS 304 is the standard choice. SS 316 is recommended near the sea. SS 202 is used for cost-sensitive indoor work." },
      { q: "Does Bharat Metals supply polished welded pipes?", a: "Yes. Mirror, satin and matt polished pipes are supplied. Mention the outside diameter, thickness, finish and quantity." }
    ]
  },
  {
    slug: "stainless-steel-square-rectangular-pipes/",
    name: "Stainless Steel Square and Rectangular Pipes",
    short: "square and rectangular pipes",
    pipe: true,
    parent: { name: "Stainless Steel Tubes", slug: "stainless-steel-tubes/" },
    h1: "Stainless Steel Square and Rectangular Pipe Suppliers in Chennai",
    title: "SS Square Pipe and Rectangular Pipe Suppliers in Chennai",
    description: "Stainless steel square pipes and rectangular pipes in SS 304, 316 and 202, mirror, satin or matt finish, supplied from Chennai for railings, gates and frames.",
    quick: "Bharat Metals supplies stainless steel square and rectangular pipes, also called hollow sections or box pipes, from Chennai in SS 304, 316 and 202. They are sized by outside dimensions and wall thickness and are used for railings, gates, furniture, frames and architectural work.",
    overview: [
      "Square and rectangular pipes are welded hollow sections. Flat faces make them easy to join, clad and fix, so they are the usual choice for gates, grills, handrail posts, door and partition frames, furniture, display racks and equipment stands.",
      "They are supplied polished to a mirror, satin or matt finish for visible work, or unpolished for structural use. SS 304 is the standard grade, SS 316 is used near the coast and in chemical areas, and SS 202 is used for cost-sensitive indoor work."
    ],
    specs: [["Size basis", "Outside dimensions x wall thickness"], ["Commonly requested square sizes", "12 x 12 mm to 100 x 100 mm"], ["Commonly requested rectangular sizes", "20 x 10 mm to 150 x 50 mm"], ["Wall thickness", "0.8 mm to 4 mm"], ["Grades", "SS 304, 316, 202"], ["Finish", "Mirror, satin, matt or unpolished"], ["Standard", "ASTM A554"], ["Lengths", "Usually 6 metres"]],
    uses: "Railings and handrail posts, gates and grills, door and partition frames, furniture, kitchen equipment stands, display racks, canopies and structural frames.",
    related: [{ name: "Stainless Steel ERW Welded Pipes", slug: "stainless-steel-erw-pipes/" }, { name: "Stainless Steel Square Bars", slug: "stainless-steel-square-bars/" }, { name: "Polished Stainless Steel Pipes Chennai", slug: "polished-stainless-steel-pipes-chennai/" }, { name: "SS Railing Pipes Chennai", slug: "ss-railing-pipes-chennai/" }, { name: "SS 304 Tubes", slug: "ss-304-tubes/" }, { name: "SS 202 Tubes", slug: "ss-202-tubes/" }],
    faq: [
      { q: "What sizes of SS square pipe are commonly available?", a: "Commonly requested sizes run from 12 x 12 mm to 100 x 100 mm in wall thicknesses from 0.8 mm to 4 mm. Availability for the exact size is confirmed with the quotation." },
      { q: "What is the difference between a square pipe and a square tube?", a: "In the stainless steel trade the two terms are used for the same welded hollow square section. Hollow section and box pipe are other names." },
      { q: "Which grade is used for stainless steel gates and railings?", a: "SS 304 is the standard choice. SS 316 is recommended for coastal locations, and SS 202 is used for cost-sensitive indoor work." },
      { q: "Which finishes are available?", a: "Mirror, satin and matt polished finishes are supplied for visible work, and unpolished sections for structural use." },
      { q: "Can square and rectangular pipes be cut to length?", a: "Yes. Mention the section size, thickness, piece length and quantity in the enquiry." }
    ]
  }
];

// ---- Growth batch 2: lead content for the four Chennai money pages ----
const kg = (t, density = 7.93) => (2.438 * 1.219 * t * density).toFixed(1);
const rangeNote = "Commonly requested range. Availability for the exact grade, size and quantity is confirmed with the quotation.";

const moneyPageLeads = {
  "stainless-steel-suppliers-chennai/": {
    sections: [
      {
        title: "What Bharat Metals supplies from Chennai",
        paragraphs: [
          "Bharat Metals is a stainless steel dealer, stockist and supplier at Majfa Towers, Mookernallamuthu Street, George Town, Chennai 600001, in business since 1986. The table below shows the stainless steel products, grades and size ranges buyers in Chennai ask for most often.",
          rangeNote
        ],
        table: {
          headers: ["Product", "Grades", "Commonly requested sizes"],
          rows: [
            ["Sheets", "202, 304, 304L, 316, 316L, 310S, 430", "0.3 mm to 6 mm thick; 4 x 8 ft, 1250 x 2500 mm, 5 x 10 ft"],
            ["Plates", "304, 304L, 316, 316L, 310S", "6 mm to 50 mm thick; cut to size"],
            ["Coils and strips", "202, 304, 316, 430", "0.3 mm to 3 mm thick; slit widths on request"],
            ["Pipes (seamless and welded)", "304, 304L, 316, 316L, 310S, 321", "1/2 inch NB to 12 inch NB; Sch 5 to Sch 160"],
            ["Polished and ornamental pipes", "202, 304, 316", "12.7 mm to 101.6 mm OD; round, square and rectangular"],
            ["Round bars and rods", "202, 303, 304, 316, 410, 420, 431", "3 mm to 300 mm diameter"],
            ["Hex, square and flat bars", "202, 304, 316, 410", "6 mm to 100 mm; flats 12 x 3 mm to 150 x 25 mm"],
            ["Angles and channels", "202, 304, 316", "20 x 20 x 3 mm to 100 x 100 x 10 mm"],
            ["Flanges and buttweld fittings", "304, 304L, 316, 316L", "1/2 inch to 12 inch; 150# to 600#"],
            ["Special grades against order", "321, 904L, Duplex 2205, Super Duplex 2507, 17-4PH", "Sheets, plates, pipes and bars"]
          ]
        }
      },
      {
        title: "How to order stainless steel from Bharat Metals in Chennai",
        paragraphs: [
          "Send the grade, product form, size, quantity and delivery location by call, WhatsApp or email. Bharat Metals checks stock and market availability and replies with a quotation that states make, rate basis, taxes and delivery time.",
          "On confirmation the material is cut or packed as required and either collected from George Town or delivered within Chennai. For buyers elsewhere in Tamil Nadu and in nearby states it is booked through transport. A Material Test Certificate is supplied when it is asked for with the enquiry."
        ]
      }
    ],
    faq: [
      { q: "Where is Bharat Metals located in Chennai?", a: "Bharat Metals is at No. 19 (10), Shop No. G1 and S10, Majfa Towers, Mookernallamuthu Street, George Town, Chennai 600001. Working hours are 10 AM to 6 PM, Monday to Saturday." },
      { q: "Which stainless steel grades are available with Bharat Metals in Chennai?", a: "SS 202, 304, 304L, 310, 316, 316L, 410, 420 and 430 are the regular grades. SS 321, 904L, Duplex 2205, Super Duplex 2507 and 17-4PH are arranged against order." },
      { q: "Does Bharat Metals deliver stainless steel within Chennai?", a: "Yes. Delivery can be arranged within Chennai and its industrial areas such as Ambattur, Guindy, Sriperumbudur and Oragadam, and material is booked by transport to the rest of Tamil Nadu and nearby states." },
      { q: "Can I buy stainless steel cut to size in Chennai?", a: "Yes. Sheets, plates, pipes and bars can be cut to the required size. Mention the cut sizes and quantity in the enquiry." }
    ]
  },
  "stainless-steel-sheets-chennai/": {
    sections: [
      {
        title: "Stainless steel sheet sizes, thicknesses and finishes available in Chennai",
        paragraphs: [
          "Bharat Metals supplies stainless steel sheets from Chennai in the grades, sizes and finishes below. Sheets up to 6 mm are cold rolled; thicker material is supplied as hot rolled plate.",
          rangeNote
        ],
        table: {
          headers: ["Parameter", "Details"],
          rows: [
            ["Grades", "SS 202, 304, 304L, 316, 316L, 310S, 409, 430"],
            ["Thickness", "0.3 mm to 6 mm (sheet); 6 mm and above (plate)"],
            ["Standard sizes", "4 x 8 ft (1219 x 2438 mm), 1250 x 2500 mm, 5 x 10 ft (1524 x 3048 mm)"],
            ["Finishes", "2B, BA, No. 4, hairline, matt, mirror (No. 8), PVC coated"],
            ["Decorative", "Colour coated, embossed, etched, chequered and perforated sheets"],
            ["Standard", "ASTM A240 / ASME SA240"],
            ["Make", "Jindal make on request; other makes as available"],
            ["Services", "Cutting to size, PVC coating, polishing"],
            ["Documents", "Material Test Certificate on request"]
          ]
        }
      },
      {
        title: "Weight of a stainless steel sheet",
        paragraphs: [
          "Sheets are sold by weight, so it helps to know the weight before asking for a rate. Weight in kg = length in metres x width in metres x thickness in mm x density. Use a density of 7.93 for SS 304 and 7.98 for SS 316.",
          "The table gives the theoretical weight of one 4 x 8 ft (1219 x 2438 mm) SS 304 sheet. Actual weight varies slightly with mill thickness tolerance."
        ],
        table: {
          headers: ["Thickness", "Weight of one 4 x 8 ft SS 304 sheet"],
          rows: [0.5, 0.8, 1.0, 1.2, 1.5, 2.0, 3.0, 4.0, 5.0, 6.0].map((t) => [`${t.toFixed(1)} mm`, `${kg(t)} kg`])
        }
      }
    ],
    faq: [
      { q: "What is the weight of a 4 x 8 ft SS 304 sheet?", a: `A 1 mm thick 4 x 8 ft (1219 x 2438 mm) SS 304 sheet weighs about ${kg(1)} kg. Multiply by the thickness in mm for other thicknesses, for example about ${kg(2)} kg for 2 mm.` },
      { q: "Which stainless steel sheet sizes are available in Chennai?", a: "The standard sizes are 4 x 8 ft (1219 x 2438 mm), 1250 x 2500 mm and 5 x 10 ft (1524 x 3048 mm), in thicknesses from 0.3 mm to 6 mm. Sheets can also be cut to size." },
      { q: "What is the difference between 2B, BA and No. 4 finish?", a: "2B is the standard smooth, dull cold-rolled mill finish. BA is bright annealed and reflective. No. 4 is a brushed satin finish with fine polishing lines, common for kitchen equipment and lifts." }
    ]
  },
  "stainless-steel-pipes-chennai/": {
    sections: [
      {
        title: "Stainless steel pipe sizes and schedules available in Chennai",
        paragraphs: [
          "Bharat Metals supplies seamless and welded stainless steel pipes from Chennai in SS 304, 304L, 316, 316L, 310S and 321 to ASTM A312, and polished ornamental pipes in SS 202, 304 and 316 to ASTM A554.",
          "Industrial pipe is ordered by nominal bore (NB) and schedule. The table shows the outside diameter and the Sch 10S and Sch 40S wall thickness for the common sizes, as per ASME B36.19. " + rangeNote
        ],
        table: {
          headers: ["Nominal bore", "Outside diameter", "Sch 10S wall", "Sch 40S wall"],
          rows: [
            ["1/2 inch (15 NB)", "21.3 mm", "2.11 mm", "2.77 mm"],
            ["3/4 inch (20 NB)", "26.7 mm", "2.11 mm", "2.87 mm"],
            ["1 inch (25 NB)", "33.4 mm", "2.77 mm", "3.38 mm"],
            ["1 1/4 inch (32 NB)", "42.2 mm", "2.77 mm", "3.56 mm"],
            ["1 1/2 inch (40 NB)", "48.3 mm", "2.77 mm", "3.68 mm"],
            ["2 inch (50 NB)", "60.3 mm", "2.77 mm", "3.91 mm"],
            ["2 1/2 inch (65 NB)", "73.0 mm", "3.05 mm", "5.16 mm"],
            ["3 inch (80 NB)", "88.9 mm", "3.05 mm", "5.49 mm"],
            ["4 inch (100 NB)", "114.3 mm", "3.05 mm", "6.02 mm"],
            ["6 inch (150 NB)", "168.3 mm", "3.40 mm", "7.11 mm"],
            ["8 inch (200 NB)", "219.1 mm", "3.76 mm", "8.18 mm"]
          ]
        }
      },
      {
        title: "Seamless or welded: which pipe to order",
        paragraphs: [
          "Order seamless pipe for pressure, steam, hydraulic and critical process lines, or whenever the drawing or purchase specification says seamless. Order welded (ERW) pipe for water, air, low-pressure process lines, structural work and railings, where it does the job at a lower cost.",
          "For railings, gates and furniture, ask for polished pipe by outside diameter and thickness with the finish you need: mirror, satin or matt."
        ]
      }
    ],
    faq: [
      { q: "What is the outside diameter of a 1 inch NB stainless steel pipe?", a: "A 1 inch NB (25 NB) pipe has an outside diameter of 33.4 mm. The wall thickness is 2.77 mm in Sch 10S and 3.38 mm in Sch 40S." },
      { q: "Which SS pipe sizes are available in Chennai?", a: "Industrial pipes are commonly supplied from 1/2 inch NB to 12 inch NB in Sch 5 to Sch 160, and polished pipes from 12.7 mm to 101.6 mm outside diameter. Availability for the exact size is confirmed with the quotation." },
      { q: "Does Bharat Metals supply both seamless and welded SS pipes?", a: "Yes. Seamless and welded pipes to ASTM A312 and polished welded pipes to ASTM A554 are supplied from Chennai." }
    ]
  },
  "ss-304-sheets-chennai/": {
    title: "SS 304 Sheet Dealers in Chennai | Sizes, Weight, 2B and No. 4",
    description: "SS 304 sheets in Chennai from Bharat Metals: 0.3 to 6 mm, 4 x 8 ft and 5 x 10 ft, 2B, BA, No. 4 and mirror finish, Jindal make on request. Weight chart and MTC.",
    sections: [
      {
        title: "SS 304 sheet sizes and weight chart",
        paragraphs: [
          "Bharat Metals supplies SS 304 and 304L sheets from Chennai in 0.3 mm to 6 mm thickness, in 4 x 8 ft (1219 x 2438 mm), 1250 x 2500 mm and 5 x 10 ft (1524 x 3048 mm) sizes, in 2B, BA, No. 4, hairline, matt and mirror finish, with PVC coating where needed. Jindal make is supplied on request.",
          "The table gives the theoretical weight of one 4 x 8 ft SS 304 sheet, using a density of 7.93. " + rangeNote
        ],
        table: {
          headers: ["Thickness", "Weight of one 4 x 8 ft sheet", "Weight per square metre"],
          rows: [0.5, 0.8, 1.0, 1.2, 1.5, 2.0, 3.0, 4.0, 5.0, 6.0].map((t) => [`${t.toFixed(1)} mm`, `${kg(t)} kg`, `${(t * 7.93).toFixed(2)} kg`])
        }
      },
      {
        title: "SS 304 chemical composition and mechanical properties",
        paragraphs: ["Limits as per ASTM A240 for UNS S30400. Single values are maximums unless a range is shown. Check the Material Test Certificate supplied with the material against your purchase specification."],
        table: {
          headers: ["Property", "SS 304 (ASTM A240)"],
          rows: [
            ["Carbon (C)", "0.07 % max"],
            ["Chromium (Cr)", "17.5 - 19.5 %"],
            ["Nickel (Ni)", "8.0 - 10.5 %"],
            ["Manganese (Mn)", "2.00 % max"],
            ["Silicon (Si)", "0.75 % max"],
            ["Phosphorus (P)", "0.045 % max"],
            ["Sulphur (S)", "0.030 % max"],
            ["Nitrogen (N)", "0.10 % max"],
            ["Tensile strength", "515 MPa min"],
            ["Yield strength (0.2% proof)", "205 MPa min"],
            ["Elongation", "40 % min"],
            ["Hardness", "201 HBW max (92 HRB max)"],
            ["Equivalents", "UNS S30400, EN 1.4301, JIS SUS304"]
          ]
        }
      }
    ],
    faq: [
      { q: "What is the weight of a 1 mm SS 304 sheet?", a: `A 1 mm SS 304 sheet weighs 7.93 kg per square metre, so one 4 x 8 ft (1219 x 2438 mm) sheet weighs about ${kg(1)} kg.` },
      { q: "What is the difference between SS 304 and SS 304L sheets?", a: "SS 304L has a lower carbon limit of 0.030 % against 0.07 % for SS 304. It is preferred for heavy welding because it resists corrosion beside the weld. Corrosion resistance is otherwise similar." }
    ]
  }
};

module.exports = { growthDate, sourcingNote, compositionNote, richGrades, newForms, moneyPageLeads };
