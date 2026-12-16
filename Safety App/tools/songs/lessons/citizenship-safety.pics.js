// Pictures for "Be a Helper" (citizenship-safety). Nutty the squirrel is the
// friend who needs help.
const ctT = (o, en, es) => (o.lang === 'es' ? es : en);
const ctTears = (x, y) => `<g class="sp-float" fill="#9fdcff" ${spS(2)}><path d="M${x} ${y} q6 9 0 13 q-6 -4 0 -13 z"/><path d="M${x + 22} ${y + 6} q6 9 0 13 q-6 -4 0 -13 z"/></g>`;
const ctSlide = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 v-130 M44 0 v-130" ${spS(4)}/><path d="M0 -110 h44 M0 -80 h44 M0 -50 h44 M0 -20 h44" ${spS(3)}/>`
  + `<path d="M44 -130 q60 24 100 130 h-20 q-40 -96 -80 -110 z" fill="#ff7a8a" ${spS(3)}/><rect x="-6" y="-138" width="56" height="12" rx="4" fill="#4f9bff" ${spS(2.5)}/></g>`;
const ctBlock = (x, y, col, rot) => `<rect x="${x - 16}" y="${y - 16}" width="32" height="32" rx="4" fill="${col}" ${spS(2.5)} transform="rotate(${rot || 0} ${x} ${y})"/>`;
const ctTag = (x, y, w, text, col) => `<g class="sp-pop"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="46" rx="14" fill="${col}" ${spS(3)}/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="26" fill="#fff">${escapeSvg(text)}</text></g>`;
const ctNuttySad = { shF: -30, elF: -40, mouth: [0.3, -0.8], brows: 0, look: [0, 0.6] };

addPics({
  // A friend fell down and is crying.
  'citizen-fell': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 260, 262, 1.15, -1, Object.assign({ hipF: -80, kneeF: 0, hipB: -70, kneeB: 0 }, ctNuttySad));
    const alex = spActor('alex', 100, 272, 0.5, 1, { look: [1, 0.4], brows: 1, mouth: [0.4, -0.2] });
    return spStage(spPark(u) + alex.svg + `<g transform="translate(0 26)">${nutty.svg}</g>` + ctTears(236, 196)
      + spBubble(250, 30, 120, 50, ctT(o, 'Ouch!', '¡Ay!'), { size: 30, color: '#d7263d', tail: 'left' }));
  },
  // "Are you okay?" Alex kneels down to the friend.
  'citizen-okay': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 290, 268, 1.1, -1, { shF: -30, elF: -40, mouth: [0.2, 0.3], brows: 0.6, look: [1, -0.4] });
    const alex = spActor('alex', 150, 276, 0.56, 1, { hipF: -40, kneeF: 80, shF: -70, elF: -20, mouth: [0.5, 0.7], brows: 1, look: [1, 0.3], head: 8 });
    return spStage(spPark(u) + nutty.svg + `<g transform="translate(0 14)">${alex.svg}</g>` + spHeart(224, 140, 0.9)
      + spBubble(14, 18, 230, 56, ctT(o, 'Are you okay?', '¿Estás bien?'), { size: 28, color: '#1f5fc7', tail: 'right' }));
  },
  // Stuck and scared at the top of the slide.
  'citizen-stuck': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 236, 132, 0.85, 1, ctNuttySad);
    return spStage(spPark(u, { trees: false }) + ctSlide(214, 264) + nutty.svg + `<g transform="translate(286 54)">${MC_EMOTE['!']}</g><g transform="translate(196 66)">${MC_EMOTE.sweat}</g>`
      + spBubble(20, 40, 150, 54, ctT(o, 'Help!', '¡Ayuda!'), { size: 30, color: '#d7263d', tail: 'right' }));
  },
  // Alex calls out: someone needs help! (points at the slide)
  'citizen-needs-help': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 100, 272, 0.56, 1, { shF: -110, elF: -10, mouth: [0.8, 0.2], brows: 1, look: [1, -0.6] });
    const nutty = spActor('nutty', 258, 158, 0.7, -1, ctNuttySad);
    return spStage(spPark(u, { trees: false }) + ctSlide(280, 264).replace('translate(280 264)', 'translate(280 264) scale(-0.8 0.8)') + nutty.svg + alex.svg
      + spBubble(8, 16, 220, 56, ctT(o, 'Someone needs help!', '¡Necesita ayuda!'), { size: 22, color: '#d7263d', tail: 'left' }));
  },
  // Sitting all alone.
  'citizen-alone': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 290, 236, 0.95, -1, Object.assign({ hipF: -80, kneeF: 80, hipB: -80, kneeB: 80 }, ctNuttySad));
    return spStage(spPark(u, { sky1: '#c9d6e8', sky2: '#eef3fa' })
      + `<g><rect x="230" y="226" width="130" height="12" rx="4" fill="#b5835a" ${spS(2.5)}/><path d="M244 238 v28 M346 238 v28" ${spS(4)}/></g>` + nutty.svg
      + `<g transform="translate(90 220)"><circle r="16" fill="#ff6b5a" ${spS(2.5)}/></g>`
      + `<g class="sp-float"><g fill="#fff" ${spS(2)}><ellipse cx="300" cy="70" rx="34" ry="16"/></g><g stroke="#7fb3ff" stroke-width="3" stroke-linecap="round"><path d="M288 92 l-4 10 M304 92 l-4 10 M318 90 l-4 10"/></g></g>`);
  },
  // "Come and play with us!"
  'citizen-come-play': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -100, elF: -20, mouth: [0.7, 1], brows: 1, look: [1, 0] });
    const nutty = spActor('nutty', 300, 268, 1.05, -1, { shF: -30, elF: -40, mouth: [0.5, 1], brows: 1, look: [1, -0.2] });
    return spStage(spPark(u) + alex.svg + nutty.svg + `<g transform="translate(210 250)"><circle r="16" fill="#ff6b5a" ${spS(2.5)}/><path d="M-16 0 q16 -10 32 0 M0 -16 q-8 16 0 32" fill="none" stroke="#fff" stroke-width="3"/></g>`
      + spBubble(14, 18, 230, 56, ctT(o, 'Come play with us!', '¡Ven a jugar!'), { size: ctT(o, 24, 28), color: '#1e8a47', tail: 'right' }) + spHeart(330, 110, 0.8));
  },
  // Blocks get knocked down — crash!
  'citizen-blocks-fall': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 300, 268, 1.05, -1, Object.assign({}, ctNuttySad, { mouth: [0.6, -0.6], brows: 0.2 }));
    return spStage(spPark(u, { trees: false }) + nutty.svg
      + ctBlock(150, 254, '#ff6b6b', 10) + ctBlock(186, 256, '#4f9bff', -15) + ctBlock(120, 220, '#ffd23f', 35) + ctBlock(200, 210, '#3fc46f', -40) + ctBlock(160, 176, '#b388ff', 60)
      + `<g class="sp-pop"><path d="M60 110 l20 20 l10 -24 l14 26 l20 -16 l-4 28 l26 4 l-24 14" fill="#ffd23f" ${spS(3)}/><text x="80" y="90" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="34" fill="#d7263d">${ctT(o, 'CRASH!', '¡PUM!')}</text></g>`);
  },
  // "Stop! That's not kind!"
  'citizen-not-kind': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.75, 0.1], brows: 0.2, look: [1, -0.1] };
    const alex = spActor('alex', 140, 274, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [240, 180];
    return spStage(spPark(u, { trees: false }) + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 16}px ${hand[1] - 6}px">${spPalm(hand[0] + 16, hand[1] - 6, 1.1, '#ffe0e0')}</g>`
      + spBubble(170, 20, 220, 60, ctT(o, 'Not kind!', '¡No es amable!'), { size: ctT(o, 34, 24), color: '#d7263d', tail: 'left' }));
  },
  // Helping build the tower back up.
  'citizen-help-up': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 110, 272, 0.52, 1, { shF: -80, elF: -30, mouth: [0.6, 1], brows: 1, look: [1, 0.3] });
    const nutty = spActor('nutty', 310, 268, 1.05, -1, { shF: -30, elF: -40, mouth: [0.6, 1], happy: true });
    return spStage(spPark(u, { trees: false }) + alex.svg + nutty.svg
      + ctBlock(210, 252, '#ff6b6b') + ctBlock(210, 220, '#4f9bff') + ctBlock(210, 188, '#ffd23f') + spHeart(210, 130, 1) + spSparkles([[160, 90, 0.8], [262, 90, 0.8]]));
  },
  // Don't just watch: Alex steps up, eyes become helping hands.
  'citizen-dont-watch': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.6, 1, { hipF: -30, kneeF: 30, shF: -90, elF: -10, shB: 20, mouth: [0.6, 1], brows: 1, look: [1, 0] });
    const eye = `<g transform="translate(80 140)"><path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0 Z" fill="#fff" ${spS(3)}/><circle r="10" fill="#3d7be0"/><circle r="5" fill="${SP_INK}"/></g>`;
    return spStage(spPark(u) + eye
      + `<g class="sp-float"><path d="M118 140 h36" stroke="${SP_INK}" stroke-width="11" stroke-linecap="round"/><path d="M118 140 h36" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/><path d="M150 126 l20 14 l-20 14 z" fill="#ffd23f" ${spS(3)}/></g>`
      + alex.svg + spHeart(320, 120, 1.3));
  },
  // A helper! Alex with a shiny helper badge.
  'citizen-helper': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 200, 276, 0.6, 1, { shF: -125, elF: -25, shB: -140, elB: 20, happy: true, mouth: [0.7, 1] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + alex.svg
      + `<g transform="translate(214 212)"><circle r="14" fill="#ffd23f" ${spS(2.5)}/><path d="M0 -7 l2 5 5 1 -4 3 1 5 -4 -3 -4 3 1 -5 -4 -3 5 -1z" fill="#fff"/></g>`
      + ctTag(200, 40, 200, ctT(o, 'HELPER!', '¡AMIGO!'), '#3fc46f') + spSparkles([[60, 90, 1.1], [340, 90, 1.1], [80, 220, 0.9], [330, 220, 0.9]]));
  },
});
