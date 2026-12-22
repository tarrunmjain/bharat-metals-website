#!/usr/bin/env node
/*
 * Phase 1 SEO fixes (22 Dec 2026), applied after the generator so a rebuild keeps them.
 * Safe to run more than once: every step checks before it changes anything.
 *
 *  1. Rewrites internal wording that customers could see.
 *  2. Links the LocalBusiness schema to the Organization schema.
 *  3. Sets the 20 rewritten titles and descriptions.
 *  4. Moves call, WhatsApp and address to the top of /contact-us/ on phones.
 *  5. Merges 9 duplicate pages into the page we keep (redirect stub plus updated links).
 *  6. Writes real lastmod dates in the sitemaps from scripts/lastmod.json.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const SITE = "https://www.stainlesssteeldealers.com";
const skipDirs = new Set([".git", ".github", "assets", "qa", "reports", "src", "scripts", "node_modules"]);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!skipDirs.has(e.name)) walk(path.join(dir, e.name), out);
    } else if (e.name === "index.html") {
      out.push(path.join(dir, e.name));
    }
  }
  return out;
}
const rel = (p) => path.relative(root, p).replace(/\\/g, "/");
const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => fs.writeFileSync(p, s, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;");
const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Old page -> page we keep
const DUP = {
  "contacts-us": "contact-us",
  "stainless-steel-suppliers-ambattur-industrial-estate": "stainless-steel-suppliers-ambattur",
  "stainless-steel-suppliers-guindy-industrial-estate": "stainless-steel-suppliers-guindy",
  "stainless-steel-dealers-george-town-chennai": "stainless-steel-suppliers-george-town-chennai",
  "stainless-steel-suppliers-cuddalore-pondicherry-belt": "stainless-steel-suppliers-cuddalore",
  "stainless-steel-suppliers-thiruvananthapuram": "stainless-steel-suppliers-trivandrum",
  "stainless-steel-suppliers-puducherry": "stainless-steel-suppliers-pondicherry",
  "industries/hotel-commercial-kitchen-equipment": "industries/commercial-kitchen-equipment",
  "stainless-steel-suppliers-mookernallamuthu-street": "stainless-steel-suppliers-mookernallamuthu-street-chennai",
};
// Later merge batches live in scripts/merges.json
const mergesFile = path.join(__dirname, "merges.json");
if (fs.existsSync(mergesFile)) {
  const m = JSON.parse(fs.readFileSync(mergesFile, "utf8"));
  for (const k of Object.keys(m)) if (k !== "_help") Object.assign(DUP, m[k]);
}
for (const [o, n] of Object.entries(DUP)) {
  if (!fs.existsSync(path.join(root, n, "index.html"))) throw new Error("Kept page missing: " + n);
}

// ---- 1. wording -----------------------------------------------------------
const LEG_OLD = "<h2>Legacy SEO compatibility</h2><p>This page preserves an older stainless steel reference path while pointing buyers to current Bharat Metals product, grade and RFQ pages.</p>";
const LEG_NEW = "<h2>Where to go next</h2><p>This page points you to our current stainless steel products, grades and quotation pages.</p>";
const MS1 = " For make-sensitive pipe enquiries, mention make preference at RFQ stage without treating it as a brand dealership claim.";
const MS1N = " If you prefer a particular make, mention it with your enquiry and Bharat Metals will confirm what can be supplied.";
const MS2 = "For make-sensitive requirements, buyers should avoid sending only a brand keyword. Mention the product, grade, finish, size and quantity so Bharat Metals can review whether the required make preference is workable or whether equivalent reputed mill material should be discussed.";
const MS2N = "If you prefer a particular make, send the product, grade, finish, size and quantity along with it, so Bharat Metals can confirm whether that make is available or suggest equivalent mill material.";
function wording(h) {
  h = h.split(LEG_OLD).join(LEG_NEW).split("Legacy SEO compatibility").join("Where to go next");
  h = h.split(MS1).join(MS1N).split(MS2).join(MS2N);
  h = h.replace(/([^"<>.]+?) enquiry page without fake fixed prices\. Send grade, size, finish, quantity, make preference and Chennai delivery details for current quotation\./g,
    "$1: send grade, size, finish, quantity and Chennai delivery details to get a current quotation from Bharat Metals.");
  h = h.split(" Bharat Metals does not publish fake fixed prices.").join(" Send your requirement for a current quotation.");
  h = h.split("No. Bharat Metals does not publish fake fixed prices or invented rate tables.").join(
    "Rates move with the market, so a fixed figure goes out of date quickly. Send your grade, size, finish and quantity and Bharat Metals will quote the current rate.");
  h = h.split("Price-intent guide explaining SS 304 sheet rate factors without publishing fake fixed prices.").join(
    "Guide to what affects the SS 304 sheet rate in Chennai: grade, finish, thickness, quantity and market movement.");
  h = h.replace(/alt="([^"]*?) (?:stainless steel )?stock photo"/g, 'alt="$1 from Bharat Metals, Chennai"');
  return h;
}

// ---- 2. schema link -------------------------------------------------------
function schema(h) {
  if (h.includes('"parentOrganization"')) return h;
  return h.replace(new RegExp('("@type": "LocalBusiness",\\s*\\n(\\s*)"@id": "' + reEsc(SITE) + '/#localbusiness",)', "g"),
    (m, a, indent) => a + "\n" + indent + '"parentOrganization": { "@id": "' + SITE + '/#organization" },');
}

// ---- 3. titles and descriptions ------------------------------------------
const TD = {
  "": [null, "Chennai stainless steel dealer since 1986. SS 202, 304 and 316 sheets, plates, pipes, rods and bars, cut to size with MTC. Call +91 99412 33888."],
  "about-us": ["About Bharat Metals | Chennai Stainless Steel Since 1986", "Bharat Metals is a Chennai stainless steel stockist, supplier and wholesaler established in 1986, at Majfa Towers, Mookernallamuthu Street, Chennai 600001."],
  "contact-us": [null, "Call or WhatsApp +91 99412 33888 or email stainlesssteeldealers@gmail.com. Majfa Towers, Mookernallamuthu Street, Chennai 600001. Open 10 AM-6 PM, Mon-Sat."],
  "stainless-steel-suppliers-chennai": ["Stainless Steel Suppliers in Chennai | Bharat Metals", "Stainless steel dealer, stockist and wholesaler at Majfa Towers, Mookernallamuthu Street, George Town, Chennai 600001, in business since 1986. MTC on request."],
  "stainless-steel-sheets-chennai": ["SS Sheet Dealers in Chennai | 304/316, 2B, BA, Jindal Make", "Chennai SS 304/316 sheet dealer: 2B, BA, No. 4, mirror and PVC finishes. Jindal and imported sheets, MTC on request. Send size and quantity for a quote."],
  "stainless-steel-pipes-chennai": [null, "Chennai SS pipe dealer for 304/316 welded, seamless, ERW and EFW pipes. Send OD, schedule, wall thickness and quantity for a quote with MTC."],
  "stainless-steel-plates-chennai": [null, "Chennai stainless steel plates in SS 304/316 to ASTM A240. Send thickness, size, grade and quantity for a quote; MTC on request."],
  "ss-304": ["SS 304 Stainless Steel in Chennai | Sheets, Pipes, Rods", "SS 304 sheets, plates, pipes, rods, bars and fittings from Bharat Metals, Chennai, since 1986. Cut to size, MTC on request. Call +91 99412 33888."],
  "ss-316": ["SS 316 Stainless Steel in Chennai | Marine and Coastal Grade", "SS 316 molybdenum-bearing stainless in sheets, plates, pipes and bars from Chennai. Suited to coastal exposure; MTC on request. Call +91 99412 33888."],
  "ss-202": ["SS 202 Stainless Steel in Chennai | Railing and Fabrication", "SS 202 sheets, polished pipes, rods and bars for railing and fabrication from Bharat Metals, Chennai. Tell us indoor or outdoor use. Call +91 99412 33888."],
  "ss-304-pipes": ["SS 304 Pipes in Chennai | Welded & Seamless, MTC", "SS 304 welded and seamless pipes from Bharat Metals, Chennai. Send OD, schedule, wall thickness and quantity for a quote with MTC."],
  "jindal-stainless-steel-sheets-chennai": ["Jindal Stainless Steel Sheets in Chennai | Bharat Metals", "Bharat Metals, Chennai, deals in Jindal stainless steel sheets in SS 304 and 316, plus SAIL, BRG and imported makes such as Tsingshan and POSCO. Since 1986."],
  "technical-data": ["Stainless Steel Grade and Finish Guide | Bharat Metals", "Reference notes on SS 202, 304, 304L, 310, 316, 316L, 410, 420 and 430, sheet finishes and MTC for Chennai buyers. Verify against your project spec."],
  "stainless-steel-equivalent-grades": ["Stainless Steel Equivalent Grades | Bharat Metals", "Equivalent grade enquiries for SS 202, 304, 316 and 316L reviewed by Bharat Metals, Chennai. Send the standard, grade, size and MTC requirement."],
  "blog/ss-304-sheet-price-chennai": ["SS 304 Sheet Price in Chennai: What Affects the Rate", "What drives SS 304 sheet rates in Chennai: thickness, finish, size, quantity and make. Send an RFQ for a current quote."],
  "monel-400": ["Monel 400 Supplier in Chennai | Sheets, Pipes, Bars", "Monel 400 (UNS N04400) sheets, plates, pipes, bars, flanges and fittings supplied against order from Chennai by Bharat Metals. Share size and quantity."],
  "ss-904l": ["SS 904L Supplier in Chennai | Sheets, Plates, Pipes", "SS 904L (UNS N08904) sheets, plates, pipes, round bars, flanges and fittings supplied against order from Chennai by Bharat Metals since 1986."],
  "industries/railing-contractors": ["Stainless Steel for Railing Contractors | Bharat Metals", "Polished pipes, tubes, flats and sheets for railing work. SS 304 or SS 202 by exposure. Bharat Metals, Chennai, since 1986. Send size and quantity."],
  "request-quote": [null, "Send product form, grade, size, finish, quantity and delivery location by call, WhatsApp or email to Bharat Metals, Chennai, and get a quote with MTC."],
  "locations-we-serve": ["Locations We Serve | Stainless Steel from Chennai", "Bharat Metals supplies stainless steel from one Chennai location to buyers across Tamil Nadu and South India. No branch offices; dispatch by transport."],
};
function titlesFor(slug, h) {
  const td = TD[slug];
  if (!td) return h;
  const [nt, nd] = td;
  const tm = h.match(/<title>([\s\S]*?)<\/title>/);
  const dm = h.match(/<meta name="description" content="([\s\S]*?)">/);
  if (nt && tm) {
    const ot = unesc(tm[1]);
    if (ot !== nt) h = h.split(esc(ot)).join(esc(nt)).split(ot).join(nt);
  }
  if (dm) {
    const od = unesc(dm[1]);
    if (od !== nd) h = h.split(esc(od)).join(esc(nd)).split(od).join(nd);
  }
  return h;
}

// ---- 4. contact page ------------------------------------------------------
function contactPage(h) {
  if (h.includes("contact-hero")) return h;
  h = h.replace('<section class="page-hero section-pad">', '<section class="page-hero section-pad contact-hero">');
  h = h.replace(/<p>Contact Bharat Metals for stainless steel enquiries from Chennai[\s\S]*?practical RFQ communication\.<\/p>/,
    '<p class="hero-lead">Call or WhatsApp +91 99412 33888, or email stainlesssteeldealers@gmail.com. Majfa Towers, Mookernallamuthu Street, George Town, Chennai 600001. Open 10 AM to 6 PM, Monday to Saturday.</p>');
  const more = '<section class="section-pad compact-section"><div class="container text-flow"><h2>How we handle enquiries</h2><p>Bharat Metals is a Chennai stainless steel dealer, stockist, supplier and wholesaler established in 1986. For a faster reply, share the product form, grade, size, finish, quantity, certificate need and delivery location.</p></div></section>';
  const marker = '<section class="section-pad compact-section"><div class="container text-flow"><h2>What to send before visiting or calling</h2>';
  if (h.includes(marker)) h = h.replace(marker, more + marker);
  return h;
}
const CONTACT_CSS = `
/* Contact page: show call, WhatsApp and address first on phones */
.contact-hero .hero-lead { font-size: 1.05rem; margin: 0.5rem 0 1rem; }
@media (max-width: 760px) {
  .contact-hero { padding-top: 1.25rem; padding-bottom: 1.25rem; }
  .contact-hero .page-hero-media { display: none; }
  .contact-hero .button-row { display: grid; grid-template-columns: 1fr; gap: 0.6rem; }
  .contact-hero .button-row .button { width: 100%; text-align: center; }
}
`;

// ---- 5. merge duplicates --------------------------------------------------
function relink(h) {
  for (const [o, n] of Object.entries(DUP)) {
    h = h.split(SITE + "/" + o + "/").join(SITE + "/" + n + "/");
    h = h.replace(new RegExp("(?<![A-Za-z0-9\\-])((?:\\.\\./)+|/)" + reEsc(o) + "/", "g"), (m, p) => p + n + "/");
  }
  return h;
}
function dedupeChips(h, slug) {
  const self = slug.split("/").pop();
  return h.replace(/(<div class="link-chip-grid">)((?:<a [^>]*>[^<]*<\/a>)+)(<\/div>)/g, (m, a, links, c) => {
    const seen = new Set();
    const out = [];
    for (const l of links.match(/<a [^>]*>[^<]*<\/a>/g)) {
      const href = (l.match(/href="([^"]*)"/) || [])[1] || "";
      const isSelf = href.startsWith("../") && href.replace(/\/$/, "").split("/").pop() === self;
      if (seen.has(href) || isSelf) continue;
      seen.add(href);
      out.push(l);
    }
    return a + out.join("") + c;
  });
}
function stub(oldSlug, newSlug) {
  const url = SITE + "/" + newSlug + "/";
  const label = oldSlug.split("/").pop().replace(/-/g, " ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved: ${label} | Bharat Metals</title>
<meta name="description" content="This page has moved to ${url}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
<meta name="robots" content="follow">
<script>window.location.replace("${url}");</script>
</head>
<body>
<h1>This page has moved</h1>
<p>Please go to <a href="${url}">${url}</a>.</p>
</body>
</html>
`;
}

// ---- run ------------------------------------------------------------------
const files = walk(root).concat(fs.existsSync(path.join(root, "index.html")) ? [path.join(root, "index.html")] : []);
const dupFiles = new Set(Object.keys(DUP).map((o) => path.join(root, o, "index.html")));
let changed = 0;
for (const f of new Set(files)) {
  if (dupFiles.has(f)) continue;
  const slug = rel(f).replace(/(^|\/)index\.html$/, "");
  const before = read(f);
  let h = before;
  h = wording(h);
  h = schema(h);
  h = titlesFor(slug, h);
  if (slug === "contact-us") h = contactPage(h);
  h = relink(h);
  h = dedupeChips(h, slug);
  if (h !== before) { write(f, h); changed++; }
}
for (const [o, n] of Object.entries(DUP)) write(path.join(root, o, "index.html"), stub(o, n));

const cssFile = path.join(root, "assets", "css", "styles.css");
if (fs.existsSync(cssFile) && !read(cssFile).includes("contact-hero")) fs.appendFileSync(cssFile, CONTACT_CSS);

// sitemaps
const lastmodFile = path.join(__dirname, "lastmod.json");
const lastmod = fs.existsSync(lastmodFile) ? JSON.parse(read(lastmodFile)) : {};
for (const name of ["sitemap.xml", "sitemap-chennai.xml"]) {
  const sm = path.join(root, name);
  if (!fs.existsSync(sm)) continue;
  const next = read(sm).replace(/  <url>[\s\S]*?<\/url>\n/g, (b) => {
    const loc = (b.match(/<loc>(.*?)<\/loc>/) || [])[1] || "";
    const p = loc.replace(SITE + "/", "").replace(/\/$/, "");
    if (DUP[p]) return "";
    if (lastmod[p]) return b.replace(/<lastmod>.*?<\/lastmod>/, "<lastmod>" + lastmod[p] + "</lastmod>");
    return b;
  });
  write(sm, next);
}
console.log("Phase 1 fixes applied. Pages changed: " + changed + ". Redirect stubs written: " + Object.keys(DUP).length + ".");
