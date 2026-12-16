// Pictures for "Stop! I Don't Like That!" (bullying-safety). The mean kid is
// never drawn: meanness comes in from off-screen as words and pokes, so no
// cast member becomes "the bully".
const blT = (o, en, es) => (o.lang === 'es' ? es : en);
const blSchool = () => `<rect width="400" height="300" fill="#fff1c9"/>`
  + `<rect x="60" y="34" width="280" height="120" rx="6" fill="#2f6b4f" stroke="#9a6a3f" stroke-width="10"/>`
  + `<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85" fill="none"><path d="M90 70 h40 M90 90 h60"/><path d="M250 64 l10 14 l10 -14 M290 70 q10 -10 20 0 q-10 14 0 20"/><text x="180" y="96" font-family="Fredoka, sans-serif" font-size="30" fill="#fff" stroke="none">ABC</text></g>`
  + `<rect x="0" y="232" width="400" height="68" fill="#c9b8e8"/><path d="M0 232 h400" ${spS(3)}/>`;
// an angry scribble bubble coming in from the left edge
const blMean = (x, y, w, text) => `<g class="sp-wiggle"><path d="M${x} ${y} q${w / 2} -40 ${w} 0 q20 30 -10 50 q-${w / 2} 26 -${w} 0 q-26 -20 10 -50 z" fill="#ffd6d6" ${spS(3)}/>`
  + (text ? `<text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="26" fill="#b3122a">${escapeSvg(text)}</text>` : `<path d="M${x + 20} ${y + 16} l12 -12 l12 16 l12 -16 l12 16 l12 -16 l12 12" fill="none" stroke="#b3122a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`) + `</g>`;
// a pointy finger poking in from the edge
const blFinger = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)"><path d="M-80 -16 h56 q10 -10 22 -6 h40 q10 0 10 9 q0 9 -10 9 h-30 v14 q0 12 -12 12 h-76 z" fill="#f0c9a8" ${spS(3)}/></g>`;
const blSad = { look: [-0.4, 0.5], brows: 0, mouth: [0.2, -0.8], head: 6 };

addPics({
  // Mean names flying at a sad Alex.
  'bully-names': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 270, 274, 0.56, -1, Object.assign({ shF: -20, elF: -40 }, blSad));
    return spStage(spPark(u, { trees: false, sky1: '#c9d6e8', sky2: '#eef3fa' }) + alex.svg
      + blMean(16, 70, 120, '') + blMean(30, 170, 110, blT(o, 'Ugh!', '¡Feo!')) + `<g transform="translate(338 96)">${MC_EMOTE.sweat}</g>`);
  },
  // Laughing at Alex: HA HA from off-screen.
  'bully-laugh': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 270, 274, 0.56, -1, Object.assign({ shF: -40, elF: -100, shB: -30, elB: -90 }, blSad));
    return spStage(spPark(u, { trees: false, sky1: '#c9d6e8', sky2: '#eef3fa' }) + alex.svg
      + blMean(20, 60, 120, blT(o, 'HA HA!', '¡JA, JA!')) + blMean(40, 160, 120, blT(o, 'HA HA!', '¡JA, JA!')));
  },
  // A finger pokes Alex in line.
  'bully-poke': (o) => {
    const alex = spActor('alex', 250, 272, 0.56, -1, { look: [1, 0.2], brows: 0.2, mouth: [0.5, -0.6], head: -8 });
    return spStage(blSchool() + alex.svg + `<g class="sp-dash">${blFinger(80, 196)}</g>`
      + `<g transform="translate(170 150)">${MC_EMOTE['!']}</g>` + spBubble(270, 20, 120, 50, blT(o, 'Ow!', '¡Ay!'), { size: 28, color: '#d7263d', tail: 'left' }));
  },
  // Pushing: a push arrow and Alex wobbling.
  'bully-push': (o) => {
    const alex = spActor('alex', 260, 272, 0.56, -1, { shF: -120, elF: 0, shB: -120, look: [1, 0], brows: 0.2, mouth: [0.6, -0.5], head: 14 });
    return spStage(blSchool() + `<g transform="rotate(10 260 272)">${alex.svg}</g>`
      + `<g class="sp-dash"><path d="M40 190 h80" stroke="${SP_INK}" stroke-width="18" stroke-linecap="round"/><path d="M40 190 h80" stroke="#ff6b6b" stroke-width="10" stroke-linecap="round"/><path d="M118 168 l34 22 l-34 22 z" fill="#ff6b6b" ${spS(3)}/></g>`
      + spBubble(270, 20, 120, 50, blT(o, 'Ow!', '¡Ay!'), { size: 28, color: '#d7263d', tail: 'left' }));
  },
  // STOP! Alex holds up a hand, strong and calm.
  'bully-stop': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.75, 0.1], brows: 0.2, look: [1, -0.1] };
    const alex = spActor('alex', 150, 274, 0.62, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [250, 180];
    return spStage(spPark(u, { trees: false }) + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 16}px ${hand[1] - 6}px">${spPalm(hand[0] + 16, hand[1] - 6, 1.2, '#ffe0e0')}</g>`
      + spBubble(220, 24, 170, 60, blT(o, 'STOP!', '¡BASTA!'), { size: blT(o, 40, 34), color: '#d7263d', tail: 'left' }));
  },
  // "I don't like that!" — arms crossed, firm face.
  'bully-dont-like': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.6, 1, { shF: -70, elF: -95, shB: -65, elB: -95, brows: 0.1, mouth: [0.5, -0.3], look: [1, 0] });
    return spStage(spPark(u, { trees: false }) + alex.svg
      + spBubble(20, 20, 360, 58, blT(o, 'I don’t like that!', '¡No me gusta!'), { size: 30, color: '#d7263d', tail: 'right' })
      + `<g transform="translate(110 150) rotate(-10)"><circle r="30" fill="#fff" ${spS(3)}/><circle r="30" fill="none" stroke="#d7263d" stroke-width="7"/><path d="M-20 20 L20 -20" stroke="#d7263d" stroke-width="7"/></g>`);
  },
  // Walk away: Alex walks off calmly toward the teacher.
  'bully-walk-away': (o) => {
    const alex = spActor('alex', 130, 272, 0.54, 1, { hipF: -30, kneeF: 30, hipB: 25, kneeB: 30, shF: 30, shB: -30, mouth: [0.2, 0.6], look: [1, 0], brows: 0.6 });
    const teacher = spActor('goat', 340, 272, 0.48, -1, { shF: -55, elF: -30, mouth: [0.3, 1], brows: 1, look: [1, 0.4] });
    return spStage(blSchool() + teacher.svg + `<g class="sp-dash">${alex.svg}${spSpeedLines(90, 160)}</g>`
      + `<g class="sp-float"><path d="M206 196 h40" stroke="${SP_INK}" stroke-width="11" stroke-linecap="round"/><path d="M206 196 h40" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><path d="M244 182 l20 14 l-20 14 z" fill="#ffd23f" ${spS(3)}/></g>`);
  },
  // Tell the teacher. She listens.
  'bully-tell': (o) => {
    const alex = spActor('alex', 150, 272, 0.54, 1, { shF: -120, elF: -40, mouth: [0.6, 0.3], brows: 0.8, look: [1, -0.6] });
    const teacher = spActor('goat', 290, 272, 0.5, -1, { shF: -12, elF: -30, head: 10, mouth: [0.1, 0.7], brows: 0.9, look: [1, 0.6] });
    return spStage(blSchool() + teacher.svg + alex.svg
      + spBubble(10, 40, 180, 56, blT(o, 'Teacher, help!', '¡Profe, ayuda!'), { size: 24, color: '#1f5fc7', tail: 'right' }) + spHeart(220, 120, 0.8));
  },
  // Mean every day: a calendar full of sad faces.
  'bully-every-day': (o) => {
    let cells = '';
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++){
      const x = 92 + c * 48, y = 112 + r * 52;
      cells += `<rect x="${x - 20}" y="${y - 20}" width="40" height="40" rx="6" fill="#fff" ${spS(2)}/><circle cx="${x}" cy="${y}" r="13" fill="#9fc3ff" ${spS(2)}/><circle cx="${x - 4}" cy="${y - 3}" r="1.8" fill="${SP_INK}"/><circle cx="${x + 4}" cy="${y - 3}" r="1.8" fill="${SP_INK}"/><path d="M${x - 5} ${y + 7} q5 -5 10 0" fill="none" ${spS(2)}/>`;
    }
    const alex = spActor('alex', 360, 280, 0.4, -1, blSad);
    return spStage(blSchool().replace('#2f6b4f', '#2f6b4f') + `<rect x="54" y="60" width="292" height="150" rx="14" fill="#ffe0e0" ${spS(3)}/><rect x="54" y="60" width="292" height="28" rx="12" fill="#ff6b6b" ${spS(3)}/>` + cells + alex.svg);
  },
  // Not my fault: Alex stands tall, heart on chest.
  'bully-not-my-fault': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.62, 1, { shF: -40, elF: -110, mouth: [0.5, 1], brows: 1, look: [1, -0.2] });
    return spStage(spPark(u, { sky1: '#ffe7a8', sky2: '#fff8e6' }) + alex.svg + spHeart(224, 222, 0.8)
      + `<g class="sp-pop"><rect x="70" y="18" width="260" height="46" rx="14" fill="#3fc46f" ${spS(3)}/><text x="200" y="50" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${blT(o, 26, 24)}" fill="#fff">${blT(o, 'NOT MY FAULT', 'NO ES MI CULPA')}</text></g>`
      + spSparkles([[60, 110, 1.1], [340, 110, 1.1], [80, 220, 0.8], [330, 220, 0.8]]));
  },
});
