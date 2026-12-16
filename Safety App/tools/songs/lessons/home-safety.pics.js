// Pictures for "Safe at Home" (home-safety). Dad is the grown-up at home.
const hmT = (o, en, es) => (o.lang === 'es' ? es : en);
const hmRoom = (wall) => `<rect width="400" height="300" fill="${wall || '#ffeacc'}"/>`
  + `<rect x="0" y="232" width="400" height="68" fill="#c9965f"/><path d="M0 232 h400" ${spS(3)}/><g stroke="#b07f4c" stroke-width="2"><path d="M0 262 h400 M80 232 v30 M220 232 v30 M340 232 v30 M150 262 v38 M290 262 v38"/></g>`;
// front door (x = left edge), with a small window; shadow = a stranger's shape behind the glass
const hmDoor = (x, shadow) => `<g><rect x="${x}" y="80" width="80" height="152" rx="4" fill="#4f9bff" ${spS(4)}/>`
  + `<rect x="${x + 18}" y="96" width="44" height="38" rx="5" fill="${shadow ? '#d6e4f0' : '#dff4ff'}" ${spS(3)}/>`
  + (shadow ? `<g fill="#59606e"><circle cx="${x + 40}" cy="114" r="10"/><path d="M${x + 24} 134 q16 -16 32 0 z"/></g>` : '')
  + `<circle cx="${x + 66}" cy="164" r="6" fill="#ffd23f" ${spS(2.5)}/><rect x="${x + 16}" y="186" width="48" height="30" rx="4" fill="none" stroke="#3b7fdb" stroke-width="3"/></g>`;
const hmNo = (x, y, r) => `<g class="sp-pop"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d7263d" stroke-width="8"/><path d="M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}" stroke="#d7263d" stroke-width="8" stroke-linecap="round"/></g>`;
const hmTag = (x, y, w, text, col, size) => `<g class="sp-pop"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="46" rx="14" fill="${col}" ${spS(3)}/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size || 26}" fill="#fff">${escapeSvg(text)}</text></g>`;
const hmWord = (x, y, text, col, size) => `<g class="sp-pop"><text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size || 30}" fill="${col}" stroke="${SP_INK}" stroke-width="1.5" paint-order="stroke">${escapeSvg(text)}</text></g>`;
// stove with a steaming pot (x = left edge); red = hot burner
const hmStove = (x) => `<g><rect x="${x}" y="140" width="120" height="92" rx="6" fill="#f4f6fa" ${spS(4)}/><rect x="${x + 14}" y="168" width="92" height="52" rx="5" fill="#3a3f4b" ${spS(3)}/>`
  + `<rect x="${x - 4}" y="132" width="128" height="12" rx="4" fill="#d9dde6" ${spS(3)}/><ellipse cx="${x + 34}" cy="132" rx="22" ry="5" fill="#ff4d4d" ${spS(2)}/>`
  + `<path d="M${x + 64} 132 v-34 h48 v34 z" fill="#8a93a6" ${spS(3.5)}/><path d="M${x + 58} 104 h60" ${spS(4)}/>`
  + `<g class="sp-float" fill="none" stroke="#b9c3d3" stroke-width="5" stroke-linecap="round"><path d="M${x + 78} 90 q-8 -12 0 -24 q8 -12 0 -24"/><path d="M${x + 98} 90 q-8 -12 0 -24 q8 -12 0 -24"/></g>`
  + `<g class="sp-pulse" style="transform-origin:${x + 34}px 120px" fill="none" stroke="#ff7a1a" stroke-width="4" stroke-linecap="round"><path d="M${x + 24} 122 q-5 -8 0 -16 q5 -8 0 -16 M${x + 44} 122 q-5 -8 0 -16 q5 -8 0 -16"/></g></g>`;
// bathroom counter with pill bottles
const hmPills = (x) => `<g><rect x="${x}" y="170" width="150" height="62" fill="#9fd8c4" ${spS(4)}/><rect x="${x - 6}" y="160" width="162" height="14" rx="4" fill="#f4f6fa" ${spS(3)}/>`
  + `<g transform="translate(${x + 40} 160)"><rect x="-14" y="-40" width="28" height="40" rx="5" fill="#ff9d1c" ${spS(3)}/><rect x="-16" y="-50" width="32" height="12" rx="3" fill="#fff" ${spS(3)}/><rect x="-10" y="-30" width="20" height="14" fill="#fff"/></g>`
  + `<g transform="translate(${x + 84} 160)"><rect x="-12" y="-52" width="24" height="52" rx="5" fill="#8a5ad8" ${spS(3)}/><rect x="-6" y="-62" width="12" height="12" fill="#fff" ${spS(2.5)}/></g>`
  + `<g fill="#fff" ${spS(2)}><ellipse cx="${x + 116}" cy="156" rx="7" ry="4"/><ellipse cx="${x + 130}" cy="157" rx="7" ry="4"/></g></g>`;
// staircase rising to the right, with a railing; steps 30 wide x 22 high
const hmStairs = () => {
  let p = 'M160 232';
  for (let i = 0; i < 6; i++) p += ` v-22 h40`;
  return `<path d="${p} V232 Z" fill="#b5835a" ${spS(3.5)}/>`;
};

addPics({
  // Ding-dong! The doorbell rings.
  'home-doorbell': (o) => {
    const alex = spActor('alex', 110, 272, 0.56, 1, { mouth: [0.6, 0.2], brows: 1, look: [1, -0.3] });
    return spStage(hmRoom() + hmDoor(280) + alex.svg + `<g transform="translate(60 120)">${MC_EMOTE['!']}</g>`
      + hmWord(236, 60, hmT(o, 'DING-DONG!', '¡DIN, DON!'), '#ffd23f', 28)
      + `<g class="sp-pulse" style="transform-origin:280px 164px" fill="none" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round"><path d="M268 150 q-10 14 0 28"/><path d="M254 140 q-16 24 0 48"/></g>`);
  },
  // Someone is at the door! (a shape behind the glass)
  'home-someone-door': (o) => {
    const alex = spActor('alex', 110, 272, 0.56, 1, { mouth: [0.4, -0.2], brows: 0.6, look: [1, -0.4] });
    return spStage(hmRoom() + hmDoor(280, true) + alex.svg
      + spBubble(8, 14, 250, 56, hmT(o, 'Someone is at the door!', '¡Hay alguien en la puerta!'), { size: hmT(o, 21, 18), color: '#1f5fc7', tail: 'left' }));
  },
  // Don't open! Stay inside.
  'home-dont-open': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 100, 272, 0.56, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 180];
    return spStage(hmRoom() + hmDoor(280, true) + hmNo(346, 164, 26) + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 16}px ${hand[1] - 6}px">${spPalm(hand[0] + 16, hand[1] - 6, 1, '#fff1c9')}</g>`
      + spBubble(10, 14, 220, 56, hmT(o, 'I won’t open!', '¡No abro!'), { size: hmT(o, 26, 30), color: '#d7263d', tail: 'left' }));
  },
  // Go and tell a grown-up: "Dad! Come see!"
  'home-tell-dad': (o) => {
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -120, elF: -40, mouth: [0.7, 0.3], brows: 0.8, look: [1, -0.6] });
    const dad = spActor('dad', 290, 272, 0.5, -1, { mouth: [0.3, 0.8], brows: 1, look: [1, 0.4] });
    return spStage(hmRoom() + alex.svg + dad.svg
      + spBubble(10, 14, 200, 56, hmT(o, 'Dad! Come see!', '¡Papá, ven!'), { size: 26, color: '#1f5fc7', tail: 'left' }));
  },
  // Safe at home: a big hug with Dad.
  'home-safe': (o) => {
    const alex = spActor('alex', 170, 272, 0.54, 1, { shF: -60, elF: -20, shB: -50, elB: -20, happy: true, mouth: [0.7, 1] });
    const dad = spActor('dad', 250, 272, 0.5, -1, { shF: -45, elF: -30, shB: -40, elB: -30, happy: true, mouth: [0.7, 1] });
    return spStage(hmRoom('#ffe1ec') + alex.svg + dad.svg + spHeart(90, 160, 1.1)
      + hmTag(200, 40, hmT(o, 220, 260), hmT(o, 'SAFE AT HOME!', '¡ME CUIDO!'), '#3fc46f', 26)
      + spSparkles([[50, 90, 1], [340, 130, 1]]));
  },
  // In the kitchen.
  'home-kitchen': (o) => {
    const alex = spActor('alex', 90, 272, 0.54, 1, { mouth: [0.5, 0.8], brows: 1, look: [1, 0] });
    return spStage(hmRoom('#fff6d6') + `<rect x="300" y="40" width="80" height="70" rx="6" fill="#bfe6ff" ${spS(3)}/><path d="M340 40 v70 M300 75 h80" ${spS(3)}/>` + hmStove(170) + alex.svg);
  },
  // Hot, hot, hot!
  'home-hot': (o) => {
    return spStage(hmRoom('#fff6d6') + hmStove(140) + hmWord(200, 50, hmT(o, 'HOT! HOT!', '¡CALIENTE!'), '#ff4d4d', 34)
      + `<g class="sp-pulse" style="transform-origin:330px 150px"><rect x="318" y="100" width="24" height="80" rx="12" fill="#fff" ${spS(3)}/><circle cx="330" cy="186" r="18" fill="#ff4d4d" ${spS(3)}/><rect x="324" y="120" width="12" height="60" fill="#ff4d4d"/></g>`);
  },
  // Hot! Stay back.
  'home-stay-back': (o) => {
    const alex = spActor('alex', 90, 272, 0.54, 1, { hipF: 20, kneeF: 10, hipB: -10, kneeB: 10, shF: -70, elF: -60, mouth: [0.6, -0.2], brows: 0.4, look: [1, 0] });
    return spStage(hmRoom('#fff6d6') + hmStove(250) + alex.svg + `<g transform="translate(40 120)">${MC_EMOTE.sweat}</g>`
      + `<g class="sp-float"><path d="M220 210 h-40" stroke="${SP_INK}" stroke-width="11" stroke-linecap="round"/><path d="M220 210 h-40" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><path d="M182 196 l-20 14 l20 14 z" fill="#ffd23f" ${spS(3)}/></g>`
      + spBubble(8, 14, 230, 56, hmT(o, 'Hot! Stay back.', '¡Caliente! Me alejo.'), { size: hmT(o, 26, 22), color: '#d7263d', tail: 'left' }));
  },
  // Don't touch hot pots: a crossed-out hand.
  'home-hot-pot': (o) => {
    return spStage(hmRoom('#fff6d6') + hmStove(200) + spPalm(130, 130, 1.3, '#fff1c9') + hmNo(130, 130, 52)
      + hmWord(140, 284, hmT(o, 'DON’T TOUCH!', '¡NO SE TOCA!'), '#d7263d', 30));
  },
  // Pills and bottles in the bathroom.
  'home-pills': (o) => {
    const alex = spActor('alex', 90, 272, 0.54, 1, { mouth: [0.4, 0.2], brows: 0.8, look: [1, 0.3] });
    return spStage(hmRoom('#e3f6f0') + `<rect x="230" y="40" width="110" height="80" rx="8" fill="#dff4ff" ${spS(3.5)}/>` + hmPills(210) + alex.svg + spQuestion(160, 110, 0.8));
  },
  // Not for me! Grown-up stuff.
  'home-not-for-me': (o) => {
    const alex = spActor('alex', 100, 272, 0.56, 1, { shF: 20, shB: -20, mouth: [0.6, -0.2], brows: 0.6, look: [1, 0], head: -8 });
    return spStage(hmRoom('#e3f6f0') + hmPills(210) + hmNo(274, 128, 50) + alex.svg
      + hmTag(150, 40, hmT(o, 220, 220), hmT(o, 'GROWN-UP STUFF', 'DE ADULTOS'), '#8a5ad8', 24));
  },
  // "Don't touch. Tell a grown-up!"
  'home-dont-touch': (o) => {
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: 30, elF: -30, shB: 30, elB: -30, mouth: [0.7, 0.3], brows: 1, look: [1, 0] });
    return spStage(hmRoom('#e3f6f0') + hmPills(220) + alex.svg
      + spBubble(8, 14, 300, 56, hmT(o, 'Don’t touch. Tell a grown-up!', '¡Eso no se toca!'), { size: hmT(o, 20, 26), color: '#1f5fc7', tail: 'left' }));
  },
  // The hallway and the stairs.
  'home-stairs': (o) => {
    const alex = spActor('alex', 90, 272, 0.54, 1, { mouth: [0.5, 0.8], brows: 1, look: [1, -0.3] });
    return spStage(hmRoom() + hmStairs() + `<path d="M170 170 L410 38" stroke="${SP_INK}" stroke-width="9" stroke-linecap="round"/><path d="M170 170 L410 38" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`
      + alex.svg);
  },
  // Walk, don't run.
  'home-walk': (o) => {
    const alex = spActor('alex', 170, 274, 0.56, 1, { hipF: -20, kneeF: 20, hipB: 15, kneeB: 20, shF: 15, shB: -15, mouth: [0.5, 1], brows: 1, look: [1, 0.2] });
    return spStage(hmRoom() + alex.svg + hmTag(200, 50, 200, hmT(o, 'WALK', 'CAMINO'), '#3fc46f', 28)
      + `<g transform="translate(320 200)">${hmNo(0, 0, 40)}<g transform="scale(-1 1)">${spSpeedLines(-20, -10)}</g></g>`);
  },
  // Hold the railing, slow and safe, step by step.
  'home-railing': (o) => {
    const pose = { hipF: -40, kneeF: 40, shF: -60, elF: -50, mouth: [0.5, 1], brows: 1, look: [1, -0.2] };
    const alex = spActor('alex', 226, 188, 0.5, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [260, 150];
    // railing parallel to the stairs (slope -22/40), passing through the hand
    const rail = (x) => hand[1] - (x - hand[0]) * 0.55;
    return spStage(hmRoom() + hmStairs() + alex.svg
      + `<path d="M150 ${rail(150)} L410 ${rail(410)}" stroke="${SP_INK}" stroke-width="9" stroke-linecap="round"/><path d="M150 ${rail(150)} L410 ${rail(410)}" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>`
      + hmTag(100, 50, 160, hmT(o, 'SLOW', 'DESPACIO'), '#3fc46f', 26));
  },
});
