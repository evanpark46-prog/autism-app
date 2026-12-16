// Home page screenshots in a few states (first visit / age picked / with progress), desk + phone.
// node tools/dev/home-shot.js [prefix]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/home'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const prefix = process.argv[2] || '';
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
const STATES = {
  first: {},
  kid: { safetylib_ageband: 'youth', safetylib_tour_seen: '1' },
  es: { safetylib_ageband: 'youth', safetylib_tour_seen: '1', safetylib_lang: 'es' },
};
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [];
  for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) for (const [st, ls] of Object.entries(STATES)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(ls => { if (!sessionStorage.getItem('_i')) { sessionStorage.setItem('_i', 1); for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, v); } }, ls);
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(`${tag}/${st}: ${e.message}`));
    await page.goto(`http://localhost:${port}/index.html`, { waitUntil: 'load' }); await page.waitForTimeout(1500);
    await page.evaluate(() => document.querySelectorAll('.reveal-on-scroll').forEach(e => e.classList.add('is-visible')));
    const f = path.join(out, `${prefix}${st}-${tag}.png`); await page.screenshot({ path: f, fullPage: true });
    const hs = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    console.log(path.basename(f), await page.evaluate(() => document.documentElement.scrollHeight), hs ? 'H-SCROLL!' : '');
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors : 'none'); await browser.close(); server.close();
});
