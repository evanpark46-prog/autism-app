// Read-aloud check: clicks the speak buttons on a few lessons + a picture book and
// confirms the recorded clips load (not the device voice); also logs any sentence that fell back to the device voice. node tools/dev/voice-test.js [en|es]
// VOICE_HOST=https://evanpark46-prog.github.io/safety-voice/ to test the live clip site.
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const lang = process.argv[2] || 'en', host = process.env.VOICE_HOST;
const PAGES = ['storybook.html?id=fire-safety&level=1', 'storybook.html?id=stranger-safety&level=0', 'storybook.html?id=water-safety&level=2', 'storybook.html?id=dating-safety&story=no-thanks&level=0'];
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const problems = [];
  const testPage = async (pg, slow) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    await ctx.addInitScript(([l, h]) => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'youth'); if (h) window.VOICE_HOST = h; }, [lang, host]);
    const page = await ctx.newPage(), clips = [];
    page.on('pageerror', e => problems.push(`${pg}: ${e.message}`));
    page.on('console', m => { if (m.text().startsWith('DEVICE: ')) problems.push(`${pg}: device voice for "${m.text().slice(8, 90)}"`); });
    page.on('response', r => { if (/\/(en|es)\/[0-9a-z]+\.mp3$/.test(r.url())) clips.push(r.status()); if (/index\.json$/.test(r.url()) && r.status() !== 200) problems.push(`${pg}: index ${r.status()}`); });
    // slow = the list of recordings takes 1.5 s and the button is pressed right away (first tap on slow wifi)
    if (slow) await page.route(/\/(en|es)\/index\.json$/, async r => { await new Promise(d => setTimeout(d, 1500)); await r.continue(); });
    await page.goto(`http://localhost:${port}/${pg}`, { waitUntil: 'load' }); await page.waitForTimeout(slow ? 300 : 1800);
    await page.evaluate(() => { speechSynthesis.speak = u => console.warn('DEVICE: ' + u.text); });
    // read the cover, turn the page, read the first story page
    const n = await page.$$eval('[data-sb-speak]', els => { if (els[0]) els[0].click(); return els.length; });
    await page.waitForTimeout(3000);
    await page.evaluate(() => { const b = document.querySelector('[data-sb-next]'); if (b) b.click(); });
    await page.waitForTimeout(1200);
    await page.evaluate(() => { const b = document.querySelector('[data-sb-speak]'); if (b) b.click(); });
    await page.waitForTimeout(4000);
    const ok = clips.filter(s => s === 200 || s === 206).length, bad = clips.length - ok;
    console.log(`${lang} ${slow ? '(slow list) ' : ''}${pg}: ${n} speak buttons, ${ok} clips loaded${bad ? `, ${bad} FAILED` : ''}`);
    if (!n) problems.push(`${pg}: no speak button`); else if (!ok) problems.push(`${pg}: no recorded clip played`);
    if (bad) problems.push(`${pg}: ${bad} clip requests failed`);
    await ctx.close();
  };
  const queue = [...PAGES.map(p => [p]), [PAGES[1], true]];
  await Promise.all([0, 1].map(async () => { while (queue.length) await testPage(...queue.shift()); }));
  console.log('problems:', problems.length ? problems : 'none'); await browser.close(); server.close();
});
