// Screenshots of the main pages (desk + phone) for UI review.
// node tools/dev/ui-shots.js [page,page,...] [prefix]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/ui'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const pages = (process.argv[2] || 'index.html,topic.html?id=fire-safety,parents.html,games.html').split(',');
const prefix = process.argv[3] || '';
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [];
  for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(() => { try { if (!sessionStorage.getItem('_init')) { sessionStorage.setItem('_init', 1); } } catch (e) {} });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(tag + ': ' + e.message));
    for (const pg of pages) {
      await page.goto(`http://localhost:${port}/${pg}`, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      const name = prefix + pg.replace(/[^a-z0-9]+/gi, '_') + '-' + tag + '.png';
      await page.screenshot({ path: path.join(out, name), fullPage: true });
      const hScroll = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      console.log(name, 'height', await page.evaluate(() => document.documentElement.scrollHeight), hScroll ? 'H-SCROLL!' : '');
    }
    await ctx.close();
  }
  console.log('errors', errors.length ? errors : 'none');
  await browser.close(); server.close();
});
