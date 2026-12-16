// Pictures for "Ask Before I Go" (plan-safety). Nutty the squirrel plays the friend.
const plT = (o, en, es) => (o.lang === 'es' ? es : en);
// a simple house: x = centre, y = ground, s = scale
const plHouse = (x, y, s, wall, roof) => `<g transform="translate(${x} ${y}) scale(${s || 1})">`
  + `<rect x="-70" y="-100" width="140" height="100" fill="${wall || '#ffe08a'}" ${spS(3)}/>`
  + `<path d="M-84 -96 L0 -160 L84 -96 Z" fill="${roof || '#e85d5d'}" ${spS(3)}/>`
  + `<rect x="-18" y="-58" width="36" height="58" rx="4" fill="#9a6a3f" ${spS(3)}/><circle cx="10" cy="-28" r="3" fill="#ffd23f"/>`
  + `<rect x="-58" y="-80" width="28" height="26" fill="#d9f1ff" ${spS(2.5)}/><rect x="30" y="-80" width="28" height="26" fill="#d9f1ff" ${spS(2.5)}/></g>`;
const plPhone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-13" y="-24" width="26" height="46" rx="6" fill="#4a4f5c" ${spS(2.5)}/><rect x="-9" y="-18" width="18" height="32" rx="2" fill="#9fdcff"/>`
  + `<path d="M-4 -6 l4 -4 l4 4 v8 h-8 z" fill="#fff"/></g>`;
const plBall = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#ff6b5a" ${spS(2.5)}/><path d="M${-r} 0 q${r} ${-r * 0.6} ${2 * r} 0 M0 ${-r} q${-r * 0.5} ${r} 0 ${2 * r}" fill="none" stroke="#fff" stroke-width="3"/></g>`;
const plSlide = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 v-110 M40 0 v-110" ${spS(4)}/><path d="M0 -100 h40 M0 -70 h40 M0 -40 h40" ${spS(3)}/>`
  + `<path d="M40 -110 q50 20 90 110 h-18 q-36 -80 -72 -92 z" fill="#ff7a8a" ${spS(3)}/><rect x="-4" y="-118" width="48" height="10" rx="4" fill="#4f9bff" ${spS(2.5)}/></g>`;

addPics({
  // Nutty the friend: "Come and play!" with a ball.
  'plan-invite': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 280, 268, 1.05, -1, { shF: -30, elF: -40, mouth: [0.7, 1], brows: 1, look: [1, 0] });
    const alex = spActor('alex', 110, 270, 0.5, 1, { look: [1, 0.1], brows: 0.8, mouth: [0.3, 0.8] });
    return spStage(spPark(u) + alex.svg + nutty.svg + plBall(330, 258, 14)
      + spBubble(214, 26, 172, 54, plT(o, 'Come play!', '¡Ven a jugar!'), { size: plT(o, 28, 24), color: '#e9772b', tail: 'right' }));
  },
  // WAIT: Alex stops with a hand up, thinking about asking.
  'plan-wait': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.2], brows: 0.8, look: [1, -0.1] };
    const alex = spActor('alex', 130, 272, 0.56, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 180];
    const nutty = spActor('nutty', 330, 270, 0.9, 1, { hipF: -40, kneeF: 40, hipB: 30, kneeB: 40, shF: 60, shB: -60, mouth: [0.5, 1], look: [1, 0] });
    return spStage(spPark(u, { trees: false }) + nutty.svg + spSpeedLines(300, 200) + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 14}px ${hand[1] - 6}px">${spPalm(hand[0] + 14, hand[1] - 6, 1.0, '#fff')}</g>`
      + spBubble(10, 14, 150, 54, plT(o, 'WAIT!', '¡ESPERA!'), { size: plT(o, 34, 28), color: '#d7263d', tail: 'right' }));
  },
  // Alex asks Dad: "Can I go?"
  'plan-ask-dad': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 130, 272, 0.5, 1, { shF: -60, elF: -60, shB: -50, elB: -60, mouth: [0.5, 0.6], brows: 1, look: [1, -0.7] });
    const dad = spActor('dad', 280, 272, 0.5, -1, { shF: -12, elF: -30, head: 12, mouth: [0.1, 0.8], brows: 0.9, look: [1, 0.7] });
    return spStage(spPark(u) + dad.svg + alex.svg
      + spBubble(20, 22, 196, 56, plT(o, 'Can I go?', '¿Puedo ir?'), { size: 30, color: '#1f5fc7', tail: 'right' }) + spHeart(232, 60, 0.7));
  },
  // ASK: Alex raises a hand and asks; a big question mark.
  'plan-ask': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -125, elF: -25, mouth: [0.55, 0.7], brows: 1, look: [1, -0.6] });
    const dad = spActor('dad', 300, 272, 0.48, -1, { shF: -10, elF: -40, head: 10, mouth: [0.2, 1], brows: 1, look: [1, 0.6] });
    return spStage(spPark(u, { sky1: '#ffe7a8', sky2: '#fff8e6' }) + dad.svg + alex.svg
      + `<g transform="translate(222 120)">${spQuestion(0, 0, 1.3, '#1f5fc7')}</g>`
      + spBubble(178, 20, 150, 52, plT(o, 'ASK!', '¡PREGUNTA!'), { size: plT(o, 32, 24), color: '#1f5fc7', tail: 'left' }));
  },
  // Where will I be? A thought bubble with the friend's house.
  'plan-where': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 108, 272, 0.5, 1, { shF: -120, elF: -40, mouth: [0.5, 0.6], brows: 1, look: [1, -0.6] });
    const dad = spActor('dad', 330, 272, 0.46, -1, { shF: -10, elF: -40, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.5] });
    return spStage(spPark(u, { trees: false }) + dad.svg + alex.svg
      + `<g class="sp-pop"><circle cx="160" cy="118" r="7" fill="#fff" ${spS(2.5)}/><circle cx="176" cy="96" r="11" fill="#fff" ${spS(2.5)}/>`
      + `<ellipse cx="236" cy="62" rx="74" ry="52" fill="#fff" ${spS(3)}/>${plHouse(236, 96, 0.4, '#bde3a2', '#8a5ad8')}`
      + `<g transform="translate(236 24)"><path d="M0 22 C-12 6 -12 -6 0 -6 C12 -6 12 6 0 22 Z" fill="#e5484d" ${spS(2.5)}/><circle cy="2" r="4" fill="#fff"/></g></g>`);
  },
  // At my friend's house: Nutty waves from the door.
  'plan-friend-house': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 250, 262, 0.9, -1, { shF: -30, elF: -40, mouth: [0.6, 1], brows: 1, look: [1, 0] });
    const alex = spActor('alex', 100, 270, 0.48, 1, { shF: -125, elF: -25, mouth: [0.5, 1], happy: true });
    return spStage(spPark(u, { trees: false }) + plHouse(270, 262, 0.95, '#bde3a2', '#8a5ad8') + nutty.svg + alex.svg + spHeart(176, 96, 0.8));
  },
  // Coming back home.
  'plan-come-home': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 120, 270, 0.48, 1, { hipF: -30, kneeF: 30, hipB: 25, kneeB: 30, shF: 30, shB: -30, mouth: [0.4, 1], look: [1, 0], brows: 0.6 });
    return spStage(spPark(u, { trees: false }) + plHouse(300, 262, 1.0) + `<g class="sp-dash">${alex.svg}</g>` + spHeart(300, 70, 0.9)
      + `<g class="sp-float"><path d="M184 188 h40" stroke="${SP_INK}" stroke-width="11" stroke-linecap="round"/><path d="M184 188 h40" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><path d="M222 174 l20 14 l-20 14 z" fill="#ffd23f" ${spS(3)}/></g>`);
  },
  // "Let's go to the park!" Nutty points at the slide.
  'plan-park': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 160, 268, 1.0, 1, { shF: -100, elF: 0, mouth: [0.7, 1], brows: 1, look: [1, -0.2] });
    const alex = spActor('alex', 70, 270, 0.44, 1, { look: [1, 0], brows: 1, mouth: [0.2, 0.3] });
    return spStage(spPark(u, { trees: false }) + plSlide(250, 262) + alex.svg + nutty.svg
      + spBubble(10, 20, 200, 54, plT(o, 'To the park!', '¡Al parque!'), { size: 28, color: '#e9772b', tail: 'right' }));
  },
  // Call home first: Alex on the phone, a house in the bubble.
  'plan-call-home': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -70, elF: -60, mouth: [0.5, 0.6], brows: 0.8, look: [1, 0.3] };
    const alex = spActor('alex', 150, 272, 0.58, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [190, 150];
    return spStage(spPark(u) + alex.svg + plPhone(hand[0] + 4, hand[1] - 4, 0.9)
      + `<g class="sp-pop"><path d="M236 120 l-16 18 l28 -10" fill="#fff" ${spS(3)}/><rect x="220" y="24" width="160" height="104" rx="24" fill="#fff" ${spS(3)}/><path d="M236 120 l-16 18 l28 -10" fill="#fff"/>`
      + `${plHouse(300, 116, 0.5)}</g>` + `<g class="sp-wiggle"><path d="M212 98 q8 -8 0 -16 M222 104 q14 -14 0 -28" fill="none" stroke="#1f5fc7" stroke-width="4" stroke-linecap="round"/></g>`);
  },
  // "Hi! I'm home!" at the front door, Dad waves back.
  'plan-im-home': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 120, 272, 0.5, 1, { shF: -125, elF: -25, mouth: [0.7, 1], brows: 1, look: [1, -0.2] });
    const dad = spActor('dad', 300, 262, 0.4, -1, { shF: -125, elF: -25, mouth: [0.5, 1], brows: 1, look: [1, 0.4] });
    return spStage(spPark(u, { trees: false }) + plHouse(300, 262, 1.05) + dad.svg + alex.svg
      + spBubble(10, 18, 200, 56, plT(o, 'I’m home!', '¡Ya llegué!'), { size: 30, color: '#1e8a47', tail: 'right' }) + spSparkles([[230, 40, 0.9], [380, 120, 0.8]]));
  },
});
