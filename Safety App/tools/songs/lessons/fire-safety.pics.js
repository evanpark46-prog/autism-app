// Fire safety: the smoke alarm, smoke near the ceiling (crawl low under it),
// never hide, get out to the meeting spot and never go back in.
const feU = () => 'sp' + (++spUid);
const feL = (o, en, es) => (o.lang === 'es' ? es : en);
const feText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// a bedroom/hall with a door on the right (green exit sign)
function feRoom(u, opts){
  const o = opts || {};
  return `<rect width="400" height="300" fill="${o.wall || '#e9e1ff'}"/><rect x="0" y="236" width="400" height="64" fill="#c9a27a"/><path d="M0 236 H400" ${spS(2.5)}/>`
    + (o.door === false ? '' : `<rect x="318" y="96" width="70" height="140" rx="4" fill="#b07a4a" ${spS(3)}/><circle cx="330" cy="170" r="5" fill="#ffd84d" ${spS(2)}/>`
      + `<rect x="318" y="66" width="70" height="24" rx="5" fill="#2fae5a" ${spS(2.5)}/>` + feText(353, 85, o.lang === 'es' ? 'SALIDA' : 'EXIT', o.lang === 'es' ? 14 : 18, '#fff', 0));
}
// grey smoke hanging near the ceiling (top `h` pixels)
function feSmoke(h){
  let puffs = '';
  for (let i = 0; i < 9; i++) puffs += `<ellipse cx="${i * 50}" cy="${h - 8 + (i % 2) * 10}" rx="40" ry="26" fill="#9aa0a8" opacity=".9"/>`;
  return `<g class="sp-float"><rect x="0" y="0" width="400" height="${h}" fill="#9aa0a8" opacity=".92"/>${puffs}</g>`;
}
const feAlarm = (x, y, on) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="30" ry="10" fill="#fff" ${spS(3)}/><path d="M-30 0 v-6 h60 v6" fill="#fff" ${spS(3)}/>`
  + (on ? `<g class="sp-pulse" style="transform-origin:0px 6px"><circle cx="0" cy="6" r="6" fill="#e8433b" ${spS(2)}/></g><g fill="none" stroke="#e8433b" stroke-width="4" stroke-linecap="round"><path d="M-40 10 q-8 10 -4 22"/><path d="M40 10 q8 10 4 22"/><path d="M-52 6 q-12 16 -6 34"/><path d="M52 6 q12 16 6 34"/></g>` : '') + `</g>`;
// Alex crawling low on hands and knees: the rig turned 62 degrees so the
// hands and knees both reach the floor (y = feet line).
function feCrawl(x, floorY, s, face){
  const f = face || 1;
  const pose = { hipF: -62, kneeF: 90, hipB: -58, kneeB: 90, shF: -58, elF: 0, shB: -66, elB: 0, head: -42, mouth: [0.2, 0.1], brows: 0.6, look: [1, -0.4] };
  const a = spActor('alex', 0, 0, 1, 1, pose);
  return `<g transform="translate(${x} ${floorY - 18 * s}) scale(${f * s} ${s}) rotate(62)">${a.svg.replace(/<ellipse class="mc-shadow"[^>]*\/>/, '')}</g>`;
}
const feArrow = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -10 h30 v-14 l28 24 l-28 24 v-14 h-30 z" fill="${col || '#3fc46f'}" ${spS(3)}/></g>`;
// outside: the house with smoke from a window, the meeting-spot tree
function feOutside(u, smoke){
  return spPark(u, { trees: false })
    + `<g transform="translate(250 0)"><path d="M0 230 V130 L70 76 L140 130 V230 Z" fill="#ffd8b8" ${spS(3)}/><path d="M-10 136 L70 70 L150 136" fill="none" stroke="#c94f3b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<rect x="54" y="168" width="32" height="62" fill="#b07a4a" ${spS(3)}/><rect x="16" y="142" width="28" height="26" fill="#bfe6ff" ${spS(2.5)}/><rect x="98" y="142" width="28" height="26" fill="#ffb067" ${spS(2.5)}/>`
    + (smoke ? `<g class="sp-float" fill="#9aa0a8" opacity=".9"><circle cx="112" cy="128" r="14"/><circle cx="122" cy="106" r="18"/><circle cx="110" cy="80" r="20"/></g>` : '') + `</g>`
    + spTree(30, 236, 0.8);
}

addPics({
  // Beep! The smoke alarm is on.
  'fire-alarm': (o) => {
    const u = feU();
    const alex = spActor('alex', 150, 272, 0.56, 1, { shF: -150, elF: -140, shB: -150, elB: -140, mouth: [0.7, 0], brows: 1, look: [0.6, -1], head: -8 });
    return spStage(feRoom(u, { lang: o.lang }) + feAlarm(170, 26, true) + alex.svg + feText(262, 72, feL(o, 'BEEP!', '¡BIP!'), 36, '#e8433b', 5));
  },
  // Leave the toys and go: Alex walks to the door, toys stay behind.
  'fire-leave-toys': (o) => {
    const u = feU();
    const toys = `<g transform="translate(70 252)"><rect x="-20" y="-24" width="26" height="24" fill="#4f9bff" ${spS(2.5)}/><rect x="8" y="-20" width="22" height="20" fill="#ffd84d" ${spS(2.5)}/><circle cx="-34" cy="-12" r="12" fill="#ff6b6b" ${spS(2.5)}/>` + `<rect x="-6" y="-46" width="22" height="22" fill="#3fc46f" ${spS(2.5)}/></g>`;
    const alex = spActor('alex', 230, 272, 0.54, 1, { hipF: -30, kneeF: 30, hipB: 24, kneeB: 20, shF: -30, shB: 30, mouth: [0.3, 0.4], brows: 0.8, look: [1, 0] });
    return spStage(feRoom(u, { lang: o.lang }) + feAlarm(170, 26, true) + toys + alex.svg + feArrow(296, 176, 0.9));
  },
  // Get out and stay out: outside at the meeting spot, the house behind.
  'fire-get-out': (o) => {
    const u = feU();
    const dad = spActor('dad', 100, 262, 0.42, 1, { shF: -40, elF: -20, mouth: [0.3, 0.9], brows: 0.8, look: [1, 0.4] });
    const alex = spActor('alex', 170, 266, 0.5, 1, { shF: -165, elF: -10, mouth: [0.5, 0.8], brows: 1, look: [1, 0] });
    return spStage(feOutside(u, true) + dad.svg + alex.svg
      + `<g class="sp-pop"><circle cx="200" cy="64" r="26" fill="#3fc46f" ${spS(3)}/><path d="M188 64 l9 9 l16 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  },
  // Smoke! (smoke near the ceiling; Alex sees it)
  'fire-smoke': (o) => {
    const u = feU();
    const alex = spActor('alex', 160, 272, 0.56, 1, { shF: -130, elF: -60, mouth: [0.6, -0.2], brows: 1, look: [0.6, -1], head: -6 });
    return spStage(feRoom(u, { lang: o.lang }) + feSmoke(70) + alex.svg + feText(200, 50, feL(o, 'SMOKE!', '¡HUMO!'), 34, '#fff', 6));
  },
  // Get low and go: crawl under the smoke to the door.
  'fire-crawl': (o) => {
    const u = feU();
    return spStage(feRoom(u, { lang: o.lang }) + feSmoke(120) + feCrawl(150, 262, 0.56, 1) + feArrow(290, 220, 0.9)
      + `<path d="M20 150 H300" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>` + feText(90, 186, feL(o, 'LOW', 'ABAJO'), 26, '#3fc46f', 5));
  },
  // Never hide under the bed: hiding is crossed out; Alex goes to the door.
  'fire-no-hide': (o) => {
    const u = feU();
    const bed = `<g transform="translate(20 0)"><rect x="0" y="178" width="150" height="44" rx="8" fill="#ff9de0" ${spS(3)}/><rect x="0" y="152" width="14" height="84" rx="4" fill="#b07a4a" ${spS(2.5)}/><rect x="136" y="164" width="14" height="72" rx="4" fill="#b07a4a" ${spS(2.5)}/><rect x="16" y="166" width="40" height="16" rx="8" fill="#fff" ${spS(2.5)}/></g>`;
    const ears = `<g transform="translate(96 232)"><path d="M-12 0 q-4 -18 2 -18 q6 0 4 18 M6 0 q-2 -18 4 -18 q6 0 2 18" fill="#f6f1ff" ${spS(2.5)}/></g>`;
    const no = `<g transform="translate(96 210)"><circle r="44" fill="none" stroke="#e8433b" stroke-width="7"/><path d="M-31 -31 L31 31" stroke="#e8433b" stroke-width="7" stroke-linecap="round"/></g>`;
    const alex = spActor('alex', 262, 272, 0.52, 1, { hipF: -30, kneeF: 30, hipB: 24, kneeB: 20, shF: -40, shB: 30, mouth: [0.3, 0.4], brows: 0.8, look: [1, 0] });
    return spStage(feRoom(u, { lang: o.lang }) + bed + ears + no + alex.svg + feArrow(316, 150, 0.7));
  },
  // The meeting spot: Alex and Dad by the tree, safe outside.
  'fire-meet-spot': (o) => {
    const u = feU();
    const dad = spActor('dad', 96, 262, 0.42, 1, { shF: -60, elF: -30, mouth: [0.3, 0.9], brows: 0.9, look: [1, 0.4], head: 6 });
    const alex = spActor('alex', 162, 266, 0.5, 1, { shF: -10, shB: 20, mouth: [0.3, 0.7], brows: 0.6, look: [-1, -0.4] });
    return spStage(feOutside(u, true) + `<ellipse cx="134" cy="268" rx="86" ry="14" fill="#ffd23f" opacity=".7" ${spS(2.5)}/>` + dad.svg + alex.svg + spHeart(130, 70, 0.8));
  },
  // Don't go back in, not for toys: Alex says no to the house.
  'fire-no-back': (o) => {
    const u = feU();
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.1], brows: 0.3, look: [1, 0] };
    const alex = spActor('alex', 140, 266, 0.52, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 160];
    const teddy = `<g transform="translate(362 156)"><circle r="9" fill="#b5743f" ${spS(2)}/><circle cx="-7" cy="-7" r="4" fill="#b5743f" ${spS(1.5)}/><circle cx="7" cy="-7" r="4" fill="#b5743f" ${spS(1.5)}/></g>`;
    return spStage(feOutside(u, true) + teddy + alex.svg + spPalm(hand[0] + 16, hand[1] - 4, 0.95, '#ffe0e0')
      + `<g transform="translate(258 100)"><circle r="30" fill="#fff" ${spS(3)}/><path d="M-14 0 h22 m-8 -9 l9 9 l-9 9" fill="none" ${spS(4)}/><circle r="30" fill="none" stroke="#e8433b" stroke-width="6"/><path d="M-21 -21 L21 21" stroke="#e8433b" stroke-width="6" stroke-linecap="round"/></g>`);
  },
});
