// usage: node tools/dev/songs/pics.js [song-id]  -> tools/dev/out/pics[-id].png (every picture that song uses, EN + ES)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require(require('path').resolve(__dirname, '../../..') + '/node_modules/playwright');
const ROOT = require('path').resolve(__dirname, '../../..');
const srv = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split('?')[0]); const f = path.join(ROOT, p); fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html' }); res.end(d); }); });
(async () => {
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1250, height: 1000 } });
  await page.goto(`http://localhost:${srv.address().port}/songs.html`); await page.waitForTimeout(600);
  const want = process.argv[2] || '';
  // jump every pop-in/bounce animation to its end so speech bubbles show in the screenshot
  await page.addStyleTag({ content: '*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}' });
  await page.evaluate((want) => {
    const song = (want && SONGS.find(s => s.id === want)) || SONGS[0];
    const names = want ? Array.from(new Set(song.verses.flatMap(v => [].concat(v.pics, ...Object.values(v.picsByLang || {}))).filter(Boolean))) : Object.keys(SONG_PICS);
    document.body.innerHTML = '<div id="g" class="song-pic" style="position:static;display:grid;grid-template-columns:repeat(3,400px);gap:10px;padding:10px;background:#ddd"></div>';
    for (const k of names) {
      for (const lang of (want ? ['en', 'es'] : (k === 'no-go-tell' || k === 'say-no' ? ['en', 'es'] : ['en']))) {
        const d = document.createElement('div'); d.style.cssText = 'width:400px;height:300px;position:relative;background:#fff';
        d.innerHTML = songPicSvg(k, { lang, topicId: song.id, theme: 'green', song }) + `<b style="position:absolute;left:4px;top:2px;background:#fff">${k} ${lang}</b>`;
        document.getElementById('g').appendChild(d);
      }
    }
  }, want);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.resolve(__dirname, '../out/pics' + (want ? '-' + want : '') + '.png'), fullPage: true });
  await b.close(); srv.close();
})();
