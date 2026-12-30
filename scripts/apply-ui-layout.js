// Site-wide layout: wider page, one-line menu, three-part top bar, tidier footer, even section gaps.
// Runs last in the build. Safe to re-run.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");

function topBar(html) {
  if (html.includes('class="top-contact"')) return html;
  return html.replace(/(<div class="top-bar"[^>]*>\s*<div class="container top-bar-grid">)([\s\S]*?)(\s*<\/div>\s*<\/div>)/, (m, open, body, close) => {
    const line = body.match(/<p class="top-bar-line">[\s\S]*?<\/p>/);
    const contact = body.match(/<a class="top-icon icon-(call|whatsapp|mail)"[\s\S]*?<\/a>/g);
    if (!line || !contact) return m;
    let rest = body.replace(line[0], "").replace(/\s*<div class="top-bar-spacer"[^>]*><\/div>/, "");
    contact.forEach((a) => { rest = rest.replace(a, ""); });
    rest = rest.replace('aria-label="Quick contact links"', 'aria-label="Bharat Metals listings"').replace(/\n\s*\n/g, "\n");
    return `${open}\n        <div class="top-contact" aria-label="Call, WhatsApp and email">${contact.join("")}</div>\n        ${line[0]}\n        ${rest.trim()}${close}`;
  });
}

function footer(html) {
  if (html.includes('class="footer-findus"')) return html;
  const block = html.match(/\s*<h2>Useful Links<\/h2>\s*(<div class="footer-utility-links"[^>]*>[\s\S]*?<\/div>)/);
  if (!block || !html.includes('<nav class="footer-top-pages"')) return html;
  return html.replace(block[0], "").replace('<nav class="footer-top-pages"', () => `<div class="footer-findus">\n          <h2>Find us on</h2>\n          ${block[1]}\n        </div>\n        <nav class="footer-top-pages"`);
}

const css = `
/* UI layout */
:root { --container: 1480px; --section-gap: 56px; }
.container { width: min(100% - 48px, var(--container)); }

.top-bar-grid { grid-template-columns: 1fr auto 1fr; }
.top-contact { display: flex; align-items: center; gap: 14px; justify-self: start; }
.top-bar-line { text-align: center; }
.top-bar .top-icons { justify-self: end; }

.header-inner { min-height: 90px; gap: 24px; }
.brand img { width: 264px; }
.site-nav { gap: 4px; font-size: 0.84rem; }
.site-nav .nav-link, .nav-quick { white-space: nowrap; }

.section-pad, .hero.section-pad, .compact-section, .rfq-strip, .quote-section, .technical-band { padding-top: var(--section-gap); padding-bottom: var(--section-gap); }
.hero-grid { gap: 48px; }

.footer-grid { grid-template-columns: minmax(280px, 1.4fr) repeat(3, minmax(160px, 1fr)); gap: 28px 40px; }
.footer-findus, .footer-top-pages { grid-column: 1 / -1; padding-top: 18px; border-top: 1px solid rgba(255, 255, 255, 0.12); }
.footer-findus { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 28px; }
.footer-findus h2 { margin: 0; }
.footer-findus .footer-utility-links { gap: 12px 26px; }
.footer-top-pages ul { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.footer-contact { margin-bottom: 0; }

/* Wide tables scroll inside their box on phones */
.data-table { overflow-x: auto; }

/* Industry cards on phones: photo on the left, heading and text on the right */
@media (max-width: 680px) {
  .industry-grid .industry-card { display: grid; grid-template-columns: 124px minmax(0, 1fr); grid-template-rows: 1fr auto auto 1fr; min-height: 116px; }
  .industry-grid .industry-card img { grid-column: 1; grid-row: 1 / -1; width: 124px; height: 100%; min-height: 116px; aspect-ratio: auto; }
  .industry-grid .industry-card h3 { grid-column: 2; grid-row: 2; margin: 12px 14px 4px; }
  .industry-grid .industry-card p { grid-column: 2; grid-row: 3; margin: 0 14px 12px; }
}

/* Same white rounded box for every listing icon */
.top-icon.icon-google, .top-icon.icon-indiamart { width: 24px; min-width: 24px; height: 24px; border-radius: 6px; background: #fff; filter: none; }
.top-icon.icon-google img, .top-icon.icon-indiamart img { width: 20px; height: 20px; max-width: 20px; max-height: 20px; }
.footer-utility-links > a > img { width: 24px; height: 24px; flex: 0 0 24px; padding: 2px; border-radius: 6px; background: #fff; }

@media (min-width: 981px) {
  .hero h1 { font-size: 2.6rem; }
}
@media (min-width: 981px) and (max-width: 1340px) {
  .brand img { width: 200px; }
  .header-inner { gap: 12px; }
  .site-nav { gap: 0; }
  .site-nav .nav-link { padding-left: 6px; padding-right: 6px; font-size: 0.74rem; }
}
@media (min-width: 981px) and (max-width: 1179px) {
  .header-inner { flex-wrap: wrap; justify-content: center; row-gap: 0; padding-bottom: 6px; }
  .site-nav { flex: 0 0 100%; justify-content: center; }
  .hero-grid { align-items: center; }
  .hero h1 { font-size: 2.2rem; }
}
@media (max-width: 1180px) {
  .footer-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .footer-top-pages ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 980px) {
  .top-bar-grid { grid-template-columns: auto auto; justify-content: space-between; row-gap: 6px; padding: 8px 0; }
  .top-bar-line { grid-column: 1 / -1; grid-row: 1; }
  .header-inner { min-height: 74px; }
}
@media (max-width: 680px) {
  :root { --section-gap: 36px; }
  .container { width: min(100% - 32px, var(--container)); }
  .header-inner { width: calc(100% - 32px); }
  .brand img { width: 186px; }
  .top-contact { gap: 10px; }
  .top-bar .top-icons { gap: 8px; }
  .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 18px; }
  .footer-main, .footer-findus, .footer-top-pages { grid-column: 1 / -1; }
  .footer-top-pages ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
`;

let changed = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".html")) {
      const before = fs.readFileSync(file, "utf8");
      const html = footer(topBar(before));
      if (html !== before) { fs.writeFileSync(file, html); changed += 1; }
    }
  }
}
walk(root);

const cssFile = path.join(root, "assets/css/styles.css");
const styles = fs.readFileSync(cssFile, "utf8").split("\n/* UI layout */")[0];
fs.writeFileSync(cssFile, styles.replace(/\n*$/, "\n") + css);
console.log(`UI layout applied to ${changed} pages`);
