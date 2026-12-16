// Street safety: a side view of a sidewalk, the curb and the road, so the
// curb (where we STOP) is always easy to see.
const stU = () => 'sp' + (++spUid);
const stL = (o, en, es) => (o.lang === 'es' ? es : en);
const stText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
const ST_CURB = 196; // x where the sidewalk ends and the road begins
// sky + buildings + sidewalk (left) + curb + road (right)
function stScene(u, o){
  const opts = o || {};
  const cx = opts.curb == null ? ST_CURB : opts.curb;
  return `<defs><linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs>`
    + `<rect width="400" height="300" fill="url(#${u}sky)"/>`
    + `<g class="sp-cloud" fill="#fff"><ellipse cx="300" cy="40" rx="30" ry="12"/><ellipse cx="318" cy="32" rx="18" ry="12"/></g>`
    + `<g ${spS(2.5)}><rect x="-4" y="104" width="86" height="130" fill="#ffb27a"/><rect x="82" y="128" width="72" height="106" fill="#ffe08a"/><rect x="250" y="116" width="80" height="118" fill="#a8c8ff"/><rect x="330" y="140" width="74" height="94" fill="#c9b6ff"/></g>`
    + `<g fill="#fff" ${spS(2)}><rect x="14" y="120" width="22" height="22"/><rect x="50" y="120" width="22" height="22"/><rect x="96" y="144" width="18" height="18"/><rect x="124" y="144" width="18" height="18"/><rect x="264" y="132" width="20" height="20"/><rect x="298" y="132" width="20" height="20"/><rect x="346" y="156" width="20" height="20"/></g>`
    + `<rect x="-4" y="232" width="408" height="20" fill="#d9d4cc" ${spS(2)}/>`
    // road (far lane) + near sidewalk + curb face
    + `<rect x="${cx}" y="252" width="${404 - cx}" height="52" fill="#6b6f78"/>`
    + (opts.zebra ? `<g fill="#fff">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${cx + 14 + i * 34}" y="258" width="20" height="40" rx="2"/>`).join('')}</g>` : `<g fill="#f5d33f">${[0, 1, 2].map(i => `<rect x="${cx + 26 + i * 70}" y="276" width="38" height="6" rx="3"/>`).join('')}</g>`)
    + `<rect x="-4" y="244" width="${cx + 4}" height="60" fill="#e9e4dc" ${spS(2.5)}/>`
    + `<rect x="${cx - 10}" y="244" width="10" height="60" fill="#cfc8bd" ${spS(2.5)}/>`
    + (opts.redLine ? `<rect class="sp-pulse" style="transform-origin:${cx - 5}px 270px" x="${cx - 12}" y="242" width="14" height="62" rx="4" fill="#ff4d4d" ${spS(2.5)}/>` : '');
}
const stCar = (x, y, s, color, face) => (typeof mcCar === 'function' ? `<g transform="translate(${x} ${y}) scale(${s * (face || 1)} ${s})">${mcCar(color)}</g>` : '');
// small "walk" light on a pole
function stWalkSign(x, y, walk){
  return `<g><rect x="${x - 4}" y="${y}" width="8" height="${300 - y}" fill="#7a7f88" ${spS(2.5)}/>`
    + `<rect x="${x - 26}" y="${y - 52}" width="52" height="56" rx="8" fill="#2f3340" ${spS(3)}/>`
    + (walk
      ? `<g transform="translate(${x} ${y - 24})" fill="#fff"><circle cx="2" cy="-16" r="5"/><path d="M-2 -10 l-6 14 l4 2 l4 -8 v14 l-6 14 l5 2 l6 -13 l6 13 l5 -2 l-7 -16 v-10 l7 6 l3 -3 l-9 -10 z"/></g>`
      : `<g transform="translate(${x} ${y - 24})"><path d="M-12 14 v-16 q0 -4 4 -4 v-8 q0 -4 3 -4 q3 0 3 4 v-2 q0 -4 3 -4 q3 0 3 4 v2 q0 -4 3 -4 q3 0 3 4 v14 l3 -4 q3 -3 5 0 l-6 14 z" fill="#ff7a3d"/></g>`)
    + `</g>`;
}
function stArrow(x, y, dir, color, label){
  const d = dir < 0 ? -1 : 1;
  return `<g transform="translate(${x} ${y})"><path d="M${-22 * d} -9 h${22 * d} v-12 l${22 * d} 21 l${-22 * d} 21 v-12 h${-22 * d} z" fill="${color}" ${spS(3)}/>`
    + (label ? stText(0, 40, label, 18, '#fff', 4) : '') + `</g>`;
}
// Alex (front) holding hands with Dad (a step behind, to the left). Both arm
// angles are solved so Dad's hand lands right on Alex's hand.
function stHandInHand(x, y, s, walk){
  const ap = walk ? { hipF: -30, kneeF: 30, hipB: 26, kneeB: 20, elB: -6, shF: -20, mouth: [0.3, 0.8], look: [1, 0] } : { elB: -6, mouth: [0.2, 0.7], look: [-0.6, -0.6], brows: 0.6 };
  const dp = walk ? { hipF: -24, kneeF: 22, hipB: 20, kneeB: 16, elF: 6, shB: 20, mouth: [0.2, 0.9], look: [1, 0.4] } : { elF: 6, mouth: [0.2, 0.9], look: [1, 0.5], head: 6 };
  if (typeof MOVIE_CAST === 'undefined') return { svg: '', hand: [x, y] };
  const ds = s * 0.86, dx = x - 84 * s / 0.5;
  const arig = MOVIE_CAST.alex(), drig = MOVIE_CAST.dad();
  let best = null;
  for (let a = 0; a <= 130; a += 2){
    const ha = spHandAt(arig, Object.assign({}, ap, { shB: a }), 'B');
    const hx = x + ha[0] * s, hy = y + ha[1] * s;
    for (let d = -90; d <= 10; d += 2){
      const hd = spHandAt(drig, Object.assign({}, dp, { shF: d }), 'F');
      const err = Math.hypot(dx + hd[0] * ds - hx, y + hd[1] * ds - hy);
      if (!best || err < best.err) best = { err, a, d, hx, hy };
    }
  }
  ap.shB = best.a; dp.shF = best.d;
  const dad = spActor('dad', dx, y, ds, 1, dp);
  const alex = spActor('alex', x, y, s, 1, ap);
  return { svg: dad.svg + alex.svg + spHeart(best.hx + 2, best.hy - 24, 0.5), hand: [best.hx, best.hy] };
}

addPics({
  // Cars zoom by on a busy street; Alex waits on the sidewalk with Dad.
  'street-cars': (o) => {
    const u = stU();
    const dad = spActor('dad', 70, 252, 0.4, 1, { shF: -20, mouth: [0.1, 0.6], look: [1, 0.2] });
    const alex = spActor('alex', 130, 252, 0.44, 1, { mouth: [0.5, 0.3], brows: 1, look: [1, 0] });
    return spStage(stScene(u) + dad.svg + alex.svg
      + `<g class="sp-dash">${stCar(320, 292, 0.36, '#ff6b6b', -1)}${spSpeedLines(400, 236)}</g>`
      + stText(318, 96, stL(o, 'ZOOM!', '¡ZUM!'), 34, '#ffd84d', 5));
  },
  // At the edge of the street: what do I do?
  'street-what': (o) => {
    const u = stU();
    const alex = spActor('alex', 150, 252, 0.5, 1, { shF: -150, elF: -130, mouth: [0.1, -0.1], brows: 1, look: [1, -0.6], head: -6 });
    return spStage(stScene(u) + alex.svg + stCar(330, 292, 0.34, '#8ec5ff', -1) + spQuestion(218, 96, 1) + spQuestion(250, 76, 0.7, '#ff7a1a'));
  },
  // STOP at the curb: Alex's toes stop right at the edge (red line).
  'street-stop-curb': (o) => {
    const u = stU();
    const pose = { shF: -98, elF: -12, mouth: [0.5, 0.2], brows: 0.6, look: [1, 0] };
    const alex = spActor('alex', ST_CURB - 34, 250, 0.52, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 160];
    return spStage(stScene(u, { redLine: true }) + alex.svg + spPalm(hand[0] + 16, hand[1] - 4, 0.95, '#ffe0e0')
      + spBubble(250, 40, 136, 54, stL(o, 'STOP!', '¡ALTO!'), { size: 32, color: '#d7263d', tail: 'left' }));
  },
  // Hold my hand: Alex reaches up and holds Dad's hand.
  'street-hold-hand': (o) => {
    const u = stU();
    const h = stHandInHand(160, 250, 0.5, false);
    return spStage(stScene(u, { curb: 260, redLine: true }) + h.svg);
  },
  // Look left, right, left (arrows 1-2-3).
  'street-look': (o) => {
    const u = stU();
    const alex = spActor('alex', 200, 286, 0.52, 1, { mouth: [0.2, 0.4], brows: 0.8, look: [-1, 0], head: -4 });
    const l = stL(o, ['LEFT', 'RIGHT', 'LEFT'], ['IZQUIERDA', 'DERECHA', 'IZQUIERDA']);
    const tile = (x, dir, col, n, word) => `<g transform="translate(${x} 0)"><rect x="-56" y="12" width="112" height="86" rx="18" fill="#fff" opacity=".92" ${spS(3)}/>`
      + stArrow(0, 46, dir, col) + `<circle cx="-40" cy="28" r="13" fill="${col}" ${spS(2.5)}/>` + stText(-40, 34, String(n), 17, '#fff', 0)
      + stText(0, 90, word, word.length > 6 ? 13 : 17, col, 0) + `</g>`;
    return spStage(stScene(u, { curb: 404 }) + stCar(40, 296, 0.22, '#ff6b6b', 1) + stCar(360, 296, 0.22, '#8ec5ff', -1) + alex.svg
      + tile(72, -1, '#ff7a3d', 1, l[0]) + tile(200, 1, '#1e9e57', 2, l[1]) + tile(328, -1, '#ff7a3d', 3, l[2]));
  },
  // Walk (don't run) across the crosswalk holding hands; the walk light is on.
  'street-walk': (o) => {
    const u = stU();
    const h = stHandInHand(250, 278, 0.44, true);
    return spStage(stScene(u, { curb: 120, zebra: true }) + stWalkSign(70, 150, true) + h.svg
      + spBubble(250, 26, 140, 50, stL(o, 'WALK', 'CAMINA'), { size: 28, color: '#1e8a47', tail: 'left' }));
  },
  // A friend (Nutty) waves from across the street.
  'street-friend': (o) => {
    const u = stU();
    const alex = spActor('alex', 110, 252, 0.48, 1, { shF: -150, elF: -20, mouth: [0.5, 0.9], brows: 1, look: [1, -0.2] });
    const nutty = spActor('nutty', 340, 236, 0.62, -1, { shF: -165, elF: -10, mouth: [0.5, 1], happy: true });
    return spStage(stScene(u) + nutty.svg + alex.svg + stCar(280, 294, 0.3, '#ffd84d', 1) + spHeart(340, 120, 0.7));
  },
  // I want to run! (Alex leans toward the street, but stays.)
  'street-want-run': (o) => {
    const u = stU();
    const alex = spActor('alex', ST_CURB - 40, 250, 0.5, 1, { hipF: -30, kneeF: 30, hipB: 20, kneeB: 20, shF: -100, elF: -10, shB: 40, mouth: [0.4, 0.5], brows: 1, look: [1, -0.2] });
    const nutty = spActor('nutty', 350, 236, 0.56, -1, { shF: -165, elF: -10, mouth: [0.5, 1], happy: true });
    return spStage(stScene(u, { redLine: true }) + nutty.svg + alex.svg + stCar(290, 294, 0.32, '#ff6b6b', -1)
      + `<g class="sp-pop">${stText(ST_CURB - 10, 70, '!', 54, '#ff7a1a', 5)}</g>`);
  },
  // Oh no! The ball rolls into the street.
  'street-ball': (o) => {
    const u = stU();
    const alex = spActor('alex', 110, 250, 0.5, 1, { shF: -100, elF: -10, shB: -60, mouth: [0.7, -0.2], brows: 1, look: [1, 0.6] });
    const ball = `<g class="sp-dash"><g transform="translate(280 270)"><circle r="20" fill="#ff5d8f" ${spS(3)}/><path d="M-20 0 q20 -12 40 0 M0 -20 q-12 20 0 40" fill="none" stroke="#fff" stroke-width="4"/></g></g>`;
    return spStage(stScene(u) + alex.svg + ball + spSpeedLines(250, 256));
  },
  // Stay on the curb: Alex stays back on the sidewalk; the ball waits in the street.
  'street-stay-curb': (o) => {
    const u = stU();
    const alex = spActor('alex', ST_CURB - 50, 250, 0.5, 1, { shF: -10, shB: 10, mouth: [0.2, 0.5], brows: 0.6, look: [1, 0.5] });
    const ball = `<g transform="translate(300 272)"><circle r="20" fill="#ff5d8f" ${spS(3)}/><path d="M-20 0 q20 -12 40 0 M0 -20 q-12 20 0 40" fill="none" stroke="#fff" stroke-width="4"/></g>`;
    return spStage(stScene(u, { redLine: true }) + alex.svg + ball
      + `<g class="sp-pop"><circle cx="${ST_CURB - 50}" cy="64" r="26" fill="#3fc46f" ${spS(3)}/><path d="M${ST_CURB - 62} 64 l9 9 l16 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  },
  // Can you get it, please? Alex asks Dad; Dad gets the ball.
  'street-ask': (o) => {
    const u = stU();
    const alex = spActor('alex', 70, 250, 0.48, 1, { shF: -110, elF: -20, mouth: [0.6, 0.6], brows: 0.9, look: [1, -0.4] });
    const dad = spActor('dad', 180, 250, 0.4, 1, { shF: -60, elF: -20, mouth: [0.3, 1], brows: 1, look: [1, 0.6], head: 8 });
    const ball = `<g transform="translate(300 272)"><circle r="20" fill="#ff5d8f" ${spS(3)}/><path d="M-20 0 q20 -12 40 0 M0 -20 q-12 20 0 40" fill="none" stroke="#fff" stroke-width="4"/></g>`;
    return spStage(stScene(u) + dad.svg + alex.svg + ball
      + spBubble(196, 14, 194, 54, stL(o, 'Please?', '¿Me ayudas?'), { size: 28, tail: 'left' }));
  },
});
