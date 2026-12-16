// My body belongs to me: Alex in a soft "my space" bubble; saying stop to
// tickles; a high-five instead of a hug; telling Dad.
const bbU = () => 'sp' + (++spUid);
const bbL = (o, en, es) => (o.lang === 'es' ? es : en);
const bbText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// Auntie: a grown-up bunny (Dad's rig in a pink striped top + flower hat band)
function bbAuntie(x, y, s, face, pose){
  const a = spActor('dad', x, y, s, face, pose);
  a.svg = a.svg.replace(/#3fae6a/g, '#ff7aa8').replace(/#2f8c53/g, '#e0558a').replace(/#8a6a4f/g, '#6a6fd8').replace(/#d9cfe8/g, '#f3e6d8').replace(/#e05d5d/g, '#8a6fd1');
  return a;
}
// soft "this is my space" bubble around a spot
const bbAura = (cx, cy, rx, ry) => `<g class="sp-pulse" style="transform-origin:${cx}px ${cy}px"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffe3f1" opacity=".55" stroke="#ff7aa8" stroke-width="5" stroke-dasharray="14 9"/></g>`;
const bbHome = () => `<rect width="400" height="300" fill="#fff0e0"/><rect x="0" y="238" width="400" height="62" fill="#e7b98a"/><path d="M0 238 H400" ${spS(2.5)}/>`
  + `<rect x="300" y="46" width="76" height="66" rx="6" fill="#bfe6ff" ${spS(3)}/><path d="M338 46 v66 M300 79 h76" ${spS(3)}/>`;
const bbArrow = (x, y, rot, col) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-26 -9 h22 v-12 l24 21 l-24 21 v-12 h-22 z" fill="${col}" ${spS(3)}/></g>`;

addPics({
  // "My body belongs to me!" Alex stands proud in their own space.
  'body-mine': (o) => {
    const u = bbU();
    const alex = spActor('alex', 200, 272, 0.58, 1, { shF: -60, elF: -90, shB: -50, elB: -90, mouth: [0.6, 1], brows: 0.9, look: [0, 0] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + bbAura(200, 170, 110, 120) + alex.svg + spHeart(200, 200, 0.6)
      + spSparkles([[60, 70, 1], [340, 70, 1.1], [70, 220, 0.8], [330, 220, 0.9]]));
  },
  // Head to toes: arrows to the head and the feet.
  'body-head-toes': (o) => {
    const u = bbU();
    const alex = spActor('alex', 200, 272, 0.56, 1, { shF: -20, shB: 20, mouth: [0.5, 1], brows: 0.9, look: [0, 0] });
    return spStage(spPark(u, { trees: false }) + alex.svg + bbArrow(120, 172, 0, '#ff7aa8') + bbArrow(120, 258, 0, '#4f9bff')
      + bbText(70, 142, bbL(o, 'HEAD', 'CABEZA'), 22, '#ff7aa8', 4) + bbText(70, 236, bbL(o, 'TOES', 'PIES'), 22, '#4f9bff', 4)
      + spSparkles([[320, 90, 1], [300, 220, 0.9]]));
  },
  // Every part of me: Alex inside the soft bubble, hugging themself.
  'body-every-part': (o) => {
    const u = bbU();
    const alex = spActor('alex', 200, 272, 0.58, 1, { shF: -80, elF: -110, shB: -70, elB: -110, happy: true, mouth: [0.5, 1] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + bbAura(200, 170, 120, 126) + alex.svg
      + spHeart(80, 110, 0.9) + spHeart(320, 110, 0.9) + spSparkles([[90, 220, 0.9], [310, 220, 0.9]]));
  },
  // It belongs to me! Big heart, arms up.
  'body-belongs': (o) => {
    const u = bbU();
    const alex = spActor('alex', 200, 272, 0.58, 1, { shF: -165, elF: -10, shB: -160, elB: 10, happy: true, mouth: [0.7, 1] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + bbAura(200, 170, 120, 126) + alex.svg + spHeart(200, 222, 0.8)
      + spSparkles([[60, 60, 1.2], [340, 60, 1.1], [80, 200, 0.9], [320, 200, 0.9]]));
  },
  // Tickling is not fun anymore.
  'body-tickle': (o) => {
    const alex = spActor('alex', 150, 272, 0.54, 1, { shF: -20, shB: 30, mouth: [0.3, -0.7], brows: 0.1, look: [1, 0.2], head: -6 });
    const nutty = spActor('nutty', 232, 250, 0.68, -1, { shF: -100, elF: -20, shB: -80, mouth: [0.6, 1], happy: true });
    const lines = `<g class="sp-wiggle" stroke="#e8433b" stroke-width="4" stroke-linecap="round" fill="none"><path d="M186 176 q-6 -6 -12 0 t-12 0"/><path d="M190 196 q-6 -6 -12 0 t-12 0"/></g>`;
    return spStage(bbHome() + alex.svg + nutty.svg + lines + bbText(250, 110, bbL(o, 'TICKLE!', '¡COSQUILLAS!'), 26, '#ff9a3d', 5));
  },
  // "Stop! I don't like that!"
  'body-stop': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.1], brows: 0.2, look: [1, 0] };
    const alex = spActor('alex', 130, 272, 0.56, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 170];
    const nutty = spActor('nutty', 320, 250, 0.62, -1, { shF: -20, mouth: [0.1, 0.2], brows: 1, look: [1, 0] });
    return spStage(bbHome() + nutty.svg + alex.svg + spPalm(hand[0] + 16, hand[1] - 4, 1, '#ffe0e0')
      + spBubble(10, 16, 290, 54, bbL(o, 'Stop! I don’t like that!', '¡Basta! No me gusta.'), { size: bbL(o, 22, 24), color: '#d7263d', tail: 'left' }));
  },
  // Auntie wants a big hug.
  'body-hug': (o) => {
    const aunt = bbAuntie(290, 270, 0.44, -1, { shF: -95, elF: -25, shB: -80, elB: -25, mouth: [0.4, 1], brows: 1, look: [1, 0.4] });
    const alex = spActor('alex', 130, 272, 0.54, 1, { shF: -10, shB: 10, mouth: [0.1, -0.2], brows: 0.6, look: [1, -0.3] });
    return spStage(bbHome() + aunt.svg + alex.svg + spHeart(300, 60, 0.8) + spQuestion(176, 90, 0.8));
  },
  // "High-five, please!" Alex and Auntie high-five instead.
  'body-high-five': (o) => {
    const ap = { shF: -150, elF: -6, mouth: [0.6, 1], brows: 1, look: [1, -0.6] };
    const alex = spActor('alex', 150, 272, 0.54, 1, ap);
    const ha = alex.rig ? alex.at(...spHandAt(alex.rig, ap, 'F')) : [200, 120];
    const auP = { shF: -146, elF: -8, mouth: [0.6, 1], happy: true };
    const aunt = bbAuntie(262, 270, 0.44, -1, auP);
    const hb = aunt.rig ? aunt.at(...spHandAt(aunt.rig, auP, 'F')) : [230, 110];
    const bx = (ha[0] + hb[0]) / 2, by = Math.min(ha[1], hb[1]) - 26;
    const burst = `<g class="sp-pop" transform="translate(${bx} ${by}) scale(0.7)"><path d="M0 -30 l8 18 l20 -8 l-10 18 l18 10 l-20 4 l4 20 l-16 -12 l-14 14 l0 -20 l-20 -2 l16 -12 l-12 -16 l20 4 z" fill="#ffd23f" ${spS(2.5)}/></g>`;
    return spStage(bbHome() + aunt.svg + alex.svg + burst + spSparkles([[60, 80, 1], [100, 200, 0.8]]));
  },
  // "Something happened. I didn't like it." Alex tells Dad; Dad listens.
  'body-tell': (o) => {
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -110, elF: -40, mouth: [0.5, -0.1], brows: 0.6, look: [1, -0.6] });
    const dad = spActor('dad', 280, 272, 0.46, -1, { shF: -30, elF: -40, head: 12, mouth: [0.05, 0.6], brows: 0.9, look: [1, 0.7] });
    return spStage(bbHome() + dad.svg + alex.svg + spHeart(214, 140, 0.6)
      + spBubble(10, 16, 250, 54, bbL(o, 'Something happened.', 'Pasó algo.'), { size: bbL(o, 24, 28), tail: 'left' }));
  },
});
