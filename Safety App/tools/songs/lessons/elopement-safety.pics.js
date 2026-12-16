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

// Staying with my grown-up: Alex and Dad at the park and a busy market.
const elWalk = { hipF: -28, kneeF: 24, hipB: 22, kneeB: 22 };
const elMarket = (u) => `<rect width="400" height="300" fill="#ffe9c7"/>`
  + `<g ${spS(3)}><rect x="10" y="70" width="110" height="120" fill="#ffd0a0"/><path d="M4 76 h122 l-10 -30 h-102 z" fill="#ff6b6b"/><rect x="150" y="80" width="110" height="110" fill="#c9e6ff"/><path d="M144 86 h122 l-10 -30 h-102 z" fill="#3fc46f"/><rect x="290" y="70" width="110" height="120" fill="#ffe08a"/><path d="M284 76 h122 l-10 -30 h-102 z" fill="#4f9bff"/></g>`
  + `<g fill="#fff" opacity=".7"><path d="M14 50 h10 l-5 22z M34 50 h10 l-5 22z M54 50 h10 l-5 22z M74 50 h10 l-5 22z M94 50 h10 l-5 22z"/></g>`
  + `<rect y="190" width="400" height="110" fill="#d9cbb5"/><path d="M0 190 H400" ${spS(3)}/>`;

addPics({
  // Alex spots a shiny red balloon and points. Dad is right there.
  'elope-balloon': (o) => {
    const u = kU();
    const alex = spActor('alex', 150, 272, 0.5, 1, { shF: -105, elF: -10, mouth: [0.7, 1], brows: 1, look: [1, -0.6], head: -6 });
    const dad = spActor('dad', 60, 272, 0.44, 1, { mouth: [0.2, 0.8], look: [1, 0], brows: 0.6 });
    return spStage(spPark(u, { trees: false }) + dad.svg + alex.svg + kBalloon(310, 90, 1.3) + kBalloon(350, 120, 0.9, '#4f9bff') + spSparkles([[290, 40, 0.8], [380, 70, 0.7]]));
  },
  // Stop. A big breath in (eyes closed, hand on tummy).
  'elope-breathe': (o) => {
    const u = kU();
    const alex = spActor('alex', 170, 276, 0.62, 1, { shF: 10, elF: -110, happy: true, mouth: [0.05, 0.3] });
    return spStage(spPark(u, { trees: false }) + alex.svg + kBalloon(340, 110, 0.9)
      + `<g class="sp-float" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M250 120 q20 -14 40 0 t40 0"/><path d="M250 146 q20 -14 40 0 t30 0"/></g>`
      + kText(80, 90, kL(o, 'STOP', 'ALTO'), 34, '#ff4d4d', 5));
  },
  // "I stay with my grown-up": hand in hand with Dad.
  'elope-stay': (o) => {
    const u = kU();
    const h = kHold(150, 262, 274, 0.5, 0.5, { mouth: [0.5, 1], happy: true }, { mouth: [0.3, 1], brows: 1, look: [1, 0.6], head: 8 });
    return spStage(spPark(u) + h.grown.svg + h.alex.svg + spHeart(200, 90, 1.1));
  },
  // "Before I go, I ask": Alex looks up at Dad with a question (and the balloon).
  'elope-ask': (o) => {
    const u = kU();
    const alex = spActor('alex', 140, 274, 0.5, 1, { shF: -100, elF: -20, mouth: [0.5, 0.5], brows: 0.9, look: [1, -0.8], head: -8 });
    const dad = spActor('dad', 268, 274, 0.5, -1, { shF: -12, elF: -30, head: 12, mouth: [0.2, 0.9], brows: 0.9, look: [1, 0.7] });
    return spStage(spPark(u) + dad.svg + alex.svg
      + `<g class="sp-pop"><path d="M104 88 l-6 20 l22 -12" fill="#fff" ${spS(3)}/><rect x="40" y="20" width="110" height="74" rx="24" fill="#fff" ${spS(3)}/><path d="M104 88 l-6 20 l22 -12" fill="#fff"/></g>`
      + kBalloon(78, 50, 0.55) + spQuestion(124, 80, 0.75));
  },
  // "Not without my grown-up!": Alex and Dad go see it together.
  'elope-not-without': (o) => {
    const u = kU();
    const a = spActor('alex', 190, 274, 0.48, 1, Object.assign({ shB: 20, mouth: [0.5, 1], happy: true }, elWalk, { shF: 20, elF: -10 }));
    const d = spActor('dad', 110, 274, 0.48, 1, Object.assign({ shF: -46, elF: -20, mouth: [0.3, 1], brows: 0.8, look: [1, 0.4] }, elWalk));
    return spStage(spPark(u, { trees: false }) + d.svg + a.svg + kBalloon(330, 110, 1.1) + kCheck(300, 220, 1.2) + spHeart(160, 80, 0.9));
  },
  // Dad walks on ahead (back turned, walking right). Alex is behind.
  'elope-ahead': (o) => {
    const u = kU();
    const d = spActor('dad', 300, 274, 0.46, 1, Object.assign({ shF: 20, shB: -20, mouth: [0.2, 0.6], look: [1, 0] }, elWalk));
    const a = spActor('alex', 90, 274, 0.46, 1, { mouth: [0.3, -0.2], brows: 1, look: [1, -0.2] });
    return spStage(elMarket(u) + d.svg + a.svg + `<path d="M150 250 H230" stroke="#fff" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>` + spQuestion(70, 130, 0.8));
  },
  // "Wait for me!": Alex calls out, Dad turns around.
  'elope-wait': (o) => {
    const u = kU();
    const d = spActor('dad', 312, 274, 0.46, -1, { shF: -40, elF: -30, mouth: [0.4, 0.8], brows: 1, look: [1, 0] });
    const a = spActor('alex', 100, 274, 0.5, 1, { shF: -150, elF: -40, shB: -110, elB: -30, mouth: [0.8, 0.3], brows: 0.8, look: [1, 0] });
    return spStage(elMarket(u) + d.svg + a.svg + spBubble(130, 20, 200, 56, kL(o, 'Wait for me!', '¡Espérame!'), { size: 30, color: '#1f5fc7', tail: 'left' }));
  },
  // A busy place: lots of people. Alex holds Dad's hand.
  'elope-crowd': (o) => {
    const u = kU();
    const crowd = spActor('goat', 50, 236, 0.3, 1, { mouth: [0.1, 0.5] }).svg + kGrownup('bear', 360, 236, 0.3, -1, { mouth: [0.1, 0.5] }, ['#ec3b2e']).svg
      + kGrownup('goat', 300, 232, 0.28, -1, { mouth: [0.1, 0.5] }, ['#ff8a5c', '#e06a3c']).svg + kFriend(100, 232, 0.3, 1, { mouth: [0.2, 0.8] }, 'mint').svg;
    const h = kHold(160, 262, 286, 0.48, 0.48, { mouth: [0.4, 1], look: [1, -0.4], brows: 0.7 }, { mouth: [0.3, 1], brows: 1, look: [1, 0.6], head: 8 });
    return spStage(elMarket(u) + crowd + h.grown.svg + h.alex.svg + spHeart(210, 96, 0.9));
  },
  // Dad holds up a hand: "Stop!"
  'elope-told-stop': (o) => {
    const u = kU();
    const pose = { shF: -86, elF: -6, mouth: [0.6, 0.2], brows: 0.6, look: [1, 0.4] };
    const d = spActor('dad', 310, 274, 0.46, -1, pose);
    const hand = kHand(d, pose);
    const a = spActor('alex', 110, 274, 0.48, 1, Object.assign({ mouth: [0.3, 0.2], brows: 1, look: [1, -0.2] }, elWalk));
    return spStage(spPark(u, { trees: false }) + a.svg + d.svg + `<g class="sp-pulse" style="transform-origin:${hand[0] - 22}px ${hand[1] - 2}px">${spPalm(hand[0] - 22, hand[1] - 2, 0.9, '#fff')}</g>`
      + spBubble(250, 16, 130, 54, kL(o, 'Stop!', '¡Alto!'), { size: 32, color: '#d7263d', tail: 'right' }));
  },
  // Freeze! Alex stops still as a statue.
  'elope-freeze': (o) => {
    const u = kU();
    const a = spActor('alex', 190, 276, 0.62, 1, { shF: 0, shB: 0, mouth: [0.05, 0.1], brows: 0.8, look: [0, 0] });
    const stopSign = `<g transform="translate(336 150)"><rect x="-4" y="0" width="8" height="120" fill="#8d939e" ${spS(2.5)}/><path d="M-26 -62 h22 l18 18 v26 l-18 18 h-22 l-18 -18 v-26 z" transform="translate(4 0)" fill="#ff4d4d" ${spS(3)}/>${kText(0, -26, kL(o, 'STOP', 'ALTO'), 17, '#fff', 0)}</g>`;
    return spStage(spPark(u, { trees: false }) + stopSign + a.svg
      + `<g stroke="#2f9ae0" stroke-width="5" stroke-linecap="round"><path d="M110 120 l-18 -10 M106 160 h-22 M112 200 l-18 10 M270 120 l18 -10 M274 160 h22 M268 200 l18 10"/></g>`);
  },
  // "I wait right here": standing still on the spot, Dad close by.
  'elope-still': (o) => {
    const u = kU();
    const a = spActor('alex', 150, 268, 0.52, 1, { mouth: [0.3, 1], look: [1, 0], brows: 0.6 });
    const d = spActor('dad', 300, 270, 0.48, -1, { shF: -30, elF: -30, mouth: [0.4, 1], brows: 1, look: [1, 0.5] });
    return spStage(spPark(u, { trees: false }) + `<ellipse cx="150" cy="270" rx="46" ry="12" fill="#ffd23f" ${spS(3)}/>` + d.svg + a.svg + kCheck(76, 120, 1.1));
  },
});
