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
// ---- more guides (second pass, 22 Dec 2026) ---------------------------------
const kgm = (d) => (Math.PI / 4 * d * d * 7.93 / 1000).toFixed(2);
Object.assign(GUIDES, {
  "blog/astm-a240-astm-a312-stainless-steel-buyers": {
    title: "ASTM A240 vs ASTM A312: Sheet and Pipe Standards Explained",
    desc: "ASTM A240 covers stainless steel plate, sheet and strip. ASTM A312 covers seamless and welded stainless steel pipe. What each means on an enquiry or MTC.",
    lead: "ASTM A240 is the standard for stainless steel plate, sheet and strip. ASTM A312 is the standard for seamless and welded stainless steel pipe.",
    body: `<h2>The short answer</h2><p><strong>ASTM A240 is the standard for stainless steel plate, sheet and strip. ASTM A312 is the standard for seamless and welded austenitic stainless steel pipe.</strong> Quote A240 when you buy sheets or plates and A312 when you buy pipe. The grade stays the same; the standard changes with the product form.</p>
${table(["", "ASTM A240", "ASTM A312"], [["Covers", "Plate, sheet and strip", "Seamless and welded pipe"], ["How size is stated", "Thickness x width x length", "Nominal pipe size (NB) and schedule, or outside diameter and wall thickness"], ["How the grade is written", "Type 304, 304L, 316, 316L", "TP304, TP304L, TP316, TP316L"], ["Typical tests on the MTC", "Chemical analysis, tensile test, hardness", "Chemical analysis, tensile test, flattening test, hydrostatic or non-destructive test"], ["General requirements standard", "ASTM A480", "ASTM A999"]])}
<h2>Other standards buyers often see</h2>${table(["Product", "Common standard"], [["Polished and ornamental welded tube for railings", "ASTM A554"], ["Round bars, flats and other bar shapes", "ASTM A276"], ["Seamless tubes for boilers and heat exchangers", "ASTM A213"], ["Forged flanges", "ASTM A182"], ["Butt-weld pipe fittings", "ASTM A403"]])}
<h2>How to use this on an enquiry</h2><p>Write the grade, the standard and the size together, for example "SS 304 sheet to ASTM A240, 2 mm x 1250 x 2500, 2B finish" or "SS 316L pipe to ASTM A312, 2 inch NB, SCH 10, welded". If your drawing names a different standard, send the drawing.</p>`,
  },
  "blog/how-to-send-stainless-steel-rfq": {
    title: "What to Send for a Fast Stainless Steel Quote",
    desc: "Send five things for a fast stainless steel quote: product, grade, size, quantity and delivery location. Example enquiries for sheet, pipe and bar inside.",
    lead: "Send five things: product, grade, size, quantity and delivery location. With these, a supplier can quote without calling you back.",
    body: `<h2>The short answer</h2><p><strong>Send five things: product, grade, size, quantity and delivery location.</strong> With these a supplier can quote without calling you back. Add the finish, any make preference and whether you need a test certificate if they matter for your job.</p>
${table(["Product", "What to state", "Example"], [["Sheet or plate", "Grade, thickness, width x length, finish, number of sheets or kg", "SS 304, 2 mm x 1250 x 2500, 2B, 20 sheets"], ["Pipe", "Grade, welded or seamless, NB and schedule or OD and wall, length, quantity", "SS 316L welded, 2 inch NB SCH 10, 6 m lengths, 60 m"], ["Polished pipe", "Grade, OD, thickness, satin or mirror, quantity", "SS 304, 50.8 mm OD x 1.5 mm, mirror, 30 lengths"], ["Round bar", "Grade, diameter, bright or black, length, quantity", "SS 304 bright bar, 25 mm, 3 m lengths, 200 kg"], ["Flanges and fittings", "Grade, type, size, class or schedule, quantity", "SS 316 slip-on flange, 2 inch, class 150, 10 nos"]])}
<h2>Details that change the price</h2><ul><li>Finish: matte and mirror sheets cost more than 2B.</li><li>Make preference, if you want a particular mill.</li><li>Cutting to size or other processing.</li><li>Test certificate type, such as EN 10204 3.1, or third-party inspection.</li><li>Delivery location and how soon you need the material.</li></ul>
<h2>The quickest way to send it</h2><p>Use the form on the <a href="../../request-quote/">request a quote</a> page, which puts these details into a WhatsApp or email message for you. To estimate the weight first, use the <a href="../../stainless-steel-weight-calculator/">weight calculator</a>.</p>`,
  },
  "blog/ss-304-round-bar-and-rod-buying-guide": {
    title: "SS 304 Round Bar and Rod: Sizes, Weight and Price",
    desc: "SS 304 round bar is ordered by diameter, bright or black finish, length and quantity. Weight per metre table and indicative Chennai rate per kg inside.",
    lead: "SS 304 round bar is ordered by diameter, finish (bright or black), length and quantity. Weight per metre is diameter squared times 0.00623.",
    body: `<h2>The short answer</h2><p><strong>SS 304 round bar is ordered by diameter, finish (bright or black), length and quantity.</strong> The usual standard is ASTM A276. Weight per metre in kg is the diameter in mm squared, multiplied by 0.00623.</p>
${table(["Diameter (mm)", "Weight per metre (kg)"], [10, 12, 16, 20, 25, 32, 40, 50].map((d) => [String(d), kgm(d)]))}
<h2>Bright bar or black bar</h2>${table(["", "Bright bar", "Black bar"], [["How it is made", "Cold drawn, peeled or ground after rolling", "Hot rolled and annealed"], ["Surface", "Smooth and clean", "Dull, with a rougher surface"], ["Size accuracy", "Close tolerance", "Wider tolerance"], ["Typical use", "Machined parts, shafts, fasteners, visible work", "Forging, general fabrication, parts machined all over"]])}
<h2>Price</h2>${ratesLine(`SS 304 round bar is about Rs ${rate("r304")} per kg in Chennai, SS 316 about Rs ${rate("r316")} and SS 202 about Rs ${rate("r202")}.`)}
<h2>What to send for a quote</h2><p>State the grade, diameter, bright or black, the length you want and the quantity in kg or number of lengths. Say if the bar is for machining, so the right finish and tolerance can be offered.</p>`,
  },
  "blog/stainless-steel-plates-buyer-guide": {
    title: "Stainless Steel Plate Buying Guide: Sizes, Weight, Price",
    desc: "Stainless steel plate is hot rolled material from 3 mm up, to ASTM A240. Weight per square metre table and indicative SS 304 and SS 316 plate rates in Chennai.",
    lead: "Stainless steel plate is hot rolled material, usually 3 mm and thicker, supplied in No. 1 finish to ASTM A240. Order it by grade, thickness, width, length and quantity.",
    body: `<h2>The short answer</h2><p><strong>Stainless steel plate is hot rolled material, usually 3 mm and thicker, supplied in No. 1 finish to ASTM A240.</strong> Order it by grade, thickness, width, length and quantity. For SS 304, weight per square metre in kg is the thickness in mm multiplied by 7.93.</p>
${table(["Thickness (mm)", "SS 304 weight per square metre (kg)"], [3, 4, 5, 6, 8, 10, 12, 16, 20, 25].map((t) => [String(t), (t * 7.93).toFixed(1)]))}
<h2>Price</h2>${ratesLine(`SS 304 hot rolled plate is about Rs ${rate("s304_hr")} per kg in Chennai and SS 316 plate about Rs ${rate("s316_hr")} per kg.`)}
<h2>Choosing the grade</h2>${table(["Use", "Usual grade"], [["Tanks, structures and general fabrication", "SS 304"], ["Welded tanks and vessels with heavy sections", "SS 304L or 316L"], ["Chemical, coastal or chloride exposure", "SS 316 or 316L"], ["Furnace and high temperature parts", "SS 310"]])}
<h2>What to send for a quote</h2><p>State the grade, thickness, width and length, and the number of plates or total kg. Say if you need plates cut to size, and whether you need a mill test certificate. Use the <a href="../../stainless-steel-weight-calculator/">weight calculator</a> for other grades and sizes.</p>`,
  },
  "blog/polished-stainless-steel-pipes-chennai": {
    title: "Polished Stainless Steel Pipes in Chennai: Sizes and Price",
    desc: "Polished stainless steel pipes for railings come in satin or mirror finish, usually to ASTM A554. Common sizes, grade choice and indicative Chennai rates.",
    lead: "Polished stainless steel pipes for railings are welded tubes in satin or mirror finish, usually made to ASTM A554. Order by grade, outside diameter, thickness and finish.",
    body: `<h2>The short answer</h2><p><strong>Polished stainless steel pipes for railings are welded tubes in satin or mirror finish, usually made to ASTM A554.</strong> Order them by grade, outside diameter, wall thickness, finish and quantity. Use SS 304 outdoors and SS 202 only for dry indoor work.</p>
${table(["Item", "Common options"], [["Round sizes (outside diameter)", "25.4 mm, 31.8 mm, 38.1 mm and 50.8 mm (1, 1.25, 1.5 and 2 inch)"], ["Wall thickness", "About 1.0 mm to 2.0 mm"], ["Shapes", "Round, square and rectangular"], ["Finish", "Satin (brushed) or mirror"], ["Standard length", "6 metres"], ["Grades", "SS 304 and SS 202; SS 316 for sea-facing sites"]])}
<h2>Price</h2>${ratesLine(`SS 304 polished round pipe is about Rs ${rate("p304_polished")} per kg in Chennai, SS 304 polished square or rectangular pipe about Rs ${rate("p304_sq_pol")} and SS 202 pipe about Rs ${rate("p202")}.`)}
<h2>Satin or mirror</h2><p>Satin finish hides fingerprints and small scratches, so it suits handrails that are touched often. Mirror finish looks brighter and sheds dirt and salt more easily, which helps outdoors, but it shows scratches sooner.</p>
<h2>What to send for a quote</h2><p>State the grade, outside diameter or side size, thickness, finish and number of 6 metre lengths. See <a href="../ss-202-vs-ss-304-railing-work/">SS 202 vs SS 304 for railing work</a> if you are deciding on the grade.</p>`,
  },
  "blog/stainless-steel-for-commercial-kitchens": {
    title: "Stainless Steel for Commercial Kitchens: Grade and Finish",
    desc: "SS 304 in 2B or No. 4 finish is the standard for commercial kitchen equipment. Where SS 316, SS 202 and SS 430 fit, with a table by equipment type.",
    lead: "SS 304 in 2B or No. 4 (matte) finish is the standard choice for commercial kitchen equipment. It resists food acids, cleans easily and welds well.",
    body: `<h2>The short answer</h2><p><strong>SS 304 in 2B or No. 4 (matte) finish is the standard choice for commercial kitchen equipment.</strong> It resists food acids and cleaning chemicals, cleans easily and welds well. SS 316 is worth the extra cost only where there is heavy salt or acid exposure. SS 202 and SS 430 are used to save cost on parts that do not touch food or stay dry.</p>
${table(["Equipment", "Usual grade", "Usual finish"], [["Work tables, sinks and counters", "SS 304", "2B or No. 4 (matte)"], ["Cooking ranges and exhaust hoods", "SS 304", "No. 4 (matte)"], ["Storage racks and trolleys", "SS 304, or SS 202 in dry areas", "2B or matte"], ["Side and back panels, cladding", "SS 304, SS 202 or SS 430", "Matte"], ["Equipment for pickles, brine or sea food", "SS 316", "2B or matte"]])}
<h2>Price</h2>${ratesLine(`SS 304 2B sheet is about Rs ${rate("s304_2b")} per kg in Chennai and matte about Rs ${rate("s304_matte")}. SS 202 2B sheet is about Rs ${rate("s202_2b")} and SS 430 sheet about Rs ${rate("s430")}.`)}
<h2>Points fabricators check</h2><ul><li>Sheet thickness: thicker sheet for table tops and sinks, thinner for panels.</li><li>Finish direction on matte sheets, so the grain runs the same way on joined parts.</li><li>PVC film on the finished face, kept on until installation.</li><li>Mill test certificate where the customer or auditor asks for proof of grade.</li></ul>`,
  },
  "blog/stainless-steel-for-food-and-pharma": {
    title: "Stainless Steel for Food and Pharma: 304 or 316L",
    desc: "SS 304 suits most food equipment. SS 316L is the usual choice for pharma, dairy and salty or acidic products. Grade table, certificates and surface finish.",
    lead: "SS 304 suits most food equipment. SS 316L is the usual choice for pharma, dairy and salty or acidic products, because molybdenum resists chloride attack and low carbon protects welds.",
    body: `<h2>The short answer</h2><p><strong>SS 304 suits most food equipment. SS 316L is the usual choice for pharma, dairy and salty or acidic products.</strong> The molybdenum in SS 316L resists chloride attack, and its low carbon protects the weld zones from corrosion.</p>
${table(["Application", "Usual grade", "Why"], [["General food processing, tables, hoppers", "SS 304", "Good corrosion resistance at lower cost"], ["Dairy, brine, sauces, pickles", "SS 316 or 316L", "Chlorides and acids attack SS 304"], ["Pharma product-contact parts and piping", "SS 316L", "Standard practice in the industry; low carbon for welded systems"], ["Utility lines, supports, non-contact parts", "SS 304", "No product contact"]])}
<h2>Documents buyers usually ask for</h2><ul><li>Mill test certificate to EN 10204 type 3.1, matching the heat number on the material.</li><li>Grade and standard stated clearly, such as ASTM A240 for sheet, ASTM A312 for pipe or ASTM A270 for sanitary tube.</li><li>Surface finish requirement, if the specification gives one.</li></ul>
<h2>Surface finish matters</h2><p>Smoother surfaces are easier to clean and hold less residue. Product-contact parts are often specified with a polished or electropolished surface. If your specification gives a roughness value, send it with the enquiry.</p>
<h2>Price</h2>${ratesLine(`SS 304 2B sheet is about Rs ${rate("s304_2b")} per kg in Chennai and SS 316 2B sheet about Rs ${rate("s316_2b")}.`)}`,
  },
});

// ---- equivalent grades table ------------------------------------------------
(function equivalents() {
  const slug = "stainless-steel-equivalent-grades";
  const f = fileOf(slug);
  if (!fs.existsSync(f)) return;
  let h = read(f);
  const body = `<h2>Stainless steel equivalent grades</h2><p><strong>SS 304 is UNS S30400, EN 1.4301 and JIS SUS304. SS 316 is UNS S31600, EN 1.4401 and JIS SUS316.</strong> The table lists the common equivalents for the grades buyers ask for most.</p>${table(["Grade (AISI)", "UNS", "EN number", "JIS"], [["202", "S20200", "1.4373", "SUS202"], ["304", "S30400", "1.4301", "SUS304"], ["304L", "S30403", "1.4307", "SUS304L"], ["316", "S31600", "1.4401", "SUS316"], ["316L", "S31603", "1.4404", "SUS316L"], ["310S", "S31008", "1.4845", "SUS310S"], ["321", "S32100", "1.4541", "SUS321"], ["410", "S41000", "1.4006", "SUS410"], ["420", "S42000", "1.4021", "SUS420J1"], ["430", "S43000", "1.4016", "SUS430"], ["Duplex 2205", "S32205", "1.4462", "SUS329J3L"], ["904L", "N08904", "1.4539", "SUS890L"]])}<p>Equivalent grades are close matches, not identical: composition limits differ slightly between standards. For project work, check the grade against the standard named in your drawing and against the mill test certificate.</p>`;
  for (const t of ["Quick answer", "Equivalent grade table"]) h = h.replace(new RegExp(`<section class="section-pad compact-section"><div class="container text-flow"><h2>${t}</h2>[\\s\\S]*?</section>`), "");
  h = h.replace(blockRe("equivalents-table"), "");
  h = afterHero(h, section("equivalents-table", body));
  h = setMeta(h, null, "SS 304 is EN 1.4301 and SUS304; SS 316 is EN 1.4401 and SUS316. Equivalent grade table for SS 202, 304, 316, 310S, 410, 430, duplex 2205 and 904L.");
  write(f, h);
  touched.push(slug);
})();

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


// ---- makes we deal in (Tarun, 23 Dec 2026) ----------------------------------
for (const slug of ["stainless-steel-sheets-chennai", "jindal-stainless-steel-sheets-chennai", "about-us", "stainless-steel-suppliers-chennai"]) {
  const f = fileOf(slug);
  if (!fs.existsSync(f)) continue;
  let h = read(f);
  const body = `<h2>Makes we deal in</h2><p>Bharat Metals supplies the full range of stainless steel: sheets, plates, coils, pipes, tubes, bars, angles, channels, flats, flanges and fittings. For each product we deal in reputed Indian and imported makes. The makes named below are examples, not a complete list, so tell us the make you want and we will confirm what is available in your grade and size.</p>${table(["Product", "Makes"], [["Sheets, plates and coils (Indian)", "Jindal, SAIL (Salem Steel Plant), BRG and others"], ["Sheets, plates and coils (imported)", "Tsingshan, Columbus, Aperam, POSCO and others"], ["Welded pipes and tubes (Indian)", "Ratnaveer, Swastik, KAD Stainless, Jindal, Moonlight, Viraj and others"], ["Welded pipes and tubes (imported)", "Inox, Sohna and others"], ["Seamless pipes", "Viraj, Jindal and other Indian and imported makes"], ["Rods and bars", "Skytech, British, Viraj, Laxcon, Ambica and others"], ["Flats, angles and channels", "Ratnesh, Panchratna, Chandan, Viraj, Laxcon and other reputed Indian makes"], ["Wire mesh and perforated sheets", "Reputed Indian makes"], ["Flanges and fittings", "Reputed Indian and imported makes"]])}`;
  h = h.replace(blockRe("makes-we-deal-in"), "");
  h = afterHero(h, section("makes-we-deal-in", body));
  write(f, h);
  touched.push(slug);
}


// ---- business details and GSTIN (given by Tarun, 23 Dec 2026) ---------------
(function businessDetails() {
  const GSTIN = "33AACPJ2237Q1ZN";
  const body = `<h2>Business details</h2>${table(["", ""], [["Legal name", "BHARAT METALS"], ["Contact person", "Tarun Jain"], ["Phone and WhatsApp", "+91 99412 33888"], ["GSTIN", GSTIN], ["Established", "1986"], ["Address", "No. 19 (10), Shop No. G1 &amp; S10, Majfa Towers, Mookernallamuthu Street, George Town, Chennai 600001"], ["Hours", "10 AM to 6 PM, Monday to Saturday"]])}<p>You can verify the GSTIN on the government GST portal before placing an order.</p>`;
  for (const slug of ["about-us", "contact-us"]) {
    const f = fileOf(slug);
    if (!fs.existsSync(f)) continue;
    let h = read(f).replace(blockRe("business-details"), "");
    h = afterHero(h, section("business-details", body));
    write(f, h);
    touched.push(slug);
  }
  // Homepage: before the footer.
  const home = path.join(root, "index.html");
  let hh = read(home).replace(blockRe("business-details"), "");
  hh = hh.replace("</main>", "  " + section("business-details", body) + "\n    </main>");
  write(home, hh);
  // Schema: legal name and tax ID on the Organization entry, every page.
  const skip = new Set([".git", ".github", "assets", "qa", "reports", "src", "scripts", "node_modules"]);
  const anchor = `"@id": "${SITE}/#organization",\n      "name": "Bharat Metals",`;
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) { if (!skip.has(e.name)) walk(path.join(dir, e.name)); continue; }
      if (e.name !== "index.html") continue;
      const f = path.join(dir, e.name);
      const h = read(f);
      if (h.includes('"taxID"') || !h.includes(anchor)) continue;
      write(f, h.replace(anchor, anchor + `\n      "legalName": "BHARAT METALS",\n      "taxID": "${GSTIN}",`));
    }
  })(root);
})();


// ---- About page: six even product cards (Tarun, 23 Dec 2026) -----------------
(function aboutProductCards() {
  const f = fileOf("about-us");
  let h = read(f);
  const card = (href, title, text) => `<a class="page-card anchor-card" href="../${href}/"><h3>${title}</h3><p>${text}</p></a>`;
  const cards = [
    card("stainless-steel-pipes", "Pipes and Tubes", "Welded and seamless pipes, polished pipes and square or rectangular tubes for utility lines, railings, equipment fabrication, food processing and pharma work. Mention welded or seamless, size, schedule or thickness, finish, grade and quantity."),
    card("stainless-steel-sheets", "Sheets, Plates and Coils", "Sheets, plates and coils for commercial kitchen work, panels, cladding, base plates, machine parts and general fabrication. Mention thickness, sheet or plate size, finish, PVC coating need, cutting, grade and quantity."),
    card("stainless-steel-rods", "Rods and Bars", "Round rods, bright bars, square and hex bars for machining, shafts, fasteners and machine shop work. Mention diameter or section, bright or black finish, length, grade and quantity."),
    card("stainless-steel-flats", "Flats, Angles and Channels", "Flats, angles and channels for frames, supports, bracing and structural fabrication. Mention width, thickness, leg or channel size, length, grade and quantity."),
    card("stainless-steel-wire-mesh", "Wire Mesh and Perforated Sheets", "Wire mesh and perforated sheets for filters, guards, screens and panels. Mention mesh opening, wire diameter, hole pattern, pitch, sheet size, grade and quantity."),
    card("stainless-steel-flanges", "Fasteners, Flanges and Fittings", "Bolts, nuts, flanges, elbows, tees and reducers for piping and site installation. Mention type, size, class or schedule, grade, quantity and certificate need."),
  ].join("");
  const re = /(<h2>Products supplied for fabrication, industry and trade<\/h2>[\s\S]*?<div class="page-card-grid">)[\s\S]*?(<\/div><\/div><\/section>)/;
  if (!re.test(h)) throw new Error("About product cards not found");
  h = h.replace(re, (m, a, b) => a + cards + b);
  write(f, h);
})();

// ---- four main Chennai pages: answer and dated rates first (Tarun, 29 Dec 2026) --
(function mainPages() {
  const pages = {
    "stainless-steel-suppliers-chennai": {
      h: "Stainless steel rates and supply in Chennai",
      a: "Bharat Metals, in Parrys, has supplied stainless steel in Chennai since 1986: sheets, plates, coils, pipes, bars, angles, flats, channels, flanges and fittings, with no minimum order.",
      rows: ["s304_2b", "s316_2b", "s202_2b", "p304_welded", "p304_seamless", "r304", "a304"],
      more: ["stainless-steel-sheet-price-chennai", "sheet prices"],
    },
    "stainless-steel-sheets-chennai": {
      h: "Stainless steel sheet rates in Chennai",
      a: "Bharat Metals supplies SS 304, 316, 202 and 430 sheets from Parrys, Chennai, in 2B, matte, mirror and BA finishes, including Jindal make.",
      rows: ["s304_2b", "s304_matte", "s304_mirror", "s304_jindal", "s316_2b", "s202_2b", "s430"],
      more: ["stainless-steel-sheet-price-chennai", "all sheet prices"],
    },
    "stainless-steel-pipes-chennai": {
      h: "Stainless steel pipe rates in Chennai",
      a: "Bharat Metals supplies SS 304 welded pipes from 1/2 inch to 20 inch in Schedule 5, 10 and 40, and SS 304 seamless pipes from 1/2 inch to 12 inch, from Parrys, Chennai.",
      rows: ["p304_welded", "p304_seamless", "p304_polished", "p304_sq_pol", "p304_sq_unpol", "p316_welded", "p202"],
      more: ["stainless-steel-pipe-price-chennai", "all pipe prices"],
    },
    "ss-304-sheets-chennai": {
      h: "SS 304 sheet rates in Chennai",
      a: "Bharat Metals supplies SS 304 sheets from Parrys, Chennai, in 0.3 mm to 6 mm thickness with 2B, matte, mirror and BA finishes, and thicker hot rolled plate.",
      rows: ["s304_2b", "s304_matte", "s304_mirror", "s304_jindal", "s304_hr"],
      more: ["ss-304-sheet-price-chennai", "the SS 304 sheet price page"],
    },
  };
  for (const [slug, c] of Object.entries(pages)) {
    const f = fileOf(slug);
    if (!fs.existsSync(f)) continue;
    let h = read(f).replace(blockRe("chennai-rates"), "");
    h = h.replace(/\s*<section class="section-pad compact-section popular-searches[\s\S]*?<\/section>/g, "");
    h = h.replace(/\s*<section class="section-pad compact-section"><div class="container[^"]*">(?:(?!<\/section>)[\s\S])*?<h2[^>]*>Quick answer<\/h2>[\s\S]*?<\/section>/, "");
    h = h.replace(/Buyer terms to include/g, "What to mention in your enquiry").replace(/enquiries for Chennai from Chennai/g, "enquiries in Chennai");
    const body = `<h2>${c.h}</h2><p>${c.a}</p><p><strong>Rates as on ${rates.asOfLabel}.</strong> Indicative ranges per kg, plus GST. Ask for today's rate before you order.</p>${table(["Material", "Rate per kg (Rs)"], c.rows.map((k) => rates.rows[k]))}<p>See <a href="../${c.more[0]}/">${c.more[1]}</a>, work out quantity with the <a href="../stainless-steel-weight-calculator/">weight calculator</a>, or <a href="../request-quote/">request a quote</a>.</p>`;
    h = afterHero(h, section("chennai-rates", body));
    write(f, h);
    touched.push(slug);
  }
})();

// ---- sister concern link (Tarun, 29 Dec 2026) -------------------------------
(function sisterConcern() {
  const f = fileOf("about-us");
  let h = read(f).replace(blockRe("sister-concern"), "");
  const body = `<h2>Our sister concern in Mumbai</h2><p><a href="https://rubinoxmetal.com/" style="color:var(--red);text-decoration:underline">Rubinox Metal and Alloys</a>, Kalbadevi, Mumbai, is our sister concern, founded by Tarun Jain.</p>`;
  h = h.replace("</main>", "  " + section("sister-concern", body) + "\n    </main>");
  write(f, h);
})();

// ---- order size and delivery (Tarun, 23 Dec 2026) ----------------------------
for (const slug of ["request-quote", "stainless-steel-suppliers-chennai", "locations-we-serve", "contact-us", "stainless-steel-sheets-chennai", "stainless-steel-pipes-chennai", "ss-304-sheets-chennai"]) {
  const f = fileOf(slug);
  if (!fs.existsSync(f)) continue;
  let h = read(f);
  const body = `<h2>Order size and delivery</h2>${table(["", ""], [["Minimum order", "No minimum. We supply small quantities, bulk orders and project orders."], ["Availability", "Most common SS 304 and SS 316 items are usually available from ready stock."], ["If an item is not in stock", "We can usually arrange it in 3 to 4 working days."], ["Delivery", "Within Chennai, and by transport to other cities in Tamil Nadu and nearby states."]])}<p>Stock changes daily, so please confirm availability and the dispatch date for your size and quantity when you ask for a quote.</p>`;
  h = h.replace(blockRe("order-delivery"), "");
  const formEnd = h.indexOf("</section>", h.indexOf('id="quote-form-section"'));
  h = slug === "request-quote" && formEnd > 0
    ? h.slice(0, formEnd + 10) + "\n      " + section("order-delivery", body) + h.slice(formEnd + 10)
    : afterHero(h, section("order-delivery", body));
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

// ---- homepage layout: text sections aligned with the rest of the page (23 Dec 2026) ----
(function homeLayout() {
  const home = path.join(root, "index.html");
  const h = read(home);
  const n = h.split('class="container text-flow"').join('class="container text-flow home-wide"');
  if (n !== h) write(home, n);
  if (!read(cssFile).includes(".home-wide")) fs.appendFileSync(cssFile, `
/* All text sections run the full container width, edge to edge with the header and hero.
   Homepage text sections: same left edge and heading style as the other homepage sections */
.container.text-flow { max-width: none; }
.text-flow h2:not(:first-child) { margin-top: 30px; }
.text-flow.home-wide { max-width: none; }
.text-flow.home-wide > h2 { margin: 0 0 12px; font-size: 2.2rem; line-height: 1.08; font-weight: 900; }
.text-flow.home-wide > p.eyebrow { color: var(--red-deep); }
.text-flow.home-wide > .local-trust-mini, .text-flow.home-wide > .link-chip-grid { margin-top: 18px; margin-bottom: 18px; }
@media (max-width: 760px) { .text-flow.home-wide > h2 { font-size: 1.7rem; } }
`);
})();
const sm = path.join(root, "sitemap.xml");
let x = read(sm);
for (const slug of touched) {
  const loc = `${SITE}/${slug}/`.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  x = x.replace(new RegExp("(<loc>" + loc + "</loc>\\s*<lastmod>)[^<]*(</lastmod>)"), "$1" + UPDATED + "$2");
}
write(sm, x);
console.log("Phase 3 content applied to " + touched.length + " pages.");

// ---- brand wording (Tarun, 23 Dec 2026) -------------------------------------
// Bharat Metals deals in Jindal stainless steel sheets, imported sheets and other makes.
// No "authorised dealer" claim is made, and the defensive disclaimers are removed.
(function brandWording() {
  const LINE = " Bharat Metals deals in reputed Indian and imported makes across sheets, plates, coils, pipes, bars, sections, flanges and fittings; mention the make you want with your enquiry.";
  const MAP = [
    [" The page records buyer make preference language and the required safety note.", ""],
    [" This page does not imply authorized dealership unless specifically stated.", ""],
    [" For Jindal make or other reputed mill material, buyers can mention make preference clearly; Bharat Metals treats it as a supply preference and does not make a brand dealership claim.", LINE],
    [" If a make preference such as Jindal make pipes is important, buyers can mention it clearly as a preference without treating it as a brand dealership claim.", " Bharat Metals deals in Jindal make and other reputed Indian and imported makes of stainless steel; mention the make you want with your enquiry."],
    ["Buyers can mention a make preference such as Jindal make pipes as a requirement preference, while keeping it as a buyer preference only.", "Yes. Bharat Metals deals in Jindal make and other reputed Indian and imported makes of stainless steel; mention the make you want with your enquiry."],
    [" Jindal make can be stated as a buyer preference, but availability is confirmed against the exact RFQ and is not presented as an automatic authorised-dealership claim.", LINE],
    [" It does not claim manufacturer status, special brand-dealership status or unsupported approvals.", ""],
    [" If the buyer has a make preference such as Jindal make pipes, it can be mentioned as a preference without implying special dealership status.", " Bharat Metals deals in Jindal make and other reputed Indian and imported makes of stainless steel; mention the make you want with your enquiry."],
    [" Bharat Metals reviews Jindal make preference by grade, size, finish, quantity, certificate need and availability.", " Bharat Metals deals in Jindal stainless steel and other reputed Indian and imported makes. For sheets, plates and coils these include SAIL (Salem), BRG, Tsingshan, Columbus, Aperam and POSCO. Send the grade, size, finish, quantity and certificate need for a quotation."],
    [" Bharat Metals uses dealer, stockist, supplier and wholesaler language and does not claim manufacturer status.", " Bharat Metals is a stainless steel dealer, stockist, supplier and wholesaler in Chennai."],
  ];
  const skip = new Set([".git", ".github", "assets", "qa", "reports", "src", "scripts", "node_modules"]);
  let n = 0;
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) { if (!skip.has(e.name)) walk(path.join(dir, e.name)); continue; }
      if (e.name !== "index.html") continue;
      const f = path.join(dir, e.name);
      const before = read(f);
      let h = before;
      for (const [a, b] of MAP) h = h.split(a).join(b);
      h = h.replace(/Bharat Metals reviews ([A-Za-z0-9 ]+?) enquiries where buyers mention Jindal make stainless steel preference for/g, (m, what) => "Bharat Metals deals in Jindal make " + (what === "stainless steel" ? "stainless steel" : /^ss /.test(what) ? what.replace(/^ss /, "SS ") : "stainless steel " + what) + ", along with imported and other reputed makes, for");
      if (h !== before) { write(f, h); n++; }
    }
  })(root);
  console.log("Brand wording updated on " + n + " pages.");
})();
