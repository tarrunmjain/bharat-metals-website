// Adds verified directory listing links to the top bar and footer of every page. Safe to re-run.
// Add a listing here only after its public page opens with the name Bharat Metals and the current address.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");

const listings = [
  { key: "justdial", name: "Justdial", icon: "justdial.svg", url: "https://www.justdial.com/Chennai/Bharath-Metals-Near-Sindicate-Bank-Main-Branch-Parrys/044PXX44-XX44-000638848469-O2R5_BZDET" },
  { key: "exportersindia", name: "ExportersIndia", icon: "exportersindia.webp", url: "https://www.exportersindia.com/bharat-metals-chennai/" },
  { key: "bing", name: "Bing Maps", icon: "bing.webp", url: "https://www.bing.com/maps?ss=ypid.YN3381DD2A1E1E95E6" }
];

const link = (l, cls, where, inner) =>
  `<a${cls} href="${l.url}" target="_blank" rel="noopener" aria-label="Bharat Metals on ${l.name}" title="${l.name}" data-ga-event="click_${l.key}" data-ga-location="${where}" data-ga-label="${where}_${l.key}">${inner}</a>`;
const img = (l, base) => `<img src="${base}assets/icons/${l.icon}" alt="" width="24" height="24" decoding="async" aria-hidden="true">`;
const topLink = (l, base) => link(l, ` class="top-icon listing-mark"`, "topbar", img(l, base));
const footLink = (l, base) => link(l, "", "footer", `<b class="listing-mark" aria-hidden="true">${img(l, base)}</b><span>${l.name}</span>`);

const css = `
/* Listing links */
.listing-mark, .top-icon.listing-mark { display: inline-flex; align-items: center; justify-content: center; width: 24px; min-width: 24px; height: 24px; overflow: hidden; border-radius: 6px; background: #fff; }
.listing-mark img, .top-icon.listing-mark img, .footer-utility-links .listing-mark img { width: 24px; height: 24px; padding: 0; border-radius: 0; object-fit: contain; }
.footer-utility-links { flex-wrap: wrap; }
@media (max-width: 640px) { .top-icons { gap: 10px; flex-wrap: wrap; } }
`;

let changed = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".html")) {
      const before = fs.readFileSync(file, "utf8");
      let html = before;
      // Drop links from an earlier run, then add the current set after IndiaMART in both places.
      html = html.replace(/<a (?:class="top-icon listing-mark[^"]*" )?href="[^"]*"[^>]*data-ga-label="(?:topbar|footer)_(?:justdial|exportersindia|bing)"[^>]*>[\s\S]*?<\/a>/g, "");
      const icon = html.match(/src="([^"]*)assets\/icons\/indiamart\.webp"/);
      if (icon) {
        const base = icon[1];
        html = html.replace(/<a class="top-icon icon-indiamart"[\s\S]*?<\/a>/, (m) => m + listings.map((l) => topLink(l, base)).join(""));
        html = html.replace(/<a [^>]*data-ga-label="footer_indiamart"[^>]*>[\s\S]*?<\/a>/, (m) => m + listings.map((l) => footLink(l, base)).join(""));
      }
      if (html !== before) { fs.writeFileSync(file, html); changed += 1; }
    }
  }
}
walk(root);

const cssFile = path.join(root, "assets/css/styles.css");
const styles = fs.readFileSync(cssFile, "utf8").split("\n/* Listing links */")[0];
fs.writeFileSync(cssFile, styles.replace(/\n*$/, "\n") + css);
console.log(`Listing links added to ${changed} pages`);
