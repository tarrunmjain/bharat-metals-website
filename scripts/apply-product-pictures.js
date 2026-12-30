// Adds a "Product pictures" row to the pages listed in product-pictures.json. Safe to re-run.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const { pictures, pages } = JSON.parse(fs.readFileSync(path.join(__dirname, "product-pictures.json"), "utf8"));

let count = 0;
for (const [page, names] of Object.entries(pages)) {
  const file = path.join(root, page, "index.html");
  if (!fs.existsSync(file)) { console.warn(`Product pictures: ${page} not found`); continue; }
  let html = fs.readFileSync(file, "utf8").replace(/\n?      <section class="[^"]*product-pictures"[\s\S]*?<\/section>/, "");
  const figures = names.map((n) => {
    const p = pictures[n];
    const metal = /^(copper|brass|aluminium)/i.test(p.caption) || !n.startsWith("ss-") ? p.caption : `Stainless steel: ${p.caption.toLowerCase()}`;
    return `<figure><img src="../assets/images/photos/product-pictures/${n}.webp" alt="${metal}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"><figcaption>${p.caption}</figcaption></figure>`;
  }).join("");
  const block = `\n      <section class="section-pad compact-section product-pictures"><div class="container picture-layout-${names.length}"><div class="picture-intro"><h2>Product pictures</h2><p>These pictures show the product type. Ask us on WhatsApp for photos of the current stock before you order.</p></div><div class="picture-grid picture-grid-${names.length}">${figures}</div></div></section>`;
  // After the second content section (hero is the first section), or the first when the page is short.
  const ends = [...html.slice(0, html.indexOf("</main>")).matchAll(/<\/section>/g)].map((m) => m.index + 10);
  if (ends.length < 2) { console.warn(`Product pictures: no place on ${page}`); continue; }
  const at = ends[ends.length > 3 ? 2 : 1];
  html = html.slice(0, at) + block + html.slice(at);
  fs.writeFileSync(file, html);
  count += 1;
}

const css = `
/* Product pictures */
.product-pictures h2 { margin: 0 0 8px; }
.product-pictures p { margin: 0 0 18px; color: var(--muted); }
.picture-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
.picture-grid figure { margin: 0; overflow: hidden; border: 1px solid var(--border); border-radius: var(--radius); background: var(--white); }
.picture-grid img { width: 100%; aspect-ratio: 4 / 3; height: auto; object-fit: cover; }
.picture-grid figcaption { padding: 10px 14px; font-size: 0.9rem; font-weight: 700; color: var(--graphite); }
.picture-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.picture-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.picture-grid-1 { grid-template-columns: 1fr; }
@media (min-width: 981px) {
  .picture-layout-1, .picture-layout-2 { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; align-items: center; }
  .picture-layout-1 .picture-grid img { aspect-ratio: 16 / 8; }
}
@media (max-width: 980px) { .picture-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } .picture-grid-1 { grid-template-columns: 1fr; } }
`;
const cssFile = path.join(root, "assets/css/styles.css");
const styles = fs.readFileSync(cssFile, "utf8").split(/\n\/\* (?:Product pictures|UI layout) \*\//)[0];
fs.writeFileSync(cssFile, styles.replace(/\n*$/, "\n") + css);
console.log(`Product pictures added to ${count} pages`);
