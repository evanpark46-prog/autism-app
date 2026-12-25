// Hero Learn: picker + a full play-through of one lesson, desk + phone.
// node tools/dev/learn-shot.js [en|es] [lessonId] [level]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const AXE = [path.join(root, 'node_modules/axe-core/axe.min.js'), path.join(root, '../conversat-learning-planets-nextjs/app/node_modules/axe-core/axe.min.js')].find(f => fs.existsSync(f));
const axeSrc = AXE ? fs.readFileSync(AXE, 'utf8') : '';
const out = path.resolve(__dirname, 'out/learn'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const lang = process.argv[2] || 'en', lesson = process.argv[3] || 'fire-safety', level = process.argv[4] || '1';
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [];
  for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'youth'); }, lang);
    const page = await ctx.newPage(); const _c = page.click.bind(page); page.click = (sel) => _c(sel, { timeout: 4000 }).catch(() => page.$eval(sel, b => b.click())); page.on('pageerror', e => errors.push(`${tag}: ${e.message}`)); page.on('console', m => { if (m.type() === 'error') errors.push(`${tag} console: ${m.text()}`); });
    const hs = async n => { if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) errors.push(`${tag} ${n}: H-SCROLL`); };
    const shot = async n => { await page.waitForTimeout(700); await hs(n); await page.screenshot({ path: path.join(out, `${lang}-${tag}-${n}.png`), fullPage: n === 'picker' });
      if (axeSrc && tag === 'desk') { await page.addScriptTag({ content: axeSrc }); const v = await page.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map(x => x.id + ' x' + x.nodes.length)); if (v.length) errors.push(`axe ${n}: ${v.join(', ')}`); } };
    await page.goto(`http://localhost:${port}/learn.html`, { waitUntil: 'load' }); await page.waitForTimeout(1200); await shot('picker');
    await page.goto(`http://localhost:${port}/learn.html?id=${lesson}&level=${level}`, { waitUntil: 'load' }); await page.waitForTimeout(1200); await shot('intro');
    await page.click('[data-ln-go]');
    const seen = {}; let wrongOnce = false, steps = 0, rounds = 0;
    while (steps++ < 200) {
      const kind = await page.evaluate(() => document.querySelector('[data-ln-ok]') ? 'meet' : document.querySelector('[data-ln-choice]:not(:disabled)') ? 'pick' : document.querySelector('[data-ln-flip]') ? 'recall' : document.querySelector('[data-ln-go]') ? 'round' : document.querySelector('[data-ln-again]') ? 'all' : 'none');
      if (!seen[kind]) { seen[kind] = 1; await shot(kind); }
      if (kind === 'meet') await page.click('[data-ln-ok]');
      else if (kind === 'pick') {
        const right = await page.evaluate(() => { const bs = [...document.querySelectorAll('[data-ln-choice]')]; return bs.length; });
        if (!wrongOnce) { // tap a wrong answer once, to see the miss screen
          await page.evaluate(() => { const front = document.querySelector('.ln-card__front').textContent; window.__f = front; });
          const idx = await page.evaluate(() => { const card = lnState.cards.find(c => c.front === window.__f); return [...document.querySelectorAll('[data-ln-choice]')].findIndex(b => b.textContent !== card.back); });
          await page.click(`[data-ln-choice]:nth-child(${idx + 1})`); wrongOnce = true; await shot('pick-miss');
        } else {
          const idx = await page.evaluate(() => { const f = document.querySelector('.ln-card__front').textContent; const card = lnState.cards.find(c => c.front === f); return [...document.querySelectorAll('[data-ln-choice]')].findIndex(b => b.textContent === card.back); });
          await page.click(`[data-ln-choice]:nth-child(${idx + 1})`); if (!seen['pick-right']) { seen['pick-right'] = 1; await shot('pick-right'); }
        }
        void right; await page.click('[data-ln-next]');
      }
      else if (kind === 'recall') { await page.click('[data-ln-flip]'); if (!seen.flipped) { seen.flipped = 1; await shot('flipped'); } await page.click('[data-ln-knew]'); }
      else if (kind === 'round') { rounds++; await page.click('[data-ln-go]'); }
      else break;
      await page.waitForTimeout(80);
    }
    const final = await page.evaluate(() => ({ title: (document.querySelector('.ln-intro__title') || {}).textContent, store: localStorage.getItem('safetylib_learn_v1') }));
    console.log(tag, 'steps', steps, 'rounds', rounds, 'end:', final.title, 'mastered', (final.store.match(/:3/g) || []).length);
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors : 'none'); await browser.close(); server.close();
});
