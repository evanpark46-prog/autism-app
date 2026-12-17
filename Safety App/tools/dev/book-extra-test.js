// Extra original stories in Hero Stories: shelf row, each level reads to the end with pictures, progress kept apart.
// usage: node tools/dev/book-extra-test.js [en|es]  -> tools/dev/out/book-extra/*.png
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en', OUT = path.resolve(__dirname, 'out/book-extra');
fs.mkdirSync(OUT, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const missing = new Set();
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { missing.add(p); res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const wait = ms => new Promise(r => setTimeout(r, ms));
server.listen(0, async () => {
  const port = server.address().port, base = `http://localhost:${port}`;
  let browser; for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel }); break; } catch (e) { /* next */ } }
  const errors = [], problems = [];
  for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(tag + ': ' + e.message));
    await p.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); } catch (e) { /* */ } }, lang);
    await p.goto(`${base}/storybook.html`, { waitUntil: 'load' }); await wait(700);
    const row = await p.$$eval('a[href*="story=check-first"]', as => as.map(a => a.getAttribute('href')));
    if (row.length !== 3) problems.push(`${tag}: shelf has ${row.length} check-first links`);
    const spine = await p.$('a[href*="story=check-first"]');
    if (spine) { await spine.scrollIntoViewIfNeeded(); await wait(200); await p.screenshot({ path: path.join(OUT, `${lang}-${tag}-shelf.png`) }); }
    for (const lv of [0, 1, 2]) {
      await p.goto(`${base}/storybook.html?id=stranger-safety&story=check-first&level=${lv}`, { waitUntil: 'load' }); await wait(900);
      const title = await p.title();
      if (!/Alex (Checks First|pregunta primero)/.test(title)) problems.push(`${tag} L${lv + 1}: title "${title}"`);
      // start fresh if a "saved your place" screen shows
      const fresh = await p.$('.sb-resume [data-sb-restart], .sb-resume button:last-child'); if (fresh) { await fresh.click(); await wait(300); }
      let shots = 0, guard = 0, imgs = new Set();
      while (guard++ < 80) {
        // answer any question: try choices until one is right
        for (let k = 0; k < 10; k++) { const c = await p.$('.sb-choices:not([data-done]) [data-choice]:not([disabled])'); if (!c || !(await c.isVisible())) break; await c.click().catch(() => {}); await wait(160); }
        for (const src of await p.$$eval('.sb img', is => is.filter(i => i.complete && i.naturalWidth > 0).map(i => i.getAttribute('src')))) imgs.add(src);
        if (lv === 1 && shots < 3 && guard % 5 === 2) { await p.screenshot({ path: path.join(OUT, `${lang}-${tag}-L2-${shots++}.png`) }); }
        const next = await p.$('[data-sb-next]:not([disabled])');
        if (!next || !(await next.isVisible())) break;
        const before = await p.$eval('[data-sb-status]', e => e.textContent).catch(() => '');
        await next.click().catch(() => {}); await wait(260);
        const after = await p.$eval('[data-sb-status]', e => e.textContent).catch(() => '');
        if (before === after && guard > 3) break;
      }
      const pics = [...imgs].filter(s => /stranger-safety--check-first/.test(s));
      if (pics.length < 8) problems.push(`${tag} L${lv + 1}: only ${pics.length} story pictures shown`);
    }
    // progress kept apart from the movie book
    const marks = await p.evaluate(() => JSON.parse(localStorage.getItem('safetylib_bookmarks_v1') || '{}'));
    const keys = Object.keys(marks);
    if (!keys.some(k => k.startsWith('stranger-safety--check-first:'))) problems.push(`${tag}: no bookmark under the new story key (${keys.join(',')})`);
    if (keys.some(k => k === 'stranger-safety:0')) problems.push(`${tag}: the movie book got a bookmark`);
    await p.goto(`${base}/storybook.html`, { waitUntil: 'load' }); await wait(600);
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log('missing files:', [...missing].filter(m => !/favicon/.test(m)).join(', ') || 'none');
  console.log('problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
  console.log('errors:', errors.length ? '\n  ' + errors.join('\n  ') : 'none');
});
