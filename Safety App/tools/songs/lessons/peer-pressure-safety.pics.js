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

// Peer pressure: a friend (same kid rig, blue hoodie) asks Alex to do
// something; Alex answers kindly and makes the choice.
const ppWall = (x, y, w, h) => {
  let b = '';
  for (let r = 0; r < h / 22; r++) for (let c = -1; c < w / 40 + 1; c++){
    const bx = x + c * 40 + (r % 2 ? 20 : 0), by = y + r * 22;
    if (bx + 40 <= x || bx >= x + w) continue;
    const x0 = Math.max(x, bx), x1 = Math.min(x + w, bx + 40);
    b += `<rect x="${x0}" y="${by}" width="${x1 - x0}" height="22" fill="${(r + c) % 3 ? '#e0805a' : '#d36f4a'}" stroke="#9b4a2e" stroke-width="2"/>`;
  }
  return `<g>${b}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" ${spS(3.5)}/></g>`;
};
const ppTeddy = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="-14" cy="-44" r="9" fill="#c8874f" ${spS(2.5)}/><circle cx="14" cy="-44" r="9" fill="#c8874f" ${spS(2.5)}/><ellipse cx="0" cy="-10" rx="20" ry="18" fill="#c8874f" ${spS(3)}/><circle cx="0" cy="-34" r="17" fill="#c8874f" ${spS(3)}/><ellipse cx="0" cy="-29" rx="8" ry="6" fill="#f0cfa0"/><circle cx="-6" cy="-38" r="2.5" fill="${SP_INK}"/><circle cx="6" cy="-38" r="2.5" fill="${SP_INK}"/><circle cx="0" cy="-31" r="2.5" fill="${SP_INK}"/></g>`;
const ppBall = (x, y, r) => `<g transform="translate(${x} ${y})"><g class="sp-float"><circle r="${r}" fill="#ff6b5a" ${spS(3)}/><path d="M${-r} 0 q${r} ${-r * 0.6} ${2 * r} 0 M0 ${-r} q${-r * 0.5} ${r} 0 ${2 * r}" fill="none" stroke="#fff" stroke-width="4"/></g></g>`;
const ppPalm = (a, pose, dx, dy, s) => { const h = kHand(a, pose); return `<g class="sp-pulse" style="transform-origin:${h[0] + dx}px ${h[1] + dy}px">${spPalm(h[0] + dx, h[1] + dy, s || 0.9, '#ffe0e0')}</g>`; };
const PP_UNSURE = { look: [1, -0.3], brows: 1, mouth: [0.05, -0.2] };

addPics({
  // A friend points up at a tall wall: "Climb up!" Alex isn't sure.
  'pp-wall': (o) => {
    const u = kU();
    const friend = kFriend(276, 272, 0.5, -1, { shF: -128, elF: -8, mouth: [0.6, 0.8], brows: 0.8, look: [1, -0.6] });
    const alex = spActor('alex', 88, 272, 0.5, 1, PP_UNSURE);
    return spStage(spPark(u, { trees: false }) + ppWall(150, 96, 80, 170) + friend.svg + alex.svg + spQuestion(124, 92, 0.8)
      + `<g class="sp-float"><path d="M190 80 v-28 m-12 12 l12 -14 l12 14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  },
  // Alex holds up a hand, kind but sure: "No, thank you!"
  'pp-no-thanks': (o) => {
    const u = kU();
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.4], brows: 0.4, look: [1, -0.1] };
    const alex = spActor('alex', 130, 272, 0.58, 1, pose);
    const friend = kFriend(320, 272, 0.48, -1, { mouth: [0.1, 0.1], brows: 1, look: [1, 0] });
    return spStage(spPark(u, { trees: false }) + friend.svg + alex.svg + ppPalm(alex, pose, 14, -6, 1.0)
      + spBubble(14, 14, 200, 54, kL(o, 'No, thank you!', '¡No, gracias!'), { size: 28, color: '#d7263d', tail: 'right' }));
  },
  // "I can make my own choice": Alex, hand on heart, proud; a big green check.
  'pp-choice': (o) => {
    const u = kU();
    const alex = spActor('alex', 150, 276, 0.64, 1, { shF: 0, elF: -150, shB: -150, elB: -20, mouth: [0.5, 1], happy: true });
    return spStage(spPark(u, { sky1: '#ffe2f1', sky2: '#fff7d6', trees: false }) + alex.svg + kCheck(300, 120, 2) + spHeart(286, 210, 1.1)
      + spSparkles([[60, 60, 1], [360, 40, 0.9], [240, 50, 0.7], [370, 230, 0.8]]));
  },
  // A friend whispers: "Go grab that toy!" (another kid is playing with it).
  'pp-toy': (o) => {
    const u = kU();
    const kid = kFriend(326, 272, 0.44, -1, { shF: -60, elF: -40, shB: -60, elB: -40, mouth: [0.3, 1], happy: true }, 'mint');
    const friend = kFriend(196, 272, 0.46, -1, { shB: 80, elB: 0, mouth: [0.4, 0.8], brows: 0.6, look: [1, 0] });
    const alex = spActor('alex', 76, 272, 0.46, 1, PP_UNSURE);
    return spStage(spPark(u, { trees: false }) + kid.svg + ppTeddy(292, 228, 0.9) + alex.svg + friend.svg + spQuestion(104, 104, 0.7));
  },
  // "Come on, just this once!" The friend begs, hands together; a big "1".
  'pp-once': (o) => {
    const u = kU();
    const friend = kFriend(256, 272, 0.5, -1, { shF: -70, elF: -60, shB: -70, elB: -60, mouth: [0.5, 0.6], brows: 1, look: [1, 0.1], head: 6 });
    const alex = spActor('alex', 96, 272, 0.5, 1, PP_UNSURE);
    return spStage(spPark(u, { trees: false }) + friend.svg + alex.svg
      + `<g class="sp-pop"><circle cx="330" cy="76" r="38" fill="#fff" ${spS(3)}/>${kText(330, 94, '1', 50, '#ff7a1a', 5)}</g>`
      + spQuestion(130, 96, 0.8));
  },
  // Real friends: Alex and a friend side by side, happy, hearts.
  'pp-real-friends': (o) => {
    const u = kU();
    const alex = spActor('alex', 150, 272, 0.52, 1, { shF: -30, elF: -20, mouth: [0.5, 1], happy: true });
    const friend = kFriend(250, 272, 0.52, -1, { shF: -30, elF: -20, mouth: [0.5, 1], happy: true });
    return spStage(spPark(u) + friend.svg + alex.svg + spHeart(200, 70, 1.2) + spHeart(150, 40, 0.7) + spHeart(256, 44, 0.7));
  },
  // "No, not today!" The friend nods: OK!
  'pp-not-today': (o) => {
    const u = kU();
    const pose = { shF: -98, elF: -12, mouth: [0.5, 0.6], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 128, 272, 0.54, 1, pose);
    const friend = kFriend(300, 272, 0.5, -1, { mouth: [0.4, 1], happy: true, head: 8 });
    return spStage(spPark(u, { trees: false }) + friend.svg + alex.svg + ppPalm(alex, pose, 14, -6, 0.9)
      + spBubble(250, 30, 120, 50, 'OK!', { size: 30, color: '#1e8a47', tail: 'left' }) + kCheck(352, 140, 0.9));
  },
  // "Play something else!" Alex and the friend toss a ball together.
  'pp-play': (o) => {
    const u = kU();
    const alex = spActor('alex', 100, 272, 0.5, 1, { shF: -120, elF: -20, shB: -110, elB: -20, mouth: [0.6, 1], happy: true });
    const friend = kFriend(300, 272, 0.5, -1, { shF: -120, elF: -20, shB: -110, elB: -20, mouth: [0.6, 1], happy: true });
    return spStage(spPark(u) + friend.svg + alex.svg + ppBall(200, 110, 22)
      + `<path d="M120 120 Q200 40 280 120" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 8"/>` + spSparkles([[200, 50, 0.8], [60, 70, 0.8]]));
  },
});
