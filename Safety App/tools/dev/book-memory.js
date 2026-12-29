// How heavy is a picture book? Opens one story, turns every page, and reports time per page and memory of the tab.
// node tools/dev/book-memory.js [lesson] [story]
const root = require('path').resolve(__dirname, '../..'), { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const [lesson, story] = [process.argv[2] || 'fire-safety', process.argv[3] || 'fire-drill'];
const server = http.createServer((q, r) => { fs.readFile(path.join(root, decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': types[path.extname(q.url.split('?')[0])] || 'application/octet-stream' }); r.end(d); }); });
server.listen(0, async () => {
  const b = await chromium.launch({ channel: 'msedge' }), ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' }), p = await ctx.newPage();
  await p.addInitScript(() => { localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); });
  const s = await b.newBrowserCDPSession();
  const mem = async () => { const { processInfo } = await s.send('SystemInfo.getProcessInfo'); const ids = processInfo.filter(x => /renderer|GPU/i.test(x.type)); return ids.map(x => { try { const o = execSync(`tasklist /FI "PID eq ${x.id}" /FO CSV /NH`).toString(); return `${x.type} ${Math.round(+o.split('","')[4].replace(/[^0-9]/g, '') / 1024)}MB`; } catch (e) { return x.type + ' ?'; } }).join(', '); };
  await p.goto(`http://localhost:${server.address().port}/storybook.html?id=${lesson}&story=${story}&level=0`); await p.waitForTimeout(900);
  console.log('cover:', await mem());
  const t0 = Date.now(); let n = 0;
  while (n < 60) {
    for (let k = 0; k < 10; k++) { const c = await p.$('.sb-choices:not([data-done]) [data-choice]:not([disabled])'); if (!c || !(await c.isVisible())) break; await c.click().catch(() => {}); await p.waitForTimeout(160); }
    const nx = await p.$('[data-sb-next]:not([disabled])'); if (!nx || !(await nx.isVisible())) break;
    const t = Date.now(); await nx.click(); const c = Date.now() - t; await p.waitForTimeout(260); n++;
    if (n % 6 === 0) console.log(`page ${n}: click ${c} ms, ${Date.now() - t0} ms so far,`, await mem());
  }
  const i = await p.evaluate(() => ({ dom: document.querySelectorAll('*').length, imgs: document.images.length, loaded: [...document.images].filter(x => x.naturalWidth).length, anim: document.getAnimations().length }));
  console.log(`${n} pages in ${Date.now() - t0} ms`, JSON.stringify(i), await mem()); await b.close(); server.close();
});
