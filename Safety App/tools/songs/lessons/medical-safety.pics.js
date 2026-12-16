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

// At the doctor: a clinic room, the doctor (the goat, in a white coat with a
// stethoscope). Alex uses words: asks, takes a break, shows where it hurts.
const mdRoom = (noChart) => kRoom('#dff1ff', '#cfe3d6')
  + (noChart ? '' : `<g transform="translate(330 60)"><rect x="-30" y="-36" width="60" height="84" rx="4" fill="#fff" ${spS(3)}/>`
  + `<text x="0" y="-6" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="${SP_INK}">E</text><text x="0" y="16" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="14" fill="${SP_INK}">F P</text><text x="0" y="32" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="9" fill="${SP_INK}">T O Z</text></g>`)
  + `<g ${spS(3)}><rect x="16" y="168" width="120" height="22" rx="6" fill="#9fd8c2"/><rect x="24" y="190" width="10" height="40" fill="#8d939e"/><rect x="118" y="190" width="10" height="40" fill="#8d939e"/><rect x="16" y="160" width="40" height="14" rx="6" fill="#fff"/></g>`;
const mdSteth = `<g fill="none" stroke-linecap="round"><path d="M-20 -224 q-8 44 14 64 M20 -224 q6 34 -10 60" stroke="${SP_INK}" stroke-width="7"/><path d="M-20 -224 q-8 44 14 64 M20 -224 q6 34 -10 60" stroke="#5a6478" stroke-width="3.5"/></g><circle cx="0" cy="-158" r="9" fill="#c9ccd6" ${spS(3)}/>`;
const mdDoc = (x, y, s, face, pose) => kGrownup('goat', x, y, s, face, pose, ['#ffffff', '#dfe6ee'], mdSteth);
const mdBottle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-22" y="-50" width="44" height="14" rx="3" fill="#fff" ${spS(3)}/><rect x="-20" y="-38" width="40" height="56" rx="8" fill="#e8962e" ${spS(3)}/><rect x="-14" y="-24" width="28" height="26" rx="3" fill="#fff" ${spS(2)}/><path d="M0 -19 v16 M-8 -11 h16" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round"/></g>`;
const mdSpoon = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1}) rotate(-30)"><rect x="-4" y="0" width="8" height="44" rx="4" fill="#c9ccd6" ${spS(2.5)}/><ellipse cx="0" cy="-6" rx="13" ry="10" fill="#c9ccd6" ${spS(2.5)}/><ellipse cx="0" cy="-6" rx="8" ry="5" fill="#ff7a9a"/></g>`;
const mdTalk = (x, y, w, h, tailLeft, inner) => `<g class="sp-pop"><path d="M${x + (tailLeft ? 22 : w - 22)} ${y + h - 2} l${tailLeft ? -12 : 12} 22 l${tailLeft ? 28 : -28} -18" fill="#fff" ${spS(3)}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fff" ${spS(3)}/><path d="M${x + (tailLeft ? 22 : w - 22)} ${y + h - 2} l${tailLeft ? -12 : 12} 22 l${tailLeft ? 28 : -28} -18" fill="#fff"/>${inner}</g>`;

addPics({
  // At the doctor: the doctor says hello.
  'med-doctor': (o) => {
    const doc = mdDoc(286, 278, 0.5, -1, { shB: -150, elB: -20, mouth: [0.4, 1], brows: 0.8, look: [1, 0.5] });
    const alex = spActor('alex', 150, 278, 0.48, 1, { mouth: [0.3, 0.6], brows: 0.8, look: [1, -0.5] });
    return spStage(mdRoom() + doc.svg + alex.svg);
  },
  // "I can ask": Alex talks, the doctor listens.
  'med-ask': (o) => {
    const doc = mdDoc(290, 278, 0.5, -1, { shF: -12, elF: -30, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 150, 278, 0.48, 1, { shF: -100, elF: -20, mouth: [0.6, 0.5], brows: 0.8, look: [1, -0.6] });
    return spStage(mdRoom() + doc.svg + alex.svg + mdTalk(70, 30, 110, 66, true, `<g transform="translate(125 82)">${kText(0, 0, '?', 50, '#2f7fe0', 4)}</g>`));
  },
  // "What will happen today?": a stethoscope, a thermometer, a question.
  'med-what': (o) => {
    const doc = mdDoc(300, 278, 0.5, -1, { mouth: [0.3, 1], brows: 0.8, look: [1, 0.5] });
    const alex = spActor('alex', 150, 278, 0.48, 1, { mouth: [0.4, 0.3], brows: 1, look: [1, -0.8], head: -6 });
    const therm = `<g transform="translate(142 62) rotate(30)"><rect x="-6" y="-26" width="12" height="44" rx="6" fill="#fff" ${spS(2.5)}/><circle cx="0" cy="20" r="9" fill="#ff4d4d" ${spS(2.5)}/><rect x="-2" y="-6" width="4" height="24" fill="#ff4d4d"/></g>`;
    const steth = `<g transform="translate(92 58)"><path d="M-14 -20 q-6 30 12 40 q18 -10 14 -40" fill="none" stroke="${SP_INK}" stroke-width="6"/><path d="M-14 -20 q-6 30 12 40 q18 -10 14 -40" fill="none" stroke="#5a6478" stroke-width="3"/><circle cx="-2" cy="24" r="8" fill="#c9ccd6" ${spS(2.5)}/></g>`;
    return spStage(mdRoom() + doc.svg + alex.svg + mdTalk(56, 18, 150, 80, true, steth + therm + `<g transform="translate(184 84)">${kText(0, 0, '?', 40, '#2f7fe0', 4)}</g>`));
  },
  // "Use my words!": Alex speaks up, a big speech bubble.
  'med-words': (o) => {
    const alex = spActor('alex', 130, 280, 0.6, 1, { shF: -100, elF: -30, shB: -60, elB: -30, mouth: [0.7, 0.8], brows: 0.8, look: [1, -0.2] });
    return spStage(mdRoom(true) + alex.svg + mdTalk(200, 40, 180, 100, true, `<g ${spS(7)} fill="none"><path d="M226 74 h90"/><path d="M226 104 h60"/></g>` + spHeart(342, 108, 0.9))
      + spSparkles([[60, 60, 0.9], [380, 190, 0.8]]));
  },
  // Too much: bright light, loud beeps. Alex squeezes eyes shut.
  'med-too-much': (o) => {
    const alex = spActor('alex', 170, 280, 0.56, 1, { shF: -60, elF: -80, shB: -60, elB: -80, happy: true, mouth: [0.3, -0.8], brows: 0 });
    const zig = (x, y) => `<path d="M${x} ${y} l10 -10 l10 10 l10 -10 l10 10" fill="none" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    return spStage(mdRoom(true) + alex.svg + `<g class="sp-wiggle">${zig(70, 90)}${zig(270, 80)}${zig(290, 150)}${zig(60, 150)}</g>`
      + `<g transform="translate(330 50)"><circle r="22" fill="#fff36b" ${spS(3)}/><g stroke="#ffb400" stroke-width="5" stroke-linecap="round"><path d="M0 30 v14 M-22 22 l-10 10 M22 22 l10 10 M-30 0 h-12 M30 0 h12"/></g></g>`
      + `<g transform="translate(232 118)">${MC_EMOTE.sweat}</g>`);
  },
  // "Wait, I need a break, please!": a big pause sign, the doctor waits.
  'med-break': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.5, 0.3], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 130, 278, 0.5, 1, pose);
    const doc = mdDoc(310, 278, 0.48, -1, { shF: -20, elF: -60, shB: -20, elB: -60, mouth: [0.2, 0.9], brows: 1, look: [1, 0.6], head: 6 });
    const hand = kHand(alex, pose);
    return spStage(mdRoom() + doc.svg + alex.svg + `<g class="sp-pulse" style="transform-origin:${hand[0] + 12}px ${hand[1] - 6}px">${spPalm(hand[0] + 12, hand[1] - 6, 0.85, '#ffe0e0')}</g>`
      + `<g transform="translate(210 70)"><circle r="40" fill="#4f9bff" ${spS(3.5)}/><rect x="-16" y="-20" width="11" height="40" rx="3" fill="#fff"/><rect x="5" y="-20" width="11" height="40" rx="3" fill="#fff"/></g>`);
  },
  // It hurts: an ouch on Alex's arm (red spot, little pulse lines).
  'med-hurts': (o) => {
    const pose = { shF: -20, elF: -40, shB: 20, mouth: [0.3, -0.8], brows: 0.1, look: [0.6, 1], head: 8 };
    const alex = spActor('alex', 170, 280, 0.6, 1, pose);
    const [kx, ky] = alex.rig ? alex.at(...alex.rig.P.kneeF) : [180, 260];
    return spStage(mdRoom() + alex.svg + `<circle cx="${kx}" cy="${ky}" r="8" fill="#ff4d4d" ${spS(2.5)}/>`
      + `<g class="sp-pulse" style="transform-origin:${kx}px ${ky}px" fill="none" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round"><path d="M${kx + 16} ${ky - 14} l10 -8 M${kx + 20} ${ky} h13 M${kx + 16} ${ky + 14} l10 8"/></g>`
      + `<g transform="translate(220 118)">${MC_EMOTE.sweat}</g>`);
  },
  // "It hurts right here!": Alex points to the sore knee; the doctor looks.
  'med-point': (o) => {
    const pa = { shF: -40, elF: 0, mouth: [0.6, 0.2], brows: 0.6, look: [0.6, 1], head: 6 };
    const alex = spActor('alex', 140, 280, 0.56, 1, pa);
    const [kx, ky] = alex.rig ? alex.at(...alex.rig.P.kneeF) : [150, 262];
    const h = kHand(alex, pa);
    const doc = mdDoc(310, 280, 0.5, -1, { shF: -12, elF: -30, head: 12, mouth: [0.1, 0.8], brows: 1, look: [1, 0.8] });
    return spStage(mdRoom() + doc.svg + alex.svg + `<circle cx="${kx}" cy="${ky}" r="8" fill="#ff4d4d" ${spS(2.5)}/>`
      + `<path d="M${h[0] + 10} ${h[1] + 12} Q${kx + 40} ${ky - 10} ${kx + 14} ${ky - 4}" fill="none" stroke="#ff4d4d" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>`
      + spBubble(20, 20, 150, 54, kL(o, 'Right here!', '¡Aquí!'), { size: 28, color: '#d7263d', tail: 'right' }));
  },
  // Medicine time? A bottle and a spoon.
  'med-medicine': (o) => {
    const alex = spActor('alex', 120, 278, 0.5, 1, { mouth: [0.2, 0.1], brows: 1, look: [1, 0] });
    return spStage(mdRoom() + alex.svg + `<rect x="210" y="190" width="150" height="16" rx="5" fill="#c99b6a" ${spS(3)}/>` + mdBottle(256, 172, 1.3) + mdSpoon(320, 160, 1.1) + spQuestion(176, 100, 0.9));
  },
  // "I need to ask Mom / Dad first": Alex asks Dad, who is right there.
  'med-ask-grownup': (o) => {
    const alex = spActor('alex', 140, 278, 0.48, 1, { shF: -100, elF: -20, mouth: [0.6, 0.5], brows: 0.9, look: [1, -0.8], head: -8 });
    const dad = spActor('dad', 280, 278, 0.48, -1, { shF: -12, elF: -30, head: 12, mouth: [0.2, 0.9], brows: 0.9, look: [1, 0.7] });
    return spStage(mdRoom() + dad.svg + alex.svg + mdTalk(40, 26, 120, 76, true, mdBottle(84, 82, 0.6) + `<g transform="translate(132 84)">${kText(0, 0, '?', 40, '#2f7fe0', 4)}</g>`));
  },
});
