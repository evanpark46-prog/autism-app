// Automated accessibility check (axe-core, WCAG 2.0/2.1 A + AA rules) on every main page, desktop and phone.
// usage: node tools/dev/axe-audit.js [en|es]    (PAGES=a.html,b.html to limit; AXE=path/to/axe.min.js to override)
// Writes tools/dev/out/axe/<lang>.json and prints a summary grouped by rule.
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en';
const AXE = process.env.AXE || [path.join(ROOT, 'node_modules/axe-core/axe.min.js'), path.join(ROOT, '../conversat-learning-planets-nextjs/app/node_modules/axe-core/axe.min.js')].find(f => fs.existsSync(f));
if (!AXE) { console.error('axe-core not found; set AXE=path/to/axe.min.js'); process.exit(1); }
const axeSrc = fs.readFileSync(AXE, 'utf8');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.vtt': 'text/vtt', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const PAGES = process.env.PAGES ? process.env.PAGES.split(',') : ['index.html', 'topic.html?id=stranger-safety', 'storybook.html', 'storybook.html?id=stranger-safety&story=check-first&level=0', 'games.html', 'songs.html', 'movie.html', 'teacher.html', 'parents.html', 'standards.html', 'privacy.html', 'review.html', 'words.html', 'about.html', 'badges.html', 'certificate.html', 'go-bag.html', 'worksheet.html', 'boss-battle.html', 'freeze.html', 'help-call.html', 'hero-route.html', 'hero-rush.html', 'say-it.html', 'sign-match.html', 'sort-it-out.html', 'spot-danger.html', 'villain.html', 'vocab-quiz.html', 'who-helps.html', 'learn.html', 'learn.html?id=fire-safety&level=1'];
const VIEWS = { desk: { width: 1280, height: 900 }, phone: { width: 390, height: 844 } };
server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  const all = [], errors = [];
  const ctxs = {};
  for (const [vname, viewport] of Object.entries(VIEWS)) {
    ctxs[vname] = await browser.newContext({ viewport, serviceWorkers: 'block', reducedMotion: 'reduce' });
    await ctxs[vname].addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); } catch (e) { /* */ } }, lang);
  }
  // every page is checked by itself, so a few go side by side (JOBS=n)
  const queue = Object.keys(VIEWS).flatMap(v => PAGES.map(pg => [v, pg])); let checked = 0;
  await Promise.all(Array.from({ length: +(process.env.JOBS || 3) }, async () => {
    while (queue.length) {
      const [vname, pg] = queue.shift();
      const p = await ctxs[vname].newPage();
      p.on('pageerror', e => errors.push(vname + ' ' + pg + ': ' + e.message));
      try {
        await p.goto(base + pg, { waitUntil: 'load' }); await p.waitForTimeout(900);
        await p.addScriptTag({ content: axeSrc });
        const r = await p.evaluate(async () => {
          const res = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }, resultTypes: ['violations'] });
          return res.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => ({ target: n.target.join(' '), html: n.html.slice(0, 160), why: (n.failureSummary || '').split('\n').slice(1, 3).join(' ').slice(0, 200) })) }));
        });
        for (const v of r) all.push(Object.assign({ page: pg, view: vname }, v));
      } catch (e) { errors.push(vname + ' ' + pg + ': ' + e.message.split('\n')[0]); }
      await p.close(); checked++;
    }
  }));
  console.log(`${checked} page-views checked`);
  await browser.close(); server.close();
  const out = path.join(__dirname, 'out/axe'); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, lang + '.json'), JSON.stringify(all, null, 1));
  const byRule = {};
  for (const v of all) { const k = v.id; (byRule[k] = byRule[k] || { impact: v.impact, help: v.help, pages: new Set(), nodes: 0, ex: v.nodes[0] }); byRule[k].pages.add(v.page + '@' + v.view); byRule[k].nodes += v.nodes.length; }
  const order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  for (const [k, v] of Object.entries(byRule).sort((a, b) => (order[a[1].impact] - order[b[1].impact]) || b[1].nodes - a[1].nodes)) {
    console.log(`${v.impact.padEnd(8)} ${k.padEnd(28)} ${String(v.nodes).padStart(4)} nodes on ${v.pages.size} page-views — ${v.help}`);
    console.log(`         e.g. ${[...v.pages].slice(0, 4).join(', ')} | ${v.ex.target} | ${v.ex.html.replace(/\s+/g, ' ').slice(0, 110)}`);
  }
  console.log('rules failing:', Object.keys(byRule).length || 'none');
  console.log('errors:', errors.length ? errors.join(' | ') : 'none');
});
