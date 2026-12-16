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

// Seizure: a friend (blue hoodie) lying on the floor, drawn kindly. Alex
// stays calm, moves hard things away, nothing goes in the mouth, times it.
const szRoom = () => kRoom('#fff1d6', '#e9c89e');
// friend lying on the floor, head to the left (x = feet, y = floor)
const szLying = (x, y, s, pose) => {
  const f = kFriend(0, 0, 1, 1, Object.assign({ mouth: [0.2, 0], look: [0, -0.4] }, pose || {}));
  return `<g transform="translate(${x} ${y - 34 * s}) scale(${s}) rotate(-90)">${f.svg}</g>`;
};
const szHeadAt = (x, y, s) => [x - 186 * s, y - 34 * s];
const szShake = (x, y) => `<g class="sp-wiggle" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"><path d="M${x - 70} ${y - 40} q-8 -10 0 -20"/><path d="M${x - 50} ${y - 50} q-8 -10 0 -20"/><path d="M${x + 40} ${y - 40} q8 -10 0 -20"/><path d="M${x + 60} ${y - 50} q8 -10 0 -20"/></g>`;
const szChair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g ${spS(3)}><rect x="-26" y="-50" width="52" height="10" rx="3" fill="#ff9d4d"/><rect x="-26" y="-100" width="10" height="56" fill="#ff9d4d"/><path d="M-22 -40 v40 M22 -40 v40" stroke-width="6"/></g></g>`;
const szWatch = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-10" y="-58" width="20" height="12" rx="3" fill="#8d939e" ${spS(3)}/><circle r="46" fill="#fff" ${spS(5)}/><circle r="38" fill="#e8f6ff"/>`
  + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M${(Math.sin(i * Math.PI / 6) * 32).toFixed(1)} ${(-Math.cos(i * Math.PI / 6) * 32).toFixed(1)} L${(Math.sin(i * Math.PI / 6) * 37).toFixed(1)} ${(-Math.cos(i * Math.PI / 6) * 37).toFixed(1)}" stroke="${SP_INK}" stroke-width="3"/>`).join('')
  + `<path d="M0 0 V-28" stroke="#ff4d4d" stroke-width="5" stroke-linecap="round" class="sp-spin" style="transform-origin:0px 0px"/><circle r="5" fill="${SP_INK}"/></g>`;
const szPillow = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-34 -4 q0 -16 34 -16 q34 0 34 16 q0 12 -34 12 q-34 0 -34 -12 z" fill="#ffd6ec" ${spS(3)}/></g>`;

addPics({
  // A friend falls down, shaking. Alex is surprised.
  'seiz-fall': (o) => {
    const alex = spActor('alex', 90, 270, 0.48, 1, { shF: -40, elF: -30, shB: -40, elB: -30, mouth: [0.6, -0.3], brows: 1, look: [1, 0.6] });
    return spStage(szRoom() + szLying(340, 262, 0.5) + szShake(290, 246) + alex.svg + `<g transform="translate(128 100)">${MC_EMOTE['!']}</g>`);
  },
  // "Come quick, please! My friend needs help!"
  'seiz-call': (o) => {
    const alex = spActor('alex', 90, 270, 0.5, 1, { shF: -60, elF: -120, shB: -110, elB: -20, mouth: [0.9, 0.2], brows: 0.6, look: [1, 0] });
    return spStage(szRoom() + szLying(384, 262, 0.56) + szShake(290, 246) + alex.svg
      + spBubble(118, 14, 268, 56, kL(o, 'Come quick, please!', '¡Vengan rápido!'), { size: 26, color: '#d7263d', tail: 'left' }));
  },
  // "Stop! Don't hold them down!": Alex holds up a hand.
  'seiz-dont-hold': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.2], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 90, 270, 0.52, 1, pose);
    const h = kHand(alex, pose);
    return spStage(szRoom() + szLying(384, 262, 0.56) + szShake(290, 246) + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${h[0] + 14}px ${h[1] - 6}px">${spPalm(h[0] + 14, h[1] - 6, 0.9, '#ffe0e0')}</g>`
      + spBubble(150, 14, 236, 56, kL(o, 'Don’t hold them!', '¡No lo sujetes!'), { size: 26, color: '#d7263d', tail: 'left' }));
  },
  // "I'll stay here": Alex stays close by, calm, with a heart.
  'seiz-stay': (o) => {
    const alex = spActor('alex', 120, 270, 0.5, 1, { shF: -40, elF: -20, mouth: [0.2, 0.6], brows: 0.8, look: [1, 0.7], head: 6 });
    return spStage(szRoom() + szLying(384, 262, 0.56) + alex.svg + spHeart(180, 110, 1));
  },
  // "Stay calm, get a grown-up": a calm breath, and Dad hurries in.
  'seiz-calm': (o) => {
    const alex = spActor('alex', 110, 270, 0.5, 1, { shF: 10, elF: -110, happy: true, mouth: [0.05, 0.4] });
    const dad = spActor('dad', 320, 270, 0.46, -1, { hipF: -45, kneeF: 55, hipB: 40, kneeB: 50, shF: 50, elF: -80, shB: -60, elB: -50, mouth: [0.3, 0.6], brows: 1, look: [1, 0.3] });
    return spStage(szRoom() + `<g class="sp-dash">${dad.svg}</g><g transform="translate(400 0) scale(-1 1)">${spSpeedLines(30, 150)}</g>` + alex.svg
      + `<g class="sp-float" fill="none" stroke="#4f9bff" stroke-width="5" stroke-linecap="round"><path d="M160 120 q16 -10 32 0 t32 0"/><path d="M160 142 q16 -10 32 0 t24 0"/></g>`);
  },
  // Move the hard things far away (Alex slides a chair away).
  'seiz-move': (o) => {
    const alex = spActor('alex', 170, 270, 0.48, -1, { shF: -80, elF: -10, shB: -80, elB: -10, hipF: -20, kneeF: 10, hipB: 20, mouth: [0.3, 0.6], brows: 0.8, look: [1, 0] });
    return spStage(szRoom() + szLying(384, 262, 0.56) + szChair(96, 262, 1) + alex.svg
      + `<g class="sp-float"><path d="M70 150 h-36 v-12 l-22 20 l22 20 v-12 h36 z" fill="#ffd23f" ${spS(3)}/></g>`);
  },
  // Nothing in their mouth: a big "no" over a spoon and a finger.
  'seiz-mouth': (o) => {
    const mouth = `<g transform="translate(104 156)"><path d="M-64 -14 q64 -22 128 0 q-10 70 -64 70 q-54 0 -64 -70 z" fill="#7a2a3c" ${spS(4)}/><path d="M-40 30 q40 -26 80 0 q-12 22 -40 22 q-28 0 -40 -22 z" fill="#ff7a9a"/><path d="M-60 -12 q60 14 120 0 v10 q-60 12 -120 0 z" fill="#fff" ${spS(2.5)}/></g>`;
    const spoon = `<g transform="translate(290 150) rotate(-90)"><rect x="-8" y="0" width="16" height="80" rx="8" fill="#c9ccd6" ${spS(3)}/><ellipse cx="0" cy="-18" rx="20" ry="26" fill="#c9ccd6" ${spS(3)}/></g>`;
    return spStage(`<rect width="400" height="300" fill="#fff6dd"/>` + mouth + spoon + kNo(300, 150, 74));
  },
  // Time how long it lasts: a big stopwatch.
  'seiz-timer': (o) => {
    const alex = spActor('alex', 100, 270, 0.5, 1, { shF: -95, elF: -10, mouth: [0.2, 0.5], brows: 0.8, look: [1, -0.3] });
    return spStage(szRoom() + alex.svg + szWatch(270, 130, 1.5));
  },
  // Something soft under their head.
  'seiz-pillow': (o) => {
    const [hx, hy] = szHeadAt(384, 262, 0.56);
    const alex = spActor('alex', 90, 270, 0.48, 1, { shF: -60, elF: -30, shB: -60, elB: -30, mouth: [0.2, 0.7], brows: 0.8, look: [1, 0.7], head: 6 });
    return spStage(szRoom() + szPillow(hx, hy + 22) + szLying(384, 262, 0.56) + alex.svg + spHeart(hx, hy - 60, 0.8));
  },
  // After: the friend rests, tired. Alex sits close by.
  'seiz-rest': (o) => {
    const [hx, hy] = szHeadAt(384, 262, 0.56);
    const alex = spActor('alex', 90, 270, 0.48, 1, { mouth: [0.2, 0.7], brows: 0.8, look: [1, 0.6], head: 6 });
    return spStage(szRoom() + szPillow(hx, hy + 22) + szLying(384, 262, 0.56, { happy: true, mouth: [0.05, 0.3] }) + alex.svg
      + `<g class="sp-float">${kText(hx + 20, hy - 56, 'z', 26, '#4f9bff', 3)}${kText(hx + 40, hy - 80, 'Z', 32, '#4f9bff', 3)}</g>`);
  },
  // "You're safe. You can rest now." Kind words, a heart.
  'seiz-safe': (o) => {
    const [hx, hy] = szHeadAt(384, 262, 0.56);
    const alex = spActor('alex', 100, 270, 0.5, 1, { shF: -60, elF: -20, mouth: [0.4, 1], brows: 0.9, look: [1, 0.6], head: 6 });
    return spStage(szRoom() + szPillow(hx, hy + 22) + szLying(384, 262, 0.56, { happy: true, mouth: [0.05, 0.4] }) + alex.svg
      + spBubble(130, 30, 190, 54, kL(o, 'You’re safe.', 'Estás a salvo.'), { size: 26, color: '#1e8a47', tail: 'left' }) + spHeart(352, 70, 1));
  },
});
