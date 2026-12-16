// Rainy weather: thunder means go indoors; never shelter under a tree; slow
// feet on wet, slippery ground.
const rwU = () => 'sp' + (++spUid);
const rwL = (o, en, es) => (o.lang === 'es' ? es : en);
const rwText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// a grey, rainy park (rain = slanted lines)
function rwStorm(u, opts){
  const o = opts || {};
  let rain = '';
  if (o.rain !== false) for (let i = 0; i < 26; i++){ const x = (i * 53) % 420, y = 40 + (i * 37) % 200; rain += `<path d="M${x} ${y} l-6 14" stroke="#7fb6e8" stroke-width="3" stroke-linecap="round"/>`; }
  return `<defs><linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8796"/><stop offset="1" stop-color="#c3cbd6"/></linearGradient></defs>`
    + `<rect width="400" height="300" fill="url(#${u}sky)"/>`
    + `<path d="M0 214 Q90 178 190 204 T400 196 V300 H0 Z" fill="#86b86a"/><path d="M0 236 Q120 214 230 232 T400 226 V300 H0 Z" fill="#6fa955"/>`
    + `<g class="sp-cloud" fill="#5d6673" ${spS(2.5)}><path d="M20 70 q0 -30 34 -30 q14 -26 46 -14 q30 -10 40 18 q30 4 26 26 z"/><path d="M240 60 q0 -28 32 -28 q14 -24 44 -12 q28 -8 38 16 q28 4 24 24 z"/></g>`
    + `<g class="sp-rain">${rain}</g>`;
}
const rwBolt = (x, y, s) => `<g class="sp-pulse" style="transform-origin:${x}px ${y}px"><path transform="translate(${x} ${y}) scale(${s || 1})" d="M6 -40 L-14 4 h14 l-10 36 l30 -48 h-15 l12 -32 z" fill="#ffe14d" ${spS(3)}/></g>`;
// a house with an open door (go indoors)
function rwHouse(x, open){
  return `<g transform="translate(${x} 0)"><path d="M0 238 V130 L70 76 L140 130 V238 Z" fill="#ffd8b8" ${spS(3)}/><path d="M-10 136 L70 70 L150 136" fill="none" stroke="#c94f3b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<rect x="50" y="164" width="40" height="74" fill="${open ? '#fff3b0' : '#b07a4a'}" ${spS(3)}/>` + (open ? `<path d="M50 164 l-18 10 v70 l18 -6 z" fill="#b07a4a" ${spS(3)}/>` : '')
    + `<rect x="14" y="140" width="26" height="24" fill="#fff3b0" ${spS(2.5)}/><rect x="100" y="140" width="26" height="24" fill="#fff3b0" ${spS(2.5)}/></g>`;
}
function rwTree(x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0 V-90 H10 V0 Z" fill="#9a6a3f" ${spS(3)}/><circle cx="0" cy="-120" r="50" fill="#3f8f3c" ${spS(3)}/><circle cx="-30" cy="-96" r="30" fill="#4a9e45" ${spS(3)}/><circle cx="30" cy="-94" r="28" fill="#4a9e45" ${spS(3)}/></g>`;
}
const rwNo = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#e8433b" stroke-width="8"/><path d="M${-r * 0.7} ${-r * 0.7} L${r * 0.7} ${r * 0.7}" stroke="#e8433b" stroke-width="8" stroke-linecap="round"/></g>`;
const rwPuddle = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.22}" fill="#7fb6e8" ${spS(2.5)}/><path d="M${x - w * 0.5} ${y - 2} q${w * 0.3} -4 ${w * 0.6} 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const rwBall = (x, y) => `<g transform="translate(${x} ${y})"><circle r="16" fill="#ff5d8f" ${spS(3)}/><path d="M-16 0 q16 -10 32 0 M0 -16 q-10 16 0 32" fill="none" stroke="#fff" stroke-width="3.5"/></g>`;
const rwArrow = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-30 -10 h30 v-14 l28 24 l-28 24 v-14 h-30 z" fill="#3fc46f" ${spS(3)}/></g>`;

addPics({
  // Rumble, rumble, boom! Thunder and lightning; Alex looks up.
  'rain-thunder': (o) => {
    const u = rwU();
    const alex = spActor('alex', 150, 266, 0.52, 1, { shF: -150, elF: -140, shB: -150, elB: -140, mouth: [0.7, -0.3], brows: 1, look: [0.6, -1], head: -6 });
    return spStage(rwStorm(u, { rain: false }) + rwBall(236, 262) + alex.svg + rwBolt(300, 100, 1.4) + rwText(300, 186, rwL(o, 'BOOM!', '¡BUM!'), 40, '#ffe14d', 5));
  },
  // Dark clouds, big clouds
  'rain-clouds': (o) => {
    const u = rwU();
    const alex = spActor('alex', 200, 268, 0.5, 1, { shF: -110, elF: -30, mouth: [0.3, -0.2], brows: 1, look: [0, -1] });
    return spStage(rwStorm(u, { rain: false }) + `<g class="sp-cloud" fill="#4b525d" ${spS(3)}><path d="M70 96 q0 -36 42 -36 q20 -32 60 -18 q40 -12 52 24 q40 6 34 30 z"/></g>` + alex.svg + rwBolt(330, 140, 0.9));
  },
  // Stop my game and go: Alex leaves the ball and heads to the house.
  'rain-stop-play': (o) => {
    const u = rwU();
    const alex = spActor('alex', 150, 266, 0.5, 1, { hipF: -30, kneeF: 30, hipB: 24, kneeB: 20, shF: -30, shB: 30, mouth: [0.3, 0.4], brows: 0.8, look: [1, 0] });
    return spStage(rwStorm(u, { rain: false }) + rwHouse(256, true) + rwBall(60, 262) + alex.svg + rwArrow(222, 220, 0.8) + rwBolt(80, 110, 0.8));
  },
  // When thunder roars, go indoors: Dad holds the door, Alex goes in.
  'rain-go-in': (o) => {
    const u = rwU();
    const dad = spActor('dad', 330, 262, 0.4, -1, { shF: -120, elF: -20, mouth: [0.3, 0.9], brows: 0.9, look: [1, 0.4] });
    const alex = spActor('alex', 210, 266, 0.5, 1, { hipF: -30, kneeF: 30, hipB: 24, kneeB: 20, shF: -40, shB: 30, mouth: [0.4, 0.6], brows: 0.8, look: [1, 0] });
    return spStage(rwStorm(u) + rwHouse(200, true) + dad.svg + alex.svg + rwBolt(70, 100, 1.1) + rwText(84, 190, rwL(o, 'BOOM!', '¡BUM!'), 30, '#ffe14d', 5));
  },
  // Not under trees: lightning + a tall tree, crossed out.
  'rain-no-tree': (o) => {
    const u = rwU();
    return spStage(rwStorm(u) + rwTree(200, 246, 1.05) + rwBolt(300, 70, 1.1) + rwNo(200, 150, 108));
  },
  // Safe inside I stay: cozy indoors, rain on the window.
  'rain-inside': (o) => {
    let rain = '';
    for (let i = 0; i < 10; i++) rain += `<path d="M${226 + (i * 23) % 130} ${60 + (i * 31) % 90} l-5 12" stroke="#7fb6e8" stroke-width="3" stroke-linecap="round"/>`;
    const dad = spActor('dad', 110, 270, 0.42, 1, { shF: -40, elF: -30, mouth: [0.3, 1], happy: true });
    const alex = spActor('alex', 170, 272, 0.48, 1, { shF: -165, elF: -10, mouth: [0.6, 1], happy: true });
    return spStage(`<rect width="400" height="300" fill="#fde9c9"/><rect x="0" y="236" width="400" height="64" fill="#d9a066"/><path d="M0 236 H400" ${spS(2.5)}/>`
      + `<rect x="216" y="44" width="150" height="120" rx="6" fill="#8d98a8" ${spS(3)}/>${rain}<path d="M291 44 v120 M216 104 h150" ${spS(3)}/>`
      + dad.svg + alex.svg + spHeart(150, 70, 0.9) + spSparkles([[60, 60, 0.9], [380, 210, 0.8]]));
  },
  // Splish! Splash! Here comes the rain.
  'rain-rain': (o) => {
    const u = rwU();
    const alex = spActor('alex', 200, 268, 0.52, 1, { shF: -120, elF: -10, shB: -120, elB: -10, mouth: [0.5, 0.6], brows: 1, look: [0, -1] });
    return spStage(rwStorm(u) + rwPuddle(110, 276, 40) + rwPuddle(310, 280, 46) + alex.svg + rwText(300, 120, rwL(o, 'SPLASH!', '¡PLIC!'), 32, '#bfe6ff', 5));
  },
  // A big, tall tree.
  'rain-tree': (o) => {
    const u = rwU();
    const alex = spActor('alex', 90, 268, 0.5, 1, { shF: -100, elF: -10, mouth: [0.2, 0.2], brows: 0.9, look: [1, -0.6] });
    return spStage(rwStorm(u) + rwTree(270, 250, 1.1) + alex.svg + spQuestion(150, 90, 0.8));
  },
  // A friend says, "Let's hide under the tree!"
  'rain-friend-tree': (o) => {
    const u = rwU();
    const nutty = spActor('nutty', 270, 248, 0.7, -1, { shF: -160, elF: -10, mouth: [0.6, 0.8], brows: 1 });
    const alex = spActor('alex', 90, 268, 0.5, 1, { shF: -10, mouth: [0.1, -0.2], brows: 1, look: [1, -0.2] });
    return spStage(rwStorm(u) + rwTree(280, 250, 1.1) + nutty.svg + alex.svg
      + spBubble(150, 14, 236, 52, rwL(o, 'Let’s hide here!', '¡Vamos bajo el árbol!'), { size: rwL(o, 26, 19), tail: 'right' }));
  },
  // "Not under a tree!" Alex says no.
  'rain-not-tree': (o) => {
    const u = rwU();
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.2, look: [1, 0] };
    const alex = spActor('alex', 110, 268, 0.52, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 160];
    return spStage(rwStorm(u) + rwTree(300, 250, 1) + rwNo(300, 160, 96) + alex.svg + spPalm(hand[0] + 16, hand[1] - 4, 0.95, '#ffe0e0')
      + spBubble(10, 14, 230, 52, rwL(o, 'Not under a tree!', '¡Bajo un árbol no!'), { size: 24, color: '#d7263d', tail: 'right' }));
  },
  // Drip, drop: puddles on the sidewalk.
  'rain-puddles': (o) => {
    const u = rwU();
    const alex = spActor('alex', 150, 262, 0.5, 1, { shF: -20, mouth: [0.3, 0.2], brows: 0.9, look: [1, 0.8], head: 8 });
    return spStage(rwStorm(u) + `<rect x="0" y="244" width="400" height="56" fill="#b9bec6" ${spS(2.5)}/>` + rwPuddle(250, 272, 44) + rwPuddle(350, 286, 30) + rwPuddle(60, 284, 30) + alex.svg);
  },
  // Slow feet: tiny steps on the slippery ground (a snail shows "slow").
  'rain-slow-feet': (o) => {
    const u = rwU();
    const alex = spActor('alex', 170, 262, 0.5, 1, { hipF: -14, kneeF: 14, hipB: 10, kneeB: 8, shF: -50, elF: -10, shB: 40, mouth: [0.2, 0.4], brows: 0.8, look: [1, 0.7], head: 6 });
    const snail = `<g transform="translate(300 268)"><path d="M-30 0 q-4 -10 6 -12 h40 q8 0 10 -8 l4 -14 m-8 14 l-2 -14" fill="#ffd27a" ${spS(3)}/><circle cx="-2" cy="-22" r="20" fill="#ff9a3d" ${spS(3)}/><path d="M-2 -22 m-10 0 a10 10 0 1 1 10 10" fill="none" ${spS(2.5)}/></g>`;
    return spStage(rwStorm(u) + `<rect x="0" y="244" width="400" height="56" fill="#b9bec6" ${spS(2.5)}/>` + rwPuddle(80, 280, 34) + snail + alex.svg
      + rwText(300, 216, rwL(o, 'SLOW', 'DESPACIO'), 26, '#ffd27a', 5));
  },
});
