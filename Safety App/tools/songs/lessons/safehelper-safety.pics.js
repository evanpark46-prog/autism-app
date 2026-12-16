// ---- shared picture kit (the same small helpers in each of these lesson files)
const kU = () => 'sp' + (++spUid);
const kL = (o, en, es) => (o.lang === 'es' ? es : en);
const kText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill || '#fff'}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// A friend: the same kid rig as Alex, in their own colors (blue hoodie, tan fur).
const K_FRIENDS = {
  sky: { hood: '#6cc8ff', dark: '#2f9ae0', fur: '#ffe3bf', pants: '#8a5ad8', shoes: '#ff5d8f' },
  mint: { hood: '#5fd6a0', dark: '#2fae74', fur: '#fff0dc', pants: '#e0623d', shoes: '#4f6bd8' },
};
function kFriend(x, y, s, face, pose, kind, extra){
  const a = spActor('alex', x, y, s, face, pose, extra);
  const c = K_FRIENDS[kind || 'sky'];
  a.svg = a.svg.replace(/#ffc928/g, c.hood).replace(/#eea600/g, c.dark).replace(/#f6f1ff/g, c.fur).replace(/#3d7be0/g, c.pants).replace(/#ff7a1a/g, c.shoes);
  return a;
}
// Recolor a grown-up's clothes (goat cardigan / bear shirt) for a job.
function kGrownup(name, x, y, s, face, pose, shirt, extra){
  const a = spActor(name, x, y, s, face, pose, extra);
  if (shirt){
    if (name === 'goat') a.svg = a.svg.replace(/#25a99a/g, shirt[0]).replace(/#1f8e81/g, shirt[1] || shirt[0]);
    if (name === 'bear') a.svg = a.svg.replace(/#ec3b2e/g, shirt[0]).replace(/>GUARD</, '><');
    if (name === 'dad') a.svg = a.svg.replace(/#3fae6a/g, shirt[0]).replace(/#2f8c53/g, shirt[1] || shirt[0]);
  }
  return a;
}
const kHand = (a, pose, side) => (a.rig ? a.at(...spHandAt(a.rig, pose, side || 'F')) : [0, 0]);
// Indoors: wall + floor.
const kRoom = (wall, floor) => `<rect width="400" height="300" fill="${wall || '#ffe9c7'}"/><rect y="226" width="400" height="74" fill="${floor || '#e7c39a'}"/><path d="M0 226 H400" ${spS(3)}/>`;
const kCheck = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-pop"><circle r="26" fill="#3fc46f" ${spS(3)}/><path d="M-12 0 l8 9 l16 -18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const kCross = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-pop"><circle r="26" fill="#ff5d5d" ${spS(3)}/><path d="M-10 -10 l20 20 M10 -10 l-20 20" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g></g>`;
// A red "no" ring over something.
const kNo = (x, y, r) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${SP_INK}" stroke-width="${r * 0.3 + 4}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ff4d4d" stroke-width="${r * 0.3}"/><path d="M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}" stroke="${SP_INK}" stroke-width="${r * 0.3 + 4}" stroke-linecap="round"/><path d="M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}" stroke="#ff4d4d" stroke-width="${r * 0.3}" stroke-linecap="round"/></g>`;
const kQ = (x, y, s, c) => spQuestion(x, y, s, c);
// Alex (left, facing right) holds hands with a grown-up (right, facing left):
// both front arms are solved so the two hands meet.
function kHold(ax, gx, y, sa, sg, pa, pg, who){
  const name = who || 'dad';
  pa = Object.assign({}, pa); pg = Object.assign({}, pg);
  if (typeof MOVIE_CAST !== 'undefined'){
    const ar = MOVIE_CAST.alex(), gr = MOVIE_CAST[name]();
    let best = null;
    for (let a = -110; a <= 0; a += 2){
      const ha = spHandAt(ar, Object.assign({}, pa, { shF: a, elF: -10 }), 'F');
      const hx = ax + ha[0] * sa, hy = y + ha[1] * sa;
      for (let d = -110; d <= 0; d += 2){
        const hg = spHandAt(gr, Object.assign({}, pg, { shF: d, elF: -10 }), 'F');
        const err = Math.hypot(gx - hg[0] * sg - hx, y + hg[1] * sg - hy);
        if (!best || err < best.err) best = { err, a, d };
      }
    }
    pa.shF = best.a; pa.elF = -10; pg.shF = best.d; pg.elF = -10;
  }
  return { alex: spActor('alex', ax, y, sa, 1, pa), grown: spActor(name, gx, y, sg, -1, pg) };
}
const kBalloon = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-float"><path d="M0 34 q-8 30 4 60" fill="none" stroke="${SP_INK}" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="26" ry="32" fill="${col || '#ff4f5e'}" ${spS(3)}/><path d="M-4 31 l4 6 l4 -6 z" fill="${col || '#ff4f5e'}" ${spS(2)}/><ellipse cx="-9" cy="-12" rx="6" ry="10" fill="#fff" opacity=".5"/></g></g>`;

// Finding a safe helper: a store (shelves) with a worker who wears a name
// tag (the goat, in a red work shirt) and a police officer (the bear, in blue
// with a cap and a gold badge).
const hpStore = () => {
  let boxes = '';
  const cols = ['#ff6b6b', '#4f9bff', '#ffd23f', '#3fc46f', '#c58bff', '#ff9d4d'];
  [70, 120, 170].forEach((y, r) => { for (let i = 0; i < 9; i++) boxes += `<rect x="${12 + i * 42}" y="${y - 30}" width="30" height="30" rx="3" fill="${cols[(i + r * 2) % 6]}" ${spS(2)}/>`; });
  return `<rect width="400" height="300" fill="#eaf4ff"/><rect x="4" y="20" width="392" height="180" fill="#f4e2c6" ${spS(3)}/>`
    + `<g ${spS(3)} fill="#c99b6a"><rect x="4" y="70" width="392" height="8"/><rect x="4" y="120" width="392" height="8"/><rect x="4" y="170" width="392" height="8"/></g>${boxes}`
    + `<rect y="200" width="400" height="100" fill="#d8dde6"/><path d="M0 200 H400" ${spS(3)}/><g stroke="#c3c9d4" stroke-width="2"><path d="M0 240 H400 M0 276 H400 M80 200 L60 300 M200 200 V300 M320 200 L340 300"/></g>`;
};
// name tag on the goat's chest (rig coords)
const hpTag = `<g><rect x="2" y="-206" width="34" height="22" rx="4" fill="#fff" ${spS(3)}/><path d="M8 -199 h22 M8 -191 h14" stroke="#2f6fd8" stroke-width="3" stroke-linecap="round"/></g>`;
const hpWorker = (x, y, s, face, pose, glow) => kGrownup('goat', x, y, s, face, pose, ['#e0623d', '#c04a2a'], hpTag + (glow ? `<circle cx="19" cy="-195" r="30" fill="none" stroke="#ffd23f" stroke-width="6" class="sp-pulse" style="transform-origin:19px -195px"/>` : ''));
// police officer: blue shirt, cap, gold badge
const hpCop = `<g><path d="M-48 -298 C-48 -342 52 -342 52 -298 Z" fill="#1f3f8f" ${spS(3.5)}/><path d="M36 -300 q30 0 40 8 h-44 z" fill="#14285c" ${spS(3)}/><path d="M-48 -298 h100" ${spS(3.5)}/><path d="M2 -332 l4 8 h8 l-6 5 l2 8 l-8 -5 l-8 5 l2 -8 l-6 -5 h8 z" fill="#ffd23f" ${spS(1.5)}/></g>`
  + `<path d="M22 -206 l5 10 h11 l-9 7 l3 11 l-10 -6 l-10 6 l3 -11 l-9 -7 h11 z" fill="#ffd23f" ${spS(2.5)}/>`;
const hpOfficer = (x, y, s, face, pose) => kGrownup('bear', x, y, s, face, pose, ['#3d6fd8'], hpCop);
const HP_WORRY = { mouth: [0.2, -0.6], brows: 0.2, look: [1, -0.2] };

addPics({
  // Lost in the store: Alex alone, worried. Where are Mom and Dad?
  'help-lost': (o) => {
    const alex = spActor('alex', 200, 280, 0.56, 1, { shF: -20, elF: -60, shB: -20, elB: -60, mouth: [0.3, -0.7], brows: 0.1, look: [-0.8, -0.3], head: -6 });
    return spStage(hpStore() + alex.svg + spQuestion(110, 110, 1) + spQuestion(300, 96, 0.9, '#ff7a1a'));
  },
  // Stop, then look: Alex stands still and looks around for helpers.
  'help-look': (o) => {
    const alex = spActor('alex', 200, 280, 0.56, 1, { mouth: [0.05, 0.2], brows: 0.9, look: [1, 0] });
    const arrow = (x, y, d) => `<g transform="translate(${x} ${y}) scale(${d} 1)"><path d="M-20 0 h40 v-10 l18 16 l-18 16 v-10 h-40 z" fill="#ffd23f" ${spS(3)}/></g>`;
    return spStage(hpStore() + `<ellipse cx="200" cy="282" rx="44" ry="11" fill="#ffd23f" ${spS(3)}/>` + alex.svg + arrow(320, 150, 1) + arrow(80, 150, -1));
  },
  // Who can help? A worker with a name tag... and a grown-up with no tag.
  'help-who': (o) => {
    const plain = kGrownup('goat', 64, 276, 0.42, 1, { mouth: [0.1, 0.5], look: [1, 0] }, ['#9aa3b5', '#7d869a']);
    const worker = hpWorker(340, 276, 0.42, -1, { mouth: [0.3, 0.9], brows: 0.6, look: [1, 0.2] });
    const alex = spActor('alex', 200, 280, 0.5, 1, { shF: -10, elF: -140, mouth: [0.05, 0.2], brows: 1, look: [1, -0.5], head: -6 });
    return spStage(hpStore() + plain.svg + worker.svg + alex.svg + spQuestion(240, 100, 0.9));
  },
  // "Helper, find a helper": the worker with the glowing name tag.
  'help-helper': (o) => {
    const worker = hpWorker(270, 280, 0.54, -1, { shB: -150, elB: -20, mouth: [0.4, 1], brows: 0.8, look: [1, 0.4] }, true);
    const alex = spActor('alex', 100, 280, 0.48, 1, { mouth: [0.5, 1], brows: 0.8, look: [1, -0.5] });
    return spStage(hpStore() + alex.svg + worker.svg + spSparkles([[190, 60, 1], [360, 70, 0.9], [210, 170, 0.8]]));
  },
  // A name tag or a badge: the two things to look for, big.
  'help-tags': (o) => {
    const tag = `<g transform="translate(96 150)"><g class="sp-wiggle"><rect x="-80" y="-56" width="160" height="112" rx="16" fill="#fff" ${spS(4)}/><rect x="-80" y="-56" width="160" height="40" rx="16" fill="#e0623d" ${spS(4)}/>${kText(0, -27, kL(o, 'HELLO', 'HOLA'), 24, '#fff', 0)}<path d="M-50 10 h100 M-50 34 h64" stroke="#2f6fd8" stroke-width="7" stroke-linecap="round"/></g></g>`;
    const badge = `<g transform="translate(306 150) scale(2.4)"><g class="sp-wiggle"><path d="M0 -30 l9 18 h20 l-16 13 l6 20 l-19 -12 l-19 12 l6 -20 l-16 -13 h20 z" fill="#ffd23f" ${spS(2)}/><circle r="9" fill="#3d6fd8" ${spS(1.5)}/></g></g>`;
    return spStage(`<rect width="400" height="300" fill="#fff6dd"/>` + tag + badge + kText(200, 164, kL(o, 'or', 'o'), 38, '#2b2b2b', 0) + spSparkles([[30, 40, 0.8], [370, 40, 0.8]]));
  },
  // Walk right up to the helper.
  'help-walk-up': (o) => {
    const worker = hpWorker(300, 280, 0.52, -1, { mouth: [0.3, 1], brows: 0.8, look: [1, 0.6], head: 8 });
    const alex = spActor('alex', 140, 280, 0.5, 1, { hipF: -30, kneeF: 26, hipB: 24, kneeB: 22, shF: 24, shB: -24, mouth: [0.4, 0.8], brows: 0.6, look: [1, -0.3] });
    return spStage(hpStore() + worker.svg + alex.svg + `<path d="M60 262 h40" stroke="#fff" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>`);
  },
  // "Excuse me, I need help!"
  'help-excuse-me': (o) => {
    const worker = hpWorker(300, 280, 0.52, -1, { shF: -12, elF: -30, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 150, 280, 0.5, 1, { shF: -100, elF: -20, mouth: [0.6, 0.4], brows: 0.8, look: [1, -0.6] });
    return spStage(hpStore() + worker.svg + alex.svg + spBubble(10, 14, 250, 64, kL(o, 'Excuse me, I need help!', '¡Ayúdeme, por favor!'), { size: 22, color: '#1f5fc7', tail: 'left' }));
  },
  // Store workers: they work right here (stacking a shelf).
  'help-store': (o) => {
    const wp = { shF: -62, elF: -40, mouth: [0.3, 1], look: [1, 0.2] };
    const worker = hpWorker(250, 280, 0.54, 1, wp);
    const wh = kHand(worker, wp);
    const alex = spActor('alex', 90, 280, 0.46, 1, { mouth: [0.4, 0.6], brows: 0.8, look: [1, -0.3] });
    return spStage(hpStore() + alex.svg + worker.svg + `<rect x="${wh[0] - 4}" y="${wh[1] - 26}" width="30" height="30" rx="3" fill="#3fc46f" ${spS(2.5)}/>`);
  },
  // See the name tag? That one! (an arrow points right at it)
  'help-name-tag': (o) => {
    const worker = hpWorker(260, 340, 0.8, -1, { mouth: [0.4, 1], brows: 0.8, look: [1, 0.5] }, true);
    const alex = spActor('alex', 80, 286, 0.46, 1, { shF: -95, elF: -5, mouth: [0.6, 1], brows: 1, look: [1, -0.4] });
    return spStage(hpStore() + worker.svg + alex.svg + `<g class="sp-float"><path d="M156 172 h36 v-14 l26 22 l-26 22 v-14 h-36 z" fill="#ffd23f" ${spS(3)}/></g>`);
  },
  // "Can you call my mom or dad?": the worker phones; Alex waits close by.
  'help-call': (o) => {
    const pose = { shF: -150, elF: -60, mouth: [0.5, 0.8], brows: 0.8, look: [1, 0] };
    const worker = hpWorker(270, 280, 0.52, -1, pose);
    const h = kHand(worker, pose);
    const phone = `<g transform="translate(${h[0] + 2} ${h[1] - 4}) rotate(-14)"><rect x="-9" y="-16" width="18" height="32" rx="4" fill="#4a4f5c" ${spS(2.5)}/><rect x="-6" y="-11" width="12" height="20" rx="2" fill="#9fdcff"/></g>`;
    const alex = spActor('alex', 120, 280, 0.48, 1, { mouth: [0.4, 0.9], brows: 0.9, look: [1, -0.5] });
    return spStage(hpStore() + alex.svg + worker.svg + phone + spHeart(150, 86, 0.9)
      + `<g class="sp-pulse" style="transform-origin:300px 90px" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"><path d="M296 70 q12 16 0 34"/><path d="M308 62 q18 26 0 52"/></g>`);
  },
  // A police officer: uniform, cap and badge.
  'help-officer': (o) => {
    const u = kU();
    const cop = hpOfficer(270, 270, 0.5, -1, { shB: -150, elB: -20, mouth: [0.4, 1], brows: 0.8, look: [1, 0.4] });
    const alex = spActor('alex', 110, 270, 0.48, 1, { mouth: [0.4, 0.8], brows: 0.8, look: [1, -0.4] });
    return spStage(spPark(u, { trees: false }) + alex.svg + cop.svg + spSparkles([[200, 70, 0.9], [360, 60, 0.8]]));
  },
  // "Officer, I need help!"
  'help-officer-talk': (o) => {
    const u = kU();
    const cop = hpOfficer(290, 270, 0.5, -1, { shF: -12, elF: -30, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 140, 270, 0.48, 1, { shF: -100, elF: -20, mouth: [0.6, 0.4], brows: 0.8, look: [1, -0.6] });
    return spStage(spPark(u, { trees: false }) + cop.svg + alex.svg + spBubble(10, 14, 236, 60, kL(o, 'Officer, I need help!', '¡Oficial, ayuda!'), { size: 22, color: '#1f5fc7', tail: 'left' }));
  },
});
