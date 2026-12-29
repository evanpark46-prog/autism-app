// Hero Movie film player walkthrough (needs Microsoft Edge or Chrome for H.264).
// usage: node tools/dev/film-test.js [lesson-id] [en|es]  -> tools/dev/out/film-*.png
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const id = process.argv[2] || 'stranger-safety', lang = process.argv[3] || 'en';
const OUT = path.resolve(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  fs.stat(f, (err, st) => {
    if (err) { res.writeHead(404); return res.end(); }
    const type = types[path.extname(f)] || 'application/octet-stream';
    const range = req.headers.range;
    if (range) {
      const [a, b] = range.replace('bytes=', '').split('-');
      const start = +a, end = b ? +b : st.size - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      return fs.createReadStream(f, { start, end }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(f).pipe(res);
  });
});
const wait = ms => new Promise(r => setTimeout(r, ms));
server.listen(0, async () => {
  const port = server.address().port;
  let browser;
  for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel, args: ['--autoplay-policy=no-user-gesture-required'] }); break; } catch (e) { /* try next */ } }
  if (!browser) { console.log('no Edge/Chrome found'); process.exit(1); }
  const errors = [];
  for (const [tag, w, h] of [['desk', 1200, 900], ['phone', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(tag + ': ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/404|Failed to load/.test(m.text())) errors.push(tag + ' console: ' + m.text()); });
    await page.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); } catch (e) {} }, lang);
    await page.goto(`http://localhost:${port}/movie.html?id=${id}`, { waitUntil: 'load' });
    await wait(800);
    await page.$eval('[data-start]', el => el.click());
    await wait(2600);
    await page.screenshot({ path: `${OUT}/film-${id}-${lang}-${tag}-1-opener.png` });
    // Skip ahead: jump the playing clip to its end so the question comes up.
    await page.waitForFunction(() => { const v = document.querySelector('.film__v.is-on'); return v && v.readyState >= 2 && !document.querySelector('[data-open]:not([hidden])'); }, null, { timeout: 20000 });
    await page.evaluate(() => { const v = document.querySelector('.film__v.is-on'); v.currentTime = Math.max(0, v.duration - 0.6); });
    await page.waitForSelector('[data-ask]:not([hidden]) .film-choice', { timeout: 15000 });
    await wait(500);
    await page.screenshot({ path: `${OUT}/film-${id}-${lang}-${tag}-2-question.png` });
    // A wrong answer: consequence -> rescue -> tip -> question again.
    await page.$eval('[data-ask] .film-choice:not(.is-crossed)[data-i="1"]', el => el.click());
    for (let k = 0; k < 2; k++) {
      await wait(1500);
      await page.evaluate(() => { const v = document.querySelector('.film__v.is-on'); if (v && v.duration) v.currentTime = Math.max(0, v.duration - 0.4); });
    }
    await page.waitForSelector('.film-tip--bubble', { timeout: 20000 });
    await wait(400);
    await page.screenshot({ path: `${OUT}/film-${id}-${lang}-${tag}-3-tip.png` });
    await page.waitForSelector('[data-ask]:not([hidden]) .film-choice.is-crossed', { timeout: 30000 });
    // The right answer: refrain banner.
    const okIndex = await page.evaluate(i => FILM_EPISODES[i].questions[0].choices.findIndex(c => c.ok), id);
    await page.$eval(`[data-ask] .film-choice[data-i="${okIndex}"]`, el => el.click());
    const sang = await page.waitForSelector('[data-sing]:not([hidden])', { timeout: 6000 }).then(() => true, () => false);
    await wait(900);
    await page.screenshot({ path: `${OUT}/film-${id}-${lang}-${tag}-4-refrain.png` });
    console.log(tag, 'refrain shown:', sang, '| overflow:', await page.evaluate(() => document.documentElement.scrollWidth > innerWidth));
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors.join('\n') : 'none');
  await browser.close(); server.close();
});
