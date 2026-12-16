// Pictures for "Knock and Wait" (privacy-safety)
const pvT = (o, en, es) => (o.lang === 'es' ? es : en);
// indoors: a hallway wall + wooden floor
const pvRoom = (wall) => `<rect width="400" height="300" fill="${wall || '#ffe9c7'}"/>`
  + `<g opacity=".35" fill="#fff">${[40, 120, 200, 280, 360].map(x => `<circle cx="${x}" cy="40" r="5"/><circle cx="${x + 40}" cy="90" r="5"/>`).join('')}</g>`
  + `<rect x="0" y="232" width="400" height="68" fill="#d9a066"/><path d="M0 232 h400" ${spS(3)}/>`
  + `<g stroke="#b97f45" stroke-width="2">${[60, 150, 250, 340].map(x => `<path d="M${x} 236 v64"/>`).join('')}</g>`;
// a door: x = left edge, y = floor; open 0..1 swings it inward (shows the dark gap)
const pvDoor = (x, y, open, sign) => {
  const w = 96, h = 176, ow = w * (1 - (open || 0) * 0.75);
  return `<g><rect x="${x - 8}" y="${y - h - 8}" width="${w + 16}" height="${h + 8}" fill="#f5f5f5" ${spS(3)}/>`
    + `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="#5b4a6b"/>`
    + `<path d="M${x} ${y - h} h${ow} v${h} h-${ow} z" fill="#b5835a" ${spS(3)}/>`
    + (open ? '' : `<rect x="${x + 14}" y="${y - h + 16}" width="${w - 28}" height="60" rx="6" fill="none" stroke="#8a5a34" stroke-width="3"/><rect x="${x + 14}" y="${y - 84}" width="${w - 28}" height="64" rx="6" fill="none" stroke="#8a5a34" stroke-width="3"/>`)
    + `<circle cx="${x + ow - 12}" cy="${y - 84}" r="6" fill="#ffd23f" ${spS(2)}/>`
    + (sign ? `<g transform="translate(${x + w / 2} ${y - h + 50}) rotate(-4)"><path d="M-30 -32 l30 -14 l30 14" fill="none" ${spS(2)}/><rect x="-44" y="-30" width="88" height="40" rx="8" fill="#fff" ${spS(3)}/><text x="0" y="-3" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${sign.length > 8 ? 15 : 18}" fill="#d7263d">${escapeSvg(sign)}</text></g>` : '')
    + `</g>`;
};
const pvKnocks = (x, y) => `<g class="sp-pulse" style="transform-origin:${x}px ${y}px" fill="none" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y - 22} q10 22 0 44"/><path d="M${x + 12} ${y - 32} q16 32 0 64"/></g>`;
const pvLock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-14 -6 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke="${SP_INK}" stroke-width="9"/><path d="M-14 -6 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke="#c9ccd6" stroke-width="4"/>`
  + `<rect x="-22" y="-8" width="44" height="36" rx="8" fill="#ffd23f" ${spS(3)}/><circle cx="0" cy="6" r="5" fill="${SP_INK}"/><path d="M0 8 v10" ${spS(4)}/></g>`;
const pvTablet = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-26" y="-20" width="52" height="40" rx="7" fill="#4a4f5c" ${spS(2.5)}/><rect x="-20" y="-14" width="40" height="28" rx="3" fill="#9fdcff"/><circle cx="0" cy="0" r="8" fill="#fff" ${spS(2)}/><circle cx="0" cy="0" r="3.5" fill="#4a4f5c"/></g>`;
const pvTag = (x, y, w, text, col) => `<g class="sp-pop"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="46" rx="14" fill="${col || '#8a5ad8'}" ${spS(3)}/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="26" fill="#fff">${escapeSvg(text)}</text></g>`;

addPics({
  // Alex knocks on a closed door.
  'priv-knock': (o) => {
    const pose = { shF: -95, elF: -50, mouth: [0.3, 0.6], brows: 0.8, look: [1, -0.2] };
    const alex = spActor('alex', 160, 270, 0.58, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 170];
    return spStage(pvRoom() + pvDoor(232, 232, 0) + alex.svg + pvKnocks(hand[0] + 16, hand[1])
      + spBubble(14, 20, 200, 54, pvT(o, 'Knock, knock!', '¡Toc, toc!'), { size: 26, color: '#ff7a1a', tail: 'right' }));
  },
  // Alex waits patiently by the door.
  'priv-wait': (o) => {
    const alex = spActor('alex', 150, 270, 0.58, 1, { shF: 10, elF: -20, shB: 10, mouth: [0.1, 0.8], brows: 0.6, look: [1, -0.1] });
    return spStage(pvRoom() + pvDoor(232, 232, 0) + alex.svg
      + `<g class="sp-float" transform="translate(70 80)"><circle r="30" fill="#fff" ${spS(3)}/><path d="M0 0 v-18 M0 0 l12 8" ${spS(4)}/><circle r="3" fill="${SP_INK}"/></g>`
      + spBubble(120, 16, 120, 50, pvT(o, 'Wait...', 'Espero...'), { size: 26, color: '#1f5fc7', tail: 'left' }));
  },
  // "May I come in?" — the door opens a little.
  'priv-may-i': (o) => {
    const alex = spActor('alex', 150, 270, 0.58, 1, { shF: -60, elF: -40, mouth: [0.55, 0.7], brows: 1, look: [1, -0.3] });
    return spStage(pvRoom() + pvDoor(232, 232, 0.35) + alex.svg + spQuestion(250, 110, 1.1, '#1f5fc7')
      + spBubble(10, 14, 220, 54, pvT(o, 'May I come in?', '¿Puedo pasar?'), { size: 26, color: '#1f5fc7', tail: 'right' }));
  },
  // Close the door.
  'priv-close-door': (o) => {
    const pose = { shF: -90, elF: -10, mouth: [0.3, 0.7], brows: 0.6, look: [1, 0] };
    const alex = spActor('alex', 150, 270, 0.58, 1, pose);
    return spStage(pvRoom('#d8ecff') + pvDoor(232, 232, 0.25) + alex.svg
      + `<g class="sp-float"><path d="M330 140 h-50" stroke="${SP_INK}" stroke-width="12" stroke-linecap="round"/><path d="M330 140 h-50" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><path d="M286 124 l-24 16 l24 16 z" fill="#ffd23f" ${spS(3)}/></g>`);
  },
  // Changing behind a closed door: "Please wait!"
  'priv-changing': (o) => {
    return spStage(pvRoom('#d8ecff') + pvDoor(150, 232, 0, pvT(o, 'Changing!', '¡Me cambio!'))
      + `<g transform="translate(320 150)"><g class="sp-wiggle"><path d="M-30 -20 l16 -12 h28 l16 12 l-10 14 l-8 -6 v40 h-24 v-40 l-8 6 z" fill="#ffc928" ${spS(3)}/></g></g>`
      + spBubble(250, 40, 140, 54, pvT(o, 'Please wait!', '¡Espera!'), { size: pvT(o, 24, 28), color: '#d7263d', tail: 'left' })
      + spPalm(80, 160, 1.1, '#ffe0e0'));
  },
  // Alex asks a friend before taking a picture.
  'priv-ask-friend': (o) => {
    const pose = { shF: -80, elF: -30, mouth: [0.5, 0.7], brows: 1, look: [1, -0.1] };
    const alex = spActor('alex', 120, 270, 0.54, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [170, 190];
    const nutty = spActor('nutty', 300, 268, 1.05, -1, { shF: -30, elF: -40, mouth: [0.2, 0.9], brows: 1, look: [1, 0] });
    return spStage(spPark('sp' + (++spUid)) + nutty.svg + alex.svg + pvTablet(hand[0] + 6, hand[1] - 10, 1.0) + spQuestion(214, 110, 1.0, '#1f5fc7'));
  },
  // "Can I take your picture?" — friend says yes.
  'priv-picture': (o) => {
    const pose = { shF: -80, elF: -30, mouth: [0.5, 0.7], brows: 1, look: [1, -0.1] };
    const alex = spActor('alex', 110, 270, 0.54, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [160, 190];
    const nutty = spActor('nutty', 310, 268, 1.05, -1, { shF: -30, elF: -40, mouth: [0.7, 1], happy: true });
    return spStage(spPark('sp' + (++spUid)) + nutty.svg + alex.svg + pvTablet(hand[0] + 6, hand[1] - 10, 1.0)
      + spBubble(10, 14, 240, 54, pvT(o, 'Can I take your picture?', '¿Te tomo una foto?'), { size: pvT(o, 20, 24), color: '#1f5fc7', tail: 'left' })
      + spBubble(262, 80, 100, 48, pvT(o, 'Yes!', '¡Sí!'), { size: 28, color: '#1e8a47', tail: 'right' }));
  },
  // Covering up: Alex wraps up in a big towel after swimming.
  'priv-cover-up': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 272, 0.6, 1, { shF: -50, elF: -80, shB: -40, elB: -80, mouth: [0.3, 1], brows: 0.6, look: [1, 0] });
    return spStage(`<rect width="400" height="300" fill="#bfe9ff"/><rect y="200" width="400" height="100" fill="#4fc3f7"/><path d="M0 200 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" stroke-width="4"/><rect x="0" y="228" width="400" height="72" fill="#f1e3c4"/>`
      + alex.svg
      + `<path d="M160 256 q-4 -40 4 -60 q36 -8 72 0 q8 22 4 60 q-40 10 -80 0 z" fill="#ff7a8a" ${spS(3)}/><g stroke="#fff" stroke-width="6" opacity=".8"><path d="M166 214 h70"/><path d="M164 238 h74"/></g>`
      + spSparkles([[80, 70, 1], [330, 80, 1]]));
  },
  // Private parts = the parts a swimsuit covers.
  'priv-private-parts': (o) => {
    const suitA = `<g transform="translate(120 150)"><path d="M-30 -60 v20 q0 10 -6 20 l-8 40 q34 18 88 0 l-8 -40 q-6 -10 -6 -20 v-20 l-12 0 q-8 30 -24 30 q-16 0 -24 -30 z" fill="#ff5d8f" ${spS(3)}/></g>`;
    const suitB = `<g transform="translate(280 150)"><path d="M-46 -20 h92 l-6 56 h-30 l-10 -26 l-10 26 h-30 z" fill="#4f9bff" ${spS(3)}/><path d="M-46 -8 h92" stroke="#fff" stroke-width="4"/></g>`;
    return spStage(`<rect width="400" height="300" fill="#f3ecff"/>` + suitA + suitB + pvLock(200, 120, 1.2)
      + pvTag(200, 250, 220, pvT(o, 'PRIVATE', 'PRIVADO'), '#8a5ad8') + spSparkles([[40, 40, 0.8], [360, 40, 0.8]]));
  },
  // Private is just for me: Alex hugs themself, a lock and a heart.
  'priv-just-me': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.6, 1, { shF: -70, elF: -90, shB: -60, elB: -90, happy: true, mouth: [0.4, 1] });
    return spStage(spPark(u, { sky1: '#e5d8ff', sky2: '#fff4fb' }) + alex.svg + pvLock(84, 120, 1.2) + spHeart(318, 110, 1.4)
      + pvTag(200, 40, 200, pvT(o, 'JUST FOR ME', 'SOLO PARA MÍ'), '#8a5ad8'));
  },
  // My body is mine: Alex stands tall and proud, hand on chest.
  'priv-my-body': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.62, 1, { shF: -40, elF: -110, shB: 30, elB: -20, mouth: [0.6, 1], brows: 1, look: [1, -0.2] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + alex.svg + spHeart(222, 222, 0.8)
      + pvTag(200, 40, 220, pvT(o, 'MY BODY', 'MI CUERPO'), '#ff5d8f') + spSparkles([[60, 90, 1.1], [340, 90, 1.1], [90, 200, 0.8], [320, 210, 0.8]]));
  },
});
