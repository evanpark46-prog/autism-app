// Self-advocacy: in the classroom, Alex uses words to say what they need.
// The teacher is the goat grown-up with a school lanyard.
const vaU = () => 'sp' + (++spUid);
const vaL = (o, en, es) => (o.lang === 'es' ? es : en);
const vaText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
function vaRoom(u, opts){
  const o = opts || {};
  return `<rect width="400" height="300" fill="${o.wall || '#e3f1ff'}"/><rect x="0" y="240" width="400" height="60" fill="#c9b08a"/><path d="M0 240 H400" ${spS(2.5)}/>`
    + (o.board === false ? '' : `<rect x="${o.bx == null ? 210 : o.bx}" y="40" width="170" height="86" rx="6" fill="#2f6b4f" ${spS(3)}/><path d="M${(o.bx == null ? 210 : o.bx) + 20} 70 h50 M${(o.bx == null ? 210 : o.bx) + 20} 96 h110" stroke="#fff" stroke-width="3" opacity=".8"/>`);
}
// teacher: goat grown-up + lanyard with a school badge
function vaTeacher(x, y, s, face, pose){
  const a = spActor('goat', x, y, s, face, pose);
  const lan = `<path d="M-16 -224 L2 -176 L20 -224" fill="none" stroke="#e8433b" stroke-width="5"/><g class="mc-flipfix"><rect x="-10" y="-180" width="24" height="28" rx="4" fill="#fff" ${mcS(3)}/><circle cx="2" cy="-170" r="5" fill="#ffd84d"/></g>`;
  a.svg = a.svg.replace('<g class="mc-head"', lan + '<g class="mc-head"');
  return a;
}
// noise squiggles
const vaNoise = (pts) => pts.map(([x, y, r]) => `<g class="sp-wiggle"><path d="M${x} ${y} q8 -10 16 0 t16 0 t16 0" transform="rotate(${r || 0} ${x} ${y})" fill="none" stroke="#e8433b" stroke-width="4" stroke-linecap="round"/></g>`).join('');
// Alex with both hands over the ears
const vaEarsPose = { shF: -160, elF: 8, shB: 160, elB: -8, mouth: [0.3, -0.6], brows: 0.2, look: [0, 0.2] };
const vaSay = (o, en, es, opts) => spBubble(opts.x, opts.y, opts.w, opts.h || 52, vaL(o, en, es), { size: opts.size || 24, tail: opts.tail || 'left', color: opts.color });

addPics({
  // Loud and bright: noise all around, a bright light; Alex covers their ears.
  'voice-loud-class': (o) => {
    const u = vaU();
    const lamp = `<g transform="translate(110 0)"><path d="M0 0 v22" ${spS(3)}/><path d="M-22 40 q22 -30 44 0 z" fill="#ffd84d" ${spS(3)}/><g class="sp-pulse" style="transform-origin:0px 46px" stroke="#ffd84d" stroke-width="5" stroke-linecap="round"><path d="M0 52 v16 M-20 48 l-12 12 M20 48 l12 12"/></g></g>`;
    const nutty = spActor('nutty', 330, 244, 0.6, -1, { shF: -160, elF: -10, shB: -150, mouth: [0.9, 0.6], brows: 1 });
    const alex = spActor('alex', 170, 272, 0.54, 1, vaEarsPose);
    return spStage(vaRoom(u) + lamp + nutty.svg + alex.svg + vaNoise([[250, 150, -10], [264, 190, 10], [40, 170, 0], [30, 120, -20]]) + MC_EMOTE.sweat.replace('<path', '<path transform="translate(226 110)"'));
  },
  // "It's too loud."
  'voice-too-loud': (o) => {
    const u = vaU();
    const alex = spActor('alex', 150, 272, 0.56, 1, vaEarsPose);
    return spStage(vaRoom(u, { board: false }) + alex.svg + vaNoise([[260, 190, 0], [280, 230, 10], [40, 200, -10]])
      + vaSay(o, 'It’s too loud.', 'Hay mucho ruido.', { x: 180, y: 30, w: 210, size: vaL(o, 26, 23) }));
  },
  // "I need a break." A calm corner: beanbag, headphones, soft light.
  'voice-break': (o) => {
    const u = vaU();
    const alex = spActor('alex', 130, 272, 0.54, 1, { shF: -110, elF: -30, mouth: [0.5, 0.4], brows: 0.6, look: [1, -0.3] });
    const bean = `<path d="M240 270 q-10 -70 60 -76 q70 4 66 76 z" fill="#b48cff" ${spS(3)}/><path d="M276 214 q22 -10 44 0" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>`;
    const phones = `<g transform="translate(300 170)"><path d="M-20 0 q20 -34 40 0" fill="none" ${spS(5)}/><rect x="-26" y="-4" width="12" height="20" rx="5" fill="#4f9bff" ${spS(2.5)}/><rect x="14" y="-4" width="12" height="20" rx="5" fill="#4f9bff" ${spS(2.5)}/></g>`;
    return spStage(vaRoom(u, { wall: '#efe6ff', board: false }) + bean + phones + alex.svg
      + vaSay(o, 'I need a break.', 'Necesito un descanso.', { x: 100, y: 28, w: 260, size: vaL(o, 26, 22) }) + spSparkles([[370, 120, 0.8]]));
  },
  // I can use my words: Alex speaks up, the teacher listens.
  'voice-words': (o) => {
    const u = vaU();
    const teacher = vaTeacher(300, 268, 0.48, -1, { shF: -20, elF: -40, head: 10, mouth: [0.1, 0.8], brows: 1, look: [1, 0.6] });
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -130, elF: -30, mouth: [0.6, 0.8], brows: 0.9, look: [1, -0.4] });
    const bubble = `<g class="sp-pop"><path d="M150 108 l-8 22 l28 -16" fill="#fff" ${spS(3)}/><rect x="96" y="40" width="130" height="74" rx="24" fill="#fff" ${spS(3)}/><path d="M150 108 l-8 22 l28 -16" fill="#fff"/>`
      + `<g transform="translate(140 78)">${MC_EMOTE.heart}</g><g transform="translate(188 92)">${MC_EMOTE.sparkle}</g></g>`;
    return spStage(vaRoom(u) + teacher.svg + alex.svg + bubble);
  },
  // The teacher says a lot of words...
  'voice-teacher': (o) => {
    const u = vaU();
    const teacher = vaTeacher(300, 268, 0.5, -1, { shF: -130, elF: -20, mouth: [0.6, 0.6], brows: 0.8, look: [1, 0.2] });
    const alex = spActor('alex', 110, 272, 0.5, 1, { mouth: [0.1, 0], brows: 0.7, look: [1, -0.3] });
    const bubble = `<g class="sp-pop"><path d="M250 112 l10 22 l-28 -14" fill="#fff" ${spS(3)}/><rect x="40" y="20" width="230" height="96" rx="26" fill="#fff" ${spS(3)}/><path d="M250 112 l10 22 l-28 -14" fill="#fff"/>`
      + `<g fill="none" stroke="#8a93a3" stroke-width="6" stroke-linecap="round"><path d="M64 46 h60 M136 46 h50 M198 46 h48 M64 68 h40 M116 68 h80 M208 68 h38 M64 90 h90 M166 90 h40"/></g></g>`;
    return spStage(vaRoom(u, { board: false }) + teacher.svg + alex.svg + bubble);
  },
  // ...but I don't know what to do.
  'voice-confused': (o) => {
    const u = vaU();
    const alex = spActor('alex', 200, 272, 0.56, 1, { shF: -150, elF: -130, mouth: [0.2, -0.3], brows: 1, look: [-0.6, -0.6], head: -6 });
    return spStage(vaRoom(u, { bx: 20 }) + alex.svg + spQuestion(290, 120, 1.1) + spQuestion(326, 70, 0.8, '#ff7a1a') + spQuestion(110, 190, 0.8, '#8a6fd1'));
  },
  // "I don't understand."
  'voice-dont-understand': (o) => {
    const u = vaU();
    const teacher = vaTeacher(310, 268, 0.48, -1, { shF: -20, elF: -40, head: 10, mouth: [0.1, 0.7], brows: 1, look: [1, 0.6] });
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -110, elF: -40, mouth: [0.6, 0.1], brows: 0.9, look: [1, -0.5] });
    return spStage(vaRoom(u, { board: false }) + teacher.svg + alex.svg
      + vaSay(o, 'I don’t understand.', 'No entiendo.', { x: 10, y: 26, w: 250, size: vaL(o, 24, 28), tail: 'right' }));
  },
  // "Can you help me?" The teacher bends down to help.
  'voice-help': (o) => {
    const u = vaU();
    const teacher = vaTeacher(290, 268, 0.48, -1, { shF: -80, elF: -20, head: 14, mouth: [0.3, 1], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 150, 272, 0.54, 1, { shF: -120, elF: -40, mouth: [0.6, 0.6], brows: 0.9, look: [1, -0.5] });
    return spStage(vaRoom(u, { board: false }) + teacher.svg + alex.svg
      + vaSay(o, 'Can you help me?', '¿Me ayuda?', { x: 10, y: 26, w: 236, size: 26, tail: 'right' }) + spHeart(220, 120, 0.7));
  },
  // A kid keeps poking my arm.
  'voice-poke': (o) => {
    const u = vaU();
    const nutty = spActor('nutty', 236, 250, 0.7, -1, { shF: -90, elF: 0, mouth: [0.4, 0.7], brows: 0.6 });
    const alex = spActor('alex', 160, 272, 0.54, 1, { shF: -10, mouth: [0.2, -0.7], brows: 0.1, look: [1, 0.2] });
    const poke = `<g class="sp-wiggle" stroke="#e8433b" stroke-width="4" stroke-linecap="round"><path d="M196 168 l-12 -8 M200 184 l-14 2 M196 200 l-12 8"/></g>`;
    return spStage(vaRoom(u) + alex.svg + nutty.svg + poke + vaText(220, 120, vaL(o, 'POKE!', '¡PIC!'), 26, '#ff9a3d', 5));
  },
  // "Please stop. I don't like that."
  'voice-stop': (o) => {
    const u = vaU();
    const pose = { shF: -98, elF: -12, mouth: [0.6, 0.1], brows: 0.2, look: [1, 0] };
    const alex = spActor('alex', 130, 272, 0.56, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 170];
    const nutty = spActor('nutty', 330, 250, 0.62, -1, { shF: -20, mouth: [0.1, 0.2], brows: 1, look: [1, 0] });
    return spStage(vaRoom(u, { board: false }) + nutty.svg + alex.svg + spPalm(hand[0] + 16, hand[1] - 4, 1, '#ffe0e0')
      + vaSay(o, 'Please stop.', 'Por favor, para.', { x: 170, y: 26, w: 220, size: 28, color: '#d7263d' }));
  },
});
