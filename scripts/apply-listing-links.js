// Adds verified directory listing links to the top bar and footer of every page. Safe to re-run.
// Add a listing here only after its public page opens with the name Bharat Metals and the current address.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");

const listings = [
  { key: "justdial", name: "Justdial", mark: "Jd", url: "https://www.justdial.com/Chennai/Bharath-Metals-Near-Sindicate-Bank-Main-Branch-Parrys/044PXX44-XX44-000638848469-O2R5_BZDET" },
  { key: "exportersindia", name: "ExportersIndia", mark: "Ei", url: "https://www.exportersindia.com/bharat-metals-chennai/" },
  { key: "bing", name: "Bing Maps", mark: "b", url: "https://www.bing.com/maps?ss=ypid.YN3381DD2A1E1E95E6" }
];

const link = (l, cls, where, inner) =>
  `<a${cls} href="${l.url}" target="_blank" rel="noopener" aria-label="Bharat Metals on ${l.name}" title="${l.name}" data-ga-event="click_${l.key}" data-ga-location="${where}" data-ga-label="${where}_${l.key}">${inner}</a>`;
const top = listings.map((l) => link(l, ` class="top-icon listing-mark listing-${l.key}"`, "topbar", `<span aria-hidden="true">${l.mark}</span>`)).join("");
const foot = listings.map((l) => link(l, "", "footer", `<b class="listing-mark listing-${l.key}" aria-hidden="true">${l.mark}</b><span>${l.name}</span>`)).join("");

const css = `
/* Listing links */
.listing-mark { display: inline-flex; align-items: center; justify-content: center; width: 24px; min-width: 24px; height: 24px; border-radius: 6px; font-size: 0.72rem; font-weight: 800; font-style: normal; line-height: 1; color: #fff; }
.top-icon.listing-mark:hover, .top-icon.listing-mark:focus-visible { color: #fff; }
.listing-justdial { background: #0a7cc9; }
.listing-exportersindia { background: #c8551b; }
.listing-bing { background: #0b7a75; }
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
      if (!html.includes('data-ga-label="topbar_justdial"')) {
        html = html.replace(/(<a class="top-icon icon-indiamart"[\s\S]*?<\/a>)/, (m) => m + top);
      }
      if (!html.includes('data-ga-label="footer_justdial"')) {
        html = html.replace(/(<div class="footer-utility-links"[^>]*>[\s\S]*?)(\s*<\/div>)/, (m, a, b) => `${a}\n    ${foot}${b}`);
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
