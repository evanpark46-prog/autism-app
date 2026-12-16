// Pictures for "That's Private!" (online-safety)
const onT = (o, en, es) => (o.lang === 'es' ? es : en);
const onHome = () => `<rect width="400" height="300" fill="#e3f1ff"/><rect x="250" y="40" width="110" height="80" rx="6" fill="#bfe6ff" ${spS(3)}/><path d="M305 40 v80 M250 80 h110" ${spS(2.5)}/>`
  + `<rect x="0" y="232" width="400" height="68" fill="#b9d98c"/><path d="M0 232 h400" ${spS(3)}/>`;
// small tablet held in a hand
const onTablet = (x, y, s, glow) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-28" y="-22" width="56" height="44" rx="7" fill="#4a4f5c" ${spS(2.5)}/><rect x="-22" y="-16" width="44" height="32" rx="3" fill="${glow || '#9fdcff'}"/>`
  + `<rect x="-16" y="-10" width="22" height="8" rx="4" fill="#fff"/><rect x="-6" y="2" width="22" height="8" rx="4" fill="#ffd23f"/></g>`;
// a big screen filling the picture, with a chat message from someone unknown
const onScreen = (inner, frame) => `<rect width="400" height="300" fill="#dfe9f7"/><rect x="40" y="22" width="320" height="236" rx="22" fill="${frame || '#4a4f5c'}" ${spS(4)}/><rect x="56" y="38" width="288" height="204" rx="10" fill="#f4f8ff"/>` + inner;
const onStranger = (x, y) => `<g transform="translate(${x} ${y})"><circle r="24" fill="#c9ccd6" ${spS(3)}/><text y="12" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="34" fill="#fff">?</text></g>`;
const onMsg = (x, y, w, text, size) => `<g class="sp-pop"><path d="M${x + 6} ${y + 40} l-14 10 l26 -6" fill="#fff" ${spS(3)}/><rect x="${x}" y="${y}" width="${w}" height="48" rx="16" fill="#fff" ${spS(3)}/><path d="M${x + 6} ${y + 40} l-14 10 l26 -6" fill="#fff"/>`
  + `<text x="${x + w / 2}" y="${y + 32}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size || 24}" fill="${SP_INK}">${escapeSvg(text)}</text></g>`;
const onHouse = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-30" y="-40" width="60" height="40" fill="#ffe08a" ${spS(2.5)}/><path d="M-38 -38 L0 -66 L38 -38 Z" fill="#e85d5d" ${spS(2.5)}/><rect x="-8" y="-22" width="16" height="22" fill="#9a6a3f" ${spS(2)}/></g>`;
const onSchool = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-44" y="-44" width="88" height="44" fill="#ff9a7a" ${spS(2.5)}/><path d="M-50 -42 L0 -66 L50 -42 Z" fill="#c0504d" ${spS(2.5)}/><rect x="-8" y="-24" width="16" height="24" fill="#9a6a3f" ${spS(2)}/><path d="M0 -66 v-20" ${spS(2.5)}/><path d="M0 -86 h16 v10 h-16" fill="#4f9bff" ${spS(2)}/><rect x="-36" y="-36" width="14" height="12" fill="#d9f1ff" ${spS(1.5)}/><rect x="22" y="-36" width="14" height="12" fill="#d9f1ff" ${spS(1.5)}/></g>`;
const onLock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-14 -6 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke="${SP_INK}" stroke-width="9"/><path d="M-14 -6 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke="#c9ccd6" stroke-width="4"/><rect x="-22" y="-8" width="44" height="36" rx="8" fill="#ffd23f" ${spS(3)}/><circle cx="0" cy="6" r="5" fill="${SP_INK}"/></g>`;
const onHoldPose = { shF: -70, elF: -50, look: [1, 0.6], head: 8 };

addPics({
  // Alex on a tablet at home.
  'online-tablet': (o) => {
    const pose = Object.assign({ mouth: [0.3, 0.8], brows: 0.6 }, onHoldPose);
    const alex = spActor('alex', 170, 272, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [220, 190];
    return spStage(onHome() + alex.svg + onTablet(hand[0] + 16, hand[1] + 2, 1.3) + spSparkles([[300, 170, 0.8]]));
  },
  // Chat from someone unknown: "What's your name?"
  'online-name-q': (o) => spStage(onScreen(onStranger(96, 90) + onMsg(130, 66, 200, onT(o, 'What’s your name?', '¿Tu nombre?'), onT(o, 22, 26))
    + `<g transform="translate(200 186)">${spQuestion(0, 20, 1.3, '#ff7a1a')}</g>`)),
  // That's private! Lock + stop hand.
  'online-private': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.3, look: [1, -0.1] };
    const alex = spActor('alex', 130, 274, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 180];
    return spStage(onHome() + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 14}px ${hand[1] - 6}px">${spPalm(hand[0] + 14, hand[1] - 6, 1.05, '#ffe0e0')}</g>`
      + onLock(330, 190, 1.3) + spBubble(150, 20, 220, 56, onT(o, 'That’s private!', '¡Es privado!'), { size: 28, color: '#8a5ad8', tail: 'left' }));
  },
  // Alex shows Dad the tablet.
  'online-show-dad': (o) => {
    const pose = { shF: -90, elF: -20, mouth: [0.5, 0.6], brows: 0.8, look: [1, -0.6] };
    const alex = spActor('alex', 140, 272, 0.54, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 180];
    const dad = spActor('dad', 300, 272, 0.5, -1, { shF: -20, elF: -40, head: 14, mouth: [0.2, 0.8], brows: 1, look: [1, 0.9] });
    return spStage(onHome() + dad.svg + alex.svg + onTablet(hand[0] + 12, hand[1] - 10, 1.2)
      + spBubble(14, 18, 190, 54, onT(o, 'Look, Dad!', '¡Mira, papá!'), { size: 28, color: '#1f5fc7', tail: 'right' }));
  },
  // Stop and ask: a stop sign next to a big question mark.
  'online-stop-ask': (o) => {
    const oct = (r) => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ');
    const word = onT(o, 'STOP', 'ALTO');
    const alex = spActor('alex', 290, 276, 0.56, -1, { shF: -125, elF: -25, mouth: [0.5, 0.6], brows: 1, look: [1, -0.4] });
    return spStage(onHome() + `<g transform="translate(110 130)"><g class="sp-pulse"><polygon points="${oct(70)}" fill="#e5484d" ${spS(4)}/><polygon points="${oct(60)}" fill="none" stroke="#fff" stroke-width="4"/>`
      + `<text y="14" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="38" fill="#fff">${word}</text></g></g><rect x="104" y="200" width="12" height="40" fill="#8a8f99" ${spS(2)}/>`
      + alex.svg + spQuestion(230, 90, 1.3, '#1f5fc7'));
  },
  // A game with a chat box.
  'online-game': (o) => spStage(onScreen(`<rect x="56" y="38" width="288" height="204" rx="10" fill="#8fd3ff"/><path d="M56 200 h288 v42 h-288 z" fill="#7cc95a"/>`
    + `<g transform="translate(120 196)"><rect x="-14" y="-34" width="28" height="34" rx="8" fill="#ff7a8a" ${spS(2.5)}/><circle cy="-44" r="12" fill="#ffe0bd" ${spS(2.5)}/></g>`
    + spSparkles([[200, 120, 1], [250, 160, 0.8]]) + `<g transform="translate(290 196)"><circle r="12" fill="#ffd23f" ${spS(2.5)}/></g>`
    + `<rect x="190" y="54" width="140" height="56" rx="10" fill="#fff" opacity=".92" ${spS(2)}/><text x="260" y="76" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="14" fill="${SP_INK}">CHAT</text>${onStranger(214, 94).replace('r="24"', 'r="12"').replace('font-size="34"', 'font-size="17"').replace('y="12"', 'y="6"')}<rect x="232" y="88" width="84" height="12" rx="6" fill="#c9ccd6"/>`)),
  // "Where's your house?"
  'online-house-q': (o) => spStage(onScreen(onStranger(96, 90) + onMsg(130, 66, 200, onT(o, 'Where’s your house?', '¿Tu casa?'), onT(o, 20, 26))
    + onHouse(200, 220, 1.3) + spQuestion(268, 200, 1, '#ff7a1a'))),
  // "What's your school?"
  'online-school-q': (o) => spStage(onScreen(onStranger(96, 90) + onMsg(130, 66, 200, onT(o, 'What’s your school?', '¿Tu escuela?'), onT(o, 20, 24))
    + onSchool(200, 226, 1.2) + spQuestion(276, 200, 1, '#ff7a1a'))),
  // A pop-up box.
  'online-popup': (o) => spStage(onScreen(`<g class="sp-pop"><rect x="96" y="70" width="208" height="140" rx="14" fill="#fff4b8" ${spS(3)}/><rect x="96" y="70" width="208" height="28" rx="12" fill="#ffb02e" ${spS(3)}/>`
    + `<g transform="translate(286 84)"><circle r="9" fill="#fff" ${spS(2)}/><path d="M-4 -4 l8 8 M4 -4 l-8 8" ${spS(2)}/></g>`
    + `<text x="200" y="150" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="44" fill="#ff7a1a">!!!</text></g>`)),
  // "Win a prize! Tap here!" — a shiny trophy and a button.
  'online-prize': (o) => spStage(onScreen(`<g class="sp-pop"><rect x="86" y="60" width="228" height="164" rx="14" fill="#fff4b8" ${spS(3)}/>`
    + `<text x="200" y="98" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${onT(o, 30, 30)}" fill="#d7263d">${onT(o, 'WIN A PRIZE!', '¡GANA YA!')}</text>`
    + `<g transform="translate(200 150)"><path d="M-22 -26 h44 v14 q0 24 -22 30 q-22 -6 -22 -30 z" fill="#ffd23f" ${spS(3)}/><path d="M-22 -18 q-16 0 -14 12 q2 10 14 8 M22 -18 q16 0 14 12 q-2 10 -14 8" fill="none" ${spS(3)}/><rect x="-14" y="18" width="28" height="10" fill="#ffd23f" ${spS(2.5)}/></g>`
    + `<rect x="140" y="186" width="120" height="30" rx="15" fill="#3fc46f" ${spS(3)}/><text x="200" y="208" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="18" fill="#fff">${onT(o, 'TAP!', '¡TOCA!')}</text></g>`
    + spSparkles([[90, 60, 1], [316, 60, 1]]))),
  // Wait! I need to ask first.
  'online-wait-ask': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.2], brows: 0.8, look: [1, -0.1] };
    const alex = spActor('alex', 130, 274, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 180];
    return spStage(onHome() + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 14}px ${hand[1] - 6}px">${spPalm(hand[0] + 14, hand[1] - 6, 1.05, '#fff')}</g>`
      + spBubble(170, 20, 210, 56, onT(o, 'Ask first!', '¡Primero pregunto!'), { size: onT(o, 30, 22), color: '#1f5fc7', tail: 'left' }) + spQuestion(330, 170, 1.1, '#1f5fc7'));
  },
  // A yucky picture on the screen (a grumpy blob, scribbled out).
  'online-yucky': (o) => spStage(onScreen(`<rect x="56" y="38" width="288" height="204" rx="10" fill="#5b4a6b"/>`
    + `<g transform="translate(200 150)"><path d="M-60 30 q-20 -60 20 -80 q40 -20 70 10 q30 30 10 70 z" fill="#7bd36a" ${spS(3)}/><circle cx="-14" cy="-20" r="8" fill="#fff" ${spS(2)}/><circle cx="18" cy="-20" r="8" fill="#fff" ${spS(2)}/><path d="M-20 14 q16 -14 32 0" fill="none" ${spS(3)}/></g>`
    + `<g stroke="#e5484d" stroke-width="12" stroke-linecap="round"><path d="M110 70 L290 220"/><path d="M290 70 L110 220"/></g>`)),
  // I feel bad: Alex looks sad holding the tablet.
  'online-feel-bad': (o) => {
    const pose = Object.assign({ mouth: [0.2, -0.8], brows: 0, look: [0.4, 0.8] }, { shF: -60, elF: -50, head: 10 });
    const alex = spActor('alex', 180, 274, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [220, 190];
    return spStage(onHome().replace('#e3f1ff', '#d7d3ea') + alex.svg + onTablet(hand[0] + 16, hand[1] + 2, 1.2, '#5b4a6b')
      + `<g transform="translate(120 90)">${MC_EMOTE.sweat}</g>`);
  },
  // I don't like this! Turn it off.
  'online-dont-like': (o) => {
    const pose = { shF: -80, elF: -40, mouth: [0.6, -0.3], brows: 0.2, look: [1, 0.3] };
    const alex = spActor('alex', 130, 274, 0.58, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [190, 190];
    return spStage(onHome() + alex.svg + onTablet(hand[0] + 14, hand[1] - 10, 1.2, '#2b2b2b')
      + `<g transform="translate(300 160)"><circle r="34" fill="#fff" ${spS(3)}/><path d="M0 -18 v18" stroke="#e5484d" stroke-width="7" stroke-linecap="round"/><path d="M-14 -10 a18 18 0 1 0 28 0" fill="none" stroke="#e5484d" stroke-width="7" stroke-linecap="round"/></g>`
      + spBubble(10, 16, 260, 54, onT(o, 'I don’t like this!', '¡No me gusta esto!'), { size: onT(o, 26, 24), color: '#d7263d', tail: 'right' }));
  },
});
