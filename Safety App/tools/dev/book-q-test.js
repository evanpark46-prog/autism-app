// Lesson picture books (Hero Stories "lesson story"): read each level to the end, answering every question,
// and check that the hand-written questions all show up, with no unfilled {page:N} hints.
// usage: LESSONS=fire-safety,lost-safety node tools/dev/book-q-test.js [en|es]   (default: every lesson with content/book-q)
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm');
const lang = process.argv[2] || 'en';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const missing = new Set();
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { missing.add(p); res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const wait = ms => new Promise(r => setTimeout(r, ms));
// how many questions each level should show (inline + recap), straight from the source files
function expected(id) {
  const ctx = { BOOK_QUESTIONS: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content/book-q', id + '.js'), 'utf8'), ctx);
  return ctx.BOOK_QUESTIONS[id].levels.map(L => ({ inline: (L.questions || []).length, recap: (L.recap || []).length }));
}
server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`;
  let browser; for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel }); break; } catch (e) { /* next */ } }
  const errors = [], problems = [], report = [];
  const ids = process.env.LESSONS ? process.env.LESSONS.split(',') : fs.readdirSync(path.join(ROOT, 'content/book-q')).map(f => f.replace(/\.js$/, ''));
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); } catch (e) { /* */ } }, lang);
  for (const id of ids) {
    const want = expected(id);
    for (let lv = 0; lv < want.length; lv++) {
      await p.goto(`${base}/storybook.html?id=${id}&level=${lv}`, { waitUntil: 'load' }); await wait(800);
      await p.evaluate(() => { try { localStorage.removeItem('safetylib_bookmarks_v1'); } catch (e) { /* */ } });
      const fresh = await p.$('.sb-resume [data-sb-restart], .sb-resume button:last-child'); if (fresh) { await fresh.click(); await wait(300); }
      const asked = new Set(); let guard = 0;
      while (guard++ < 120) {
        for (const t of await p.$$eval('.sb-q__ask', es => es.filter(e => e.offsetParent).map(e => e.textContent.trim()))) asked.add(t);
        const txt = await p.$eval('.sb', e => e.innerText).catch(() => '');
        if (/\{page:/.test(txt)) problems.push(`${id} L${lv}: unfilled {page:} hint`);
        for (let k = 0; k < 10; k++) { const c = await p.$('.sb-choices:not([data-done]) [data-choice]:not([disabled])'); if (!c || !(await c.isVisible())) break; await c.click().catch(() => {}); await wait(150); }
        for (const t of await p.$$eval('.sb-q__ask', es => es.filter(e => e.offsetParent).map(e => e.textContent.trim()))) asked.add(t);
        const bq = await p.$('[data-bq-next]');   // the end-of-book check has its own Next button
        if (bq && (await bq.isVisible())) { await bq.click().catch(() => {}); await wait(200); continue; }
        const next = await p.$('[data-sb-next]:not([disabled])');
        if (!next || !(await next.isVisible())) break;
        const before = await p.$eval('[data-sb-status]', e => e.textContent).catch(() => '');
        await next.click().catch(() => {}); await wait(220);
        const after = await p.$eval('[data-sb-status]', e => e.textContent).catch(() => '');
        if (before === after && guard > 3) break;
      }
      // "How do you know?" follow-ups add extra asks, so count at least inline + recap
      const need = want[lv].inline + want[lv].recap;
      report.push(`${id} L${lv}: ${asked.size} asked (want ≥${need})` + (process.env.SHOW ? "\n    " + [...asked].join("\n    ") : ""));
      if (asked.size < need) problems.push(`${id} L${lv}: only ${asked.size} questions shown, want ${need}`);
    }
  }
  await browser.close(); server.close();
  console.log(report.join('\n'));
  console.log('missing files:', [...missing].filter(m => !/favicon|\.mp3$/.test(m)).join(', ') || 'none');
  console.log('problems:', problems.length ? '\n  ' + [...new Set(problems)].join('\n  ') : 'none');
  console.log('errors:', errors.length ? '\n  ' + errors.join('\n  ') : 'none');
});
