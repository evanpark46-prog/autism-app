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

// Finding my calm: a cozy room. Big feelings are drawn as a storm cloud,
// red cheeks and squeeze lines; calm is soft blue, slow breath and sparkles.
const cmRoom = () => kRoom('#fff1d6', '#e9c89e') + `<g ${spS(3)}><rect x="300" y="40" width="80" height="64" rx="6" fill="#bfe6ff"/><path d="M340 40 v64 M300 72 h80" fill="none"/></g>`;
const cmSit = { hipF: -88, kneeF: 92, hipB: -84, kneeB: 88 };
const cmCloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-wiggle"><path d="M-50 10 q-24 0 -22 -20 q2 -22 26 -18 q8 -24 34 -20 q20 -18 42 0 q28 -6 30 20 q22 6 14 28 q-4 12 -20 10 z" fill="#8d939e" ${spS(3)}/><path d="M-6 14 l-10 22 h12 l-8 22 l24 -30 h-12 l8 -14 z" fill="#ffd23f" ${spS(2.5)}/></g></g>`;
const cmBreath = (x, y, dir, col) => `<g class="sp-float" fill="none" stroke="${col || '#4f9bff'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">`
  + (dir > 0 ? `<path d="M${x + 70} ${y - 16} h-50 m12 -10 l-12 10 l12 10"/><path d="M${x + 70} ${y + 16} h-40 m12 -10 l-12 10 l12 10"/>`
    : `<path d="M${x} ${y - 16} q20 -12 40 0 t40 0 m-12 -10 l12 10 l-12 10"/><path d="M${x} ${y + 16} q20 -12 40 0 t30 0"/>`) + `</g>`;
const cmFlower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0 0 v40" stroke="#3fae4a" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-10" rx="7" ry="11" fill="#ff8ab0" ${spS(2)} transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#ffd23f" ${spS(2)}/></g>`;
const cmBeanbag = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 0 q-10 -60 40 -70 q40 -8 70 10 q30 20 20 60 z" fill="#8ac4ff" ${spS(3.5)}/><path d="M-40 -46 q30 -14 60 0" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/></g>`;
const cmTeacher = (x, y, s, face, pose) => kGrownup('goat', x, y, s, face, pose, ['#c58bff', '#a56fe0']);

addPics({
  // "I have a big feeling!": a storm cloud over Alex's head.
  'calm-big-feeling': (o) => {
    const alex = spActor('alex', 190, 282, 0.5, 1, { shF: -20, elF: -60, shB: -20, elB: -60, mouth: [0.4, -0.8], brows: 0, look: [0, -0.3] });
    return spStage(cmRoom() + alex.svg + cmCloud(186, 62, 0.9));
  },
  // Face hot and red: red cheeks, steam.
  'calm-hot': (o) => {
    const alex = spActor('alex', 200, 282, 0.56, 1, { mouth: [0.3, -0.7], brows: 0, look: [0, 0] });
    const [hx, hy] = alex.at(4, -172);
    return spStage(cmRoom() + alex.svg + `<ellipse cx="${hx}" cy="${hy}" rx="30" ry="24" fill="#ff4d4d" opacity=".35"/>`
      + `<g class="sp-float" fill="none" stroke="#ff7a5a" stroke-width="5" stroke-linecap="round"><path d="M110 120 q-10 -14 0 -28 t0 -28"/><path d="M290 120 q-10 -14 0 -28 t0 -28"/><path d="M130 160 q-10 -14 0 -28"/><path d="M270 160 q-10 -14 0 -28"/></g>`);
  },
  // Hands squeezing tight: two fists with squeeze lines.
  'calm-squeeze': (o) => {
    const pose = { shF: -40, elF: -70, shB: -30, elB: -80, mouth: [0.2, -0.6], brows: 0, look: [1, 0.6], head: 6 };
    const alex = spActor('alex', 190, 282, 0.6, 1, pose);
    const h = kHand(alex, pose);
    return spStage(cmRoom() + alex.svg + `<g class="sp-wiggle" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round"><path d="M${h[0] + 14} ${h[1] - 14} l10 -10 M${h[0] + 18} ${h[1]} h14 M${h[0] + 14} ${h[1] + 14} l10 10 M${h[0] - 34} ${h[1] - 22} l-8 -10"/></g>`);
  },
  // Stop: eyes closed, a hand on the tummy, one big breath.
  'calm-stop': (o) => {
    const alex = spActor('alex', 190, 282, 0.6, 1, { shF: 10, elF: -110, happy: true, mouth: [0.05, 0.2] });
    return spStage(cmRoom() + alex.svg + kText(80, 90, kL(o, 'STOP', 'ALTO'), 34, '#ff4d4d', 5) + cmBreath(250, 160, -1));
  },
  // Breathe in slowly (smell the flower).
  'calm-in': (o) => {
    const pose = { shF: -50, elF: -80, happy: true, mouth: [0.05, 0.4] };
    const alex = spActor('alex', 170, 282, 0.62, 1, pose);
    const h = kHand(alex, pose);
    return spStage(cmRoom() + alex.svg + cmFlower(h[0] + 8, h[1] - 18, 1.1) + cmBreath(250, 150, 1) + kText(330, 210, kL(o, 'in', 'toma'), 30, '#4f9bff', 5));
  },
  // ...and out slowly (blow on the flower).
  'calm-out': (o) => {
    const pose = { shF: -50, elF: -80, happy: true, mouth: [0.45, -0.4] };
    const alex = spActor('alex', 170, 282, 0.62, 1, pose);
    const h = kHand(alex, pose);
    return spStage(cmRoom() + alex.svg + cmFlower(h[0] + 8, h[1] - 18, 1.1) + cmBreath(240, 150, -1) + kText(330, 210, kL(o, 'out', 'suelta'), 30, '#4f9bff', 5));
  },
  // Finding calm: a soft blue glow, slow sparkles.
  'calm-find': (o) => {
    const alex = spActor('alex', 200, 282, 0.6, 1, { shF: -20, elF: -10, shB: -20, elB: -10, happy: true, mouth: [0.1, 0.8] });
    return spStage(kRoom('#e2f1ff', '#c6dcee') + `<ellipse cx="200" cy="170" rx="130" ry="120" fill="#bfe0ff" opacity=".7"/>` + alex.svg
      + spSparkles([[90, 80, 0.9], [310, 70, 1], [330, 200, 0.8], [70, 200, 0.8]]));
  },
  // "Ahh, I feel better now.": arms up, a sunny smile.
  'calm-better': (o) => {
    const u = kU();
    const alex = spActor('alex', 180, 278, 0.6, 1, { shF: -95, elF: -40, shB: -150, elB: -10, happy: true, mouth: [0.6, 1] });
    return spStage(spPark(u, { sky1: '#ffe2f1', sky2: '#fff7d6' }) + alex.svg + spHeart(300, 110, 1.1) + spSparkles([[70, 70, 1], [320, 190, 0.9], [250, 40, 0.8]]));
  },
  // So loud! Noise all around (notes, zigzags), Alex holds a hand to the head.
  'calm-loud': (o) => {
    const k1 = kFriend(60, 270, 0.4, 1, { shF: -100, elF: -20, mouth: [0.9, 0.4], look: [1, 0] }, 'mint').svg, k2 = kFriend(350, 270, 0.4, -1, { shB: -150, mouth: [0.9, 0.4], look: [1, 0] }).svg;
    const alex = spActor('alex', 200, 282, 0.54, 1, { shF: -60, elF: -100, mouth: [0.3, -0.8], brows: 0, happy: true });
    const zig = (x, y) => `<path d="M${x} ${y} l10 -10 l10 10 l10 -10 l10 10" fill="none" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    return spStage(cmRoom() + k1 + k2 + alex.svg + `<g class="sp-wiggle">${zig(110, 80)}${zig(250, 70)}${zig(120, 150)}${zig(250, 150)}</g>`
      + `<g transform="translate(150 40)">${MC_EMOTE.notes}</g><g transform="translate(330 120)">${MC_EMOTE.notes}</g>`);
  },
  // "Can I go to the quiet spot?": Alex asks the teacher (bubble shows the beanbag).
  'calm-ask-quiet': (o) => {
    const t = cmTeacher(292, 278, 0.5, -1, { shF: -12, elF: -30, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 150, 278, 0.48, 1, { shF: -100, elF: -20, mouth: [0.5, 0.4], brows: 0.9, look: [1, -0.6] });
    return spStage(cmRoom() + t.svg + alex.svg
      + `<g class="sp-pop"><path d="M104 96 l-6 20 l22 -12" fill="#fff" ${spS(3)}/><rect x="30" y="18" width="140" height="84" rx="24" fill="#fff" ${spS(3)}/><path d="M104 96 l-6 20 l22 -12" fill="#fff"/></g>`
      + `<g transform="translate(100 92) scale(0.6)">${cmBeanbag(0, 0)}</g>` + `<g transform="translate(150 50)">${kText(0, 10, '?', 34, '#2f7fe0', 4)}</g>`);
  },
  // The quiet spot: Alex sits on the beanbag and breathes.
  'calm-spot': (o) => {
    const alex = spActor('alex', 186, 236, 0.56, 1, Object.assign({ shF: 10, elF: -110, happy: true, mouth: [0.05, 0.6] }, cmSit));
    return spStage(kRoom('#e2f1ff', '#c6dcee') + `<ellipse cx="200" cy="160" rx="150" ry="120" fill="#cfe7ff" opacity=".8"/>` + cmBeanbag(200, 262) + alex.svg
      + `<g transform="translate(340 222)"><rect x="-18" y="0" width="36" height="34" rx="4" fill="#ff9d6b" ${spS(3)}/><path d="M0 0 q-24 -40 -6 -56 M0 0 q20 -36 4 -60" fill="#4fae4a" ${spS(3)}/></g>` + cmBreath(256, 90, -1));
  },
  // Too hard: the block tower fell down. Frustrated.
  'calm-hard': (o) => {
    const alex = spActor('alex', 150, 282, 0.56, 1, { shF: -30, elF: -50, shB: -30, elB: -50, mouth: [0.3, -0.9], brows: 0, look: [1, 0.7], head: 6 });
    const blocks = [[250, 258, '#ff6b6b', 10], [290, 266, '#4f9bff', -20], [330, 256, '#ffd23f', 30], [280, 236, '#3fc46f', 45], [356, 270, '#c58bff', 0]]
      .map(([x, y, c, r]) => `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" rx="4" fill="${c}" ${spS(3)} transform="rotate(${r} ${x} ${y})"/>`).join('');
    return spStage(cmRoom() + alex.svg + blocks + cmCloud(150, 62, 0.7));
  },
  // "Can you help me calm down?": Alex asks Dad.
  'calm-ask-help': (o) => {
    const dad = spActor('dad', 280, 278, 0.48, -1, { shF: -30, elF: -40, head: 10, mouth: [0.2, 0.9], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 140, 278, 0.48, 1, { shF: -100, elF: -20, mouth: [0.5, -0.2], brows: 0.6, look: [1, -0.8], head: -8 });
    return spStage(cmRoom() + dad.svg + alex.svg + `<g class="sp-pop"><path d="M104 96 l-6 20 l22 -12" fill="#fff" ${spS(3)}/><rect x="40" y="22" width="130" height="80" rx="24" fill="#fff" ${spS(3)}/><path d="M104 96 l-6 20 l22 -12" fill="#fff"/></g>`
      + spHeart(88, 72, 0.9) + `<g transform="translate(136 66)">${kText(0, 12, '?', 36, '#2f7fe0', 4)}</g>`);
  },
  // Breathing together: Alex and Dad, eyes closed, slow breaths.
  'calm-together': (o) => {
    const dad = spActor('dad', 270, 278, 0.48, -1, { shF: 10, elF: -110, happy: true, mouth: [0.05, 0.6] });
    const alex = spActor('alex', 150, 278, 0.5, 1, { shF: 10, elF: -110, happy: true, mouth: [0.05, 0.6] });
    return spStage(kRoom('#e2f1ff', '#c6dcee') + dad.svg + alex.svg + spHeart(210, 70, 1) + spSparkles([[80, 80, 0.8], [350, 60, 0.8]]));
  },
});
