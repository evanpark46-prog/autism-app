// In-process static server + Playwright walkthrough of the Say It mode.
const root = (process.argv[2] || require('path').resolve(__dirname, '../..')), out = (process.argv[3] || require('path').resolve(__dirname, 'out'));
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
server.listen(0, async () => {
  const port = server.address().port;
  const browser = await chromium.launch();
  const errors = [];
  for (const [lang, w, h] of [['en', 1100, 1000], ['es', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(lang + ': ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load/.test(m.text())) errors.push(lang + ' console: ' + m.text()); });
    await page.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_calm_mode', 'on'); } catch (e) {} }, lang);
    await page.goto(`http://localhost:${port}/topic.html?id=stranger-safety`, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    await page.$eval('[data-mode="flashcards"]', el => el.click());
    await page.$eval('[data-flash-level="0"]', el => el.click());
    await page.waitForSelector('[data-say-start]');
    await page.screenshot({ path: `${out}/${lang}-1-intro.png`, fullPage: true });
    await page.$eval('[data-say-start]', el => el.click());
    await page.waitForSelector('[data-say-card]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${lang}-2-trial.png`, fullPage: true });
    // Play a session: echo/help at step 0, own otherwise; one 'notyet'.
    let n = 0, sawNotYet = false, steps = [];
    while (n < 60) {
      if (await page.$('[data-say-break]')) { await page.$eval('[data-say-next]', el => el.click()); }
      if (await page.$('.speak-summary')) break;
      const card = await page.$('[data-say-card]');
      if (!card) { const nx = await page.$('[data-say-next]'); if (nx) { await nx.evaluate(el => el.click()); continue; } break; }
      const own = await page.$('[data-say-result="own"]');
      const masked = await page.$$eval('[data-say-phrase] .say-word.is-hidden', els => els.length);
      steps.push(masked);
      if (n === 3 && !sawNotYet) { sawNotYet = true; await page.$eval('[data-say-result="notyet"]', el => el.click()); }
      else if (own) await own.evaluate(el => el.click()); else await page.$eval('[data-say-result="help"]', el => el.click());
      await page.waitForSelector('.say-feedback');
      if (n === 1) await page.screenshot({ path: `${out}/${lang}-3-feedback.png`, fullPage: true });
      await page.$eval('[data-say-next]', el => el.click());
      n++;
    }
    console.log(lang, 'trials', n, 'hidden-word counts per trial', steps.join(','));
    await page.waitForSelector('.say-table');
    await page.screenshot({ path: `${out}/${lang}-4-done.png`, fullPage: true });
    await page.$eval('[data-say-board]', el => el.click());
    await page.waitForSelector('.say-board');
    await page.screenshot({ path: `${out}/${lang}-5-board.png`, fullPage: true });
    // Time delay: wait without answering -> hero models, own button disappears
    await page.$eval('[data-say-board-back]', el => el.click());
    await page.$eval('[data-say-again]', el => el.click());
    await page.waitForSelector('[data-say-card]');
    const hadOwn = !!(await page.$('[data-say-result="own"]'));
    await page.waitForTimeout(16000);
    const revealed = await page.$eval('[data-say-phrase]', el => el.classList.contains('is-revealed'));
    const ownAfter = !!(await page.$('[data-say-result="own"]'));
    console.log(lang, 'time-delay: own before', hadOwn, '| revealed after wait', revealed, '| own after', ownAfter);
    // Flip mode shows say label + act
    await page.$eval('[data-flash-mode="alone"]', el => el.click());
    await page.$eval('[data-flashcard]', el => el.click());
    await page.screenshot({ path: `${out}/${lang}-6-flip.png`, fullPage: true });
    const store = await page.evaluate(() => localStorage.getItem('safetylib_say_ladder_v1'));
    console.log(lang, 'stored phrases', Object.keys(JSON.parse(store)).length);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    console.log(lang, 'horizontal overflow', overflow);
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors : 'none');
  await browser.close(); server.close();
});
