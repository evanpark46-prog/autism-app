// Guided tour walkthrough: welcome card, kid + grown-up tours on home, topic
// and parents pages, desk + phone, EN + ES. Checks the lit-up part is on
// screen and not hidden under the hero's card. Screenshots: out/tour/.
// [ONLY=phone-es] node tools/dev/tour-test.js [--all-shots]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/tour'); fs.mkdirSync(out, { recursive: true });
const allShots = process.argv.includes('--all-shots');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
async function walk(page, tag, problems){
  const n = await page.$$eval('.tour__dots span', d => d.length);
  for (let i = 0; i < n; i++){
    await page.waitForTimeout(500);
    // wait for any smooth scroll to settle (spot stops moving)
    for (let k = 0, last = ''; k < 12; k++){ const now = await page.$eval('[data-tour-spot]', s => s.getAttribute('style') + s.hidden); if (now === last) break; last = now; await page.waitForTimeout(250); }
    const info = await page.evaluate(() => {
      const spot = document.querySelector('[data-tour-spot]'), card = document.querySelector('[data-tour-card]');
      const c = card.getBoundingClientRect(), s = spot.hidden ? null : spot.getBoundingClientRect();
      const t = document.querySelector('.tour__text').textContent;
      let overlap = 0;
      if (s){ const w = Math.max(0, Math.min(s.right, c.right) - Math.max(s.left, c.left)), h = Math.max(0, Math.min(s.bottom, c.bottom) - Math.max(s.top, c.top)); overlap = (w * h) / Math.max(1, s.width * s.height); }
      return { text: t, spot: s && { top: Math.round(s.top), h: Math.round(s.height), w: Math.round(s.width) }, overlap: Math.round(overlap * 100), cardOff: c.top < 0 || c.bottom > innerHeight + 1 || c.left < 0 || c.right > innerWidth + 1, hs: document.documentElement.scrollWidth > innerWidth + 1 };
    });
    if (info.spot && (info.spot.h < 6 || info.spot.w < 6)) problems.push(`${tag} step ${i + 1}: lit area off screen`);
    if (info.overlap > 45) problems.push(`${tag} step ${i + 1}: card covers ${info.overlap}% of lit area`);
    if (info.cardOff) problems.push(`${tag} step ${i + 1}: card off screen`);
    if (allShots || i < 2 || i === n - 1) await page.screenshot({ path: `${out}/${tag}-${String(i + 1).padStart(2, '0')}.png` });
    console.log(`  ${tag} ${i + 1}/${n} ov${info.overlap}% ${info.text.slice(0, 70)}`);
    await page.$eval('[data-tour-next]', b => b.click());
  }
  const closed = await page.$eval('.tour', el => el.hidden);
  if (!closed) problems.push(tag + ': tour did not close after Done');
}
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [], problems = [];
  // the four device + language runs don't depend on each other, so they go side by side
  const runs = [['desk', 1280, 860, 'en'], ['desk', 1280, 860, 'es'], ['phone', 390, 844, 'en'], ['phone', 390, 844, 'es']].filter(r => !process.env.ONLY || process.env.ONLY === `${r[0]}-${r[3]}`);   // ONLY=phone-es for one
  await Promise.all(runs.map(async ([dev, w, h, lang]) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { try { if (!sessionStorage.getItem('t')) { sessionStorage.setItem('t', 1); localStorage.clear(); localStorage.setItem('safetylib_lang', l); } } catch (e) {} }, lang);
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${dev}-${lang}: ${e.message}`));
    const base = `http://localhost:${port}/`, tag = `${dev}-${lang}`;
    await page.goto(base + 'index.html'); await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/${tag}-home-welcome.png` });
    if (!(await page.$('[data-tour-welcome] [data-welcome="kid"]'))) problems.push(tag + ': no welcome card');
    await page.$eval('[data-welcome="kid"]', b => b.click());
    await walk(page, tag + '-home-kid', problems);
    if (await page.$('[data-tour-welcome]')) problems.push(tag + ': welcome card still shown after tour');
    // pick an age, then the grown-up guide from the Help button
    await page.$eval('[data-age-gate-pick]', b => b.click()); await page.waitForTimeout(500);
    await page.evaluate(() => window.scrollTo(0, 2500));
    await page.$eval('[data-tour-help]', b => b.click()); await page.waitForTimeout(300);
    await page.screenshot({ path: `${out}/${tag}-home-chooser.png` });
    await page.$eval('[data-tour-pick="adult"]', b => b.click());
    await walk(page, tag + '-home-adult', problems);
    await page.goto(base + 'topic.html?id=fire-safety&tour=kid'); await page.waitForTimeout(1600);
    await walk(page, tag + '-topic-kid', problems);
    await page.goto(base + 'topic.html?id=fire-safety&tour=adult'); await page.waitForTimeout(1600);
    await walk(page, tag + '-topic-adult', problems);
    await page.goto(base + 'parents.html'); await page.waitForTimeout(800);
    await page.screenshot({ path: `${out}/${tag}-parents-top.png`, fullPage: false });
    const jumps = await page.$$eval('[data-jump] a', a => a.map(x => x.textContent));
    if (jumps.length < 6) problems.push(tag + ': jump links ' + jumps.length);
    await page.goto(base + 'parents.html?tour=adult'); await page.waitForTimeout(1500);
    await walk(page, tag + '-parents-adult', problems);
    await page.goto(base + 'games.html?tour=kid'); await page.waitForTimeout(1500);
    await walk(page, tag + '-games-kid', problems);
    // keyboard: Esc closes, focus returns
    await page.goto(base + 'review.html'); await page.waitForTimeout(800);
    await page.focus('[data-tour-help]'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
    await page.keyboard.press('Escape');
    const ok = await page.evaluate(() => document.querySelector('.tour').hidden && document.activeElement && document.activeElement.hasAttribute('data-tour-help'));
    if (!ok) problems.push(tag + ': Esc/focus return failed');
    await ctx.close();
  }));
  console.log('problems', problems.length ? problems : 'none');
  console.log('errors', errors.length ? errors : 'none');
  await browser.close(); server.close();
});
