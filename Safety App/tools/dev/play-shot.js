// Plays into each game a few steps and screenshots mid-game. node tools/dev/play-shot.js [en|es]
const root = require('path').resolve(__dirname, '../..');
const { chromium } = require(root + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const out = path.resolve(__dirname, 'out/play'); fs.mkdirSync(out, { recursive: true });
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
  for (const pg of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'youth'); window.speechSynthesis && (window.speechSynthesis.speak = () => {}); }, lang);
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(`${pg}: ${e.message}`));
    await page.goto(`http://localhost:${port}/${pg}.html`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
    // step 1: click first launcher card / start button
    for (let step = 1; step <= 4; step++) {
      const clicked = await page.evaluate(() => {
        const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
        const main = document.querySelector('main') || document.body;
        const cands = [...main.querySelectorAll('button, a.hg-card, [role=button]')].filter(b => vis(b) && !b.disabled && !/back|all games|todos|break|descanso|sound|sonido|skip/i.test(b.textContent + ' ' + (b.getAttribute('aria-label')||'')) && !b.closest('header, nav, footer, .site-header'));
        const b = cands[0]; if (!b) return null; b.click(); return (b.textContent || '').trim().slice(0, 40);
      });
      await page.waitForTimeout(1600);
      await page.screenshot({ path: path.join(out, `${pg}-${step}.png`), fullPage: false });
      console.log(pg, step, clicked);
      if (!clicked) break;
    }
    await ctx.close();
  }
  console.log('errors:', errors.length ? errors : 'none'); await browser.close(); server.close();
});
