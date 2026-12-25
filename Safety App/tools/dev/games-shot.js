// Games hub + every game's first screen, desk + phone. node tools/dev/games-shot.js [prefix] [en|es]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/games'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const prefix = process.argv[2] || '', lang = process.argv[3] || 'en';
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
const PAGES = (process.env.PAGES || 'games,hero-route,spot-danger,help-call,freeze,sign-match,who-helps,go-bag,sort-it-out,say-it,vocab-quiz,hero-rush,boss-battle,villain').split(',');
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [];
  for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) for (const pg of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'youth'); }, lang);
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(`${tag}/${pg}: ${e.message}`));
    await page.goto(`http://localhost:${port}/${pg}.html`, { waitUntil: 'load' }); await page.waitForTimeout(1500);
    await page.evaluate(() => document.querySelectorAll('.reveal-on-scroll').forEach(e => e.classList.add('is-visible')));
    await page.screenshot({ path: path.join(out, `${prefix}${pg}-${tag}.png`), fullPage: true });
    const hs = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    console.log(`${pg}-${tag}`, await page.evaluate(() => document.documentElement.scrollHeight), hs ? 'H-SCROLL!' : '');
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors : 'none'); await browser.close(); server.close();
});
