// Pictures for "Look Up! Look Around!" (awareness-safety)
const awT = (o, en, es) => (o.lang === 'es' ? es : en);
// a little teddy bear toy
const awToy = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})">`
  + `<circle cx="-9" cy="-20" r="6" fill="#c98a4b" ${spS(2.5)}/><circle cx="9" cy="-20" r="6" fill="#c98a4b" ${spS(2.5)}/>`
  + `<ellipse cx="0" cy="4" rx="13" ry="14" fill="#c98a4b" ${spS(2.5)}/><circle cx="0" cy="-12" r="11" fill="#c98a4b" ${spS(2.5)}/>`
  + `<circle cx="-4" cy="-14" r="1.8" fill="${SP_INK}"/><circle cx="4" cy="-14" r="1.8" fill="${SP_INK}"/><ellipse cx="0" cy="-8" rx="4" ry="3" fill="#f3d3a8"/></g>`;
// a big eye with a look direction, for "look around"
const awEye = (x, y, s, dx) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-float">`
  + `<path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0 Z" fill="#fff" ${spS(3)}/><circle cx="${dx || 0}" cy="0" r="11" fill="#3d7be0" ${spS(2)}/><circle cx="${dx || 0}" cy="0" r="5" fill="${SP_INK}"/><circle cx="${(dx || 0) + 3}" cy="-4" r="2.5" fill="#fff"/></g></g>`;
const awArrow = (x, y, rot, col) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-22 -8 h22 v-12 l24 20 l-24 20 v-12 h-22 z" fill="${col || '#ffd23f'}" ${spS(3)}/></g>`;
const awCar = (x, y, s, col, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${typeof mcCar === 'function' ? mcCar(col) : ''}</g>`;
const awWalkPose = { hipF: -25, kneeF: 20, hipB: 20, kneeB: 25 };

addPics({
  // Parking lot: cars go by while Alex looks down at a toy.
  'aware-parking': (o) => {
    const u = 'sp' + (++spUid);
    const pose = Object.assign({ shF: -60, elF: -50, head: 14, look: [0.6, 1], mouth: [0.05, 0.3] }, awWalkPose);
    const alex = spActor('alex', 96, 252, 0.44, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [130, 190];
    return spStage(spStreet(u) + awCar(300, 290, 0.42, '#ff8a8a') + spSpeedLines(214, 226)
      + alex.svg + awToy(hand[0] + 4, hand[1] - 4, 0.9) + spQuestion(176, 92, 0.8, '#ff7a1a'));
  },
  // Toy goes in the pocket, eyes come up.
  'aware-toy-away': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 170, 262, 0.56, 1, { shF: -20, elF: -60, shB: 10, look: [0.4, -0.8], brows: 1, mouth: [0.3, 0.8], head: -6 });
    return spStage(spStreet(u)
      + `<g class="sp-pop"><rect x="236" y="168" width="70" height="64" rx="12" fill="#ff7a8a" ${spS(3)}/><path d="M236 186 h70" ${spS(3)}/><rect x="256" y="152" width="30" height="20" rx="8" fill="none" ${spS(4)}/></g>`
      + awToy(271, 150, 1.0) + `<g class="sp-float"><path d="M271 98 v26" stroke="${SP_INK}" stroke-width="10" stroke-linecap="round"/><path d="M271 98 v26" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><path d="M258 116 l13 16 l13 -16" fill="#ffd23f" ${spS(3)}/></g>`
      + alex.svg + spSparkles([[120, 40, 0.9], [60, 80, 0.7]]));
  },
  // Alex shades their eyes and looks both ways; big eyes look left and right.
  'aware-look-around': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.56, 1, { shF: -110, elF: -10, look: [1, -0.3], brows: 1, mouth: [0.3, 0.9] });
    return spStage(spPark(u)
      + awEye(64, 128, 1.1, -12) + awEye(336, 128, 1.1, 12)
      + awArrow(66, 190, 180, '#4fc3f7') + awArrow(334, 190, 0, '#4fc3f7')
      + alex.svg);
  },
  // Look UP: head up, arrows up.
  'aware-look-up': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 280, 0.52, 1, { shF: -125, elF: -25, shB: -150, elB: 20, head: -10, look: [0.2, -1], brows: 1, mouth: [0.55, 1] });
    return spStage(spPark(u, { sky1: '#bfe6ff', sky2: '#fff7d6' })
      + awArrow(80, 120, -90, '#ffd23f') + awArrow(320, 120, -90, '#ffd23f')
      + awEye(80, 210, 0.9, 0) + awEye(320, 210, 0.9, 0)
      + alex.svg + spSparkles([[140, 30, 0.9], [262, 34, 1]]));
  },
  // A car backs up: white reverse lights + back arrow + BEEP.
  'aware-car-backing': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 66, 246, 0.4, 1, { look: [1, 0.2], brows: 1, mouth: [0.4, 0] });
    return spStage(spStreet(u) + awCar(290, 290, 0.48, '#8ec5ff')
      + `<g class="sp-pulse" style="transform-origin:222px 264px"><circle cx="222" cy="264" r="11" fill="#fffbe0" ${spS(2.5)}/></g>`
      + `<g class="sp-float"><path d="M200 196 h-50" fill="none" stroke="${SP_INK}" stroke-width="12" stroke-linecap="round"/><path d="M200 196 h-50" fill="none" stroke="#ff7a1a" stroke-width="6" stroke-linecap="round"/><path d="M152 180 l-24 16 l24 16 z" fill="#ff7a1a" ${spS(3)}/></g>`
      + spBubble(214, 40, 160, 56, awT(o, 'BEEP!', '¡BIP!'), { size: 32, color: '#d7263d', tail: 'right' })
      + alex.svg);
  },
  // Alex stands still with Dad and waits; the car goes by.
  'aware-wait': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -95, elF: -10, look: [1, 0.1], brows: 0.6, mouth: [0.1, 0.4] };
    const alex = spActor('alex', 112, 240, 0.42, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [110, 170];
    const dad = spActor('dad', 50, 242, 0.38, 1, { shF: -30, look: [1, 0.2], mouth: [0.1, 0.8] });
    return spStage(spStreet(u) + awCar(300, 292, 0.42, '#8ec5ff', true) + spSpeedLines(400, 218)
      + dad.svg + alex.svg + spPalm(hand[0] + 14, hand[1] - 4, 0.8, '#fff')
      + spBubble(200, 40, 150, 52, awT(o, 'WAIT', 'ESPERO'), { size: awT(o, 32, 26), color: '#1f5fc7', tail: 'left' }));
  },
  // Cars zoom fast down the street.
  'aware-cars-fast': (o) => {
    const u = 'sp' + (++spUid);
    return spStage(spStreet(u) + awCar(240, 292, 0.46, '#ff8a8a', true) + spSpeedLines(400, 210)
      + awCar(120, 292, 0.34, '#ffd84d', true) + spSpeedLines(220, 234)
      + spBubble(40, 30, 170, 56, awT(o, 'ZOOM!', '¡ZUM!'), { size: 34, color: '#d7263d', tail: 'right' }));
  },
  // Alex holds Dad's hand by the road.
  'aware-hold-hand': (o) => {
    const u = 'sp' + (++spUid);
    const dad = spActor('dad', 226, 246, 0.42, -1, { shF: -12, elF: -4, look: [1, 0.6], head: 6, mouth: [0.2, 1], brows: 0.8 });
    const alex = spActor('alex', 168, 246, 0.46, 1, { shF: -58, elF: -6, look: [1, -0.6], mouth: [0.4, 1], brows: 0.6 });
    return spStage(spStreet(u) + dad.svg + alex.svg + spHeart(200, 80, 1.1) + spSparkles([[90, 60, 0.8], [320, 60, 0.8]]));
  },
  // A big dog is loose and barking.
  'aware-dog-bark': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 320, 272, 0.48, -1, { shF: -100, elF: -20, look: [1, 0], brows: 1, mouth: [0.5, -0.4], head: 6 });
    return spStage(spPark(u, { trees: false }) + spPuppy(120, 270, 2.1)
      + spBubble(14, 26, 210, 60, awT(o, 'WOOF! WOOF!', '¡GUAU, GUAU!'), { size: 24, color: '#d7263d', tail: 'right' })
      + alex.svg + `<g transform="translate(360 64)">${MC_EMOTE['!']}</g>`);
  },
  // An uh-oh feeling in the tummy.
  'aware-uh-oh': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 278, 0.58, 1, { shF: 0, elF: -60, shB: 10, elB: -40, look: [0, 0.3], brows: 0, mouth: [0.25, -0.8], head: 4 });
    return spStage(spPark(u, { sky1: '#c9c3e8', sky2: '#eeeaff' })
      + alex.svg
      + `<g class="sp-wiggle"><path d="M200 222 q10 -10 18 0 q8 10 -4 16 q-14 4 -14 -8 q2 -8 10 -6" fill="none" stroke="#7a4dd8" stroke-width="5" stroke-linecap="round"/></g>`
      + `<g transform="translate(290 70)">${MC_EMOTE['!']}</g><g transform="translate(118 80)">${MC_EMOTE.sweat}</g>`
      + spBubble(250, 120, 140, 48, awT(o, 'Uh-oh!', '¡Ay, no!'), { size: 26, color: '#7a4dd8', tail: 'left' }));
  },
});
