// In-process static server + Playwright walkthrough of songs.html
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require(require('path').resolve(__dirname, '../../..') + '/node_modules/playwright');
const ROOT = require('path').resolve(__dirname, '../../..');
const OUT = require('path').resolve(__dirname, '../out');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
});
(async () => {
  await new Promise(r => srv.listen(0, r));
  const base = `http://localhost:${srv.address().port}`;
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  for (const [lang, w, h, tag] of [['en', 1280, 900, 'desk'], ['es', 390, 844, 'phone']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.addInitScript(l => { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_language', l); }, lang);
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${tag} pageerror: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error') errors.push(`${tag} console: ${m.text()}`); });
    await page.goto(`${base}/songs.html`);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/${tag}-jukebox.png`, fullPage: true });
    await page.click('[data-song-pick="stranger-safety"]');
    await page.waitForSelector('[data-song-screen]');
    await page.waitForFunction(() => !document.querySelector('[data-song-status]').textContent.trim(), null, { timeout: 15000 });
    await page.screenshot({ path: `${OUT}/${tag}-stage-ready.png` });
    await page.click('[data-song-play]');
    // sample moments (seconds into the song): intro, count-in, verse lines, chorus tiles, last verse, outro
    await page.addStyleTag({ content: '.site-header{position:static !important}' });
    for (const t of [3, 6.5, 8.2, 13.2, 16.4, 23.8, 26.1, 33, 53, 81.5, 85, 88.7, 99]) {
      await page.evaluate(sec => { songPlayer.seek(sec); }, t);
      await page.waitForTimeout(350);
      const info = await page.evaluate(() => ({
        playing: songPlayer.playing, now: songPlayer.now().toFixed(2),
        rows: document.querySelector('[data-song-rows]').innerText.replace(/\n/g, ' / '),
        now_syl: [...document.querySelectorAll('.song-syl.is-now')].map(e => e.textContent).join(','),
        pic: songStage.picKey, lit: [...document.querySelectorAll('.song-tile.is-lit')].map(e => e.dataset.tile).join(','),
        count: document.querySelector('[data-song-count]').textContent,
      }));
      console.log(tag, t, JSON.stringify(info));
      await (await page.$('.song-stage')).screenshot({ path: `${OUT}/${tag}-t${t}.png` });
    }
    await page.evaluate(() => songPlayer.seek(30));
    await page.click('[data-song-soft]');
    await page.waitForTimeout(600);
    console.log(tag, 'soft while playing:', await page.evaluate(() => ({ pressed: document.querySelector('[data-song-soft]').getAttribute('aria-pressed'), gain: songPlayer.melodyGain.gain.value.toFixed(2), state: songPlayer.ctx.state, playing: songPlayer.playing })));
    await page.click('[data-song-soft]');
    // Slower: same place in the song, keeps playing, slower bpm
    await page.evaluate(() => songPlayer.seek(40));
    const before = await page.evaluate(() => ({ beat: songPlayer.now() * songStage.T.bpm / 60, bpm: songStage.T.bpm }));
    await page.click('[data-song-slow]');
    await page.waitForFunction(() => songStage.ready && songStage.slow, null, { timeout: 15000 });
    await page.waitForTimeout(300);
    const after = await page.evaluate(() => ({ beat: songPlayer.now() * songStage.T.bpm / 60, bpm: songStage.T.bpm, playing: songPlayer.playing, key: songPlayer.loadedKey, dur: songPlayer.duration.toFixed(1), pref: localStorage.getItem('safetylib_song_speed'), pressed: document.querySelector('[data-song-slow]').getAttribute('aria-pressed') }));
    console.log(tag, 'slower:', JSON.stringify(before), '->', JSON.stringify(after));
    await (await page.$('.song-stage')).screenshot({ path: `${OUT}/${tag}-slow.png` });
    await page.click('[data-song-slow]');
    await page.waitForFunction(() => songStage.ready && !songStage.slow, null, { timeout: 15000 });
    // end card
    await page.evaluate(() => songPlayer.seek(songPlayer.duration - 0.5));
    await page.waitForTimeout(1200);
    console.log(tag, 'end card shown:', await page.evaluate(() => !document.querySelector('[data-song-end]').hidden), 'progress', await page.evaluate(() => localStorage.getItem('safetylib_songs_v1')));
    await page.screenshot({ path: `${OUT}/${tag}-end.png` });
    // toggles
    await page.click('[data-song-soft]');
    console.log(tag, 'melody gain after toggle', await page.evaluate(() => new Promise(r => setTimeout(() => r(songPlayer.melodyGain.gain.value.toFixed(2)), 400))));
    await page.click('[data-song-back]');
    await page.waitForSelector('[data-song-pick]');
    await page.screenshot({ path: `${OUT}/${tag}-jukebox-after.png`, fullPage: true });
    // lesson page pill
    await page.goto(`${base}/topic.html?id=stranger-safety`);
    await page.waitForTimeout(2500);
    console.log(tag, 'topic song pill:', await page.evaluate(() => { const a = document.querySelector('.topic-song-link'); return a ? a.textContent.trim() + ' -> ' + a.getAttribute('href') : 'MISSING'; }));
    await page.screenshot({ path: `${OUT}/${tag}-topic.png` });
    await ctx.close();
  }
  await browser.close(); srv.close();
  console.log('ERRORS:', errors.length ? errors.join('\n') : 'none');
})().catch(e => { console.error(e); process.exit(1); });
