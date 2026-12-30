#!/usr/bin/env node
/*
 * Weight calculator, weight charts and drawings (30 Dec 2026). Runs last in `npm run build`.
 * Safe to run more than once. Standard sizes are in scripts/chart-data.json; other weights
 * are calculated here from size x density.
 */
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const SITE = "https://www.stainlesssteeldealers.com";
const D = JSON.parse(fs.readFileSync(path.join(__dirname, "chart-data.json"), "utf8"));
const S = require("./chart-shapes.js");
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => fs.writeFileSync(p, s, "utf8");
const DATE = "2026-12-30";
const DEN = { ss: 7.93, al: 2.7, br: 8.5, cu: 8.96 };
const CALC = "stainless-steel-weight-calculator";
const HUB = "weight-charts";

const kg = (n) => n == null || !isFinite(n) ? "-" : n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2);
const wa = (t) => "https://wa.me/919941233888?text=" + encodeURIComponent("Hello Bharat Metals, please quote: " + t);
const ask = (label, t) => `<a href="${wa(t)}" target="_blank" rel="noopener" data-ga-event="click_whatsapp" data-ga-location="weight_chart">${label}</a>`;

function table(head, rows) {
  return `<div class="wchart" tabindex="0"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
const block = (title, drawing, tbl, note) => `<div class="wblock"><h3>${title}</h3>${drawing ? `<figure class="wdraw">${drawing}</figure>` : ""}${tbl ? `<label class="wsearch"><span>Find a size</span><input type="search" data-wsearch placeholder="Type a size, for example 2 or 50"></label>${tbl}` : ""}${note ? `<p class="wnote">${note}</p>` : ""}</div>`;

// ---- pipes -----------------------------------------------------------------
const pw = (od, t, den) => t ? Math.PI * (od - t) * t * den / 1000 : null;
function pipeBlock(title, scheds, from, to, note) {
  const i = D.pipes.findIndex((p) => p.nps === from), j = D.pipes.findIndex((p) => p.nps === to);
  const rows = D.pipes.slice(i, j + 1).map((p) => [ask(`${p.nps}"`, `SS pipe ${p.nps} inch (DN${p.dn}) NB`), p.dn, p.od, ...scheds.map((s) => p.wall[s] ? `${p.wall[s]} mm<br><b>${kg(pw(p.od, p.wall[s], DEN.ss))}</b>` : "-")]);
  return block(title, S.pipe, table(["NB (inch)", "DN", "OD mm", ...scheds.map((s) => (/^\d/.test(s) ? "Sch " + s : s))], rows), `Each box shows wall thickness and weight in <b>kg per metre</b> for SS 304. For SS 316 add about 0.6%. ${note || ""}`);
}

// ---- sections made from plate or bar (calculated) ---------------------------
const areas = {
  round: (d) => Math.PI * d * d / 4, square: (a) => a * a, hex: (a) => 0.8660254 * a * a,
};
const BAR = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 30, 32, 36, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100, 110, 125, 150, 160, 180, 200];
function barBlock(den, metal, shapes) {
  const names = { round: "Round", square: "Square", hex: "Hex" };
  const title = shapes.length > 1 ? `${metal} round, square and hex bar weight` : `${metal} round rod weight`;
  const rows = BAR.map((d) => [ask(`${d} mm`, `${metal} bar ${d} mm`), ...shapes.map((s) => kg(areas[s](d) * den / 1000))]);
  return block(title, shapes.map((s) => S[s]).join(""), table(["Size", ...shapes.map((s) => names[s] + " kg/m")], rows), "Size is the diameter for round bar, the side for square bar and the distance across flats for hex bar.");
}
function flatBlock(den, metal) {
  const widths = [20, 25, 32, 40, 50, 65, 75, 100, 125, 150, 200], th = [3, 4, 5, 6, 8, 10, 12, 16, 20, 25];
  const rows = widths.map((w) => [ask(`${w} mm`, `${metal} flat ${w} mm wide`), ...th.map((t) => (t < w ? kg(w * t * den / 1000) : "-"))]);
  return block(`${metal} flat bar weight (kg per metre)`, S.flat, table(["Width / thickness", ...th.map((t) => t + " mm")], rows));
}
function angleBlock() {
  const L = [["20 x 20", 20, [3]], ["25 x 25", 25, [3, 5]], ["32 x 32", 32, [3, 5, 6]], ["40 x 40", 40, [3, 5, 6]], ["50 x 50", 50, [3, 5, 6]], ["65 x 65", 65, [5, 6, 8]], ["75 x 75", 75, [6, 8, 10]], ["90 x 90", 90, [6, 8, 10]], ["100 x 100", 100, [6, 8, 10, 12]], ["150 x 150", 150, [10, 12]]];
  const rows = [];
  L.forEach(([n, a, ts]) => ts.forEach((t) => rows.push([ask(`${n} x ${t}`, `SS angle ${n} x ${t} mm`), kg((2 * a - t) * t * DEN.ss / 1000), kg((2 * a - t) * t * DEN.ss * 6 / 1000)])));
  return block("Stainless steel equal angle weight", S.angle, table(["Size (mm)", "kg per metre", "kg per 6 m length"], rows));
}
function channelBlock() {
  const L = [[40, 20, 4], [50, 25, 4], [50, 25, 5], [75, 40, 5], [75, 40, 6], [100, 50, 5], [100, 50, 6], [125, 65, 6], [150, 75, 6], [150, 75, 8], [200, 75, 8], [200, 100, 10]];
  const rows = L.map(([h, b, t]) => { const w = (h + 2 * b - 2 * t) * t * DEN.ss / 1000; return [ask(`${h} x ${b} x ${t}`, `SS channel ${h} x ${b} x ${t} mm`), kg(w), kg(w * 6)]; });
  return block("Stainless steel channel weight", S.channel, table(["Web x flange x thickness (mm)", "kg per metre", "kg per 6 m length"], rows), "Calculated for a section of even thickness. Rolled channels with tapered flanges weigh a little differently.");
}
const SWG = { 0.56: 24, 0.71: 22, 0.91: 20, 1.22: 18, 1.63: 16, 2.03: 14, 2.64: 12, 3.25: 10 };
function sheetBlock(den, metal, title, th) {
  const sizes = [[1219, 2438, "4 x 8 ft"], [1250, 2500, "1250 x 2500"], [1500, 3000, "5 x 10 ft"]];
  const rows = th.map((t) => [ask(`${t} mm${SWG[t] ? ` (${SWG[t]} SWG)` : ""}`, `${metal} sheet or plate ${t} mm`), kg(t * den), ...sizes.map(([w, l]) => kg(w * l * t * den / 1e6))]);
  return block(title, S.sheet, table(["Thickness", "kg per sq m", ...sizes.map((s) => s[2] + " (kg)")], rows));
}
const THIN = [0.56, 0.71, 0.91, 1.22, 1.5, 1.63, 2, 2.03, 2.5, 2.64, 3, 3.25, 4, 5, 6];
const THICK = [5, 6, 8, 10, 12, 16, 20, 25, 32, 40, 50];
function coilBlock(den, metal) {
  const widths = [1000, 1219, 1250, 1500];
  const rows = [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6].map((t) => [ask(`${t} mm`, `${metal} coil ${t} mm`), ...widths.map((w) => kg(w * t * den / 1000))]);
  return block(`${metal} coil weight (kg per metre of length)`, S.coil, table(["Thickness / width", ...widths.map((w) => w + " mm")], rows), "To find the length in a coil, divide the coil weight by the figure in the table.");
}
function circleBlock() {
  const th = [0.91, 1.22, 1.5, 2, 3];
  const rows = [150, 200, 250, 300, 350, 400, 450, 500, 600, 750, 900, 1000].map((d) => [ask(`${d} mm`, `SS circle ${d} mm diameter`), ...th.map((t) => kg(Math.PI * d * d / 4 * t * DEN.ss / 1e6))]);
  return block("Stainless steel circle weight (kg per piece)", S.circle, table(["Diameter / thickness", ...th.map((t) => t + " mm")], rows));
}
function wireBlock() {
  const rows = [[null, 0.5], [null, 0.8], ["18", 1.22], ["16", 1.63], ["14", 2.03], [null, 2.5], ["12", 2.64], ["10", 3.25], [null, 4], ["8", 4.06], [null, 5], [null, 6], [null, 8]].map(([g, d]) => [`${d} mm${g ? ` (${g} SWG)` : ""}`, kg(areas.round(d) * DEN.ss / 10), (1000 / (areas.round(d) * DEN.ss / 1000)).toFixed(0)]);
  return block("Stainless steel wire weight", S.wire, table(["Wire diameter", "kg per 100 m", "Metres per tonne"], rows));
}
function tubeBlock(den, metal, title, ods, th) {
  const rows = ods.map((od) => [ask(`${od} mm`, `${metal} tube ${od} mm OD`), ...th.map((t) => (t * 2 < od ? kg(pw(od, t, den)) : "-"))]);
  return block(title + " (kg per metre)", S.pipe, table(["OD / wall", ...th.map((t) => t + " mm")], rows));
}
const TUBE_OD = [6.35, 9.53, 12.7, 15.88, 19.05, 22.2, 25.4, 31.8, 38.1, 50.8, 63.5, 76.2, 101.6];
function squarePipeBlock() {
  const th = [1, 1.2, 1.5, 2, 3, 4];
  const sizes = [[12.7, 12.7], [19, 19], [25, 25], [32, 32], [38, 38], [40, 20], [50, 25], [50, 50], [60, 40], [80, 40], [75, 75], [100, 50], [100, 100], [150, 100]];
  const rows = sizes.map(([a, b]) => [ask(`${a} x ${b}`, `SS square or rectangular pipe ${a} x ${b} mm`), ...th.map((t) => kg((a * b - (a - 2 * t) * (b - 2 * t)) * DEN.ss / 1000))]);
  return block("Square and rectangular pipe weight (kg per metre)", S.sqpipe, table(["Size (mm) / wall", ...th.map((t) => t + " mm")], rows), "Calculated with sharp corners. Rounded corners make the real weight slightly lower.");
}

// ---- flanges ---------------------------------------------------------------
const OD = Object.fromEntries(D.pipes.map((p) => [p.nps, p.od]));
function ansiBlock(title, rows) {
  return block(title, "", table(["NB (inch)", "OD mm", "PCD mm", "Holes", "Hole size", "Thickness mm", "Slip on kg", "Weld neck kg", "Blind kg"], rows.map((r) => [ask(`${r[0]}"`, `SS flange ${r[0]} inch, ${title}`), ...r.slice(1, 3), r[3], r[4] + '"', ...r.slice(5)])), "Thickness is the minimum flange thickness. Weights are approximate and vary with the maker and facing.");
}
function tableFlangeBlock(name, rows) {
  return block(`${name} flanges (BS 10)`, "", table(["NB (inch)", "OD mm", "PCD mm", "Holes", "Bolt", "Thickness mm", "Approx kg"], rows.map((r) => {
    const [n, od, pcd, holes, bolt, t] = r, h = +bolt.slice(1) + 2, bore = OD[n] + 1;
    const w = Math.PI / 4 * (od * od - bore * bore - holes * h * h) * t * DEN.ss / 1e6;
    return [ask(`${n}"`, `SS ${name} flange ${n} inch`), od, pcd, holes, bolt, t, kg(w)];
  })), "Weight is calculated for a plain flat slip on flange. Thickness is for plate flanges and should be confirmed with your order.");
}
const flangeDrawings = `<div class="wgrid">${S.flanges.map(([n, svg, t]) => `<figure>${svg}<figcaption><b>${n}</b> ${t}</figcaption></figure>`).join("")}</div>`;
const fittingDrawings = `<div class="wgrid">${S.fittings.map(([n, svg, t]) => `<figure>${svg}<figcaption><b>${n}</b> ${t}</figcaption></figure>`).join("")}</div>`;
function fittingBlocks() {
  const pipe = Object.fromEntries(D.pipes.map((p) => [p.nps, p]));
  const m = (n, s) => pw(pipe[n].od, pipe[n].wall[s], DEN.ss);
  const w = (n, mm) => ["10S", "40S"].map((s) => (m(n, s) ? kg(m(n, s) * mm / 1000) : "-"));
  const size = (n) => ask(`${n}"`, `SS butt weld fitting ${n} inch`);
  const elbows = D.fit.map((r) => [size(r[0]), pipe[r[0]].od, r[1], ...w(r[0], Math.PI / 2 * r[1]), r[2], ...w(r[0], Math.PI / 4 * r[1]), r[3] == null ? "-" : r[3], ...(r[3] == null ? ["-", "-"] : w(r[0], Math.PI / 2 * r[3]))]);
  const tees = D.fit.map((r) => [size(r[0]), pipe[r[0]].od, r[4], ...w(r[0], 3 * r[4] - pipe[r[0]].od / 2), r[5] == null ? "-" : r[5], r[6]]);
  return block("Elbows: dimensions and approximate weight", "", table(["NB (inch)", "OD mm", "90° LR A mm", "kg 10S", "kg 40S", "45° B mm", "kg 10S", "kg 40S", "90° SR mm", "kg 10S", "kg 40S"], elbows), "A and B are centre to end. A 180° return bend is two long radius 90° elbows: O is 2 x A and the weight is twice the 90° LR figure. Weights are per piece for SS 304, calculated from pipe weight.") +
    block("Tees, reducers and caps", "", table(["NB (inch)", "OD mm", "Tee C mm", "Tee kg 10S", "Tee kg 40S", "Reducer length H mm", "Cap length E mm"], tees), "Reducer length goes by the larger end. Cap length applies to standard wall thickness. Tee weights are approximate.");
}

// ---- which charts go on which page -----------------------------------------
const PAGES = {
  "stainless-steel-pipes": ["Stainless steel pipe weight chart", () => pipeBlock("Pipe weight by NB and schedule, 1/4 inch to 24 inch (600 NB)", ["5S", "10S", "40S", "80S", "160", "XXS"], "1/4", "24", "A dash means that schedule is not defined for that size.")],
  "stainless-steel-erw-pipes": ["ERW welded pipe size and weight chart", () => pipeBlock("Welded pipe, 1/2 inch to 20 inch", ["5S", "10S", "40S"], "1/2", "20") + tubeBlock(DEN.ss, "SS", "Ornamental welded tube", TUBE_OD.slice(2), [0.8, 1, 1.2, 1.5, 2, 3])],
  "stainless-steel-seamless-pipes": ["Seamless pipe size and weight chart", () => pipeBlock("Seamless pipe, 1/2 inch to 12 inch", ["40S", "80S", "160", "XXS"], "1/2", "12")],
  "stainless-steel-tubes": ["Stainless steel tube weight chart", () => tubeBlock(DEN.ss, "SS", "Round tube weight", TUBE_OD, [0.8, 1, 1.2, 1.5, 2, 3])],
  "stainless-steel-square-rectangular-pipes": ["Square and rectangular pipe weight chart", squarePipeBlock],
  "stainless-steel-sheets": ["Stainless steel sheet weight chart", () => sheetBlock(DEN.ss, "SS", "Sheet weight by thickness", THIN)],
  "stainless-steel-plates": ["Stainless steel plate weight chart", () => sheetBlock(DEN.ss, "SS", "Plate weight by thickness", THICK)],
  "stainless-steel-coils": ["Stainless steel coil weight chart", () => coilBlock(DEN.ss, "Stainless steel")],
  "stainless-steel-circles": ["Stainless steel circle weight chart", circleBlock],
  "stainless-steel-wire-mesh": ["Stainless steel wire weight chart", wireBlock],
  "stainless-steel-rods": ["Stainless steel rod weight chart", () => barBlock(DEN.ss, "Stainless steel", ["round"])],
  "stainless-steel-bars": ["Stainless steel bar weight chart", () => barBlock(DEN.ss, "Stainless steel", ["round", "square", "hex"])],
  "stainless-steel-flats": ["Stainless steel flat weight chart", () => flatBlock(DEN.ss, "Stainless steel")],
  "stainless-steel-angles": ["Stainless steel angle weight chart", angleBlock],
  "stainless-steel-channels": ["Stainless steel channel weight chart", channelBlock],
  "stainless-steel-flanges": ["Flange drawings, dimensions and weight chart", () => flangeDrawings + ansiBlock("ASME B16.5 Class 150", D.c150) + ansiBlock("ASME B16.5 Class 300", D.c300) + tableFlangeBlock("Table D", D.tabD) + tableFlangeBlock("Table E", D.tabE)],
  "stainless-steel-fittings": ["Butt weld fitting drawings, dimensions and weights (ASME B16.9)", () => fittingDrawings + fittingBlocks()],
  "aluminium-sheets": ["Aluminium sheet weight chart", () => sheetBlock(DEN.al, "Aluminium", "Sheet weight by thickness", THIN)],
  "aluminium-plates": ["Aluminium plate weight chart", () => sheetBlock(DEN.al, "Aluminium", "Plate weight by thickness", THICK)],
  "aluminium-coils": ["Aluminium coil weight chart", () => coilBlock(DEN.al, "Aluminium")],
  "aluminium-pipes": ["Aluminium pipe weight chart", () => tubeBlock(DEN.al, "Aluminium", "Aluminium pipe weight", TUBE_OD, [1, 1.5, 2, 3, 4, 6])],
  "aluminium-rods": ["Aluminium rod weight chart", () => barBlock(DEN.al, "Aluminium", ["round"])],
  "aluminium-bars": ["Aluminium bar weight chart", () => barBlock(DEN.al, "Aluminium", ["round", "square", "hex"])],
  "aluminium-flats": ["Aluminium flat weight chart", () => flatBlock(DEN.al, "Aluminium")],
  "brass-pipes": ["Brass pipe weight chart", () => tubeBlock(DEN.br, "Brass", "Brass pipe weight", TUBE_OD, [1, 1.5, 2, 3, 4])],
  "brass-rods": ["Brass rod weight chart", () => barBlock(DEN.br, "Brass", ["round"])],
  "brass-bars": ["Brass bar weight chart", () => barBlock(DEN.br, "Brass", ["round", "square", "hex"])],
  "brass-flats": ["Brass flat weight chart", () => flatBlock(DEN.br, "Brass")],
  "copper-tubes": ["Copper tube weight chart", () => tubeBlock(DEN.cu, "Copper", "Copper tube weight", TUBE_OD, [0.7, 1, 1.2, 1.5, 2, 3])],
  "copper-rods": ["Copper rod weight chart", () => barBlock(DEN.cu, "Copper", ["round"])],
  "copper-bars": ["Copper bar weight chart", () => barBlock(DEN.cu, "Copper", ["round", "square", "hex"])],
  "copper-flats": ["Copper flat weight chart", () => flatBlock(DEN.cu, "Copper")],
  "copper-plates": ["Copper plate weight chart", () => sheetBlock(DEN.cu, "Copper", "Plate weight by thickness", [1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 25])],
};
const SECTION_RE = /\s*<section class="section-pad compact-section weight-section" id="weight-chart">[\s\S]*?<\/section>/g;
const NOTE = "These are standard reference sizes, not a stock list. Weights are theoretical and billing is on actual weight. Please confirm availability for your size.";

function addAssets(h, up) {
  if (!h.includes("weight-charts.js")) h = h.replace(/<script src="[^"]*assets\/js\/main\.js" defer><\/script>/, (m) => m + `\n    <script src="${up}assets/js/weight-charts.js" defer></script>`);
  return h;
}
const changed = [];
for (const [slug, [title, make]] of Object.entries(PAGES)) {
  const file = path.join(root, slug, "index.html");
  if (!fs.existsSync(file)) { console.log("  (no page: " + slug + ")"); continue; }
  let h = read(file).replace(SECTION_RE, "");
  const sec = `<section class="section-pad compact-section weight-section" id="weight-chart"><div class="container"><h2>${title}</h2><p>${NOTE} For any other size use the <a href="../${CALC}/">weight calculator</a>, or see <a href="../${HUB}/">all weight charts</a>.</p>${make()}<p class="button-row">${ask("Ask price on WhatsApp", title.replace(/ (size and )?weight chart$/i, "")).replace("<a ", '<a class="button button-primary" ')} <a class="button button-primary" href="../request-quote/">Request quote</a></p></div></section>`;
  let at = h.search(/<section class="[^"]*popular-searches/);
  if (at < 0) at = h.indexOf('<section class="quote-section');
  if (at < 0) at = h.indexOf("</main>");
  h = h.slice(0, at) + sec.trim() + "\n      " + h.slice(at);
  write(file, addAssets(h, "../"));
  changed.push(slug);
}

// ---- calculator page --------------------------------------------------------
const calcFile = path.join(root, CALC, "index.html");
let calc = read(calcFile);
const main = require("./chart-calculator.js")(S);
calc = calc.replace(/<main[\s\S]*<\/main>/, () => main);
if (!calc.includes("pipe-data.js")) calc = calc.replace(/<script src="\.\.\/assets\/js\/weight-calculator\.js" defer><\/script>/, '<script src="../assets/js/pipe-data.js" defer></script>\n    $&');
write(calcFile, calc);
write(path.join(root, "assets", "js", "pipe-data.js"), "window.BM_PIPES=" + JSON.stringify(D.pipes) + ";\n");

// ---- hub page ---------------------------------------------------------------
const groups = [["Stainless steel", "stainless-steel-"], ["Aluminium", "aluminium-"], ["Brass", "brass-"], ["Copper", "copper-"]];
const hubTitle = "Metal Weight Charts: SS Pipe, Sheet, Flange, Fittings";
const hubDesc = "Weight charts and drawings for stainless steel pipes, sheets, bars, flats, angles, channels, flanges and butt weld fittings, plus aluminium, brass and copper.";
const hubUrl = `${SITE}/${HUB}/`;
const hubMain = `<main id="main" class="generated-page">
      <section class="page-hero section-pad"><div class="container text-flow"><nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="../">Home</a></li><li><span>Weight Charts</span></li></ol></nav><p class="eyebrow">Free reference</p><h1>Metal Weight Charts and Drawings</h1><p>Pick a product to see its sizes, weights and drawings. For a size that is not listed, use the <a href="../${CALC}/">weight calculator</a>.</p></div></section>
      ${groups.map(([name, prefix]) => `<section class="section-pad compact-section"><div class="container"><h2>${name}</h2><div class="whub">${changed.filter((s) => s.startsWith(prefix)).map((s) => `<a href="../${s}/#weight-chart">${PAGES[s][0]}</a>`).join("")}</div></div></section>`).join("\n      ")}
    </main>`;
const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": hubUrl + "#webpage", url: hubUrl, name: hubTitle, description: hubDesc }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Weight Charts", item: hubUrl }] }] };
let hub = read(calcFile).replace(/<main[\s\S]*<\/main>/, () => hubMain)
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${hubTitle}</title>`)
  .split(`${SITE}/${CALC}/`).join(hubUrl)
  .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*"/g, `$1${hubDesc}"`)
  .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, `$1${hubTitle}"`)
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (m) => (m.includes("FAQPage") || m.includes("BreadcrumbList") ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : m))
  .replace(/\s*<script src="\.\.\/assets\/js\/(pipe-data|weight-calculator)\.js" defer><\/script>/g, "");
fs.mkdirSync(path.join(root, HUB), { recursive: true });
write(path.join(root, HUB, "index.html"), hub);

// ---- header tab on every page -----------------------------------------------
const skip = new Set(["node_modules", ".git", "assets", "scripts", "reports"]);
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!skip.has(e.name)) walk(p); continue; }
    if (!e.name.endsWith(".html")) continue;
    let h = read(p);
    if (h.includes('id="weight-menu"')) continue;
    const out = h.replace(/<a class="nav-link[^"]*" href="([^"]*?)request-quote\/"[^>]*>REQUEST A QUOTE<\/a>/, (m, up) =>
      `<div class="nav-group"><button class="nav-link nav-menu-button" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="weight-menu">WEIGHT CALCULATOR</button><div class="dropdown-menu" id="weight-menu"><a href="${up}${CALC}/">Weight Calculator</a><a href="${up}${HUB}/">All Weight Charts</a><a href="${up}stainless-steel-pipes/#weight-chart">Pipe Weight Chart</a><a href="${up}stainless-steel-sheets/#weight-chart">Sheet Weight Chart</a><a href="${up}stainless-steel-flanges/#weight-chart">Flange Chart</a><a href="${up}stainless-steel-fittings/#weight-chart">Fitting Chart</a></div></div>\n          ${m}`);
    if (out !== h) write(p, out);
  }
})(root);

// ---- css and sitemap --------------------------------------------------------
const cssFile = path.join(root, "assets", "css", "styles.css");
const css = read(cssFile), mark = "\n/* Weight charts */";
write(cssFile, (css.includes(mark) ? css.slice(0, css.indexOf(mark)) : css) + mark + "\n" + read(path.join(__dirname, "chart-styles.css")));

const smFile = path.join(root, "sitemap.xml");
let sm = read(smFile);
for (const u of [hubUrl, `${SITE}/${CALC}/`, ...changed.map((s) => `${SITE}/${s}/`)]) {
  const re = new RegExp("(<loc>" + u.replace(/[.]/g, "\\.") + "</loc>\\s*<lastmod>)[^<]*");
  if (re.test(sm)) sm = sm.replace(re, "$1" + DATE);
  else sm = sm.replace("</urlset>", `  <url>\n    <loc>${u}</loc>\n    <lastmod>${DATE}</lastmod>\n  </url>\n</urlset>`);
}
write(smFile, sm);
console.log(`Weight charts on ${changed.length} product pages, calculator rebuilt, hub at /${HUB}/.`);
