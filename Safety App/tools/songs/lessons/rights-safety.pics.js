// Pictures for "My Voice Is Heard" (rights-safety). Nutty the squirrel is the
// classmate, the goat is the teacher who listens.
const rtT = (o, en, es) => (o.lang === 'es' ? es : en);
const rtClass = () => `<rect width="400" height="300" fill="#e3f1ff"/>`
  + `<rect x="70" y="30" width="260" height="110" rx="6" fill="#2f6b4f" stroke="#9a6a3f" stroke-width="10"/>`
  + `<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85" fill="none"><path d="M100 64 h40 M100 84 h56"/><text x="200" y="98" font-family="Fredoka, sans-serif" font-size="30" fill="#fff" stroke="none">1 2 3</text></g>`
  + `<rect x="0" y="232" width="400" height="68" fill="#ffd9a8"/><path d="M0 232 h400" ${spS(3)}/>`;
const rtTag = (x, y, w, text, col, size) => `<g class="sp-pop"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="46" rx="14" fill="${col}" ${spS(3)}/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size || 26}" fill="#fff">${escapeSvg(text)}</text></g>`;
// sound waves coming out of a mouth, facing right
const rtWaves = (x, y, col) => `<g class="sp-pulse" style="transform-origin:${x}px ${y}px" fill="none" stroke="${col || '#ff7a1a'}" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y - 14} q10 14 0 28"/><path d="M${x + 14} ${y - 24} q16 24 0 48"/><path d="M${x + 28} ${y - 34} q22 34 0 68"/></g>`;
const rtSwing = (x) => `<g><path d="M${x - 70} 266 L${x - 50} 92 L${x + 50} 92 L${x + 70} 266" fill="none" stroke="${SP_INK}" stroke-width="10" stroke-linejoin="round"/><path d="M${x - 70} 266 L${x - 50} 92 L${x + 50} 92 L${x + 70} 266" fill="none" stroke="#4f9bff" stroke-width="5" stroke-linejoin="round"/>`
  + `<path d="M${x - 24} 94 v120 M${x + 24} 94 v120" stroke="#8a8f9c" stroke-width="3"/><rect x="${x - 32}" y="212" width="64" height="10" rx="4" fill="#ff7a8a" ${spS(2.5)}/></g>`;
const rtNutty = { shF: -30, elF: -40 };

addPics({
  // Alex is talking, but a classmate talks right over them.
  'rights-talk-over': (o) => {
    const alex = spActor('alex', 110, 272, 0.54, 1, { mouth: [0.5, -0.2], brows: 0.3, look: [1, 0], head: 6 });
    const nutty = spActor('nutty', 300, 268, 1.05, -1, Object.assign({ mouth: [1, 0.6], brows: 1, look: [1, 0] }, rtNutty));
    return spStage(rtClass() + alex.svg + nutty.svg
      + spBubble(30, 50, 90, 40, rtT(o, 'I…', 'Yo…'), { size: 22, color: '#1f5fc7', tail: 'right' })
      + spBubble(150, 14, 236, 72, rtT(o, 'BLAH BLAH BLAH!', '¡BLA BLA BLA!'), { size: 26, color: '#d7263d', tail: 'right' }));
  },
  // Wait! I'm not finished yet.
  'rights-not-done': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.4, look: [1, -0.1] };
    const alex = spActor('alex', 130, 274, 0.58, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 180];
    const nutty = spActor('nutty', 320, 268, 1.0, -1, Object.assign({ mouth: [0.2, 0], brows: 0.6, look: [1, 0] }, rtNutty));
    return spStage(rtClass() + alex.svg + nutty.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 16}px ${hand[1] - 6}px">${spPalm(hand[0] + 16, hand[1] - 6, 1, '#fff1c9')}</g>`
      + spBubble(14, 14, 230, 56, rtT(o, 'Wait! Not done!', '¡No terminé!'), { size: 26, color: '#1f5fc7', tail: 'right' }));
  },
  // "Can I finish, please?" The classmate listens.
  'rights-can-finish': (o) => {
    const alex = spActor('alex', 110, 272, 0.56, 1, { shF: -70, elF: -40, mouth: [0.6, 0.6], brows: 1, look: [1, -0.1] });
    const nutty = spActor('nutty', 300, 268, 1.05, -1, Object.assign({ mouth: [0.2, 0.8], brows: 1, look: [1, 0.1] }, rtNutty));
    return spStage(rtClass() + alex.svg + nutty.svg + spHeart(226, 170, 0.8)
      + spBubble(10, 14, 280, 60, rtT(o, 'Can I finish, please?', '¿Puedo terminar, por favor?'), { size: rtT(o, 24, 19), color: '#1f5fc7', tail: 'left' }));
  },
  // Speak up! Alex stands tall and talks with a strong voice.
  'rights-speak-up': (o) => {
    const alex = spActor('alex', 140, 276, 0.62, 1, { shF: 20, shB: -20, mouth: [1, 0.8], brows: 1, look: [1, -0.2] });
    const head = alex.rig ? alex.at(...alex.rig.P.head) : [190, 120];
    return spStage(rtClass() + alex.svg + rtWaves(head[0] + 50, head[1] + 10)
      + rtTag(310, 196, 160, rtT(o, 'SPEAK UP!', '¡HABLA!'), '#ff7a1a', 24));
  },
  // My voice is heard: the teacher leans in and listens.
  'rights-heard': (o) => {
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -60, elF: -40, mouth: [0.8, 0.6], brows: 1, look: [1, -0.2] });
    const teacher = spActor('goat', 300, 272, 0.5, -1, { mouth: [0.3, 1], brows: 1, look: [1, 0.4], head: -8 });
    const head = alex.rig ? alex.at(...alex.rig.P.head) : [140, 170];
    return spStage(rtClass() + alex.svg + teacher.svg + rtWaves(head[0] + 44, head[1] + 10, '#1f5fc7') + spHeart(236, 200, 0.9));
  },
  // Every kid has rights: safe, respected, heard.
  'rights-every-kid': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 130, 276, 0.56, 1, { shF: -125, elF: -25, shB: -140, elB: 20, happy: true, mouth: [0.7, 1] });
    const nutty = spActor('nutty', 290, 270, 1.05, -1, { shF: -30, elF: -40, happy: true, mouth: [0.7, 1] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + alex.svg + nutty.svg
      + rtTag(200, 40, rtT(o, 230, 300), rtT(o, 'MY RIGHTS!', '¡MIS DERECHOS!'), '#8a5ad8')
      + spHeart(210, 150, 1) + spSparkles([[50, 100, 1], [360, 110, 1], [210, 210, 0.8]]));
  },
  // Hand up high in class.
  'rights-hand-up': (o) => {
    const alex = spActor('alex', 150, 274, 0.58, 1, { shF: -125, elF: -25, mouth: [0.4, 0.8], brows: 1, look: [1, -0.4] });
    const teacher = spActor('goat', 330, 272, 0.48, -1, { mouth: [0.2, 0.8], brows: 1, look: [1, 0.3] });
    return spStage(rtClass() + alex.svg + teacher.svg + spSparkles([[240, 160, 0.8]]));
  },
  // "I want to say something!"
  'rights-say-something': (o) => {
    const alex = spActor('alex', 120, 274, 0.56, 1, { shF: -80, elF: -30, mouth: [0.8, 0.6], brows: 1, look: [1, -0.2] });
    const teacher = spActor('goat', 320, 272, 0.48, -1, { mouth: [0.3, 1], brows: 1, look: [1, 0.3] });
    return spStage(rtClass() + alex.svg + teacher.svg
      + spBubble(10, 14, 290, 60, rtT(o, 'I want to say something!', '¡Quiero decir algo!'), { size: rtT(o, 22, 26), color: '#1f5fc7', tail: 'left' }));
  },
  // Everyone gets a swing turn but Alex.
  'rights-swings': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 290, 224, 0.85, -1, Object.assign({ hipF: -80, kneeF: 70, hipB: -80, kneeB: 70, mouth: [0.6, 1], happy: true }, rtNutty));
    const alex = spActor('alex', 100, 274, 0.52, 1, { mouth: [0.2, -0.7], brows: 0, look: [1, -0.1], head: 6 });
    return spStage(spPark(u, { trees: false }) + rtSwing(290) + nutty.svg + alex.svg
      + `<g transform="translate(146 150)">${MC_EMOTE.sweat}</g>`);
  },
  // "Can I have a turn?"
  'rights-my-turn': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 290, 224, 0.85, -1, Object.assign({ hipF: -80, kneeF: 70, hipB: -80, kneeB: 70, mouth: [0.3, 0.8], brows: 1, look: [1, 0.2] }, rtNutty));
    const alex = spActor('alex', 110, 274, 0.54, 1, { shF: -70, elF: -40, mouth: [0.6, 0.6], brows: 1, look: [1, -0.2] });
    return spStage(spPark(u, { trees: false }) + rtSwing(290) + nutty.svg + alex.svg
      + spBubble(8, 14, 240, 56, rtT(o, 'Can I have a turn?', '¿Puedo tener un turno?'), { size: rtT(o, 24, 21), color: '#1f5fc7', tail: 'left' }));
  },
  // A big surprise hug that Alex did not ask for.
  'rights-hug': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 120, 274, 0.54, -1, { mouth: [0.4, -0.5], brows: 0.1, look: [-1, 0], head: -8 });
    const nutty = spActor('nutty', 222, 268, 1.05, -1, { shF: -80, elF: -10, shB: -70, elB: -10, mouth: [0.8, 1], happy: true });
    return spStage(spPark(u) + nutty.svg + alex.svg
      + `<g transform="translate(66 140)">${MC_EMOTE.sweat}</g><g transform="translate(160 96)">${MC_EMOTE['!']}</g>`);
  },
  // Not okay! Ask me first.
  'rights-not-okay': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.3, look: [1, -0.1] };
    const alex = spActor('alex', 120, 274, 0.58, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [220, 180];
    const nutty = spActor('nutty', 320, 268, 1.0, -1, Object.assign({ mouth: [0.2, 0.2], brows: 0.6, look: [1, 0] }, rtNutty));
    return spStage(spPark(u) + alex.svg + nutty.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 16}px ${hand[1] - 6}px">${spPalm(hand[0] + 16, hand[1] - 6, 1.1, '#ffe0e0')}</g>`
      + spBubble(10, 14, 230, 56, rtT(o, 'Ask me first!', '¡Pregunta primero!'), { size: rtT(o, 28, 24), color: '#d7263d', tail: 'right' }));
  },
  // "I don't like that." The friend says okay and gives space.
  'rights-dont-like': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 110, 274, 0.56, 1, { shF: 20, shB: -20, mouth: [0.6, -0.2], brows: 0.6, look: [1, 0] });
    const nutty = spActor('nutty', 320, 268, 1.0, -1, Object.assign({ mouth: [0.3, 0.6], brows: 1, look: [1, 0.2] }, rtNutty));
    return spStage(spPark(u) + alex.svg + nutty.svg
      + spBubble(8, 14, 230, 56, rtT(o, 'I don’t like that.', 'No me gusta eso.'), { size: rtT(o, 24, 26), color: '#1f5fc7', tail: 'left' })
      + spBubble(250, 70, 140, 50, rtT(o, 'Okay!', '¡Está bien!'), { size: rtT(o, 26, 20), color: '#1e8a47', tail: 'right' }));
  },
});
