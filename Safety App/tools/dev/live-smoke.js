// Opens the PUBLIC site like a first-time visitor (phone and desktop) and checks key pages load with no errors,
// no missing files, and that the recorded voice and a movie clip really play. node tools/dev/live-smoke.js
const root = require('path').resolve(__dirname, '../..'), { chromium } = require(root + '/node_modules/playwright');
const BASE = process.env.BASE || 'https://evanpark46-prog.github.io/autism-app/Safety%20App/';
const PAGES = ['index.html', 'topic.html?id=fire-safety', 'storybook.html', 'games.html', 'hero-route.html?r=fire', 'who-helps.html?s=park', 'learn.html', 'teacher.html', 'privacy.html'];
(async () => {
  let b; for (const channel of ['msedge', 'chrome']) { try { b = await chromium.launch({ channel, args: ['--autoplay-policy=no-user-gesture-required'] }); break; } catch (e) { /* next */ } }
  const bad = [], t0 = Date.now();
  const watch = (p, n) => { p.on('pageerror', e => bad.push(`${n}: ${e.message}`)); p.on('response', r => { if (r.status() >= 400) bad.push(`${n}: ${r.status()} ${r.url()}`); }); };
  const visit = async (tag, size) => {
    const ctx = await b.newContext({ viewport: size, serviceWorkers: 'block' }); await ctx.addInitScript(() => { localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); });
    for (const pg of PAGES) { const p = await ctx.newPage(); watch(p, `${tag} ${pg}`); const t = Date.now(); await p.goto(BASE + pg, { waitUntil: 'load', timeout: 45000 }); await p.waitForTimeout(700);
      const i = await p.evaluate(() => ({ h: (document.querySelector('h1') || {}).textContent, side: document.documentElement.scrollWidth > innerWidth + 1, broken: [...document.images].filter(x => x.complete && !x.naturalWidth && x.getAttribute('src')).length }));
      if (!i.h) bad.push(`${tag} ${pg}: no heading`); if (i.side) bad.push(`${tag} ${pg}: scrolls sideways`); if (i.broken) bad.push(`${tag} ${pg}: ${i.broken} broken pictures`);
      console.log(`${tag} ${pg} ${Date.now() - t} ms  "${(i.h || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`); await p.close(); }
    await ctx.close();
  };
  const media = async () => {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); await ctx.addInitScript(() => { localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); });
    const p = await ctx.newPage(); watch(p, 'voice'); let clips = 0; p.on('response', r => { if (/safety-voice\/en\/\w+\.mp3/.test(r.url()) && r.ok()) clips++; });
    await p.goto(BASE + 'storybook.html?id=water-safety&level=1', { waitUntil: 'load' }); await p.waitForTimeout(500); await p.$eval('[data-sb-speak]', e => e.click()); await p.waitForTimeout(5000);
    console.log('voice clips played:', clips); if (!clips) bad.push('voice: no recorded clip played');
    const v = await ctx.newPage(); watch(v, 'movie'); await v.goto(BASE + 'movie.html?id=street-safety', { waitUntil: 'load' }); await v.waitForTimeout(800); await v.$eval('[data-start]', e => e.click());
    const ok = await v.waitForFunction(() => { const x = document.querySelector('.film__v.is-on'); return x && x.currentTime > 0.5; }, null, { timeout: 30000 }).then(() => true, () => false);
    console.log('movie plays:', ok); if (!ok) bad.push('movie: did not play'); await ctx.close();
  };
  await Promise.all([visit('desk', { width: 1280, height: 900 }), visit('phone', { width: 390, height: 844 }), media().catch(e => bad.push('media: ' + e.message.split('\n')[0]))]);
  console.log(`${Math.round((Date.now() - t0) / 1000)} s, problems:`, bad.length ? '\n  ' + [...new Set(bad)].join('\n  ') : 'none'); await b.close();
})();
