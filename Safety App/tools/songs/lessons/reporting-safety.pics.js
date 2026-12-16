// Reporting: someone is hurt or might get hurt -> tell a grown-up.
// Small stuff (a swing turn) -> ask nicely first; still stuck -> ask a grown-up to help.
const rpL = (o, en, es) => (o.lang === 'es' ? es : en);
const rpU = () => 'sp' + (++spUid);
// playground grown-up: the goat with a red lanyard + badge
function rpTeacher(x, y, s, face, pose){
  const a = spActor('goat', x, y, s, face, pose);
  const lan = `<path d="M-16 -224 L2 -176 L20 -224" fill="none" stroke="#e8433b" stroke-width="5"/><g class="mc-flipfix"><rect x="-10" y="-180" width="24" height="28" rx="4" fill="#fff" ${mcS(3)}/><circle cx="2" cy="-170" r="5" fill="#ffd84d"/></g>`;
  a.svg = a.svg.replace('<g class="mc-head"', lan + '<g class="mc-head"');
  return a;
}
const rpPark = () => spPark(rpU(), { trees: false });
// slide: ladder at x, platform, guard rail, chute down to the right. gy = ground line.
function rpSlide(x, gy, s){
  const k = s || 1;
  return `<g transform="translate(${x} ${gy}) scale(${k})">`
    + `<path d="M0 0 V-130 M34 0 V-130" ${spS(5)}/><path d="M0 0 V-130 M34 0 V-130" stroke="#3d7be0" stroke-width="2"/>`
    + [-24, -50, -76, -102].map(yy => `<path d="M0 ${yy} H34" ${spS(4)}/>`).join('')
    + `<rect x="-6" y="-138" width="72" height="12" rx="4" fill="#ffd84d" ${spS(3)}/>`
    + `<path d="M-2 -138 V-176 M62 -138 V-176 M-2 -176 H62" fill="none" ${spS(6)}/><path d="M-2 -138 V-176 M62 -138 V-176 M-2 -176 H62" fill="none" stroke="#e8433b" stroke-width="3"/>`
    + `<path d="M62 -136 Q110 -120 140 -40 Q150 -12 186 -12 L186 2 Q138 4 124 -36 Q100 -108 62 -120 Z" fill="#ff7a59" ${spS(3)}/>`
    + `<path d="M180 -10 V0" ${spS(4)}/></g>`;
}
// swing frame centred at x; returns svg and the seat point
function rpSwing(x, gy, s){
  const k = s || 1, seatY = gy - 52 * k;
  const svg = `<g transform="translate(${x} ${gy}) scale(${k})">`
    + `<path d="M-90 0 L-60 -180 L-30 0 M90 0 L60 -180 L30 0 M-66 -178 H66" fill="none" ${spS(7)}/><path d="M-90 0 L-60 -180 L-30 0 M90 0 L60 -180 L30 0 M-66 -178 H66" fill="none" stroke="#3d7be0" stroke-width="3.5"/>`
    + `<path d="M-22 -178 V-52 M22 -178 V-52" stroke="#8d98a8" stroke-width="3" stroke-dasharray="5 3"/>`
    + `<rect x="-30" y="-56" width="60" height="10" rx="4" fill="#e8433b" ${spS(3)}/></g>`;
  return { svg, seat: [x, seatY - 4 * k] };
}
// Nutty sitting (on the ground or a swing seat): legs forward.
const rpSit = { hipF: -82, kneeF: 70, hipB: -78, kneeB: 74 };
function rpNuttySit(x, seatY, s, face, pose){
  return spActor('nutty', x, seatY + 30 * s, s, face, Object.assign({}, rpSit, pose || {}));
}
const rpTears = (x, y) => `<g class="sp-float"><path d="M${x} ${y} q8 12 0 17 q-8 -5 0 -17 z" fill="#9fdcff" ${spS(2)}/><path d="M${x + 30} ${y + 4} q8 12 0 17 q-8 -5 0 -17 z" fill="#9fdcff" ${spS(2)}/></g>`;
const rpOuch = (x, y) => `<g class="sp-pop"><path d="M${x} ${y - 16} l5 10 11 -3 -6 10 9 7 -11 2 1 11 -9 -6 -9 6 1 -11 -11 -2 9 -7 -6 -10 11 3 z" fill="#ffd84d" ${spS(2.5)}/></g>`;
const rpBang = (x, y, s) => `<g class="sp-pop" transform="translate(${x} ${y}) scale(${s || 1})">${MC_EMOTE['!']}</g>`;
const rpClock = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" ${spS(3)}/><g class="sp-spin"><path d="M0 0 V${-r * 0.7}" ${spS(4)}/></g><path d="M0 0 L${r * 0.45} ${r * 0.2}" ${spS(4)}/><circle r="3.5" fill="${SP_INK}"/></g>`;

addPics({
  // Friend fell off the slide and cried.
  'report-fall': (o) => {
    const nutty = rpNuttySit(248, 262, 0.72, 1, { mouth: [0.5, -0.9], brows: 0.1, look: [0, -0.2], shF: -40, elF: -40 });
    const alex = spActor('alex', 340, 272, 0.5, -1, { shF: -150, elF: -20, shB: 150, elB: 20, mouth: [0.6, -0.5], brows: 0.1, look: [1, 0.4] });
    return spStage(rpPark() + rpSlide(40, 262, 1) + nutty.svg + rpTears(247, 246) + alex.svg + rpBang(388, 132, 0.8));
  },
  // Someone's hurt!
  'report-hurt': (o) => {
    const nutty = rpNuttySit(200, 262, 0.95, 1, { mouth: [0.6, -1], brows: 0, look: [0, -0.4], shF: -60, elF: -50, shB: -50, elB: -50 });
    return spStage(rpPark() + nutty.svg + rpTears(190, 238) + rpOuch(258, 238));
  },
  // "Help! Someone's hurt!" Alex runs to the grown-up.
  'report-help': (o) => {
    const t = rpTeacher(320, 268, 0.46, -1, { shF: -30, elF: -30, mouth: [0.3, 0], brows: 0.6, look: [1, 0.5], head: 8 });
    const alex = spActor('alex', 150, 272, 0.54, 1, { hipF: -40, kneeF: 40, hipB: 30, kneeB: 30, shF: -120, elF: -20, shB: 60, mouth: [0.8, -0.2], brows: 0.3, look: [1, -0.3] });
    return spStage(rpPark() + t.svg + alex.svg + spSpeedLines(80, 180)
      + spBubble(14, 14, 290, 54, rpL(o, 'Help! Someone’s hurt!', '¡Ayuda! ¡Se lastimó!'), { size: 26, color: '#d7263d', tail: 'left' }));
  },
  // Tell a grown-up! The grown-up listens and comes along.
  'report-tell': (o) => {
    const t = rpTeacher(290, 268, 0.46, -1, { shF: -25, elF: -40, mouth: [0.2, 0.7], brows: 1, look: [1, 0.6], head: 12 });
    const alex = spActor('alex', 150, 272, 0.54, 1, { shF: -110, elF: -30, shB: 40, mouth: [0.6, 0.4], brows: 0.9, look: [1, -0.5] });
    return spStage(rpPark() + t.svg + alex.svg
      + `<g class="sp-pop"><rect x="70" y="40" width="96" height="56" rx="22" fill="#fff" ${spS(3)}/><path d="M112 94 l-8 18 l22 -16" fill="#fff" ${spS(3)}/><rect x="104" y="90" width="22" height="8" fill="#fff"/>`
      + `<g ${spS(5)} fill="none"><path d="M90 60 h40"/><path d="M90 76 h26"/></g><text x="146" y="82" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="#d7263d" text-anchor="middle">!</text></g>`
      + spHeart(220, 90, 0.7));
  },
  // Climbing on the rail up high!
  'report-rail': (o) => {
    const nutty = spActor('nutty', 106, 262 - 0.82 * 176, 0.52, 1, { shF: -100, elF: 0, shB: 100, elB: 0, mouth: [0.4, 0.6], brows: 0.6 });
    const alex = spActor('alex', 320, 272, 0.5, -1, { shF: -40, elF: -90, shB: -40, elB: -90, mouth: [0.5, -0.6], brows: 0.1, look: [1, -0.8] });
    return spStage(rpPark() + `<g transform="translate(80 262) scale(0.82) translate(-80 -262)">${rpSlide(80, 262, 1)}</g>` + nutty.svg + alex.svg + rpBang(190, 100, 0.9) + rpBang(380, 150, 0.7));
  },
  // "Someone might get hurt!" Alex tells the grown-up and points.
  'report-might': (o) => {
    const nutty = spActor('nutty', 52, 262 - 0.7 * 176, 0.42, 1, { shF: -100, elF: 0, shB: 100, elB: 0, mouth: [0.4, 0.6], brows: 0.6 });
    const t = rpTeacher(330, 268, 0.42, -1, { shF: -25, elF: -40, mouth: [0.2, 0.2], brows: 0.4, look: [1, 0.3], head: 6 });
    const alex = spActor('alex', 220, 272, 0.5, -1, { shF: -150, elF: 0, shB: 30, mouth: [0.7, 0.1], brows: 0.5, look: [1, -0.2] });
    return spStage(rpPark() + `<g transform="translate(30 262) scale(0.7) translate(-30 -262)">${rpSlide(30, 262, 1)}</g>` + nutty.svg + t.svg + alex.svg
      + spBubble(84, 14, 306, 54, rpL(o, 'Someone might get hurt!', '¡Se puede lastimar!'), { size: 23, color: '#d7263d', tail: 'right' }));
  },
  // Someone's had the swing so long.
  'report-swing': (o) => {
    const sw = rpSwing(150, 262, 1);
    const nutty = rpNuttySit(sw.seat[0] - 6, sw.seat[1], 0.66, 1, { shF: -170, elF: 0, shB: -170, elB: 0, mouth: [0.5, 1], happy: true });
    const alex = spActor('alex', 320, 272, 0.5, -1, { mouth: [0.1, -0.3], brows: 0.4, look: [1, 0] });
    return spStage(rpPark() + sw.svg + nutty.svg + alex.svg + rpClock(330, 70, 28));
  },
  // Wait, wait, wait.
  'report-wait': (o) => {
    const alex = spActor('alex', 160, 272, 0.56, 1, { shF: 10, shB: -10, mouth: [0.2, 0.2], brows: 0.8, look: [1, 0] });
    const dots = [0, 1, 2].map(i => `<circle class="sp-twinkle" style="animation-delay:${i * 0.3}s" cx="${236 + i * 36}" cy="150" r="10" fill="#3d7be0" ${spS(2.5)}/>`).join('');
    return spStage(rpPark() + alex.svg + rpClock(290, 80, 34) + dots);
  },
  // "Can I have my turn now, please?"
  'report-my-turn': (o) => {
    const sw = rpSwing(290, 262, 0.9);
    const nutty = rpNuttySit(sw.seat[0] + 6, sw.seat[1], 0.6, -1, { mouth: [0.2, 0.4], brows: 0.8, look: [1, 0] });
    const alex = spActor('alex', 120, 272, 0.52, 1, { shF: -100, elF: -30, mouth: [0.6, 0.8], brows: 1, look: [1, 0] });
    return spStage(rpPark() + sw.svg + nutty.svg + alex.svg
      + spBubble(10, 14, 300, 54, rpL(o, 'My turn now, please?', '¿Ya me toca, por favor?'), { size: 25, tail: 'left' }));
  },
  // Asked two times, they still won't share.
  'report-wont-share': (o) => {
    const sw = rpSwing(290, 262, 0.9);
    const nutty = rpNuttySit(sw.seat[0] + 6, sw.seat[1], 0.6, -1, { mouth: [0.3, -0.4], brows: 0.2, look: [1, 0], head: -10 });
    const alex = spActor('alex', 120, 272, 0.52, 1, { mouth: [0.2, -0.5], brows: 0.3, look: [1, 0] });
    const two = `<g class="sp-pop"><rect x="70" y="40" width="96" height="56" rx="22" fill="#fff" ${spS(3)}/><text x="118" y="80" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="32" fill="${SP_INK}">1, 2</text></g>`;
    return spStage(rpPark() + sw.svg + nutty.svg + alex.svg + two
      + spBubble(236, 14, 110, 54, rpL(o, 'No!', '¡No!'), { size: 30, color: '#d7263d', tail: 'right' }));
  },
  // "Can you help us take turns, please?"
  'report-take-turns': (o) => {
    const t = rpTeacher(300, 268, 0.46, -1, { shF: -25, elF: -40, mouth: [0.3, 0.9], brows: 1, look: [1, 0.6], head: 10 });
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -110, elF: -30, mouth: [0.6, 0.6], brows: 1, look: [1, -0.5] });
    return spStage(rpPark() + t.svg + alex.svg
      + spBubble(10, 14, 330, 54, rpL(o, 'Help us take turns, please?', '¿Nos ayuda a tomar turnos?'), { size: 23, tail: 'left' }));
  },
});
