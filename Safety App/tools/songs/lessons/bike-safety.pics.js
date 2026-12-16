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

// Bike safety: Alex and a little red bike. The helmet is drawn on the rig
// (inside the actor's transform) so it always sits on Alex's head, with the
// ears poking out through the vents.
function bkHelmet(pose, strapUp){
  const rot = pose && pose.head ? ` transform="rotate(${pose.head} 0 -136)"` : '';
  return `<g${rot}>`
    + (strapUp ? '' : `<path d="M-46 -182 Q-42 -138 4 -128 Q38 -132 50 -182" fill="none" stroke="${SP_INK}" stroke-width="7" stroke-linecap="round"/><path d="M-46 -182 Q-42 -138 4 -128 Q38 -132 50 -182" fill="none" stroke="#2f6fd8" stroke-width="3.5" stroke-linecap="round"/><rect x="-4" y="-135" width="16" height="12" rx="3" fill="#ffd23f" ${spS(2.5)}/>`)
    + `<path d="M-58 -180 C-60 -246 60 -248 60 -180 Z" fill="#ff4f5e" ${spS(4)}/>`
    + `<path d="M-40 -222 q40 -26 80 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`
    + `<path d="M52 -196 q26 -2 30 12 l-32 2 z" fill="#d93646" ${spS(3)}/>`
    + `<path d="M-58 -180 h118" ${spS(4)}/></g>`;
}
function bkBike(color){
  const c = color || '#ff4f5e';
  const wheel = (x) => `<circle cx="${x}" cy="-34" r="34" fill="none" stroke="${SP_INK}" stroke-width="9"/><circle cx="${x}" cy="-34" r="34" fill="none" stroke="#4a4f5c" stroke-width="5"/>`
    + `<g stroke="#b8bec9" stroke-width="2">${[0, 45, 90, 135].map(a => `<path d="M${x - 30 * Math.cos(a * Math.PI / 180)} ${-34 - 30 * Math.sin(a * Math.PI / 180)} L${x + 30 * Math.cos(a * Math.PI / 180)} ${-34 + 30 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g>`
    + `<circle cx="${x}" cy="-34" r="5" fill="#dfe6ee" ${spS(2.5)}/>`;
  return wheel(-64) + wheel(66)
    + `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-64 -34 L0 -38 L-16 -94 Z M0 -38 L48 -96 L-16 -94 M48 -96 L66 -34" stroke="${SP_INK}" stroke-width="10"/><path d="M-64 -34 L0 -38 L-16 -94 Z M0 -38 L48 -96 L-16 -94 M48 -96 L66 -34" stroke="${c}" stroke-width="5.5"/></g>`
    + `<path d="M48 -96 L42 -124 L60 -128" fill="none" stroke="${SP_INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 -96 L42 -124 L60 -128" fill="none" stroke="#8d939e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<rect x="52" y="-133" width="16" height="9" rx="4" fill="#2b2b2b"/>`
    + `<path d="M-36 -104 h34 q4 0 2 6 h-34 q-6 -6 -2 -6 z" fill="#2b2b2b"/>`
    + `<circle cx="0" cy="-38" r="9" fill="#dfe6ee" ${spS(2.5)}/>`;
}
// Alex riding: bike + rider in one group. look: pupils; legsDown: feet on the ground (stopped).
function bkRider(x, y, s, opts){
  const o = opts || {};
  const pose = Object.assign({ hipF: -80, kneeF: 92, hipB: -40, kneeB: 64, mouth: [0.3, 0.9], look: [1, 0], brows: 0.6 }, o.pose || {});
  if (o.legsDown) Object.assign(pose, { hipF: -20, kneeF: 10, hipB: 14, kneeB: 0 });
  if (typeof MOVIE_CAST !== 'undefined' && !o.armUp){
    // reach the handlebar grip
    const rig = MOVIE_CAST.alex(); let best = null;
    for (let a = -100; a <= 0; a += 2) for (let e = -60; e <= 20; e += 4){
      const h = spHandAt(rig, Object.assign({}, pose, { shF: a, elF: e }), 'F');
      const err = Math.hypot(h[0] - 78, h[1] + 86);
      if (!best || err < best.err) best = { err, a, e };
    }
    pose.shF = best.a; pose.elF = best.e; pose.shB = best.a + 6; pose.elB = best.e;
  }
  if (o.armUp) Object.assign(pose, { shF: -98, elF: -12, shB: -50, elB: -20 });
  const rigDy = o.legsDown ? -20 : -40;
  const alex = spActor('alex', 0, 0, 1, 1, pose, bkHelmet(pose));
  const f = o.face || 1;
  const h = alex.rig ? spHandAt(alex.rig, pose, 'F') : [0, 0];
  return { svg: `<g transform="translate(${x} ${y}) scale(${(s * f).toFixed(3)} ${s})">${bkBike(o.color)}<g transform="translate(-18 ${rigDy})">${alex.svg}</g></g>`, pose,
    hand: [x + (-18 + h[0]) * s * f, y + (rigDy + h[1]) * s] };
}
const bkBadge = (x, y, s, label) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-pulse" style="transform-origin:0px 0px"><path d="M0 -34 L10 -12 L34 -10 L16 6 L22 30 L0 18 L-22 30 L-16 6 L-34 -10 L-10 -12 Z" fill="#ffd23f" ${spS(3.5)}/>${kText(0, 12, label, 26, '#ff4f5e', 4)}</g></g>`;
const bkBurst = (x, y, word, col) => `<g class="sp-pop"><path d="M${x} ${y - 40} l12 22 24 -10 -6 24 24 8 -22 12 12 22 -24 -4 -4 24 -16 -18 -16 18 -4 -24 -24 4 12 -22 -22 -12 24 -8 -6 -24 24 10 z" fill="${col || '#fff36b'}" ${spS(3)}/>${kText(x, y + 8, word, 22, '#ff4f5e', 4)}</g>`;
// Alex standing with the helmet on.
function bkAlexHelmet(x, y, s, pose){ return spActor('alex', x, y, s, 1, pose, bkHelmet(pose)); }

addPics({
  // Alex rides along the park path, helmet on.
  'bike-ride': (o) => {
    const u = kU();
    const r = bkRider(176, 270, 0.62, {});
    return spStage(spPark(u) + `<path d="M0 262 Q200 248 400 260 V284 Q200 272 0 286 Z" fill="#e9dcc0" ${spS(2)}/>` + r.svg + spSpeedLines(70, 190));
  },
  // "Helmet on first!": Alex, helmet on, hands on the helmet, a big gold "1".
  'bike-helmet': (o) => {
    const u = kU();
    const pose = { shF: -125, elF: -20, shB: -125, elB: -20, happy: true, mouth: [0.6, 1] };
    const alex = bkAlexHelmet(150, 276, 0.66, pose);
    const bike = `<g transform="translate(300 268) scale(0.5)">${bkBike()}</g>`;
    return spStage(spPark(u, { trees: false }) + bike + alex.svg + bkBadge(300, 96, 1.5, '1') + spSparkles([[60, 70, 1], [250, 40, 0.8], [360, 170, 0.9]]));
  },
  // Alex puts the helmet on and buckles the strap (bike waiting behind).
  'bike-buckle': (o) => {
    const u = kU();
    const pose = { shF: -20, elF: -150, shB: -10, elB: -140, mouth: [0.1, 0.6], look: [0.4, 0.6], brows: 0.6 };
    const alex = bkAlexHelmet(160, 276, 0.66, pose);
    const bike = `<g transform="translate(310 268) scale(0.5)">${bkBike()}</g>`;
    return spStage(spPark(u, { trees: false }) + bike + alex.svg + spSparkles([[256, 100, 0.8], [70, 80, 0.9]]));
  },
  // Close-up: the buckle goes CLICK.
  'bike-click': (o) => {
    const u = kU();
    const pose = { shF: -20, elF: -150, mouth: [0.5, 0.9], look: [0.4, 0.9], brows: 0.8 };
    const alex = bkAlexHelmet(170, 336, 1.0, pose);
    return spStage(spPark(u, { trees: false }) + alex.svg + bkBurst(310, 200, kL(o, 'CLICK!', '¡CLIC!')) + spSparkles([[330, 90, 1], [60, 120, 0.9]]));
  },
  // Close-up: a little tug on the strap. Snug! (green check)
  'bike-tug': (o) => {
    const u = kU();
    const pose = { shF: -14, elF: -140, mouth: [0.3, 1], happy: true };
    const alex = bkAlexHelmet(170, 336, 1.0, pose);
    return spStage(spPark(u, { trees: false }) + alex.svg + kCheck(310, 200, 1.5) + spSparkles([[330, 90, 1], [60, 120, 0.9]]));
  },
  // A short ride: just down the street, from home to the corner. Helmet still on.
  'bike-short-ride': (o) => {
    const u = kU();
    const r = bkRider(184, 246, 0.5, {});
    const house = `<g ${spS(3)}><rect x="16" y="150" width="88" height="70" fill="#ffd6a8"/><path d="M8 152 L60 112 L112 152 Z" fill="#ff7a6b"/><rect x="48" y="182" width="24" height="38" fill="#a8693f"/></g>`;
    return spStage(spStreet(u) + house
      + `<g class="sp-float">${kText(316, 96, kL(o, 'short ride', 'paseo corto'), 26, '#fff', 5)}</g>`
      + `<path d="M120 236 H360" stroke="#fff" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/><path d="M352 226 l14 10 l-14 10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
      + r.svg);
  },
  // Short ride or long ride: the helmet goes on for both.
  'bike-short-long': (o) => {
    const u = kU();
    const short = bkRider(110, 132, 0.34, {}), long = bkRider(110, 270, 0.34, {});
    const road = (y, len) => `<path d="M60 ${y} H${60 + len}" stroke="#fff" stroke-width="6" stroke-dasharray="14 10" stroke-linecap="round"/>`;
    return spStage(`<rect width="400" height="300" fill="#dff4ff"/><rect y="0" width="400" height="148" fill="#c9f0c0"/><path d="M0 148 H400" ${spS(3)}/>`
      + `<rect x="40" y="128" width="190" height="14" rx="7" fill="#8d939e"/>${road(135, 150)}`
      + `<rect x="40" y="266" width="340" height="14" rx="7" fill="#8d939e"/>${road(273, 310)}`
      + short.svg + long.svg
      + kText(250, 74, kL(o, 'short', 'corto'), 28, '#fff', 5) + kCheck(340, 66, 1.1)
      + kText(250, 214, kL(o, 'long', 'largo'), 28, '#fff', 5) + kCheck(340, 206, 1.1));
  },
  // A car is coming down the street. Alex sees it.
  'bike-car': (o) => {
    const u = kU();
    const r = bkRider(110, 246, 0.5, { pose: { look: [1, 0.2], brows: 1, mouth: [0.2, 0] } });
    const car = typeof mcCar === 'function' ? `<g transform="translate(318 292) scale(-0.42 0.42)">${mcCar('#8ec5ff')}</g>` : '';
    return spStage(spStreet(u) + r.svg + car + spQuestion(150, 92, 0.8));
  },
  // "Stop! A car!": feet down, hand up, the car goes by.
  'bike-stop': (o) => {
    const u = kU();
    const r = bkRider(106, 248, 0.5, { legsDown: true, armUp: true, pose: { mouth: [0.7, 0.1], brows: 0.3, look: [1, 0] } });
    const car = typeof mcCar === 'function' ? `<g transform="translate(300 292) scale(-0.42 0.42)">${mcCar('#8ec5ff')}</g>` : '';
    return spStage(spStreet(u) + car + `<g opacity=".9">${spSpeedLines(400, 226)}</g>` + r.svg
      + `<g class="sp-pulse" style="transform-origin:${r.hand[0] + 8}px ${r.hand[1] - 6}px">${spPalm(r.hand[0] + 8, r.hand[1] - 6, 0.75, '#ffe0e0')}</g>`
      + spBubble(196, 18, 160, 56, kL(o, 'STOP!', '¡ALTO!'), { size: 34, color: '#d7263d', tail: 'left' }));
  },
  // Alex stops and looks both ways for cars.
  'bike-look': (o) => {
    const u = kU();
    const r = bkRider(150, 248, 0.5, { legsDown: true, pose: { look: [1, 0], brows: 0.9, mouth: [0.05, 0.3], head: -6 } });
    const eyes = (x, y, d) => `<g transform="translate(${x} ${y}) scale(${d} 1)"><g class="sp-float"><path d="M-20 0 h40 v-10 l18 16 l-18 16 v-10 h-40 z" fill="#ffd23f" ${spS(3)}/></g></g>`;
    return spStage(spStreet(u) + r.svg + eyes(310, 120, 1) + eyes(60, 120, -1));
  },
});
