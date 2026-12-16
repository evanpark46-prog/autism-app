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

// Is this okay? Alex and a friend (same kid rig, blue hoodie) ask before
// holding hands or hugging, and listen to the answer. Gentle and kind.
const dtPalm = (a, pose, dx, dy, s) => { const h = kHand(a, pose); return `<g class="sp-pulse" style="transform-origin:${h[0] + dx}px ${h[1] + dy}px">${spPalm(h[0] + dx, h[1] + dy, s || 0.9, '#ffe0e0')}</g>`; };
const dtBg = (u) => spPark(u, { sky1: '#d9efff', sky2: '#fff7e6', trees: false });
const dtAsk = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-pop"><circle r="30" fill="#fff" ${spS(3)}/>${kText(0, 15, '?', 42, '#2f7fe0', 4)}</g></g>`;
// A small "hug" sign: two hearts side by side.
const dtHug = (x, y) => spHeart(x - 14, y, 0.7) + spHeart(x + 14, y + 4, 0.7);
const DT_OK = { mouth: [0.5, 1], happy: true };
const DT_CALM = { mouth: [0.2, 0.5], brows: 0.6, look: [1, 0] };

addPics({
  // "Do you want to hold my hand?" Alex holds out a hand to the friend.
  'date-hand': (o) => {
    const u = kU();
    const pa = { shF: -78, elF: -6, mouth: [0.5, 0.8], brows: 0.8, look: [1, -0.2] };
    const alex = spActor('alex', 128, 274, 0.54, 1, pa);
    const friend = kFriend(292, 274, 0.54, -1, { mouth: [0.2, 0.4], brows: 0.9, look: [1, 0] });
    const h = kHand(alex, pa);
    return spStage(dtBg(u) + friend.svg + alex.svg + `<circle cx="${h[0]}" cy="${h[1]}" r="18" fill="none" stroke="#ff7aa5" stroke-width="4" stroke-dasharray="6 6"/>`
      + dtAsk(206, 70, 1) + spHeart(150, 60, 0.6));
  },
  // "No, not yet, I'm not ready." The friend answers kindly, a gentle hand.
  'date-not-yet': (o) => {
    const u = kU();
    const pf = { shF: -86, elF: -6, ...DT_CALM };
    const friend = kFriend(270, 274, 0.54, -1, pf);
    const alex = spActor('alex', 110, 274, 0.54, 1, { mouth: [0.2, 0.6], brows: 0.8, look: [1, 0], head: 6 });
    return spStage(dtBg(u) + alex.svg + friend.svg + dtPalm(friend, pf, -26, 0, 0.8)
      + `<g transform="translate(320 70)"><circle r="34" fill="#fff" ${spS(3)}/><path d="M0 -20 v20 l13 9" fill="none" stroke="${SP_INK}" stroke-width="5" stroke-linecap="round"/></g>`);
  },
  // "My body, my choice": hand on heart, a big green check.
  'date-my-choice': (o) => {
    const u = kU();
    const alex = spActor('alex', 150, 276, 0.64, 1, { shF: 0, elF: -150, mouth: [0.5, 1], happy: true });
    return spStage(spPark(u, { sky1: '#ffe2f1', sky2: '#fff7d6', trees: false }) + alex.svg + kCheck(300, 120, 2) + spHeart(286, 210, 1.1)
      + spSparkles([[60, 60, 1], [360, 40, 0.9], [240, 50, 0.7], [370, 230, 0.8]]));
  },
  // "Can I hug you now?" Alex asks first, arms ready, not touching yet.
  'date-ask-hug': (o) => {
    const u = kU();
    const alex = spActor('alex', 128, 274, 0.54, 1, { shF: -70, elF: -30, shB: -84, elB: -30, mouth: [0.6, 0.8], brows: 0.8, look: [1, -0.2] });
    const friend = kFriend(296, 274, 0.54, -1, { mouth: [0.2, 0.4], brows: 0.9, look: [1, 0] });
    return spStage(dtBg(u) + friend.svg + alex.svg + dtAsk(210, 66, 1) + dtHug(150, 64));
  },
  // "No, thanks, not now." The friend says no; Alex listens.
  'date-no-thanks': (o) => {
    const u = kU();
    const pf = { shF: -86, elF: -6, ...DT_CALM };
    const friend = kFriend(276, 274, 0.54, -1, pf);
    const alex = spActor('alex', 108, 274, 0.54, 1, { mouth: [0.1, 0.4], brows: 0.8, look: [1, 0], head: 6 });
    return spStage(dtBg(u) + alex.svg + friend.svg + dtPalm(friend, pf, -26, 0, 0.8)
      + spBubble(196, 22, 190, 54, kL(o, 'No, thanks.', 'No, gracias.'), { size: 28, color: '#d7263d', tail: 'right' }));
  },
  // "Okay. Thanks for telling me." Alex smiles and steps back; both happy.
  'date-ok-thanks': (o) => {
    const u = kU();
    const alex = spActor('alex', 100, 274, 0.54, 1, { shF: -30, elF: -20, ...DT_OK });
    const friend = kFriend(296, 274, 0.54, -1, { shF: -30, elF: -20, ...DT_OK });
    return spStage(dtBg(u) + alex.svg + friend.svg
      + spBubble(16, 22, 150, 54, 'OK!', { size: 30, color: '#1e8a47', tail: 'left' }) + kCheck(200, 150, 1) + spHeart(200, 82, 0.9));
  },
  // "Your body, your choice": the friend, hand on heart; Alex nods.
  'date-your-choice': (o) => {
    const u = kU();
    const alex = spActor('alex', 110, 274, 0.5, 1, { ...DT_OK, head: 8 });
    const friend = kFriend(260, 276, 0.62, -1, { shF: 0, elF: -150, mouth: [0.5, 1], happy: true });
    return spStage(spPark(u, { sky1: '#ffe2f1', sky2: '#fff7d6', trees: false }) + alex.svg + friend.svg + kCheck(350, 90, 1.3) + spHeart(352, 170, 0.9)
      + spSparkles([[40, 50, 0.8], [200, 40, 0.8]]));
  },
  // "I said yes, but now it's no": a check turns into a hand.
  'date-changed': (o) => {
    const u = kU();
    const pa = { shF: -98, elF: -12, mouth: [0.4, 0.4], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 120, 274, 0.54, 1, pa);
    const friend = kFriend(304, 274, 0.52, -1, { mouth: [0.2, 0.5], brows: 0.8, look: [1, 0] });
    return spStage(dtBg(u) + friend.svg + alex.svg + dtPalm(alex, pa, 14, -6, 0.85)
      + `<g transform="translate(160 62)">${kCheck(0, 0, 0.9)}<path d="M34 0 h44 m-12 -12 l14 12 l-14 12" fill="none" stroke="${SP_INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${kCross(112, 0, 0.9)}</g>`);
  },
  // "Changing my mind is okay": the friend smiles, OK!
  'date-mind-ok': (o) => {
    const u = kU();
    const alex = spActor('alex', 120, 274, 0.54, 1, { ...DT_OK, shF: -20 });
    const friend = kFriend(290, 274, 0.54, -1, { ...DT_OK, head: 8 });
    return spStage(dtBg(u) + alex.svg + friend.svg + kCheck(206, 90, 1.4) + spHeart(150, 56, 0.7) + spHeart(262, 50, 0.7));
  },
  // They ask again, and again: lots of question marks. Alex feels unsure.
  'date-again': (o) => {
    const u = kU();
    const friend = kFriend(290, 274, 0.54, -1, { shF: -70, elF: -60, shB: -70, elB: -60, mouth: [0.5, 0.6], brows: 1, look: [1, 0.1] });
    const alex = spActor('alex', 104, 274, 0.54, 1, { look: [1, -0.3], brows: 0.2, mouth: [0.1, -0.6] });
    return spStage(dtBg(u) + alex.svg + friend.svg + dtAsk(220, 60, 0.8) + dtAsk(286, 44, 0.9) + dtAsk(352, 70, 0.8)
      + `<g transform="translate(150 112)">${MC_EMOTE.sweat}</g>`);
  },
  // "Please stop asking." Alex, calm and sure, holds up a hand.
  'date-stop': (o) => {
    const u = kU();
    const pa = { shF: -98, elF: -12, mouth: [0.6, 0.2], brows: 0.3, look: [1, 0] };
    const alex = spActor('alex', 130, 274, 0.58, 1, pa);
    const friend = kFriend(320, 274, 0.5, -1, { mouth: [0.1, 0.2], brows: 1, look: [1, 0] });
    return spStage(dtBg(u) + friend.svg + alex.svg + dtPalm(alex, pa, 14, -6, 1.0)
      + spBubble(14, 14, 220, 54, kL(o, 'Please stop!', '¡Ya, por favor!'), { size: 28, color: '#d7263d', tail: 'right' }));
  },
});
