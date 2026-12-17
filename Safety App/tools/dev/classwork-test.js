// Class practice round trip: teacher makes a link -> student opens it -> Home card -> report -> teacher reads it.
// usage: node tools/dev/classwork-test.js [en|es]  -> tools/dev/out/classwork/*.png
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en', OUT = path.resolve(__dirname, 'out/classwork');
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
  const errors = [], problems = [];
  for (const [tag, w, h] of [['desk', 1280, 900], ['phone', 390, 844]]) {
    // teacher
    const tctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const tp = await tctx.newPage();
    tp.on('pageerror', e => errors.push(tag + ' teacher: ' + e.message));
    await tp.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); } catch (e) { /* */ } }, lang);
    await tp.goto(`http://localhost:${port}/teacher.html`, { waitUntil: 'load' }); await wait(600);
    for (const id of ['fire-safety', 'street-safety', 'lost-safety']) await tp.check(`input[name=lesson][value="${id}"]`);
    await tp.check('input[name=band][value="youth"]');
    await tp.fill('input[name=from]', 'Ms. Lee'); await tp.fill('input[name=msg]', 'Practice 10 minutes a day!');
    await tp.click('[data-cw-form] button[type=submit]'); await wait(300);
    const link = await tp.$eval('.cw-linkbox', el => el.value);
    if (!/index\.html\?assign=/.test(link)) problems.push(tag + ': no link');
    await tp.$eval('[data-cw-out]', el => el.scrollIntoView());
    await tp.screenshot({ path: `${OUT}/${tag}-1-teacher-link.png` });
    // student
    const sctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const sp = await sctx.newPage();
    sp.on('pageerror', e => errors.push(tag + ' student: ' + e.message));
    await sp.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); } catch (e) { /* */ } }, lang);
    await sp.goto(link.replace(/^https?:\/\/[^/]+/, `http://localhost:${port}`), { waitUntil: 'load' }); await wait(900);
    const items = await sp.$$eval('.cw-item', els => els.length);
    if (items !== 3) problems.push(`${tag}: home card shows ${items} lessons`);
    if (/assign=/.test(sp.url())) problems.push(tag + ': assign param left in the URL');
    const band = await sp.evaluate(() => localStorage.getItem('safetylib_ageband'));
    if (band !== 'youth') problems.push(tag + ': age band not set from the link (' + band + ')');
    await sp.screenshot({ path: `${OUT}/${tag}-2-student-home.png` });
    await sp.click('[data-cw-show]'); await wait(400);
    await sp.screenshot({ path: `${OUT}/${tag}-3-report.png` });
    const rep = await sp.evaluate(() => cwBase() + 'teacher.html?report=' + cwEnc(cwReport()));
    // teacher reads it
    await tp.goto(rep.replace(/^https?:\/\/[^/]+/, `http://localhost:${port}`), { waitUntil: 'load' }); await wait(700);
    const rows = await tp.$$eval('[data-cw-incoming] .cw-table tbody tr', els => els.length);
    if (rows !== 3) problems.push(`${tag}: teacher report shows ${rows} rows`);
    await tp.screenshot({ path: `${OUT}/${tag}-4-teacher-report.png` });
    const over = await tp.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (over) problems.push(tag + ': teacher page scrolls sideways');
    await tctx.close(); await sctx.close();
  }
  console.log('problems:', problems.length ? problems.join('\n') : 'none');
  console.log('errors:', errors.length ? errors.join('\n') : 'none');
  await browser.close(); server.close();
});
