#!/usr/bin/env node
/*
 * Phase 2 (22 Dec 2026): dated indicative price tables and the weight calculator page.
 * Runs after apply-phase1-fixes.js. Safe to run more than once.
 *
 * Rates live in scripts/rates.json. To refresh them, edit that file (numbers and both
 * date fields) and run `npm run build`.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const SITE = "https://www.stainlesssteeldealers.com";
const rates = JSON.parse(fs.readFileSync(path.join(__dirname, "rates.json"), "utf8"));
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => fs.writeFileSync(p, s, "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const CALC_SLUG = "stainless-steel-weight-calculator";

// ---- price block ----------------------------------------------------------
function priceBlock(slug, cfg) {
  const up = "../".repeat(slug.split("/").length);
  const rows = cfg.rows.map((k) => {
    const r = rates.rows[k];
    if (!r) throw new Error("rates.json: unknown row " + k);
    return `<tr><td>${esc(r[0])}</td><td>Rs ${esc(r[1])}</td></tr>`;
  }).join("");
  const note = cfg.note ? `<p>${esc(cfg.note)}</p>` : "";
  return `<section class="section-pad compact-section price-guide" id="indicative-rates"><div class="container text-flow"><h2>Indicative ${esc(cfg.name)} rates in Chennai</h2><p class="price-stamp"><strong>Rates as on ${esc(rates.asOfLabel)}.</strong> These are indicative ranges, not fixed prices. Stainless steel rates move with the market, so please ask for today's rate before you order.</p><div class="data-table"><table><thead><tr><th>Material</th><th>Indicative rate per kg</th></tr></thead><tbody>${rows}</tbody></table></div>${note}<p>The final rate depends on thickness or size, quantity, make and cutting. Confirm GST, transport and certificate needs with your quotation. To estimate the weight of your order, use the <a href="${up}${CALC_SLUG}/">stainless steel weight calculator</a>.</p></div></section>`;
}
const BLOCK_RE = /<section class="section-pad compact-section price-guide" id="indicative-rates">[\s\S]*?<\/section>/;
const OLD_FAQ = "Rates move with the market, so a fixed figure goes out of date quickly. Send your grade, size, finish and quantity and Bharat Metals will quote the current rate.";
const NEW_FAQ = `No. It shows indicative ranges in rupees per kg as on ${rates.asOfLabel}. Rates move with the market, so send your grade, size, finish and quantity and Bharat Metals will quote today's rate.`;
const FAQ_RE = /No\. It shows indicative ranges in rupees per kg as on [^.]*\. Rates move with the market, so send your grade, size, finish and quantity and Bharat Metals will quote today's rate\./g;

let priced = 0;
for (const [slug, cfg] of Object.entries(rates.pages)) {
  const file = path.join(root, slug, "index.html");
  if (!fs.existsSync(file)) throw new Error("Price page missing: " + slug);
  const before = read(file);
  let h = before;
  const block = priceBlock(slug, cfg);
  if (BLOCK_RE.test(h)) {
    h = h.replace(BLOCK_RE, () => block);
  } else {
    // First content section after the hero.
    const hero = h.indexOf('<section class="page-hero');
    const at = h.indexOf("</section>", hero);
    if (hero < 0 || at < 0) throw new Error("No hero section on " + slug);
    h = h.slice(0, at + 10) + "\n      " + block + h.slice(at + 10);
  }
  h = h.split(OLD_FAQ).join(NEW_FAQ).replace(FAQ_RE, () => NEW_FAQ);
  // Description with the first rate and its date.
  const first = rates.rows[cfg.rows[0]];
  const desc = slug.startsWith("blog/")
    ? `What affects the ${cfg.name} price in Chennai, with indicative rates as on ${rates.asOfLabel}: ${first[0]} at about Rs ${first[1]} per kg.`
    : `${cap(cfg.name)} price in Chennai: ${first[0]} at an indicative Rs ${first[1]} per kg as on ${rates.asOfLabel}. Ask Bharat Metals for today's rate.`;
  const dm = h.match(/<meta name="description" content="([\s\S]*?)">/);
  if (dm && unesc(dm[1]) !== desc) h = h.split(dm[1]).join(esc(desc));
  if (h !== before) write(file, h);
  priced++;
}

// ---- weight calculator page ----------------------------------------------
const shellFile = path.join(root, "ss-304-sheet-price-chennai", "index.html");
const shell = read(shellFile);
const mainStart = shell.indexOf("<main");
const mainEnd = shell.indexOf("</main>") + "</main>".length;
let head = shell.slice(0, mainStart);
let tail = shell.slice(mainEnd);

const calcTitle = "Stainless Steel Weight Calculator | Sheet, Pipe, Bar";
const calcDesc = "Free stainless steel weight calculator for sheets, plates, pipes, round bars, flats and angles in SS 304, 316 and 202, plus aluminium, copper and brass.";
const calcUrl = `${SITE}/${CALC_SLUG}/`;
const faqs = [
  ["How is stainless steel sheet weight calculated?", "Multiply length, width and thickness in millimetres, then multiply by the density and divide by one million. For SS 304 the density is 7.93 g/cm3, so a 1250 x 2500 x 2 mm sheet weighs about 49.6 kg."],
  ["How is stainless steel pipe weight calculated?", "For a round pipe, weight per metre in kg is (outside diameter minus wall thickness) x wall thickness x 0.0249 for SS 304, with sizes in millimetres."],
  ["Is the calculated weight exact?", "No. It is a theoretical weight. Actual weight varies with mill tolerance on thickness and size, so billing is done on the weighed quantity."],
];
const oldTitle = (head.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
const oldDesc = (head.match(/<meta name="description" content="([\s\S]*?)">/) || [])[1];
head = head.split(oldTitle).join(esc(calcTitle)).split(oldDesc).join(esc(calcDesc));
head = head.split(`${SITE}/ss-304-sheet-price-chennai/`).join(calcUrl);
head = head.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, json) => {
  const data = JSON.parse(json);
  const keep = (data["@graph"] || []).filter((n) => ["Organization", "LocalBusiness", "WebSite"].includes(n["@type"]));
  keep.push(
    { "@type": "WebPage", "@id": calcUrl + "#webpage", url: calcUrl, name: calcTitle, description: calcDesc, about: { "@id": SITE + "/#organization" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Technical Data", item: SITE + "/technical-data/" },
      { "@type": "ListItem", position: 3, name: "Weight Calculator", item: calcUrl } ] },
    { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  );
  return '<script type="application/ld+json">\n' + JSON.stringify({ "@context": "https://schema.org", "@graph": keep }, null, 2) + "\n</script>";
});
if (!tail.includes("weight-calculator.js")) tail = tail.replace('<script src="../assets/js/main.js" defer></script>', '<script src="../assets/js/main.js" defer></script>\n    <script src="../assets/js/weight-calculator.js" defer></script>');

const field = (name, label, ph) => `<label class="calc-field" data-field="${name}"><span>${label}</span><input type="number" name="${name}" min="0" step="any" inputmode="decimal" placeholder="${ph}"></label>`;
const calcMain = `<main id="main" class="generated-page">
      <section class="page-hero section-pad">
        <div class="container text-flow">
          <nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="../">Home</a></li><li><a href="../technical-data/">Technical Data</a></li><li><span>Weight Calculator</span></li></ol></nav>
          <p class="eyebrow">Free tool</p>
          <h1>Stainless Steel Weight Calculator</h1>
          <p>Work out the weight of stainless steel sheets, plates, pipes, bars, flats and angles before you ask for a quote. Enter sizes in millimetres and length in metres.</p>
        </div>
      </section>
      <section class="section-pad compact-section"><div class="container">
        <form class="calc-form" id="weight-calc" novalidate>
          <label class="calc-field"><span>Material</span><select name="material"><option value="304">SS 304 / 304L</option><option value="316">SS 316 / 316L</option><option value="202">SS 202</option><option value="430">SS 430</option><option value="310">SS 310 / 310S</option><option value="2205">Duplex 2205</option><option value="aluminium">Aluminium</option><option value="copper">Copper</option><option value="brass">Brass</option></select></label>
          <label class="calc-field"><span>Shape</span><select name="shape"><option value="sheet">Sheet or plate</option><option value="roundpipe">Round pipe or tube</option><option value="sqpipe">Square or rectangular pipe</option><option value="roundbar">Round bar or rod</option><option value="squarebar">Square bar</option><option value="hexbar">Hex bar</option><option value="flat">Flat bar</option><option value="angle">Angle</option></select></label>
          ${field("thickness", "Thickness (mm)", "2")}${field("width", "Width (mm)", "1250")}${field("lengthmm", "Length (mm)", "2500")}${field("od", "Outside diameter (mm)", "50.8")}${field("dia", "Diameter (mm)", "25")}${field("sidea", "Side A (mm)", "40")}${field("sideb", "Side B (mm)", "40")}${field("af", "Across flats (mm)", "24")}${field("wall", "Wall thickness (mm)", "1.5")}${field("length", "Length (m)", "6")}
          <label class="calc-field"><span>Number of pieces</span><input type="number" name="qty" min="1" step="1" value="1" inputmode="numeric"></label>
          <label class="calc-field"><span>Rate per kg, optional (Rs)</span><input type="number" name="rate" min="0" step="any" inputmode="decimal" placeholder="245"></label>
          <p class="calc-result" id="weight-result" role="status" aria-live="polite">Enter all sizes to see the weight.</p>
        </form>
        <div class="button-row"><a class="button button-primary" href="tel:+919941233888" data-ga-event="click_call" data-ga-location="weight_calculator" data-ga-label="weight_calculator_call">CALL</a><a class="button button-primary" href="https://wa.me/919941233888?text=Hello%20Bharat%20Metals%2C%20I%20want%20to%20send%20a%20stainless%20steel%20requirement." target="_blank" rel="noopener" data-ga-event="click_whatsapp" data-ga-location="weight_calculator" data-ga-label="weight_calculator_whatsapp">WHATSAPP</a><a class="button button-primary" href="../request-quote/" data-ga-event="click_request_quote" data-ga-location="weight_calculator" data-ga-label="weight_calculator_request_quote">REQUEST QUOTE</a></div>
      </div></section>
      <section class="section-pad compact-section"><div class="container text-flow"><h2>How the weight is worked out</h2><p>Weight is the volume of metal multiplied by its density. This calculator gives a theoretical weight. Actual weight varies with mill tolerance, so billing is done on the weighed quantity.</p><div class="data-table"><table><thead><tr><th>Shape</th><th>Weight in kg (sizes in mm, length L in metres)</th></tr></thead><tbody><tr><td>Sheet or plate</td><td>length x width x thickness x density / 1,000,000 (all in mm)</td></tr><tr><td>Round pipe</td><td>3.1416 x (OD - wall) x wall x L x density / 1000</td></tr><tr><td>Square or rectangular pipe</td><td>2 x wall x (A + B - 2 x wall) x L x density / 1000</td></tr><tr><td>Round bar</td><td>0.7854 x diameter x diameter x L x density / 1000</td></tr><tr><td>Hex bar</td><td>0.866 x across flats x across flats x L x density / 1000</td></tr><tr><td>Flat bar</td><td>width x thickness x L x density / 1000</td></tr><tr><td>Angle</td><td>thickness x (A + B - thickness) x L x density / 1000</td></tr></tbody></table></div></div></section>
      <section class="section-pad compact-section"><div class="container text-flow"><h2>Densities used</h2><div class="data-table"><table><thead><tr><th>Material</th><th>Density (g/cm3)</th></tr></thead><tbody><tr><td>SS 304 / 304L</td><td>7.93</td></tr><tr><td>SS 316 / 316L</td><td>7.98</td></tr><tr><td>SS 202</td><td>7.80</td></tr><tr><td>SS 430</td><td>7.70</td></tr><tr><td>SS 310 / 310S</td><td>7.90</td></tr><tr><td>Duplex 2205</td><td>7.80</td></tr><tr><td>Aluminium</td><td>2.70</td></tr><tr><td>Copper</td><td>8.96</td></tr><tr><td>Brass</td><td>8.50</td></tr></tbody></table></div><p>For current indicative rates per kg, see <a href="../ss-304-sheet-price-chennai/">SS 304 sheet price</a>, <a href="../ss-316-sheet-price-chennai/">SS 316 sheet price</a>, <a href="../stainless-steel-pipe-price-chennai/">stainless steel pipe price</a> and <a href="../stainless-steel-rod-price-chennai/">stainless steel rod price</a>.</p></div></section>
      <section class="section-pad"><div class="container text-flow"><h2>Frequently asked questions</h2><div class="faq-list">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>
    </main>`;
fs.mkdirSync(path.join(root, CALC_SLUG), { recursive: true });
write(path.join(root, CALC_SLUG, "index.html"), head + calcMain + tail);

// Link the calculator from the technical data page.
const techFile = path.join(root, "technical-data", "index.html");
if (fs.existsSync(techFile)) {
  let t = read(techFile);
  if (!t.includes(CALC_SLUG)) {
    const hero = t.indexOf('<section class="page-hero');
    const at = t.indexOf("</section>", hero);
    if (hero >= 0 && at >= 0) {
      t = t.slice(0, at + 10) + `\n      <section class="section-pad compact-section"><div class="container text-flow"><h2>Weight calculator</h2><p>Use the <a href="../${CALC_SLUG}/">stainless steel weight calculator</a> to work out the weight of sheets, plates, pipes, bars, flats and angles before you ask for a quote.</p></div></section>` + t.slice(at + 10);
      write(techFile, t);
    }
  }
}

// ---- css ------------------------------------------------------------------
const cssFile = path.join(root, "assets", "css", "styles.css");
if (!read(cssFile).includes(".price-stamp")) fs.appendFileSync(cssFile, `
/* Phase 2: price tables and weight calculator */
.price-stamp { padding: 10px 12px; border-left: 4px solid var(--red); background: rgba(238, 241, 244, 0.9); border-radius: var(--radius); }
.price-guide .data-table { overflow-x: auto; margin: 14px 0; }
.price-guide .data-table td:last-child { white-space: nowrap; font-weight: 700; }
.calc-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; padding: 18px; margin-bottom: 18px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--white); box-shadow: var(--shadow-sm); }
.calc-field { display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 0.92rem; }
.calc-field[hidden] { display: none; }
.calc-field input, .calc-field select { padding: 11px 12px; border: 1px solid var(--border); border-radius: var(--radius); font: inherit; font-weight: 400; background: var(--white); min-height: 44px; }
.calc-result { grid-column: 1 / -1; margin: 0; padding: 14px; border-radius: var(--radius); background: rgba(238, 241, 244, 0.9); font-weight: 700; font-size: 1.05rem; }
`);

// ---- sitemap --------------------------------------------------------------
const sm = path.join(root, "sitemap.xml");
let x = read(sm);
const setDate = (loc, date) => {
  const re = new RegExp("(<loc>" + loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "</loc>\\s*<lastmod>)[^<]*(</lastmod>)");
  x = x.replace(re, "$1" + date + "$2");
};
if (!x.includes(`<loc>${calcUrl}</loc>`)) {
  x = x.replace("</urlset>", `  <url>\n    <loc>${calcUrl}</loc>\n    <lastmod>2026-12-22</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>`);
}
const today = new Date().toISOString().slice(0, 10);
for (const slug of Object.keys(rates.pages)) setDate(`${SITE}/${slug}/`, rates.published || today);
write(sm, x);

console.log(`Phase 2 applied. Price tables on ${priced} pages (rates as on ${rates.asOfLabel}). Weight calculator at /${CALC_SLUG}/.`);
