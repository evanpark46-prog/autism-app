// Lesson-page stories (topic.html "Story" tab): play every level to the end, always picking the first
// choice (so wrong answers + "try again" are exercised too), and count the questions asked.
// usage: LESSONS=fire-safety node tools/dev/lesson-story-test.js [en|es]   (default: all 31 lessons)
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm');
const lang = process.argv[2] || 'en';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt' };
const missing = new Set();
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { missing.add(p); res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const wait = ms => new Promise(r => setTimeout(r, ms));
const tap = el => el.evaluate(e => e.click()).catch(() => {});   // direct click: no 30 s wait for animations to settle
function choiceSteps(id) {   // how many steps with choices each level has, from the built content file
  const ctx = { TOPIC_CONTENT: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', id + '.js'), 'utf8'), ctx);
  return ctx.TOPIC_CONTENT[id][lang].story.levels.map(L => L.steps.filter(s => s.choices && s.choices.length).length);
}
server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`;
  let browser; for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel }); break; } catch (e) { /* next */ } }
  const errors = [], problems = [], report = [];
  const ids = process.env.LESSONS ? process.env.LESSONS.split(',') : fs.readdirSync(path.join(ROOT, 'content')).filter(f => /-safety\.js$/.test(f)).map(f => f.replace(/\.js$/, ''));
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); } catch (e) { /* */ } }, lang);
  for (const id of ids) {
    // lessons with a Hero Movie show the film on the Story tab instead (their story becomes the Hero Stories book)
    if (fs.existsSync(path.join(ROOT, 'video', id))) { report.push(`${id}: has a film, story is in the book (skipped)`); continue; }
    const want = choiceSteps(id);
    for (let lv = 0; lv < want.length; lv++) {
      await p.goto(`${base}/topic.html?id=${id}&mode=story`, { waitUntil: 'load' }); await wait(700);
      const lvBtn = (await p.$$('[data-level]'))[lv]; if (lvBtn) { await tap(lvBtn); await wait(300); }
      // try the choices of each question in order: wrong ones play their "what happens next" chain and a retry,
      // until the right one moves the story on
      const seen = new Map(); let guard = 0, idle = 0;
      const visible = async sel => { for (const e of await p.$$(`.mode-panel.active ${sel}`)) if (await e.isVisible()) return e; return null; };
      while (guard++ < 300) {
        const btn = (await visible('[data-chain-next]')) || (await visible('[data-story-retry]')) || (await visible('[data-dialogue-retry]'));
        if (btn) { await tap(btn); await wait(150); idle = 0; continue; }
        const vis = []; for (const c of await p.$$('.mode-panel.active [data-choice]:not([disabled])')) if (await c.isVisible()) vis.push(c);
        if (vis.length) {
          const key = await p.evaluate(els => els.map(e => e.textContent.trim()).join('|'), vis);
          const n = seen.get(key) || 0; seen.set(key, n + 1);
          await tap(vis[Math.min(n, vis.length - 1)]); await wait(150); idle = 0;
          continue;
        }
        const adv = await visible('[data-dialogue-advance]');   // talk bubble with ▼: tap it for the next line
        if (adv) { await tap((await visible('[data-dialogue-box]'))); await wait(150); idle = 0; continue; }
        const next = (await visible('[data-story-next]:not([disabled])')) || (await visible('[data-dialogue-go-next]'));
        if (next) { await tap(next); await wait(150); idle = 0; continue; }
        if (idle++ < 8) { await wait(500); continue; }   // the feedback types itself out before Next appears
        if (process.env.DBG) console.log('STOP', guard, await p.$$eval('.mode-panel.active button', es => es.filter(e => e.offsetParent).map(e => [...e.attributes].map(a => a.name).filter(n => n.startsWith('data-')).join(',') + ':' + e.textContent.trim().slice(0, 30) + (e.disabled ? '(dis)' : '')).join(' | ')));
        break;
      }
      report.push(`${id} L${lv}: ${seen.size} choice sets seen (source has ${want[lv]})`); console.error('  done', id, 'L' + lv);
      if (seen.size < want[lv]) problems.push(`${id} L${lv}: saw ${seen.size} of ${want[lv]} questions`);
    }
  }
  await browser.close(); server.close();
  console.log(report.join('\n'));
  console.log('missing files:', [...missing].filter(m => !/favicon|\.mp3$/.test(m)).join(', ') || 'none');
  console.log('problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
  console.log('errors:', errors.length ? '\n  ' + errors.join('\n  ') : 'none');
});
