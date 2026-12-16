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

// First aid: someone gets hurt -> get a grown-up, quick. A friend (blue
// hoodie) sits on the grass; the kitchen has a stove and a sink.
const faSitOut = { hipF: -90, kneeF: 0, hipB: -86, kneeB: 0 };
const faFriendDown = (x, ground, s, pose) => kFriend(x, ground + 64 * s, s, 1, Object.assign({}, faSitOut, pose));
const faTears = (x, y) => `<g class="sp-float" fill="#7cc8ff" ${spS(2)}><path d="M${x} ${y} q6 9 0 14 q-6 -5 0 -14 z"/><path d="M${x + 26} ${y + 4} q6 9 0 14 q-6 -5 0 -14 z"/></g>`;
const faKitchen = () => kRoom('#fff4d6', '#d9c3a3')
  + `<g ${spS(3)}><rect x="200" y="150" width="200" height="78" fill="#f2f2f2"/><rect x="200" y="140" width="200" height="14" fill="#b88a5a"/><rect x="220" y="166" width="70" height="50" rx="4" fill="#d9dde3"/><rect x="310" y="166" width="70" height="50" rx="4" fill="#d9dde3"/></g>`;
const faPan = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-18" width="80" height="22" rx="8" fill="#4a4f5c" ${spS(3)}/><rect x="38" y="-14" width="50" height="10" rx="5" fill="#2b2b2b"/><g class="sp-float" fill="none" stroke="#ff7a5a" stroke-width="5" stroke-linecap="round"><path d="M-20 -26 q-8 -12 0 -24 t0 -24"/><path d="M0 -30 q-8 -12 0 -24 t0 -24"/><path d="M20 -26 q-8 -12 0 -24 t0 -24"/></g></g>`;
const faDrop = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0 -30 q22 28 0 40 q-22 -12 0 -40 z" fill="#e5383b" ${spS(3)}/></g>`;
const faPhone = (x, y, s, label) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-40" y="-70" width="80" height="140" rx="14" fill="#4a4f5c" ${spS(4)}/><rect x="-32" y="-56" width="64" height="104" rx="6" fill="#9fdcff"/>${kText(0, 4, label, 26, '#d7263d', 4)}<circle cx="0" cy="58" r="6" fill="#dfe6ee"/></g>`;

addPics({
  // Someone gets hurt: a friend sits on the grass, crying. Alex sees.
  'fa-hurt': (o) => {
    const u = kU();
    const f = faFriendDown(220, 262, 0.48, { shF: -50, elF: -40, mouth: [0.5, -0.9], brows: 0, look: [0, 0.6] });
    const [tx, ty] = f.at(-6, -168);
    const alex = spActor('alex', 110, 268, 0.48, 1, { mouth: [0.4, -0.3], brows: 1, look: [1, 0.6] });
    return spStage(spPark(u) + alex.svg + f.svg + faTears(tx, ty) + spQuestion(140, 96, 0.7, '#ff7a1a'));
  },
  // A friend falls and gets a cut on the knee.
  'fa-cut': (o) => {
    const u = kU();
    const f = faFriendDown(170, 262, 0.56, { shF: -60, elF: -10, mouth: [0.5, -0.9], brows: 0, look: [1, 0.8], head: 8 });
    const k = f.at(50, -64);
    return spStage(spPark(u, { trees: false }) + f.svg + `<ellipse cx="${k[0]}" cy="${k[1] - 6}" rx="11" ry="7" fill="#e5383b" ${spS(2.5)}/>` + faDrop(k[0] + 4, k[1] + 22, 0.4)
      + `<g class="sp-pulse" style="transform-origin:${k[0]}px ${k[1]}px" fill="none" stroke="#e5383b" stroke-width="4" stroke-linecap="round"><path d="M${k[0] - 16} ${k[1] - 26} l-8 -10 M${k[0]} ${k[1] - 30} v-12 M${k[0] + 16} ${k[1] - 26} l8 -10"/></g>`);
  },
  // Don't touch the blood: Alex keeps hands back; a big "no" over a drop.
  'fa-no-touch': (o) => {
    const u = kU();
    const alex = spActor('alex', 130, 274, 0.58, 1, { shF: 30, elF: -20, shB: 30, mouth: [0.3, -0.2], brows: 0.6, look: [1, 0.3] });
    return spStage(spPark(u, { trees: false }) + alex.svg + faDrop(292, 160, 1.6) + kNo(292, 150, 56));
  },
  // "Come quick! Someone is hurt!": Alex calls, Dad hurries over.
  'fa-come-quick': (o) => {
    const u = kU();
    const alex = spActor('alex', 110, 272, 0.5, 1, { shF: -60, elF: -120, shB: -110, elB: -20, mouth: [0.9, 0.2], brows: 0.6, look: [1, 0] });
    const dad = spActor('dad', 310, 272, 0.46, -1, { hipF: -45, kneeF: 55, hipB: 40, kneeB: 50, shF: 50, elF: -80, shB: -60, elB: -50, mouth: [0.5, 0.2], brows: 1, look: [1, 0] });
    return spStage(spPark(u) + `<g class="sp-dash">${dad.svg}</g>` + `<g transform="translate(400 0) scale(-1 1)">${spSpeedLines(30, 150)}</g>` + alex.svg
      + spBubble(140, 16, 236, 56, kL(o, 'Come quick!', '¡Vengan rápido!'), { size: 28, color: '#d7263d', tail: 'left' }));
  },
  // A hot, hot pan on the stove: Alex pulls a hand back.
  'fa-hot-pan': (o) => {
    const alex = spActor('alex', 130, 276, 0.56, 1, { shF: -40, elF: -100, shB: 30, mouth: [0.8, -0.3], brows: 1, look: [1, 0] });
    return spStage(faKitchen() + `<rect x="230" y="130" width="120" height="12" rx="4" fill="#2b2b2b"/>` + faPan(290, 128) + alex.svg + `<g transform="translate(206 110)">${MC_EMOTE['!']}</g>`);
  },
  // "Ouch! That was hot!"
  'fa-ouch': (o) => {
    const pose = { shF: -70, elF: -40, mouth: [0.8, -0.6], brows: 0.1, look: [1, 0.6], head: 6 };
    const alex = spActor('alex', 160, 278, 0.58, 1, pose);
    const h = kHand(alex, pose);
    return spStage(faKitchen() + alex.svg + `<circle cx="${h[0]}" cy="${h[1]}" r="18" fill="#ff4d4d" opacity=".4" class="sp-pulse" style="transform-origin:${h[0]}px ${h[1]}px"/>`
      + spBubble(210, 20, 170, 58, kL(o, 'Ouch!', '¡Ay!'), { size: 34, color: '#d7263d', tail: 'left' }));
  },
  // Cool running water on the burn, with a grown-up. Not ice!
  'fa-cool-water': (o) => {
    const pose = { shF: -62, elF: 0, mouth: [0.2, 0.4], brows: 0.6, look: [1, 0.7], head: 4 };
    const alex = spActor('alex', 100, 278, 0.54, 1, pose);
    const h = kHand(alex, pose);
    const dad = spActor('dad', 330, 278, 0.46, -1, { shF: -80, elF: -20, mouth: [0.3, 0.8], brows: 1, look: [1, 0.8], head: 10 });
    const tap = `<g ${spS(3)}><rect x="${h[0] + 30}" y="140" width="14" height="40" fill="#c9ccd6"/><path d="M${h[0] - 6} 140 h50 v14 h-36 v10 h-14 z" fill="#c9ccd6"/></g><rect x="${h[0] - 4}" y="164" width="10" height="${h[1] - 164}" rx="5" fill="#7cc8ff" opacity=".9"/>`;
    const ice = `<g transform="translate(232 60)"><rect x="-20" y="-20" width="40" height="40" rx="8" fill="#e6f7ff" ${spS(3)}/></g>` + kNo(232, 60, 30);
    return spStage(faKitchen() + `<rect x="${h[0] - 30}" y="${h[1] + 10}" width="70" height="18" rx="6" fill="#dfe6ee" ${spS(3)}/>` + dad.svg + alex.svg + tap + ice);
  },
  // Choking: a friend holds their throat, can't breathe or talk.
  'fa-choking': (o) => {
    const u = kU();
    const f = kFriend(240, 274, 0.56, -1, { shF: -40, elF: -140, shB: -40, elB: -140, mouth: [0.5, -0.4], brows: 1, look: [0, 0] });
    const alex = spActor('alex', 90, 274, 0.48, 1, { mouth: [0.6, -0.3], brows: 1, look: [1, 0] });
    return spStage(spPark(u, { trees: false }) + alex.svg + f.svg + `<g class="sp-pulse" style="transform-origin:${f.at(30, -136)[0]}px ${f.at(30, -136)[1]}px" fill="none" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round"><circle cx="${f.at(30, -136)[0]}" cy="${f.at(30, -136)[1]}" r="22"/></g>` + `<g transform="translate(300 96)">${MC_EMOTE.sweat}</g>` + `<g transform="translate(130 100)">${MC_EMOTE['!']}</g>`);
  },
  // "Help! My friend is choking!": Alex runs to Dad.
  'fa-choking-help': (o) => {
    const u = kU();
    const alex = spActor('alex', 130, 272, 0.48, 1, { hipF: -45, kneeF: 55, hipB: 40, kneeB: 50, shF: -100, elF: -20, shB: -60, elB: -50, mouth: [0.9, 0.2], brows: 0.8, look: [1, 0] });
    const dad = spActor('dad', 310, 272, 0.48, -1, { shF: -20, elF: -40, mouth: [0.4, 0.2], brows: 1, look: [1, 0.3] });
    return spStage(spPark(u) + dad.svg + `<g class="sp-dash">${alex.svg}${spSpeedLines(74, 150)}</g>` + spBubble(30, 16, 150, 56, kL(o, 'Help!', '¡Ayuda!'), { size: 32, color: '#d7263d', tail: 'right' }));
  },
  // "Please call 911 now!": Dad calls on the phone.
  'fa-911': (o) => {
    const u = kU();
    const pose = { shF: -150, elF: -60, mouth: [0.5, 0.3], brows: 1, look: [1, 0] };
    const dad = spActor('dad', 160, 272, 0.48, 1, pose);
    const h = kHand(dad, pose);
    const small = `<g transform="translate(${h[0] + 2} ${h[1] - 4}) rotate(14)"><rect x="-9" y="-16" width="18" height="32" rx="4" fill="#4a4f5c" ${spS(2.5)}/><rect x="-6" y="-11" width="12" height="20" rx="2" fill="#9fdcff"/></g>`;
    const alex = spActor('alex', 70, 272, 0.42, 1, { mouth: [0.3, 0.3], brows: 1, look: [1, -0.5] });
    return spStage(spPark(u, { trees: false }) + alex.svg + dad.svg + small + faPhone(310, 140, 1.1, '911')
      + `<g class="sp-pulse" style="transform-origin:250px 100px" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"><path d="M244 80 q12 16 0 34"/><path d="M232 72 q18 26 0 52"/></g>`);
  },
});
