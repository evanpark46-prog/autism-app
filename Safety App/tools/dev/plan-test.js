// Learning plan: Today card, Start-here map order, Real life tab, review
// schedule. Simulates a learner over several days by editing storage.
// node tools/dev/plan-test.js
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/plan'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
const fails = [];
const check = (ok, msg) => { console.log((ok ? '  ok   ' : '  FAIL ') + msg); if (!ok) fails.push(msg); };
server.listen(0, async () => {
  const port = server.address().port, base = `http://localhost:${port}/`, browser = await chromium.launch(), errors = [];
  for (const [dev, w, h, lang] of [['desk', 1280, 900, 'en'], ['phone', 390, 844, 'es']]) {
    console.log(dev, lang);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { try { if (!sessionStorage.getItem('t')) { sessionStorage.setItem('t', 1); localStorage.clear(); localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', 'no'); } } catch (e) {} }, lang);
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${dev}: ${e.message}`));
    const today = async () => page.$$eval('.today-item', els => els.map(e => e.className.replace('today-item today-item--', '') + ':' + e.querySelector('.today-item__title').textContent));
    await page.goto(base + 'index.html'); await page.waitForTimeout(900);
    let items = await today();
    check(items.length === 1 && items[0].startsWith('start:'), 'first visit: one "Start here" item → ' + items);
    await page.$eval('[data-age-gate-pick="kids"], [data-age-gate-pick]', b => b.click()); await page.waitForTimeout(600);
    const first = await page.evaluate(() => planOrder(planCurrentBand())[0]);
    check(first === 'selfregulation-safety', 'path starts with Finding My Calm → ' + first);
    const map = await page.evaluate(() => ({ titles: [...document.querySelectorAll('.map-world__title')].map(x => x.textContent.trim()), flag: document.querySelector('.map-stop.is-next .map-stop__title') && document.querySelector('.map-stop.is-next .map-stop__title').textContent }));
    check(map.titles.length >= 4 && /1/.test(map.titles[0]), 'map grouped in steps → ' + map.titles.join(' | '));
    check(!!map.flag, 'map flag on next lesson → ' + map.flag);
    await page.screenshot({ path: `${out}/${dev}-1-start.png`, fullPage: false });
    // Day 1: do the story + one flashcard session of lesson 1
    await page.evaluate(id => {
      trackEvent(id, 'level_complete', { level: 0 });
      SayLadder.saveEntry(id + '|0|en|p1', { step: 2, streak: 0, tries: 4, last: Date.now(), mastered: false, cleanDays: [] });
      trackEvent(id, 'say_session_done', { level: 0 });
    }, first);
    await page.reload(); await page.waitForTimeout(800);
    items = await today();
    check(items.some(i => i.startsWith('real:')), 'after learning: real-life practice suggested → ' + items);
    check(!items.some(i => /^(new|start|keep):/.test(i)), 'no second new lesson the same day');
    const note = await page.$eval('.today-card', el => el.textContent);
    check(/tomorrow|mañana/i.test(note), 'says next lesson tomorrow');
    check(/✓/.test(note), 'done-today list shows the learned lesson');
    await page.screenshot({ path: `${out}/${dev}-2-learned.png`, fullPage: false });
    // Real life tab on the lesson page
    await page.goto(base + 'topic.html?id=' + first + '&mode=reallife'); await page.waitForTimeout(1400);
    const tabOk = await page.$eval('#tab-reallife', t => t.getAttribute('aria-selected') === 'true' && /Real|Vida/.test(t.textContent));
    check(tabOk, 'lesson opens on the Real life tab (?mode=reallife)');
    const statusBefore = await page.$eval('[data-plan-status]', el => el.textContent.trim());
    check(/Learned|Aprendida/.test(statusBefore), 'lesson status shows learned → ' + statusBefore);
    await page.screenshot({ path: `${out}/${dev}-3-reallife.png`, fullPage: true });
    await page.$eval('[data-panel="reallife"] [data-in-situ-result="independent"]', b => b.click()); await page.waitForTimeout(300);
    const saved = await page.$eval('[data-panel="reallife"]', el => !!el.querySelector('.in-situ-saved'));
    check(saved, 'real-life result saved in the Real life tab');
    // Day 2: pretend a day passed (move schedule back one day)
    await page.evaluate(id => { const p = readPlan(); p.topics[id].due -= 1; p.topics[id].last -= 1; p.done = { day: 0, items: {} }; writePlan(p); }, first);
    await page.goto(base + 'index.html'); await page.waitForTimeout(900);
    items = await today();
    check(items.some(i => i.startsWith('review:')), 'next day: review due → ' + items);
    check(items.some(i => i.startsWith('new:')), 'next day: one new lesson → ' + items);
    check(!items.some(i => i.startsWith('real:')), 'real-life done on their own → not suggested again');
    await page.screenshot({ path: `${out}/${dev}-4-day2.png`, fullPage: false });
    // review link opens flashcards
    const href = await page.$eval('.today-item--review .today-item__go', a => a.getAttribute('href'));
    check(/mode=flashcards/.test(href), 'review opens the flashcards → ' + href);
    await page.goto(base + href); await page.waitForTimeout(1400);
    check(await page.$eval('#tab-flashcards', t => t.getAttribute('aria-selected') === 'true'), 'flashcards tab active');
    // doing the review advances the schedule to +3 days
    await page.evaluate(id => trackEvent(id, 'say_session_done', { level: 0 }), first);
    const sched = await page.evaluate(id => { const p = readPlan(); return { n: p.topics[id].n, gap: p.topics[id].due - planDay() }; }, first);
    check(sched.n === 1 && sched.gap === 3, 'review done → next review in 3 days → ' + JSON.stringify(sched));
    // tour still walks fine with the new steps
    await page.goto(base + 'topic.html?id=stranger-safety&tour=adult'); await page.waitForTimeout(1600);
    const steps = await page.$$eval('.tour__dots span', d => d.length);
    const texts = [];
    for (let i = 0; i < steps; i++){ texts.push(await page.$eval('.tour__text', e => e.textContent)); await page.$eval('[data-tour-next]', b => b.click()); await page.waitForTimeout(150); }
    check(texts.some(t => /Real life|Vida real/.test(t)), 'lesson tour explains Real life');
    check(texts.some(t => /Hero Movie|Película/.test(t)), 'film lesson tour uses Hero Movie wording');
    await ctx.close();
  }
  console.log('errors', errors.length ? errors : 'none');
  console.log(fails.length ? fails.length + ' FAILED' : 'all checks passed');
  await browser.close(); server.close();
});
