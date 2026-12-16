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

// Money: someone asks for money or a password, a new toy, a "prize" on the
// tablet. Every time, Alex first asks a grown-up (Dad).
const mnTalk = (x, y, w, h, tailLeft, inner) => `<g class="sp-pop"><path d="M${x + (tailLeft ? 22 : w - 22)} ${y + h - 2} l${tailLeft ? -12 : 12} 22 l${tailLeft ? 28 : -28} -18" fill="#fff" ${spS(3)}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fff" ${spS(3)}/><path d="M${x + (tailLeft ? 22 : w - 22)} ${y + h - 2} l${tailLeft ? -12 : 12} 22 l${tailLeft ? 28 : -28} -18" fill="#fff"/>${inner}</g>`;
const mnCoin = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#ffd23f" ${spS(3)}/><circle r="${r * 0.72}" fill="none" stroke="#e0a400" stroke-width="2.5"/><text y="${r * 0.36}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${r * 1.05}" fill="#b07800">$</text></g>`;
const mnBill = (x, y, s, rot) => `<g transform="translate(${x} ${y}) scale(${s || 1}) rotate(${rot || 0})"><rect x="-30" y="-16" width="60" height="32" rx="4" fill="#8fdc8a" ${spS(3)}/><circle r="10" fill="none" stroke="#3a9a3a" stroke-width="3"/><text y="5" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="14" fill="#2e7d2e">$</text></g>`;
const mnLock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-16 -8 v-14 a16 16 0 0 1 32 0 v14" fill="none" stroke="${SP_INK}" stroke-width="11"/><path d="M-16 -8 v-14 a16 16 0 0 1 32 0 v14" fill="none" stroke="#c9ccd6" stroke-width="6"/><rect x="-26" y="-10" width="52" height="42" rx="8" fill="#ffc928" ${spS(3)}/><circle cx="0" cy="6" r="6" fill="${SP_INK}"/><rect x="-2.5" y="8" width="5" height="12" rx="2" fill="${SP_INK}"/></g>`;
const mnStars = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><text x="0" y="0" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="${SP_INK}" letter-spacing="2">* * * *</text></g>`;
// A tablet (screen content drawn in a 120x84 box centred on 0,0).
const mnTablet = (x, y, s, screen, rot) => `<g transform="translate(${x} ${y}) scale(${s || 1}) rotate(${rot || 0})"><rect x="-70" y="-52" width="140" height="104" rx="14" fill="#3b3f4d" ${spS(3)}/><rect x="-60" y="-42" width="120" height="84" rx="6" fill="${screen ? '#e8f6ff' : '#9fd3ff'}"/>${screen || ''}</g>`;
const mnPassScreen = `<rect x="-46" y="-6" width="92" height="26" rx="5" fill="#fff" ${spS(2.5)}/><g fill="${SP_INK}"><circle cx="-30" cy="7" r="4.5"/><circle cx="-12" cy="7" r="4.5"/><circle cx="6" cy="7" r="4.5"/><circle cx="24" cy="7" r="4.5"/></g>` + mnLockMini(0, -24);
function mnLockMini(x, y){ return `<g transform="translate(${x} ${y}) scale(0.42)"><path d="M-16 -8 v-14 a16 16 0 0 1 32 0 v14" fill="none" stroke="${SP_INK}" stroke-width="9"/><rect x="-24" y="-10" width="48" height="38" rx="8" fill="#ffc928" ${spS(4)}/></g>`; }
const mnGift = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-22" y="-14" width="44" height="34" rx="3" fill="#ff5d8f" ${spS(3)}/><rect x="-26" y="-24" width="52" height="12" rx="3" fill="#ff7aa5" ${spS(3)}/><rect x="-5" y="-24" width="10" height="44" fill="#ffd23f" ${spS(2)}/><path d="M0 -24 q-16 -18 -18 -4 q0 6 18 4 q16 -18 18 -4 q0 6 -18 4" fill="#ffd23f" ${spS(2.5)}/></g>`;
const mnPrizeScreen = `<rect x="-60" y="-42" width="120" height="84" rx="6" fill="#fff36b"/><g fill="#ff7a1a"><path d="M-48 -30 l4 8 l8 1 l-6 6 l2 8 l-8 -4 l-8 4 l2 -8 l-6 -6 l8 -1 z"/><path d="M40 -30 l4 8 l8 1 l-6 6 l2 8 l-8 -4 l-8 4 l2 -8 l-6 -6 l8 -1 z"/><path d="M-44 18 l3 6 l6 1 l-4 4 l1 6 l-6 -3 l-6 3 l1 -6 l-4 -4 l6 -1 z"/><path d="M44 18 l3 6 l6 1 l-4 4 l1 6 l-6 -3 l-6 3 l1 -6 l-4 -4 l6 -1 z"/></g>` + mnGift(0, 4, 1);
// A toy robot.
const mnRobot = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0 -62 v-10" stroke="${SP_INK}" stroke-width="4"/><circle cx="0" cy="-74" r="5" fill="#ff4d4d" ${spS(2.5)}/><rect x="-20" y="-62" width="40" height="30" rx="7" fill="#7fc8ff" ${spS(3)}/><circle cx="-8" cy="-48" r="5" fill="#fff" ${spS(2)}/><circle cx="8" cy="-48" r="5" fill="#fff" ${spS(2)}/><rect x="-24" y="-30" width="48" height="30" rx="6" fill="#4f9bff" ${spS(3)}/><circle cx="0" cy="-15" r="6" fill="#ffd23f" ${spS(2)}/><rect x="-34" y="-28" width="10" height="20" rx="4" fill="#7fc8ff" ${spS(2.5)}/><rect x="24" y="-28" width="10" height="20" rx="4" fill="#7fc8ff" ${spS(2.5)}/></g>`;
// A toy store: wall, shelves, a few boxes.
const mnStore = (robot) => kRoom('#fff1d6', '#d9c3a5')
  + `<g ${spS(3)}><rect x="196" y="40" width="190" height="186" fill="#f3d3a8"/><rect x="196" y="112" width="190" height="10" fill="#c99b6a"/><rect x="196" y="186" width="190" height="10" fill="#c99b6a"/></g>`
  + `<rect x="214" y="78" width="34" height="34" rx="3" fill="#ff8fb4" ${spS(2.5)}/><rect x="334" y="72" width="38" height="40" rx="3" fill="#9fe3b0" ${spS(2.5)}/><circle cx="234" cy="166" r="20" fill="#ff6b5a" ${spS(2.5)}/><rect x="326" y="150" width="44" height="36" rx="3" fill="#c8b1ff" ${spS(2.5)}/>`
  + (robot === false ? '' : mnRobot(292, 112, 1));
const mnTag = (x, y, s, text) => `<g transform="translate(${x} ${y}) scale(${s || 1}) rotate(-12)"><path d="M-26 -22 h42 l18 22 l-18 22 h-42 z" fill="#fff" ${spS(3)}/><circle cx="18" cy="0" r="5" fill="#fff" ${spS(2.5)}/>${kText(-6, 10, text, 28, '#1e8a47', 0)}</g>`;
const MN_UNSURE = { look: [1, -0.3], brows: 1, mouth: [0.05, -0.2] };
const mnPalm = (a, pose, dx, dy, s) => { const h = kHand(a, pose); return `<g class="sp-pulse" style="transform-origin:${h[0] + dx}px ${h[1] + dy}px">${spPalm(h[0] + dx, h[1] + dy, s || 0.9, '#ffe0e0')}</g>`; };

addPics({
  // Someone holds out a hand: "Give me money!" Alex isn't sure.
  'money-asks': (o) => {
    const u = kU();
    const pk = { shF: -78, elF: -6, mouth: [0.5, 0.2], brows: 0.3, look: [1, 0] };
    const kid = kFriend(286, 274, 0.56, -1, pk, 'mint');
    const alex = spActor('alex', 104, 274, 0.5, 1, MN_UNSURE);
    return spStage(spPark(u, { trees: false }) + kid.svg + alex.svg + spQuestion(136, 96, 0.8)
      + mnTalk(226, 22, 150, 70, false, mnCoin(266, 57, 20) + mnBill(326, 57, 1, -8)));
  },
  // "I need to ask a grown-up": Alex asks Dad; Dad listens.
  'money-first-ask': (o) => {
    const alex = spActor('alex', 130, 278, 0.48, 1, { shF: -100, elF: -20, mouth: [0.6, 0.5], brows: 0.9, look: [1, -0.8], head: -8 });
    const dad = spActor('dad', 280, 278, 0.48, -1, { shF: -12, elF: -30, head: 12, mouth: [0.2, 0.9], brows: 0.9, look: [1, 0.7] });
    return spStage(kRoom() + dad.svg + alex.svg + mnTalk(30, 26, 134, 76, true, mnCoin(70, 64, 18) + `<g transform="translate(128 84)">${kText(0, 0, '?', 40, '#2f7fe0', 4)}</g>`));
  },
  // "What's your password?" A friend asks; the tablet shows the hidden dots.
  'money-password': (o) => {
    const u = kU();
    const kid = kFriend(300, 274, 0.5, -1, { shF: -40, elF: -30, mouth: [0.5, 0.6], brows: 0.8, look: [1, -0.2] }, 'mint');
    const pa = { shF: -58, elF: -50, ...MN_UNSURE };
    const alex = spActor('alex', 110, 274, 0.5, 1, pa);
    const h = kHand(alex, pa);
    return spStage(spPark(u, { trees: false }) + kid.svg + alex.svg + mnTablet(h[0] + 26, h[1] - 4, 0.44, mnPassScreen, -6)
      + mnTalk(210, 18, 150, 96, false, mnTablet(285, 64, 0.5, mnPassScreen) + `<g transform="translate(344 104)">${kText(0, 0, '?', 34, '#2f7fe0', 4)}</g>`));
  },
  // "My password is just mine": Alex, hand on heart, next to a big lock.
  'money-zip': (o) => {
    const u = kU();
    const alex = spActor('alex', 140, 276, 0.6, 1, { shF: 0, elF: -150, mouth: [0.4, 0.6], brows: 0.5, look: [1, 0] });
    return spStage(spPark(u, { sky1: '#e4f0ff', sky2: '#fff7d6', trees: false }) + alex.svg + `<g class="sp-pop">${mnLock(300, 130, 2)}</g>` + spHeart(300, 230, 0.9)
      + spSparkles([[250, 50, 0.8], [370, 70, 0.7]]));
  },
  // Want a new toy? Alex sees a robot on the store shelf.
  'money-toy': (o) => {
    const alex = spActor('alex', 110, 278, 0.52, 1, { shF: -50, elF: -20, mouth: [0.6, 1], brows: 0.8, look: [1, -0.6], happy: false });
    return spStage(mnStore() + alex.svg + spHeart(160, 96, 0.8) + spSparkles([[262, 30, 0.8], [330, 44, 0.6]]));
  },
  // "How much does it cost?" A price tag with a question mark.
  'money-price': (o) => {
    const pa = { shF: -96, elF: 0, mouth: [0.5, 0.5], brows: 0.9, look: [1, -0.4] };
    const alex = spActor('alex', 100, 278, 0.52, 1, pa);
    return spStage(mnStore() + alex.svg + `<g class="sp-pop">${mnTag(330, 150, 1.3, '$?')}</g>`);
  },
  // "Can I buy this one, please?" Alex holds the robot up to Dad.
  'money-buy-ask': (o) => {
    const pa = { shF: -78, elF: -20, mouth: [0.6, 0.5], brows: 0.9, look: [1, -0.8], head: -8 };
    const alex = spActor('alex', 120, 278, 0.48, 1, pa);
    const h = kHand(alex, pa);
    const dad = spActor('dad', 300, 278, 0.48, -1, { shF: -12, elF: -30, head: 12, mouth: [0.2, 0.9], brows: 0.9, look: [1, 0.7] });
    return spStage(mnStore(false) + dad.svg + alex.svg + mnRobot(h[0] + 8, h[1] + 18, 0.8)
      + mnTag(150, 60, 0.8, '$') + `<g transform="translate(96 86)">${kText(0, 0, '?', 44, '#2f7fe0', 4)}</g>`);
  },
  // On the tablet: "You won a prize!" Flashing stars and a gift.
  'money-prize': (o) => {
    const alex = spActor('alex', 96, 278, 0.5, 1, { look: [1, -0.4], brows: 1, mouth: [0.5, 0.4] });
    return spStage(kRoom('#e9f3ff', '#d6c6b0') + alex.svg
      + `<g transform="translate(270 140)"><g class="sp-pulse">${mnTablet(0, 0, 1.3, mnPrizeScreen)}</g></g>`
      + `<g transform="translate(134 96)">${MC_EMOTE['!']}</g>` + spSparkles([[200, 40, 0.8], [370, 50, 0.8], [380, 230, 0.7]]));
  },
  // "Wait! I stop." Alex holds up a hand at the tablet; a big pause sign.
  'money-wait': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.5, 0.3], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 100, 278, 0.5, 1, pose);
    return spStage(kRoom('#e9f3ff', '#d6c6b0') + alex.svg + mnPalm(alex, pose, 12, -6, 0.85)
      + `<rect x="220" y="200" width="160" height="14" rx="5" fill="#c99b6a" ${spS(3)}/>` + mnTablet(300, 158, 0.8, mnPrizeScreen)
      + `<g transform="translate(300 56)"><circle r="38" fill="#4f9bff" ${spS(3.5)}/><rect x="-15" y="-19" width="11" height="38" rx="3" fill="#fff"/><rect x="4" y="-19" width="11" height="38" rx="3" fill="#fff"/></g>`);
  },
  // "Can you look at this with me?" Alex and Dad look at the tablet together.
  'money-look-together': (o) => {
    const pa = { shF: -60, elF: -50, mouth: [0.5, 0.6], brows: 0.8, look: [1, 0.4], head: 6 };
    const alex = spActor('alex', 150, 278, 0.5, 1, pa);
    const h = kHand(alex, pa);
    const dad = spActor('dad', 262, 278, 0.5, -1, { shF: -30, elF: -40, head: 14, mouth: [0.3, 0.9], brows: 0.9, look: [1, 0.9] });
    return spStage(kRoom('#e9f3ff', '#d6c6b0') + dad.svg + alex.svg + mnTablet(h[0] + 22, h[1] - 14, 0.5, mnPrizeScreen, -8)
      + spHeart(206, 60, 0.9));
  },
});
