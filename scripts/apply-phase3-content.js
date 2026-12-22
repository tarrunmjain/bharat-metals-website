#!/usr/bin/env node
/*
 * Phase 2/3/4 content (22 Dec 2026). Runs after apply-phase2-prices.js. Safe to run more than once.
 *  - Quote form on /request-quote/ (opens WhatsApp or email with the details filled in).
 *  - Six guides rewritten so the page answers its own title, with a table.
 *  - Composition and property tables on the grade pages.
 *  - "Stainless steel only" wording on five city pages that were showing for mild steel searches.
 * Composition and strength figures are ASTM A240 limits. Rates come from scripts/rates.json.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const SITE = "https://www.stainlesssteeldealers.com";
const UPDATED = "2026-12-22";
const UPDATED_LABEL = "22 December 2026";
const rates = JSON.parse(fs.readFileSync(path.join(__dirname, "rates.json"), "utf8"));
const rate = (k) => rates.rows[k][1];
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => fs.writeFileSync(p, s, "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fileOf = (slug) => path.join(root, slug, "index.html");
const touched = [];

const table = (head, rows) => `<div class="data-table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const section = (id, inner) => `<section class="section-pad compact-section answer-block" id="${id}"><div class="container text-flow">${inner}</div></section>`;
const blockRe = (id) => new RegExp(`\\s*<section class="section-pad compact-section answer-block" id="${id}">[\\s\\S]*?</section>`, "g");

function afterHero(h, html) {
  const hero = h.indexOf('<section class="page-hero');
  const at = h.indexOf("</section>", hero);
  if (hero < 0 || at < 0) throw new Error("No hero section");
  return h.slice(0, at + 10) + "\n      " + html + h.slice(at + 10);
}
function setMeta(h, title, desc) {
  const tm = h.match(/<title>([\s\S]*?)<\/title>/);
  const dm = h.match(/<meta name="description" content="([\s\S]*?)">/);
  if (title && tm && tm[1] !== esc(title)) h = h.split(tm[1]).join(esc(title));
  if (desc && dm && dm[1] !== esc(desc)) h = h.split(dm[1]).join(esc(desc));
  return h;
}

// ---- 1. quote form ---------------------------------------------------------
(function quoteForm() {
  const f = fileOf("request-quote");
  let h = read(f);
  const opt = (list) => list.map((o) => `<option>${o}</option>`).join("");
  const form = section("quote-form-section", `<h2>Send your requirement</h2><p>Fill in what you know and send it by WhatsApp or email. Product, size and quantity are enough to start. You can attach a drawing or photo before you send.</p>
<form class="calc-form quote-form" id="quote-form" novalidate>
<label class="calc-field"><span>Product</span><select name="product"><option value="">Select</option>${opt(["Sheet", "Plate", "Coil", "Pipe (welded)", "Pipe (seamless)", "Polished pipe", "Square or rectangular pipe", "Round bar or rod", "Flat bar", "Angle or channel", "Flanges or fittings", "Other"])}</select></label>
<label class="calc-field"><span>Grade</span><select name="grade"><option value="">Not sure</option>${opt(["SS 304", "SS 304L", "SS 316", "SS 316L", "SS 202", "SS 310", "SS 430", "Duplex 2205", "Aluminium", "Copper", "Brass", "Other"])}</select></label>
<label class="calc-field"><span>Size or thickness</span><input type="text" name="size" placeholder="e.g. 2 mm x 1250 x 2500, or 2 inch NB SCH 10"></label>
<label class="calc-field"><span>Quantity</span><input type="text" name="quantity" placeholder="e.g. 500 kg, 20 sheets, 60 metres"></label>
<label class="calc-field"><span>Finish (optional)</span><input type="text" name="finish" placeholder="e.g. 2B, matte, mirror, polished"></label>
<label class="calc-field"><span>Delivery location</span><input type="text" name="location" placeholder="City or area"></label>
<label class="calc-field"><span>Name or company (optional)</span><input type="text" name="name" autocomplete="organization"></label>
<label class="calc-field"><span>Notes (optional)</span><input type="text" name="notes" placeholder="Make preference, cutting, required date"></label>
<label class="calc-field quote-check"><span><input type="checkbox" name="mtc"> Test certificate (MTC) needed</span></label>
<div class="button-row quote-send"><button class="button button-primary" type="button" data-send="whatsapp">SEND ON WHATSAPP</button><button class="button button-primary" type="button" data-send="email">SEND BY EMAIL</button></div>
<p class="calc-result" id="quote-form-status" role="status" aria-live="polite">Your details stay on your device until you press send in WhatsApp or your email app.</p>
</form>`);
  h = h.replace(blockRe("quote-form-section"), "");
  h = afterHero(h, form);
  if (!h.includes("quote-form.js")) h = h.replace('<script src="../assets/js/main.js" defer></script>', '<script src="../assets/js/main.js" defer></script>\n    <script src="../assets/js/quote-form.js" defer></script>');
  write(f, h);
  touched.push("request-quote");
})();

// ---- 2. guides -------------------------------------------------------------
const byline = `<p class="guide-byline">Updated ${UPDATED_LABEL} by Bharat Metals, Chennai. Composition and strength figures are ASTM A240 limits; older editions of the standard differ slightly, so go by the mill test certificate for your batch.</p>`;
const ratesLine = (text) => `<p>${text} These are indicative rates per kg as on ${esc(rates.asOfLabel)}; ask for today's rate.</p>`;
const GUIDES = {
  "blog/ss-304-vs-ss-316": {
    title: "SS 304 vs SS 316: Which Grade for Chennai Buyers?",
    desc: "SS 304 suits indoor and general use. SS 316 has 2 to 3% molybdenum and suits coastal and chloride exposure, at about twice the price. Table and rates inside.",
    lead: "Choose SS 304 for indoor and general use. Choose SS 316 near the sea or around chlorides.",
    body: `<h2>The short answer</h2><p><strong>Choose SS 304 for indoor and general use. Choose SS 316 near the sea or around chlorides.</strong> SS 316 contains 2 to 3% molybdenum, which improves resistance to chloride pitting. SS 304 has no molybdenum. SS 316 costs much more, so using it where SS 304 is adequate adds cost without benefit.</p>
${table(["", "SS 304 (UNS S30400)", "SS 316 (UNS S31600)"], [["Chromium", "17.5 to 19.5%", "16 to 18%"], ["Nickel", "8 to 10.5%", "10 to 14%"], ["Molybdenum", "None specified", "2 to 3%"], ["Carbon, maximum", "0.07%", "0.08%"], ["Tensile strength, minimum", "515 MPa", "515 MPa"], ["Yield strength, minimum", "205 MPa", "205 MPa"], ["Magnetic", "No (annealed)", "No (annealed)"], ["Typical use", "Kitchens, indoor railings, tanks, general fabrication", "Coastal railings, chemical, pharma and marine work"]])}
<h2>How much more does SS 316 cost?</h2>${ratesLine(`In Chennai, SS 304 2B sheet is about Rs ${rate("s304_2b")} per kg and SS 316 2B sheet about Rs ${rate("s316_2b")} per kg, so SS 316 is roughly twice the price. SS 304 welded pipe is about Rs ${rate("p304_welded")} and SS 316 welded pipe about Rs ${rate("p316_welded")}.`)}
<h2>Which grade for which job</h2>${table(["Application", "Usual choice", "Why"], [["Commercial kitchen equipment, indoor", "SS 304", "Good corrosion resistance and easy to clean"], ["Railings inland or indoors", "SS 304", "No chloride exposure to justify SS 316"], ["Railings and fittings facing the sea", "SS 316", "Salt spray pits SS 304 over time"], ["Chemical, pharma or process lines with chlorides", "SS 316 or 316L", "Molybdenum resists pitting"], ["Heavy welded sections", "304L or 316L", "Low carbon reduces weld-zone corrosion"]])}
<h2>Can you tell them apart by looking?</h2><p>No. Both look the same and both are non-magnetic in the annealed condition, so a magnet test does not separate them. Check the grade on the mill test certificate, or ask for a molybdenum spot test or PMI test on the material.</p>`,
  },
  "blog/ss-202-vs-ss-304-railing-work": {
    title: "SS 202 vs SS 304 for Railing Work: Which to Choose",
    desc: "Use SS 304 for outdoor railings. SS 202 is a budget option for dry indoor railings because it has less nickel. Comparison table and Chennai rates inside.",
    lead: "Use SS 304 for outdoor railings. SS 202 is a budget option for dry, indoor railings.",
    body: `<h2>The short answer</h2><p><strong>Use SS 304 for outdoor railings. SS 202 is a budget option for dry, indoor railings.</strong> SS 202 replaces part of the nickel with manganese, so it costs less but resists corrosion less well. Close to the Chennai coast, consider SS 316.</p>
${table(["", "SS 202 (UNS S20200)", "SS 304 (UNS S30400)"], [["Nickel", "4 to 6%", "8 to 10.5%"], ["Manganese", "7.5 to 10%", "2% maximum"], ["Chromium", "17 to 19%", "17.5 to 19.5%"], ["Corrosion resistance", "Moderate; can stain or rust outdoors", "Good for most outdoor use away from the sea"], ["Tensile strength, minimum", "620 MPa", "515 MPa"], ["Best use in railings", "Indoor, dry areas", "Outdoor, balconies, terraces, wet areas"]])}
<h2>Price difference</h2>${ratesLine(`SS 202 pipe is about Rs ${rate("p202")} per kg and SS 304 polished pipe about Rs ${rate("p304_polished")} per kg in Chennai.`)}<p>On a typical railing the material saving with SS 202 is real, but rust stains outdoors usually cost more to fix than the saving.</p>
<h2>Where each grade works</h2>${table(["Location", "Suggested grade"], [["Indoor staircase, dry interior", "SS 202 or SS 304"], ["Balcony, terrace, exposed to rain", "SS 304"], ["Bathroom, kitchen, poolside", "SS 304"], ["Sea-facing building or within sea spray", "SS 316"]])}
<h2>Checking what you are getting</h2><p>Material sold as 202 in the market does not always meet the standard's nickel range, so ask for the mill test certificate if the grade matters. A magnet test is not reliable: both grades can be slightly magnetic after bending or polishing.</p>`,
  },
  "blog/stainless-steel-material-test-certificate": {
    title: "Stainless Steel MTC: What a Mill Test Certificate Shows",
    desc: "An MTC is the mill's record of heat number, chemical composition and test results for a batch. EN 10204 types 2.1, 2.2, 3.1 and 3.2 explained, with checks.",
    lead: "A mill test certificate (MTC) is the mill's record of the heat number, chemical composition and mechanical test results for a batch of material.",
    body: `<h2>The short answer</h2><p><strong>A mill test certificate (MTC) is the mill's record of the heat number, chemical composition and mechanical test results for a batch of stainless steel.</strong> It lets you confirm that the material matches the grade and standard you ordered. Most project buyers ask for an EN 10204 type 3.1 certificate.</p>
<h2>EN 10204 certificate types</h2>${table(["Type", "What it is", "Test results included"], [["2.1", "Declaration of compliance with the order", "No"], ["2.2", "Test report based on the mill's routine (non-specific) inspection", "Yes, not from your batch specifically"], ["3.1", "Inspection certificate with results from the batch supplied, validated by the mill's inspection representative who is independent of production", "Yes, batch specific"], ["3.2", "As 3.1, and also validated by the buyer's inspector or a third-party inspector", "Yes, batch specific and independently witnessed"]])}
<h2>What to check on an MTC</h2><ul><li>The heat number on the certificate matches the heat number marked on the material.</li><li>The grade and standard are what you ordered, for example SS 304 to ASTM A240 for sheet or ASTM A312 for pipe.</li><li>Size, thickness and finish match the material supplied.</li><li>Chemical composition is within the limits of the standard, including molybdenum for SS 316.</li><li>Tensile strength, yield strength and elongation meet the minimum values.</li></ul>
<h2>When to ask for it</h2><p>Ask for the MTC when you send the enquiry, not after delivery. Bharat Metals can provide the mill's test certificate on request; say at the quotation stage if you need type 3.1 or third-party inspection.</p>`,
  },
  "blog/stainless-steel-pipes-welded-vs-seamless": {
    title: "Welded vs Seamless Stainless Steel Pipe: Which to Buy",
    desc: "Welded stainless pipe suits railings, fabrication and most low-pressure lines and costs less. Seamless suits high pressure and critical service. Table inside.",
    lead: "Welded pipe suits most railing, fabrication and low to moderate pressure work and costs less. Seamless pipe is for high pressure, high temperature or critical service.",
    body: `<h2>The short answer</h2><p><strong>Welded stainless steel pipe suits most railing, fabrication and low to moderate pressure work, and it costs less. Choose seamless pipe for high pressure, high temperature or critical service, or when the project specification asks for it.</strong></p>
${table(["", "Welded pipe", "Seamless pipe"], [["How it is made", "Strip or plate is formed into a tube and welded along the seam", "A solid billet is pierced and drawn, so there is no seam"], ["Common standards", "ASTM A312 (welded), ASTM A554 for polished and ornamental tube, ASTM A358 for large EFW pipe", "ASTM A312 (seamless), ASTM A213 and A269 for tubes"], ["Wall thickness", "Very uniform", "Slightly more variation"], ["Sizes", "Wide range, including large diameters and thin walls", "Mostly small to medium diameters, heavier walls"], ["Typical use", "Railings, structures, water and process lines at moderate pressure", "High-pressure lines, boilers, heat exchangers, instrumentation"], ["Cost", "Lower", "Higher"]])}
<h2>Price difference</h2>${ratesLine(`SS 304 welded pipe is about Rs ${rate("p304_welded")} per kg and SS 304 seamless pipe about Rs ${rate("p304_seamless")} per kg in Chennai.`)}
<h2>What to send for a pipe quote</h2><p>State welded or seamless, the grade, the size as nominal bore and schedule (or outside diameter and wall thickness), the length and the quantity. For polished railing pipe, give the outside diameter, thickness and finish.</p>`,
  },
  "blog/stainless-steel-sheet-finishes": {
    title: "Stainless Steel Sheet Finishes: 2B, BA, No. 4, Mirror",
    desc: "2B is the standard cold rolled finish. BA is bright, No. 4 and hairline are brushed, No. 8 is mirror, No. 1 is hot rolled. Finish table with uses and price effect.",
    lead: "2B is the standard cold rolled finish. BA is bright and reflective, No. 4 and hairline are brushed, No. 8 is mirror, and No. 1 is the hot rolled finish on thicker sheet and plate.",
    body: `<h2>The short answer</h2><p><strong>2B is the standard cold rolled finish and the usual choice for fabrication. BA is bright and reflective, No. 4 and hairline are brushed (matte), No. 8 is mirror, and No. 1 is the hot rolled finish found on thicker sheet and plate.</strong></p>
${table(["Finish", "How it looks", "Typical use"], [["No. 1 (HR)", "Dull, rough, hot rolled and pickled", "Plate and thick sheet for tanks, structures and industrial fabrication"], ["2D", "Dull, smooth, cold rolled", "Deep drawing, parts that will not be on show"], ["2B", "Smooth, slightly reflective grey", "General fabrication, kitchen equipment, tanks"], ["BA", "Bright, mirror-like from the mill", "Appliances, trim, reflective panels"], ["No. 4 / matte", "Brushed with fine parallel lines", "Kitchen counters, lift panels, cladding"], ["Hairline (HL)", "Long continuous brushed lines", "Architectural panels, elevators, interiors"], ["No. 8 / mirror", "Highly polished, mirror reflection", "Decorative panels, signage, column cladding"]])}
<h2>How finish affects price</h2><p>As a guide for sheets and coils in Chennai, matte finish is about Rs 10 per kg above 2B, and mirror or BA about Rs 30 per kg above 2B. For example, SS 304 2B is about Rs ${rate("s304_2b")} per kg, matte about Rs ${rate("s304_matte")} and mirror or BA about Rs ${rate("s304_mirror")}, as on ${esc(rates.asOfLabel)}. Ask for today's rate.</p>
<h2>Protecting the surface</h2><p>Polished sheets are usually supplied with a PVC film on the finished face. Leave it on through cutting and bending, and remove it after installation.</p>`,
  },
  "blog/stainless-steel-for-coastal-and-marine-use": {
    title: "Stainless Steel for Coastal and Marine Use: Which Grade",
    desc: "Near the sea, use SS 316 or 316L. SS 304 can pit and tea-stain in salt air and SS 202 is not suited outdoors on the coast. Grade table for Chennai sites.",
    lead: "Near the sea, use SS 316 or 316L. SS 304 can pit and tea-stain in salt air, and SS 202 is not suited to outdoor coastal use.",
    body: `<h2>The short answer</h2><p><strong>Near the sea, use SS 316 or 316L. SS 304 can pit and tea-stain in salt air, and SS 202 is not suited to outdoor coastal use.</strong> The 2 to 3% molybdenum in SS 316 is what resists chloride attack. For parts immersed in sea water or in very severe exposure, consider duplex 2205.</p>
${table(["Exposure", "Suggested grade", "Notes"], [["Indoors, away from salt air", "SS 304", "SS 316 is not needed"], ["Outdoors, city sites some distance from the sea", "SS 304", "Wash down occasionally"], ["Sea-facing buildings, within sea spray", "SS 316 or 316L", "Use a smooth polished finish"], ["Boat fittings, jetties, splash zone", "SS 316L or duplex 2205", "Avoid crevices where salt collects"], ["Immersed in sea water", "Duplex 2205 or higher alloys", "Check with the project engineer"]])}
<h2>Why Chennai sites need care</h2><p>Chennai is a coastal city, so sea-facing sites along the shore see salt-laden air. Brown tea-staining on SS 304 railings near the beach is common. It is a surface effect at first, but it spoils the look and can lead to pitting.</p>
<h2>Getting longer life from the material</h2><ul><li>Choose a smoother finish; rough brushed surfaces hold salt.</li><li>Rinse exposed stainless steel with fresh water from time to time.</li><li>Use fasteners and fittings of the same grade as the main material.</li><li>Ask for the mill test certificate to confirm molybdenum content on SS 316.</li></ul>`,
  },
};
const GENERIC = ["Buyer summary", "What buyers should clarify first", "Product and grade context"];
for (const [slug, g] of Object.entries(GUIDES)) {
  const f = fileOf(slug);
  if (!fs.existsSync(f)) continue; // merged away
  let h = read(f);
  h = setMeta(h, g.title + " | Bharat Metals Blog", g.desc);
  h = h.replace(/(<h1>[\s\S]*?<\/h1>\s*<p>)[\s\S]*?(<\/p>)/, (m, a, b) => a + esc(g.lead) + b);
  for (const t of GENERIC) h = h.replace(new RegExp(`<section class="section-pad compact-section"><div class="container text-flow"><h2>${t}</h2>[\\s\\S]*?</section>`), "");
  h = h.replace(blockRe("guide-answer"), "");
  h = afterHero(h, section("guide-answer", g.body + byline));
  write(f, h);
  touched.push(slug);
}

// ---- 3. grade data tables --------------------------------------------------
const GRADES = {
  "ss-202": ["SS 202", "S20200", "0.15", "7.5 to 10.0", "17.0 to 19.0", "4.0 to 6.0", "None specified", "620", "260", "40", "7.80", "No (annealed)"],
  "ss-304": ["SS 304", "S30400", "0.07", "2.00", "17.5 to 19.5", "8.0 to 10.5", "None specified", "515", "205", "40", "7.93", "No (annealed)"],
  "ss-304l": ["SS 304L", "S30403", "0.030", "2.00", "17.5 to 19.5", "8.0 to 12.0", "None specified", "485", "170", "40", "7.93", "No (annealed)"],
  "ss-316": ["SS 316", "S31600", "0.08", "2.00", "16.0 to 18.0", "10.0 to 14.0", "2.00 to 3.00", "515", "205", "40", "7.98", "No (annealed)"],
  "ss-316l": ["SS 316L", "S31603", "0.030", "2.00", "16.0 to 18.0", "10.0 to 14.0", "2.00 to 3.00", "485", "170", "40", "7.98", "No (annealed)"],
  "ss-310": ["SS 310S", "S31008", "0.08", "2.00", "24.0 to 26.0", "19.0 to 22.0", "None specified", "515", "205", "40", "7.90", "No (annealed)"],
  "ss-410": ["SS 410", "S41000", "0.08 to 0.15", "1.00", "11.5 to 13.5", "0.75 maximum", "None specified", "450", "205", "20", "7.75", "Yes"],
  "ss-430": ["SS 430", "S43000", "0.12", "1.00", "16.0 to 18.0", "0.75 maximum", "None specified", "450", "205", "22", "7.70", "Yes"],
};
for (const [slug, d] of Object.entries(GRADES)) {
  const f = fileOf(slug);
  if (!fs.existsSync(f)) continue;
  let h = read(f);
  const [name, uns, c, mn, cr, ni, mo, ts, ys, el, den, mag] = d;
  const cMax = c.includes("to") ? c + "%" : c + "% maximum";
  const mnMax = mn.includes("to") ? mn + "%" : mn + "% maximum";
  const body = `<h2>${name} composition and properties</h2><p>${name} (UNS ${uns}) limits for sheet and plate to ASTM A240, in the annealed condition.</p>${table(["Property", name], [["Chromium", cr + "%"], ["Nickel", ni.includes("maximum") ? ni.replace(" maximum", "% maximum") : ni + "%"], ["Molybdenum", mo.includes("to") ? mo + "%" : mo], ["Carbon", cMax], ["Manganese", mnMax], ["Tensile strength, minimum", ts + " MPa"], ["Yield strength (0.2% proof), minimum", ys + " MPa"], ["Elongation, minimum", el + "%"], ["Density", den + " g/cm3"], ["Magnetic", mag]])}<p>Limits vary slightly between editions of the standard and between product forms, so go by the mill test certificate for your batch. To work out weights, use the <a href="../stainless-steel-weight-calculator/">stainless steel weight calculator</a>.</p>`;
  h = h.replace(blockRe("grade-data"), "");
  h = afterHero(h, section("grade-data", body));
  write(f, h);
  touched.push(slug);
}

// ---- 4. stainless-only wording on five city pages --------------------------
for (const city of ["ranipet", "tuticorin", "chittoor", "nellore", "erode"]) {
  const slug = "stainless-steel-suppliers-" + city;
  const f = fileOf(slug);
  if (!fs.existsSync(f)) continue;
  let h = read(f);
  const name = city.charAt(0).toUpperCase() + city.slice(1);
  const body = `<h2>What Bharat Metals supplies to ${name}</h2><p>Bharat Metals supplies stainless steel: sheets, plates, pipes, rods, bars and fittings in grades such as SS 202, SS 304 and SS 316, and also aluminium, copper and brass. We do not supply mild steel, TMT bars, roofing or coated sheets, or mild steel structural sections.</p>`;
  h = h.replace(blockRe("stainless-only"), "");
  h = afterHero(h, section("stainless-only", body));
  write(f, h);
  touched.push(slug);
}

// ---- css and sitemap -------------------------------------------------------
const cssFile = path.join(root, "assets", "css", "styles.css");
if (!read(cssFile).includes(".guide-byline")) fs.appendFileSync(cssFile, `
/* Phase 3: guide answers and quote form */
.answer-block .data-table { overflow-x: auto; margin: 14px 0; }
.guide-byline { font-size: 0.9rem; color: var(--graphite); border-top: 1px solid var(--border); padding-top: 12px; margin-top: 18px; }
.quote-form .quote-check { justify-content: center; }
.quote-form .quote-check input { min-height: 0; width: 18px; height: 18px; margin-right: 8px; vertical-align: middle; }
.quote-form .quote-send { grid-column: 1 / -1; margin: 0; }
.quote-form .quote-send .button { cursor: pointer; border: 0; font: inherit; font-weight: 800; }
`);
const sm = path.join(root, "sitemap.xml");
let x = read(sm);
for (const slug of touched) {
  const loc = `${SITE}/${slug}/`.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  x = x.replace(new RegExp("(<loc>" + loc + "</loc>\\s*<lastmod>)[^<]*(</lastmod>)"), "$1" + UPDATED + "$2");
}
write(sm, x);
console.log("Phase 3 content applied to " + touched.length + " pages.");
