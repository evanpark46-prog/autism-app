// Break space walkthrough: opens "I need a break", tries every activity, screenshots.
// usage: node tools/dev/break-shot.js [en|es]  -> tools/dev/out/break/*.png
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en', OUT = path.resolve(__dirname, 'out/break');
fs.mkdirSync(OUT, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const wait = ms => new Promise(r => setTimeout(r, ms));
server.listen(0, async () => {
  const port = server.address().port;
  let browser; for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel }); break; } catch (e) { /* next */ } }
  const errors = [];
  for (const [tag, w, h] of [['desk', 1280, 800], ['phone', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(tag + ': ' + e.message));
    await page.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'youth'); } catch (e) { /* */ } }, lang);
    await page.goto(`http://localhost:${port}/index.html`, { waitUntil: 'load' });
    await wait(600);
    await page.click('[data-calmspace-btn]'); await wait(400);
    await page.screenshot({ path: `${OUT}/${tag}-0-menu.png` });
    for (const act of ['stretch', 'wiggle', 'squeeze', 'breathe', 'notice', 'rest']) {
      await page.click(`[data-act="${act}"]`); await wait(act === 'breathe' ? 5200 : 1400);
      await page.screenshot({ path: `${OUT}/${tag}-${act}.png` });
      if (act === 'notice') { for (const d of await page.$$('[data-dot]')) await d.click(); await wait(300); await page.screenshot({ path: `${OUT}/${tag}-notice-done.png` }); }
      if (act === 'rest') { await page.click('[data-min="1"]'); await wait(1500); await page.screenshot({ path: `${OUT}/${tag}-rest-run.png` }); }
      const over = await page.evaluate(() => document.querySelector('.calmspace-overlay').scrollWidth > innerWidth);
      if (over) errors.push(`${tag} ${act}: horizontal overflow`);
      await page.click('[data-break-menu]'); await wait(300);
    }
    await page.click('[data-act="squeeze"]');
    for (let i = 0; i < 6; i++) { await page.click('[data-break-next]'); await wait(150); }
    await page.screenshot({ path: `${OUT}/${tag}-feel.png` });
    await page.click('[data-feel="upset"]'); await wait(200);
    await page.screenshot({ path: `${OUT}/${tag}-upset.png` });
    await page.keyboard.press('Escape'); await wait(200);
    const closed = await page.evaluate(() => document.querySelector('.calmspace-overlay').hidden && document.activeElement && document.activeElement.matches('[data-calmspace-btn]'));
    if (!closed) errors.push(tag + ': Escape did not close / return focus');
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors.join('\n') : 'none');
  await browser.close(); server.close();
});
