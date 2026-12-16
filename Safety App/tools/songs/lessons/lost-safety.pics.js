// Lost: a store aisle, the zoo, a crowd, and a help desk with a worker
// (the goat grown-up in a red work apron with a name tag).
const loU = () => 'sp' + (++spUid);
const loL = (o, en, es) => (o.lang === 'es' ? es : en);
const loText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// store aisle: shelves full of colorful boxes, tiled floor
function loStore(u){
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" ${spS(2)}/>`;
  const cols = ['#ff6b6b', '#ffd84d', '#4f9bff', '#3fc46f', '#ff9de0', '#ff9a3d'];
  let shelves = '';
  [70, 132, 194].forEach((y, r) => {
    shelves += `<rect x="-4" y="${y + 40}" width="408" height="8" fill="#b9a48a" ${spS(2)}/>`;
    for (let i = 0; i < 12; i++){ const w = 22 + (i * 7 + r * 5) % 12, h = 26 + (i * 5 + r * 3) % 12; shelves += box(6 + i * 33, y + 40 - h, w, h, cols[(i + r * 2) % cols.length]); }
  });
  return `<rect width="400" height="300" fill="#fff1d6"/><rect x="0" y="40" width="400" height="200" fill="#efe0c4" ${spS(2)}/>` + shelves
    + `<rect x="0" y="240" width="400" height="60" fill="#dfe8ef"/>`
    + `<g stroke="#c4d0da" stroke-width="2">${[40, 100, 160, 220, 280, 340].map(x => `<path d="M${x} 240 L${x + (x - 200) * 0.3} 300"/>`).join('')}<path d="M0 262 H400"/></g>`
    + `<path d="M0 240 H400" ${spS(2.5)}/>`;
}
// a help desk: counter + "i" sign (works in a store, at the zoo, at a fair)
function loDesk(u, x){
  return `<rect width="400" height="300" fill="#e7f4ff"/><rect x="0" y="236" width="400" height="64" fill="#cfe3d4"/><path d="M0 236 H400" ${spS(2.5)}/>`
    + `<g transform="translate(${x} 0)"><rect x="-6" y="40" width="12" height="70" fill="#7a7f88" ${spS(2)}/><circle cx="0" cy="40" r="30" fill="#2f7fe0" ${spS(3)}/>${loText(0, 54, 'i', 40, '#fff', 0)}</g>`;
}
const loCounter = (x, w) => `<rect x="${x}" y="196" width="${w}" height="72" rx="6" fill="#ffb27a" ${spS(3)}/><rect x="${x - 6}" y="188" width="${w + 12}" height="14" rx="5" fill="#ffd8b8" ${spS(3)}/>`;
// the worker: goat grown-up + red work apron + name tag (under the front arm)
function loWorker(x, y, s, face, pose){
  const a = spActor('goat', x, y, s, face, pose);
  const apron = `<path d="M-30 -214 h60 l8 104 q-38 10 -76 0 z" fill="#e8433b" ${mcS(4)}/><path d="M-30 -214 q30 -22 60 0" fill="none" stroke="#b52a24" stroke-width="5"/>`
    + `<g class="mc-flipfix"><rect x="-4" y="-200" width="30" height="20" rx="4" fill="#fff" ${mcS(3)}/><path d="M2 -190 h18" stroke="#2f7fe0" stroke-width="4" stroke-linecap="round"/></g>`;
  a.svg = a.svg.replace('<g class="mc-head"', apron + '<g class="mc-head"');
  return a;
}
const loTagGlow = (x, y) => `<g class="sp-pulse" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="18" fill="none" stroke="#ffd23f" stroke-width="5"/></g>`;
const loNo = (x, y, r, inner) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" ${spS(3)}/>${inner}<circle r="${r}" fill="none" stroke="#e8433b" stroke-width="7"/><path d="M${-r * 0.7} ${-r * 0.7} L${r * 0.7} ${r * 0.7}" stroke="#e8433b" stroke-width="7" stroke-linecap="round"/></g>`;
// a happy Dad
const loDad = (x, y, s, face, pose) => spActor('dad', x, y, s, face, Object.assign({ mouth: [0.4, 1], brows: 1, look: [1, 0.3] }, pose || {}));

addPics({
  // In the store: where's my grown-up?
  'lost-where': (o) => {
    const u = loU();
    const alex = spActor('alex', 200, 272, 0.56, 1, { shF: -150, elF: -130, mouth: [0.2, -0.4], brows: 1, look: [-1, -0.3], head: -6 });
    return spStage(loStore(u) + alex.svg + spQuestion(110, 80, 1) + spQuestion(300, 70, 0.9, '#ff7a1a'));
  },
  // I won't run out the door and I won't hide in the clothes rack.
  'lost-no-hide': (o) => {
    const u = loU();
    const alex = spActor('alex', 200, 276, 0.54, 1, { shF: -10, shB: 10, mouth: [0.1, 0.4], brows: 0.6, look: [0, 0] });
    const rack = `<path d="M-22 -18 h44" ${spS(3)}/><g ${spS(2)}><rect x="-20" y="-18" width="12" height="28" fill="#ff9de0"/><rect x="-6" y="-18" width="12" height="28" fill="#4f9bff"/><rect x="8" y="-18" width="12" height="28" fill="#ffd84d"/></g><g fill="#f6f1ff" ${spS(2)}><ellipse cx="-6" cy="16" rx="5" ry="4"/><ellipse cx="6" cy="16" rx="5" ry="4"/></g>`;
    const door = `<rect x="-16" y="-24" width="32" height="44" rx="3" fill="#8fd3ff" ${spS(3)}/><path d="M-6 0 h14 m-6 -6 l6 6 l-6 6" fill="none" ${spS(3)}/>`;
    return spStage(loStore(u) + alex.svg + loNo(78, 110, 44, rack) + loNo(322, 110, 44, door));
  },
  // Find a worker: the grown-up at the help desk with a name tag.
  'lost-worker': (o) => {
    const u = loU();
    const worker = loWorker(300, 266, 0.54, -1, { shF: -172, elF: 20, mouth: [0.3, 0.9], brows: 0.8, look: [1, 0.3] });
    const alex = spActor('alex', 104, 268, 0.5, 1, { hipF: -26, kneeF: 26, hipB: 20, kneeB: 16, shF: -110, elF: -20, mouth: [0.3, 0.6], brows: 0.8, look: [1, -0.4] });
    const tag = worker.at(11, -190);
    return spStage(loDesk(u, 372) + loCounter(316, 100) + loText(356, 240, loL(o, 'HELP', 'AYUDA'), 17, '#fff', 4) + worker.svg + loTagGlow(tag[0], tag[1]) + alex.svg);
  },
  // "I'm lost. Please help me."
  'lost-ask': (o) => {
    const u = loU();
    const worker = loWorker(290, 266, 0.54, -1, { shF: -20, elF: -40, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 150, 268, 0.52, 1, { shF: -120, elF: -40, mouth: [0.6, 0.2], brows: 0.9, look: [1, -0.6] });
    return spStage(loDesk(u, 372) + loCounter(316, 100) + worker.svg + alex.svg
      + spBubble(8, 14, 214, 56, loL(o, 'I’m lost. Please help me.', 'Me perdí. Ayúdeme.'), { size: loL(o, 18, 21), tail: 'right' }));
  },
  // I stay right here (on the spot by the desk) while the worker calls.
  'lost-stay': (o) => {
    const u = loU();
    const wp = { shF: -70, elF: -80, mouth: [0.4, 0.6], brows: 0.6, look: [1, 0.2] };
    const worker = loWorker(290, 266, 0.54, -1, wp);
    const ph = worker.rig ? worker.at(...spHandAt(worker.rig, wp, 'F')) : [250, 160];
    const phone = `<rect x="${ph[0] - 9}" y="${ph[1] - 20}" width="18" height="30" rx="4" fill="#2f3340" ${spS(2.5)}/><rect x="${ph[0] - 5}" y="${ph[1] - 15}" width="10" height="14" rx="2" fill="#8fd3ff"/>`
      + `<g class="sp-float" fill="none" stroke="#2f7fe0" stroke-width="4" stroke-linecap="round"><path d="M${ph[0] - 16} ${ph[1] - 34} q-8 8 0 16"/><path d="M${ph[0] - 26} ${ph[1] - 40} q-12 14 0 28"/></g>`;
    const alex = spActor('alex', 130, 266, 0.52, 1, { shF: -5, shB: 5, mouth: [0.2, 0.7], brows: 0.6, look: [1, -0.2] });
    return spStage(loDesk(u, 372) + loCounter(316, 100) + `<ellipse cx="130" cy="268" rx="56" ry="14" fill="#3fc46f" opacity=".8" ${spS(2.5)}/>` + worker.svg + phone + alex.svg
      + `<g class="sp-pop"><circle cx="130" cy="62" r="26" fill="#3fc46f" ${spS(3)}/><path d="M118 62 l9 9 l16 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  },
  // Dad is here! Hugs.
  'lost-family': (o) => {
    const u = loU();
    const dad = loDad(250, 266, 0.46, -1, { shF: -110, elF: -30, shB: -110, elB: -30, happy: true, mouth: [0.5, 1] });
    const alex = spActor('alex', 168, 268, 0.5, 1, { shF: -110, elF: -20, shB: -100, elB: -20, happy: true, mouth: [0.6, 1] });
    const worker = loWorker(360, 262, 0.4, -1, { shF: -175, elF: 20, mouth: [0.4, 1], happy: true });
    return spStage(loDesk(u, 40) + worker.svg + loCounter(318, 100) + dad.svg + alex.svg
      + spHeart(210, 70, 1.1) + spHeart(150, 104, 0.6) + spHeart(270, 96, 0.7) + spSparkles([[60, 150, 1], [110, 60, 0.8]]));
  },
  // At the zoo: where did they go?
  'lost-zoo': (o) => {
    const u = loU();
    const giraffe = `<g transform="translate(330 232)"><path d="M-20 0 v-40 q0 -14 14 -14 h30 q12 0 12 14 v40" fill="#ffd27a" ${spS(3)}/><path d="M14 -50 l10 -100 h16 l-6 104 z" fill="#ffd27a" ${spS(3)}/><ellipse cx="38" cy="-156" rx="22" ry="13" fill="#ffd27a" ${spS(3)}/><circle cx="42" cy="-160" r="3" fill="${SP_INK}"/><path d="M26 -168 v-10 M36 -170 v-10" ${spS(3)}/><g fill="#c98a3a"><circle cx="0" cy="-30" r="6"/><circle cx="20" cy="-90" r="5"/><circle cx="26" cy="-120" r="4"/></g></g>`;
    const fence = `<g ${spS(2.5)} fill="#c98a5a">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${230 + i * 22}" y="200" width="10" height="44"/>`).join('')}<rect x="226" y="210" width="178" height="8"/></g>`;
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -150, elF: -130, mouth: [0.2, -0.4], brows: 1, look: [1, -0.3], head: -6 });
    return spStage(spPark(u, { trees: false }) + giraffe + fence + alex.svg + spQuestion(200, 90, 1) + spQuestion(56, 80, 0.8, '#ff7a1a'));
  },
  // I won't wander off: Alex stays on the spot; walking away is crossed out.
  'lost-stay-put': (o) => {
    const u = loU();
    const alex = spActor('alex', 130, 266, 0.54, 1, { shF: -5, shB: 5, mouth: [0.2, 0.6], brows: 0.6, look: [0, 0] });
    const steps = `<g fill="#9a6a3f" opacity=".75">${[0, 1, 2, 3].map(i => `<ellipse cx="${230 + i * 38}" cy="${262 - (i % 2) * 14}" rx="10" ry="6"/>`).join('')}</g>`;
    return spStage(spPark(u, { trees: false }) + `<ellipse cx="130" cy="268" rx="58" ry="14" fill="#3fc46f" opacity=".85" ${spS(2.5)}/>` + steps + alex.svg
      + loNo(300, 150, 46, `<g transform="scale(0.9)"><circle cx="2" cy="-22" r="7" fill="${SP_INK}"/><path d="M0 -12 l-8 16 m8 -16 l4 18 l-8 16 m8 -16 l10 14 M-2 -6 l-12 8 m14 -8 l12 6" fill="none" stroke="${SP_INK}" stroke-width="5" stroke-linecap="round"/></g>`));
  },
  // So many people! Where's Dad?
  'lost-crowd': (o) => {
    const u = loU();
    const person = (x, c, h) => `<g transform="translate(${x} 280)"><rect x="-12" y="${-h * 0.45}" width="10" height="${h * 0.45}" fill="#5a6070" ${spS(2)}/><rect x="2" y="${-h * 0.45}" width="10" height="${h * 0.45}" fill="#5a6070" ${spS(2)}/><rect x="-18" y="${-h}" width="36" height="${h * 0.58}" rx="10" fill="${c}" ${spS(2.5)}/><circle cx="0" cy="${-h - 14}" r="14" fill="#f2d2b6" ${spS(2.5)}/></g>`;
    const crowd = [[30, '#ff9a3d', 190], [80, '#8a6fd1', 210], [300, '#3fc46f', 200], [352, '#4f9bff', 220], [250, '#ff6b6b', 180]].map(p => person(...p)).join('');
    const alex = spActor('alex', 170, 276, 0.52, 1, { shF: -150, elF: -130, mouth: [0.2, -0.5], brows: 1, look: [-0.6, -0.8], head: -6 });
    return spStage(spPark(u, { trees: false }) + crowd + alex.svg + spQuestion(176, 92, 1));
  },
  // Take a breath: hand on tummy, eyes closed, slow breaths 1-2-3.
  'lost-breathe': (o) => {
    const u = loU();
    const alex = spActor('alex', 200, 272, 0.58, 1, { shF: -20, elF: -115, shB: -10, elB: -60, happy: true, mouth: [0.3, 0.4] });
    const puff = (x, y, n) => `<g class="sp-float"><ellipse cx="${x}" cy="${y}" rx="26" ry="20" fill="#e3f4ff" ${spS(2.5)}/>${loText(x, y + 9, n, 24, '#2f7fe0', 0)}</g>`;
    return spStage(spPark(u, { sky1: '#c9ecff', sky2: '#f2fbff' }) + alex.svg + puff(300, 120, '1') + puff(340, 76, '2') + puff(370, 34, '3') + spHeart(110, 120, 0.8));
  },
});
