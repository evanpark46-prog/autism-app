// Paints the empty rooms and a few scenes for the games with the book/film art kit (../videos/hero-kit).
// node tools/dev/game-rooms.js [name,name]   -> img/games/<name>.webp (4:3, 1200x900)
const root = require('path').resolve(__dirname, '../..'), path = require('path'), fs = require('fs');
const { pathToFileURL } = require('url');
const { chromium } = require(root + '/node_modules/playwright');
const KIT = path.resolve(root, '../videos/hero-kit/build/kit.html'), OUT = path.join(root, 'img/games');
const T = 2, sm = { t: T, mood: 'smile' };
// cx/cy/z = camera; who = characters [key, x, options]
const PICS = {
  kitchen: { set: 'home-kitchen', cx: 830, cy: 580, z: 1 },
  living: { set: 'home-living', cx: 830, cy: 580, z: 1 },
  outside: { set: 'neighborhood-sidewalk', cx: 1040, cy: 580, z: 1 },
  store: { set: 'grocery-store', cx: 1180, cy: 580, z: 1 },
  park: { set: 'playground', cx: 1080, cy: 580, z: 1 },
  school: { set: 'school-hallway', cx: 1100, cy: 580, z: 1 },
  tablet: { set: 'tablet-view', cx: 960, cy: 560, z: 1 },
  bathroom: { set: 'home-bedroom', cx: 830, cy: 580, z: 1, paint: 'bathroom' },
  'meet-dog': { set: 'neighborhood-sidewalk', cx: 1000, cy: 610, z: 1.35, who: [['alex', 800, { face: 1, mood: 'grin' }], ['parentWithKids', 1200, { face: -1 }]] },
  'walk-with-dad': { set: 'neighborhood-sidewalk', cx: 1000, cy: 610, z: 1.35, who: [['dad', 900, { face: 1 }], ['alex', 1060, { face: 1, mood: 'grin' }]] },
  'grandpa-fell': { set: 'home-living', cx: 960, cy: 640, z: 1.45, who: [['alex', 780, { face: 1, mood: 'worried' }], ['grandpa', 890, { face: 1, mood: 'sleepy', blink: 1, lie: 1 }]] },
  'store-who': { set: 'grocery-store', cx: 1080, cy: 600, z: 1.3, who: [['alex', 780, { face: 1, mood: 'worried' }], ['parentWithKids', 1010, { face: -1 }], ['cashier', 1200, { face: -1 }]] },
  'store-tell': { set: 'grocery-store', cx: 960, cy: 620, z: 1.6, who: [['alex', 860, { face: 1 }], ['cashier', 1060, { face: -1 }]] },
};
// Portraits for Who Can Help? (see-through background, head to waist) -> img/games/who-<name>.webp
const PEOPLE = { worker: [['helper', 0]], cashier: [['cashier', 0]], parent: [['parentWithKids', 0]], stranger: [['neighbor', 0]], police: [['police', 0]], teacher: [['teacher', 0]],
  dadkid: [['friendParent', -70], ['classmate4', 75]], nurse: [['doctor', 0]], guard: [['crossingGuard', 0]], kid: [['classmate3', 0]] };
for (const k of Object.keys(PEOPLE)) PICS['who-' + k] = { people: PEOPLE[k] };
// Runs inside the kit page: paints a bathroom over the bedroom's wall (the wood floor stays).
function paintBathroom(g) {
  const L = P.ink, W = '#ffffff';
  setBox(g, -200, -300, 2300, WB, '#d3ecf0', { sw: 0 });
  setBox(g, -200, 500, 2300, WB, '#f4fafb', { sw: 0 });
  for (let x = -140; x < 2300; x += 82) ink(g, [[x, 502], [x, WB]], 1.6, { col: '#c3dade', t0: 0, t1: 0 });
  for (let y = 582; y < WB; y += 82) ink(g, [[-200, y], [2300, y]], 1.6, { col: '#c3dade', t0: 0, t1: 0 });
  setBox(g, -200, 486, 2300, 506, '#6fb9c4', { sw: 0 });
  // mirror and lamp
  setBox(g, 330, 180, 620, 440, '#c98d54', { round: 26, sw: 5 }); setBox(g, 350, 200, 600, 420, '#dff2f8', { round: 18, sw: 0 });
  dab(g, 440, 290, 70, 9, -0.9, W, 0.9, RNG(4)); dab(g, 480, 330, 40, 6, -0.9, W, 0.9, RNG(5));
  setBox(g, 400, 128, 550, 156, '#ffe39a', { round: 12, sw: 3 });
  // sink cupboard
  setBox(g, 160, 628, 770, 836, '#7cc0b0', { sw: 6 });
  for (const [a, b] of [[186, 366], [382, 556], [572, 744]]) { setBox(g, a, 664, b, 816, '#92d0c1', { round: 8, sw: 4 }); setBox(g, (a + b) / 2 - 22, 680, (a + b) / 2 + 22, 692, '#e8c25a', { round: 5, sw: 1 }); }
  setBox(g, 140, 596, 790, 632, '#fbf7ee', { round: 8, sw: 4 });
  // toilet
  setBox(g, 832, 540, 958, 690, W, { round: 14, sw: 6 }); setBox(g, 822, 522, 968, 548, W, { round: 8, sw: 3 }); setBox(g, 850, 562, 880, 574, '#b8c4d2', { round: 5, sw: 1 });
  cels(g, [[838, 700], [952, 700], [936, 780], [926, 850], [864, 850], [854, 780]], { base: W, sh: '#d5e0e8', sw: 5, L: LIGHT, line: L, lw: 2.6 });
  setBox(g, 822, 676, 968, 712, W, { round: 16, sw: 4 });
  // bath, water, tap, curtain
  setBox(g, 1000, 120, 1700, 134, '#9aa8b8', { round: 6, sw: 2 });
  cels(g, [[1420, 134], [1700, 134], [1700, 700], [1452, 700], [1438, 420]], { base: '#f7b7a3', sh: '#e2957f', sw: 6, L: LIGHT, line: L, lw: 2.6 });
  for (const x of [1480, 1530]) ink(g, [[x - 10, 140], [x, 420], [x + 6, 690]], 2.4, { col: '#d98a74', t0: 0, t1: 0 });
  setBox(g, 1060, 560, 1076, 640, '#b8c4d2', { round: 6, sw: 2 }); setBox(g, 1060, 552, 1130, 572, '#b8c4d2', { round: 8, sw: 2 });
  cels(g, ellP(1270, 664, 250, 34, 30), { base: '#8fd3ee', line: L, lw: 2 });
  for (const [x, y, r] of [[1140, 650, 20], [1176, 640, 26], [1216, 652, 18], [1380, 646, 24], [1418, 656, 16]]) cels(g, circleP([x, y], r, 16), { base: '#f6fcff', line: '#8ab4c6', lw: 1.6 });
  setBox(g, 1000, 664, 1560, 850, W, { round: 40, sw: 9 }); setBox(g, 984, 650, 1580, 682, W, { round: 14, sw: 4 });
  // bath mat
  cels(g, ellP(560, 968, 230, 40, 40), { base: '#8fc6e6', sh: '#6ea9cc', sw: 4, L: LIGHT, line: L, lw: 2.4 }); cels(g, ellP(560, 966, 180, 26, 36), { base: '#c9e6f6', line: '#6ea9cc', lw: 1.6 });
}
(async () => {
  const want = process.argv[2] ? process.argv[2].split(',') : Object.keys(PICS);
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), queue = [...want];
  // two pages paint side by side (each holds big canvases, so more would eat memory)
  await Promise.all(Array.from({ length: Math.min(2, queue.length) }, async () => {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('page error:', e.message));
  await p.goto(pathToFileURL(KIT).href + '?render=1&scale=1', { timeout: 60000 });
  await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
  await p.addScriptTag({ content: paintBathroom.toString() + `;if (!GUESTS.grandpa) GUESTS.grandpa = { name: 'Grandpa', species: 'bunny', body: 'elder', fur: '#d9d3cc', sh: '#b5ada4', face: '#f8f4ee', earIn: '#eeb8b4', iris: '#5a7a9a', glasses: '#5a4a3a', outfit: 'cardigan', top: '#7a5a3a', inner: '#f3ead8', pants: '#5a6478', shoe: '#4a3a30' };` });
  while (queue.length) {
    const name = queue.shift();
    const url = await p.evaluate(([c, sm]) => {
      if (c.people) {   // portraits: draw on an empty canvas, trim, keep the top 62%
        const o = document.createElement('canvas'); o.width = 900; o.height = 900; const g = o.getContext('2d', { willReadFrequently: true });
        for (const [k, x] of c.people) drawGuest(g, k, Object.assign({ s: 130, x: 450 + x * 1.3, y: 860, face: 1, look: [0, 0] }, sm));
        const d = g.getImageData(0, 0, 900, 900).data; let x0 = 900, x1 = 0, y0 = 900, y1 = 0;
        for (let y = 0; y < 900; y++) for (let x = 0; x < 900; x++) if (d[(y * 900 + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const w = x1 - x0 + 1, h = Math.round((y1 - y0 + 1) * 0.66), H = 260, r = document.createElement('canvas'); r.height = H; r.width = Math.round(w * H / h);
        const q = r.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(o, x0, y0, w, h, 0, 0, r.width, H);
        return r.toDataURL('image/webp', 0.85);
      }
      const S = SETS[c.set], cv = document.getElementById('c'), g = cv.getContext('2d'); NOW_T = sm.t;
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
      g.save(); cam(g, c.cx, c.cy, c.z); plateDraw(g, S.plate()); if (S.live) S.live(g, sm.t); if (c.paint) paintBathroom(g);
      const draw = { alex: drawAlex, dad: drawDad };
      for (const [k, x, o] of c.who || []) { const a = Object.assign({ s: 100, look: [0.8, 0], x, y: S.ground(x) }, sm, o); const d = () => (draw[k] ? draw[k](g, a) : drawGuest(g, k, a));
        if (o.lie){ g.save(); g.translate(x, a.y - 30); g.rotate(Math.PI / 2); a.x = 0; a.y = 0; a.look = [0, 0]; d(); g.restore(); } else d(); }
      if (S.front && !c.paint) plateDraw(g, S.front());
      g.restore(); finish(g, sm.t);
      const o = document.createElement('canvas'); o.width = 1200; o.height = 900; const h = o.getContext('2d'); h.imageSmoothingQuality = 'high';
      h.drawImage(cv, (cv.width - cv.height * 4 / 3) / 2, 0, cv.height * 4 / 3, cv.height, 0, 0, 1200, 900);
      return o.toDataURL('image/webp', 0.82);
    }, [PICS[name], sm]);
    const buf = Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'); fs.writeFileSync(path.join(OUT, name + '.webp'), buf);
    console.log(name, Math.round(buf.length / 1024) + ' KB');
  }
  }));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
