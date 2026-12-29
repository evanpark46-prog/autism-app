// Keyboard-only pass: Tab through each main page and check that every focused element has a VISIBLE focus
// indicator (outline or box-shadow), is on screen after scrolling, and that Tab never gets stuck.
// usage: node tools/dev/keyboard-test.js [en|es]
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.vtt': 'text/vtt' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const PAGES = process.env.PAGES ? process.env.PAGES.split(',') : ['index.html', 'topic.html?id=stranger-safety', 'storybook.html', 'storybook.html?id=stranger-safety&story=check-first&level=0', 'games.html', 'songs.html', 'movie.html', 'teacher.html', 'parents.html', 'standards.html', 'privacy.html', 'review.html', 'words.html', 'about.html', 'badges.html', 'certificate.html', 'go-bag.html', 'worksheet.html', 'boss-battle.html', 'freeze.html', 'help-call.html', 'hero-route.html', 'hero-rush.html', 'say-it.html', 'sign-match.html', 'sort-it-out.html', 'spot-danger.html', 'villain.html', 'vocab-quiz.html', 'who-helps.html', 'learn.html', 'learn.html?id=fire-safety&level=1'];
const TABS = 60;
server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  const report = [], errors = [];
  const testPage = async pg => {
    // own context per page: keyboard focus stays separate while pages run side by side
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); } catch (e) { /* */ } }, lang);
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(pg + ': ' + e.message));
    await p.goto(base + pg, { waitUntil: 'load' }); await p.waitForTimeout(700);
    const seen = new Map(); let stuck = 0, last = '', invisible = [], offscreen = [];
    for (let i = 0; i < TABS; i++) {
      await p.keyboard.press('Tab'); await p.waitForTimeout(40);
      const info = await p.evaluate(() => {
        const el = document.activeElement; if (!el || el === document.body) return null;
        const cs = getComputedStyle(el), r = el.getBoundingClientRect();
        const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 1;
        const shadow = cs.boxShadow && cs.boxShadow !== 'none';
        // some components draw focus on a wrapper (:focus-within) - accept a visible change on the parent too
        const pcs = el.parentElement ? getComputedStyle(el.parentElement) : null;
        const parentRing = pcs && ((pcs.outlineStyle !== 'none' && parseFloat(pcs.outlineWidth) >= 1) || (pcs.boxShadow && pcs.boxShadow !== 'none' && el.parentElement.matches(':focus-within')));
        const label = (el.getAttribute('aria-label') || el.textContent || el.value || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
        return { key: el.tagName + '|' + label + '|' + Math.round(r.top + scrollY), label: el.tagName.toLowerCase() + ' "' + label + '"', ring: outline || shadow || parentRing,
          on: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth, w: r.width, h: r.height };
      });
      if (!info) continue;
      if (info.key === last) stuck++; else stuck = 0;
      last = info.key;
      if (stuck >= 3) { report.push(`${pg}: focus STUCK on ${info.label}`); break; }
      if (seen.has(info.key)) continue; seen.set(info.key, 1);
      if (!info.ring && info.w > 0) invisible.push(info.label);
      if (!info.on && info.w > 0 && info.h > 0) offscreen.push(info.label);
    }
    report.push(`${pg}: ${seen.size} stops${invisible.length ? `, NO VISIBLE FOCUS on ${invisible.length}: ${invisible.slice(0, 6).join('; ')}` : ''}${offscreen.length ? `, OFF-SCREEN ${offscreen.length}: ${offscreen.slice(0, 4).join('; ')}` : ''}`);
    await ctx.close();
  };
  const queue = [...PAGES];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await testPage(queue.shift()); }));
  await browser.close(); server.close();
  console.log(report.join('\n'));
  console.log('errors:', errors.length ? errors.join('\n  ') : 'none');
});
