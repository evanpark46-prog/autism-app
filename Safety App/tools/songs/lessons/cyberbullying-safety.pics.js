// Pictures for "I Won't Be Mean Back" (cyberbullying-safety)
const cbT = (o, en, es) => (o.lang === 'es' ? es : en);
const cbHome = (wall) => `<rect width="400" height="300" fill="${wall || '#e3f1ff'}"/><rect x="250" y="40" width="110" height="80" rx="6" fill="#bfe6ff" ${spS(3)}/><path d="M305 40 v80 M250 80 h110" ${spS(2.5)}/>`
  + `<rect x="0" y="232" width="400" height="68" fill="#b9d98c"/><path d="M0 232 h400" ${spS(3)}/>`;
const cbTablet = (x, y, s, glow) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-28" y="-22" width="56" height="44" rx="7" fill="#4a4f5c" ${spS(2.5)}/><rect x="-22" y="-16" width="44" height="32" rx="3" fill="${glow || '#9fdcff'}"/>`
  + `<circle cx="-8" cy="0" r="5" fill="#ffd23f"/><rect x="0" y="-4" width="14" height="8" rx="4" fill="#fff"/></g>`;
const cbScreen = (inner) => `<rect width="400" height="300" fill="#dfe9f7"/><rect x="40" y="22" width="320" height="236" rx="22" fill="#4a4f5c" ${spS(4)}/><rect x="56" y="38" width="288" height="204" rx="10" fill="#f4f8ff"/>` + inner;
const cbAvatar = (x, y, col) => `<g transform="translate(${x} ${y})"><circle r="20" fill="${col || '#c9ccd6'}" ${spS(3)}/><text y="10" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="28" fill="#fff">?</text></g>`;
const cbMsg = (x, y, w, text, opts) => {
  const o = opts || {};
  return `<g class="sp-pop"><rect x="${x}" y="${y}" width="${w}" height="46" rx="16" fill="${o.fill || '#ffd6d6'}" ${spS(3)}/>`
    + (text ? `<text x="${x + w / 2}" y="${y + 31}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${o.size || 24}" fill="${o.color || '#b3122a'}">${escapeSvg(text)}</text>`
      : `<path d="M${x + 22} ${y + 26} l10 -10 l10 14 l10 -14 l10 14 l10 -14 l10 10" fill="none" stroke="#b3122a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`) + `</g>`;
};
const cbHold = { shF: -55, elF: -55, head: 8 };
const cbWithTablet = (x, s, pose, glow, flip) => {
  const alex = spActor('alex', x, 272, s, flip ? -1 : 1, pose);
  const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [x + 50, 190];
  return alex.svg + cbTablet(hand[0] + (flip ? -16 : 16), hand[1] + 2, 1.2, glow);
};

addPics({
  // Playing a game on the tablet, happy.
  'cyber-gaming': (o) => spStage(cbHome() + cbWithTablet(170, 0.6, Object.assign({ mouth: [0.5, 1], brows: 0.8, look: [1, 0.6] }, cbHold)) + spSparkles([[280, 170, 1], [90, 90, 0.8]])),
  // Alex feels sad after a mean message.
  'cyber-sad': (o) => spStage(cbHome('#d7d3ea') + cbWithTablet(180, 0.6, Object.assign({ mouth: [0.2, -0.8], brows: 0, look: [0.4, 0.8] }, cbHold), '#ffb3b3')
    + `<g transform="translate(120 90)">${MC_EMOTE.sweat}</g>`),
  // "You play bad!" on screen.
  'cyber-mean-msg': (o) => spStage(cbScreen(cbAvatar(92, 92) + cbMsg(124, 70, 200, cbT(o, 'You play bad!', '¡Juegas mal!'))
    + `<g transform="translate(200 190)"><circle r="32" fill="#ff8a8a" ${spS(3)}/><path d="M-16 -12 l10 6 M16 -12 l-10 6" ${spS(3.5)}/><path d="M-12 14 q12 -10 24 0" fill="none" ${spS(3.5)}/></g>`)),
  // A chat full of mean words.
  'cyber-mean-words': (o) => spStage(cbScreen(cbAvatar(92, 80) + cbMsg(124, 58, 180, '') + cbAvatar(92, 140) + cbMsg(124, 118, 150, '') + cbAvatar(92, 200) + cbMsg(124, 178, 200, ''))),
  // "Go away!" on screen.
  'cyber-go-away': (o) => spStage(cbScreen(cbAvatar(92, 92) + cbMsg(124, 70, 180, cbT(o, 'Go away!', '¡Vete ya!'), { size: 28 })
    + `<g transform="translate(200 190)"><circle r="32" fill="#ff8a8a" ${spS(3)}/><path d="M-16 -12 l10 6 M16 -12 l-10 6" ${spS(3.5)}/><path d="M-12 14 q12 -10 24 0" fill="none" ${spS(3.5)}/></g>`)),
  // I won't be mean back: a mean bubble crossed out, Alex calm with a heart.
  'cyber-not-back': (o) => {
    const alex = spActor('alex', 120, 274, 0.6, 1, { shF: -40, elF: -110, mouth: [0.3, 0.9], brows: 0.8, look: [1, -0.2] });
    return spStage(cbHome() + alex.svg + spHeart(146, 222, 0.7)
      + `<g transform="translate(290 140)">${cbMsg(-90, -24, 180, '')}<g stroke="#e5484d" stroke-width="10" stroke-linecap="round"><path d="M-80 -50 L80 50"/><path d="M80 -50 L-80 50"/></g></g>`
      + spBubble(196, 220, 190, 50, cbT(o, 'Not me!', '¡Yo no!'), { size: 28, color: '#1e8a47', tail: 'left' }));
  },
  // Block: a big BLOCK button gets pressed, Dad helps.
  'cyber-block': (o) => {
    const dad = spActor('dad', 330, 272, 0.48, -1, { shF: -60, elF: -40, head: 12, mouth: [0.3, 1], brows: 1, look: [1, 0.8] });
    const alex = spActor('alex', 90, 272, 0.48, 1, { shF: -90, elF: -20, mouth: [0.5, 0.7], brows: 0.8, look: [1, 0.2] });
    return spStage(cbHome() + dad.svg + alex.svg
      + `<g transform="translate(205 160)"><rect x="-70" y="-60" width="140" height="110" rx="14" fill="#4a4f5c" ${spS(3)}/><rect x="-60" y="-50" width="120" height="90" rx="6" fill="#f4f8ff"/>`
      + `<g class="sp-pulse"><rect x="-50" y="-22" width="100" height="40" rx="12" fill="#e5484d" ${spS(3)}/><text y="6" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${cbT(o, 20, 15)}" fill="#fff">${cbT(o, 'BLOCK', 'BLOQUEAR')}</text></g>`
      + `<g transform="translate(40 30) rotate(-20)"><circle r="9" fill="#f6f1ff" ${spS(2.5)}/></g></g>`);
  },
  // Tell a grown-up: Alex shows Dad the screen.
  'cyber-tell': (o) => {
    const pose = { shF: -90, elF: -20, mouth: [0.5, 0.6], brows: 0.8, look: [1, -0.6] };
    const alex = spActor('alex', 140, 272, 0.54, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 180];
    const dad = spActor('dad', 300, 272, 0.5, -1, { shF: -20, elF: -40, head: 14, mouth: [0.2, 0.8], brows: 1, look: [1, 0.9] });
    return spStage(cbHome() + dad.svg + alex.svg + cbTablet(hand[0] + 12, hand[1] - 10, 1.2, '#ffd6d6')
      + spBubble(14, 18, 200, 54, cbT(o, 'Look, Dad!', '¡Mira, papá!'), { size: 28, color: '#1f5fc7', tail: 'right' }) + spHeart(220, 110, 0.8));
  },
  // A friend's message: "Let's be mean!"
  'cyber-friend': (o) => spStage(cbScreen(cbAvatar(92, 92, '#7cc95a') + cbMsg(124, 70, 200, cbT(o, 'Let’s be mean!', '¡Sé malo!'), { fill: '#fff4b8', color: '#8a5a00', size: 26 })
    + `<g transform="translate(200 186)">${spQuestion(0, 20, 1.3, '#ff7a1a')}</g>`)),
  // No! That's mean! Alex says no firmly.
  'cyber-thats-mean': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.3, look: [1, -0.1] };
    const alex = spActor('alex', 130, 274, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 180];
    return spStage(cbHome() + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 14}px ${hand[1] - 6}px">${spPalm(hand[0] + 14, hand[1] - 6, 1.05, '#ffe0e0')}</g>`
      + spBubble(150, 20, 230, 56, cbT(o, 'No! That’s mean!', '¡Eso es cruel!'), { size: 26, color: '#d7263d', tail: 'left' }));
  },
  // Mean again and again: messages pile up.
  'cyber-again': (o) => spStage(cbScreen([0, 1, 2, 3].map(i => cbMsg(70 + i * 20, 50 + i * 46, 200, '')).join('') + `<g transform="translate(320 60)">${MC_EMOTE['!']}</g>`)),
  // Log off: tablet off, Alex walks away happier.
  'cyber-log-off': (o) => {
    const alex = spActor('alex', 250, 272, 0.54, 1, { hipF: -30, kneeF: 30, hipB: 25, kneeB: 30, shF: 30, shB: -30, mouth: [0.3, 0.8], look: [1, 0], brows: 0.6 });
    return spStage(cbHome() + `<g transform="translate(90 210)"><rect x="-40" y="-30" width="80" height="60" rx="8" fill="#4a4f5c" ${spS(3)}/><rect x="-32" y="-22" width="64" height="44" rx="4" fill="#2b2b2b"/>`
      + `<path d="M0 -12 v12" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/><path d="M-9 -7 a12 12 0 1 0 18 0" fill="none" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/></g>`
      + `<g class="sp-dash">${alex.svg}</g>` + spHeart(320, 90, 0.9));
  },
});
