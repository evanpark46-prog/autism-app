// Teacher Guide + family note: screenshots (desk + phone) and print PDFs, EN/ES. Reports PDF page counts.
// node tools/dev/note-shot.js
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/note'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
const PAGES = [['guide', 'teacher.html', 1], ['note', 'teacher.html?note=family', 1], ['note-both', 'teacher.html?note=family&both=1', 2]];
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [];
  for (const lang of ['en', 'es']) for (const [name, url, want] of PAGES) {
    for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
      await ctx.addInitScript(l => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); }, lang);
      const page = await ctx.newPage(); page.on('pageerror', e => errors.push(`${lang}/${name}/${tag}: ${e.message}`));
      await page.goto(`http://localhost:${port}/${url}`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
      await page.screenshot({ path: path.join(out, `${name}-${lang}-${tag}.png`), fullPage: true });
      const hs = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (hs) errors.push(`${lang}/${name}/${tag}: horizontal scroll`);
      if (tag === 'desk') {
        const pdf = await page.pdf({ format: 'Letter', printBackground: true });
        fs.writeFileSync(path.join(out, `${name}-${lang}.pdf`), pdf);
        const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
        console.log(`${name}-${lang}.pdf: ${pages} page(s)${pages !== want ? `  <-- want ${want}` : ''}`);
        if (pages !== want) errors.push(`${lang}/${name}: ${pages} pages, want ${want}`);
      }
      await ctx.close();
    }
  }
  console.log('problems:', errors.length ? errors : 'none'); await browser.close(); server.close();
});
