// Broken-link check: every local href/src in every page (and the pages' scripts' content/ and img/ references
// that are written as plain paths) must exist on disk. External links are listed, not fetched.
// usage: node tools/dev/link-check.js
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && f !== 'demo-motion.html');
const bad = [], ext = new Set();
const exists = p => { try { return fs.statSync(path.join(ROOT, decodeURIComponent(p))).isFile(); } catch (e) { return false; } };
for (const pg of pages) {
  const html = fs.readFileSync(path.join(ROOT, pg), 'utf8');
  for (const m of html.matchAll(/\b(?:href|src)\s*=\s*"([^"#]+)(?:#[^"]*)?"/g)) {
    const u = m[1].trim();
    if (/^(mailto:|tel:|javascript:|data:)/.test(u) || u.includes('${')) continue;
    if (/^https?:\/\//.test(u)) { if (!u.includes('evanpark46-prog.github.io')) ext.add(u); continue; }
    const file = u.split('?')[0].replace(/^\.\//, '');
    if (!file || file.endsWith('/')) continue;
    if (!exists(file)) bad.push(`${pg}: ${u}`);
  }
}
// script-side references to app files written as string literals ('img/...', 'audio/...', '*.html')
for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js'))) {
  const src = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
  for (const m of src.matchAll(/['"`]((?:img|css|js|content|video)\/[A-Za-z0-9_\-./]+\.(?:webp|png|jpg|svg|css|js|mp4|vtt|json))['"`]/g))
    if (!exists(m[1])) bad.push(`js/${f}: ${m[1]}`);
  for (const m of src.matchAll(/['"`]([a-z0-9-]+\.html)(?:[?#][^'"`]*)?['"`]/g))
    if (!exists(m[1]) && !/^(index|demo)/.test(m[1]) && m[1] !== 'demo-motion.html') bad.push(`js/${f}: ${m[1]}`);
}
console.log(`${pages.length} pages checked`);
console.log('broken:', bad.length ? '\n  ' + [...new Set(bad)].join('\n  ') : 'none');
console.log(`external links (${ext.size}):\n  ` + [...ext].sort().join('\n  '));
