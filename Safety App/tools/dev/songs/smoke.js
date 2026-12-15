const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require(require('path').resolve(__dirname, '../../..') + '/node_modules/playwright');
const ROOT = require('path').resolve(__dirname, '../../..');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(ROOT, p); fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); res.end(d); }); });
(async () => {
  await new Promise(r => srv.listen(0, r)); const base = `http://localhost:${srv.address().port}`;
  const b = await chromium.launch(); const errs = [];
  for (const pg of ['index.html', 'games.html', 'topic.html?id=stranger-safety', 'topic.html?id=fire-safety', 'movie.html?id=stranger-safety', 'storybook.html', 'songs.html', 'songs.html?id=stranger-safety', 'songs.html?id=nope']) {
    const ctx = await b.newContext({ serviceWorkers: 'block' }); const page = await ctx.newPage();
    page.on('pageerror', e => errs.push(`${pg}: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error' && !/favicon|fonts\.g/.test(m.text())) errs.push(`${pg} console: ${m.text()}`); });
    await page.goto(`${base}/${pg}`); await page.waitForTimeout(2200);
    if (pg === 'games.html') console.log('games card:', await page.evaluate(() => !!document.querySelector('a[href="songs.html"] h3')));
    if (pg === 'topic.html?id=fire-safety') console.log('fire pill (should be none):', await page.evaluate(() => !!document.querySelector('.topic-song-link')));
    if (pg === 'songs.html?id=nope') console.log('bad id -> jukebox:', await page.evaluate(() => !!document.querySelector('[data-song-pick]')));
    await ctx.close();
  }
  await b.close(); srv.close(); console.log('ERRORS:', errs.length ? errs.join('\n') : 'none');
})();
