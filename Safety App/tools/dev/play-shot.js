// Plays into each game a few steps and screenshots mid-game. node tools/dev/play-shot.js [en|es]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, process.env.OUT || 'out/play'); fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const lang = process.argv[2] || 'en';
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
const PAGES = (process.env.PAGES || 'hero-route,spot-danger,help-call,freeze,sign-match,who-helps,go-bag,sort-it-out,say-it,vocab-quiz,hero-rush,boss-battle').split(',');
const W = +(process.env.W || 1280), H = +(process.env.H || 900);
server.listen(0, async () => {
  const port = server.address().port, browser = await chromium.launch(), errors = [];
  const playOne = async pg => {
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'youth'); window.speechSynthesis && (window.speechSynthesis.speak = () => {}); }, lang);
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(`${pg}: ${e.message}`));
    await page.goto(`http://localhost:${port}/${pg}.html`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
    // step 1: click first launcher card / start button
    for (let step = 1; step <= +(process.env.STEPS || 4); step++) {
      const clicked = await page.evaluate(() => {
        const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
        const main = document.querySelector('main') || document.body;
        const skip = /back|volver|all games|todos|break|descanso|sound|sonido|skip|read to me|stop reading|léeme|leer|👀 watch|hint|pista|🔊/i;
        const cands = [...main.querySelectorAll('button, a.hg-card, [role=button]')].filter(b => vis(b) && !b.disabled && !skip.test(b.textContent + ' ' + (b.getAttribute('aria-label') || '')) && !b.closest('header, nav, footer, .site-header'));
        // Next first, then the glowing answer / next phone key, then a picture not tapped yet, then the first button
        const b = cands.find(x => x.matches('[data-hg-next], [data-hg-play], .is-ready')) || cands.find(x => x.matches('.is-glow, .is-next')) || cands.find(x => x.matches('.hg-item:not(.is-danger):not(.is-safe):not(.is-meh)')) || cands[0];
        if (!b) return null; b.click(); return (b.getAttribute('aria-label') || b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
      });
      await page.waitForTimeout(700);
      await page.evaluate(() => Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 3000); }))));
      for (const src of await page.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth && i.getAttribute('src') && i.loading !== 'lazy').map(i => i.src))) errors.push(`${pg}: picture did not load ${src}`);
      const lap = await page.evaluate(() => {   // floating buttons must not cover each other
        const f = [...document.querySelectorAll('button, a')].filter(e => getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().width).map(e => [e.textContent.trim().slice(0, 24), e.getBoundingClientRect()]);
        for (let i = 0; i < f.length; i++) for (let j = i + 1; j < f.length; j++) { const a = f[i][1], b = f[j][1]; if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) return f[i][0] + ' / ' + f[j][0]; }
        return document.documentElement.scrollWidth > innerWidth + 1 ? 'page scrolls sideways' : '';
      });
      if (lap) errors.push(`${pg} step ${step}: overlap ${lap}`);
      await page.screenshot({ path: path.join(out, `${pg}-${step}.png`), fullPage: false });
      console.log(pg, step, clicked);
      if (!clicked) break;
    }
    await ctx.close();
  };
  // a few games at a time (JOBS=1 to go one by one)
  const queue = [...PAGES];
  await Promise.all(Array.from({ length: Math.min(+(process.env.JOBS || 4), queue.length) }, async () => { while (queue.length) await playOne(queue.shift()); }));
  console.log('errors:', errors.length ? errors : 'none'); await browser.close(); server.close();
});
