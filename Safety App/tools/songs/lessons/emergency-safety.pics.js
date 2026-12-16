// Emergency: Dad fell at home; Alex calls 9-1-1, says what happened, stays
// on the phone, and help comes.
const soU = () => 'sp' + (++spUid);
const soL = (o, en, es) => (o.lang === 'es' ? es : en);
const soText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// living room: wall, window, couch, wooden floor
function soRoom(u){
  return `<rect width="400" height="300" fill="#fde9c9"/><rect x="0" y="232" width="400" height="68" fill="#d9a066"/>`
    + `<g stroke="#b9824c" stroke-width="2">${[60, 140, 220, 300, 380].map(x => `<path d="M${x} 232 l${(x - 200) * 0.25} 68"/>`).join('')}</g><path d="M0 232 H400" ${spS(2.5)}/>`
    + `<rect x="24" y="44" width="96" height="80" rx="6" fill="#bfe6ff" ${spS(3)}/><path d="M72 44 v80 M24 84 h96" ${spS(3)}/>`
    + `<g ${spS(3)}><rect x="270" y="172" width="126" height="56" rx="14" fill="#7fb6e8"/><rect x="262" y="160" width="20" height="70" rx="8" fill="#6aa3d8"/><rect x="386" y="160" width="20" height="70" rx="8" fill="#6aa3d8"/></g>`;
}
// a phone; screen() draws on a 40x64 screen centered at 0,0
function soPhone(x, y, s, screen, rot){
  return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s})"><rect x="-26" y="-44" width="52" height="88" rx="10" fill="#2f3340" ${spS(3)}/><rect x="-20" y="-34" width="40" height="64" rx="4" fill="#bfe6ff"/>${screen || ''}<circle cx="0" cy="37" r="3.5" fill="#888"/></g>`;
}
// Alex holding the phone to their ear: the back hand holds it at the side
// of the head, so the face stays clear.
function soAlexOnPhone(x, y, s, face, extra){
  const pose = Object.assign({ shB: -165, elB: -110, mouth: [0.5, 0.4], brows: 0.8, look: [1, 0] }, extra || {});
  const alex = spActor('alex', x, y, s, face, pose);
  const h = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'B')) : [x, y - 150];
  return alex.svg + soPhone(h[0], h[1] - 2, s * 0.55, '', 16 * (face || 1));
}
// Dad sitting on the floor, holding his leg, can't get up
function soDadDown(x, y, s, face){
  const pose = { hipF: -88, kneeF: 4, hipB: -80, kneeB: 6, shF: -50, elF: -30, shB: -40, elB: -20, mouth: [0.4, -0.6], brows: 0.2, look: [0.4, 0.6], head: 8 };
  const d = spActor('dad', x, y + 118 * s, s, face, pose);
  d.svg = d.svg.replace(/<ellipse class="mc-shadow"[^>]*\/>/, '');
  return d.svg + `<ellipse cx="${x}" cy="${y + 4}" rx="${70 * s / 0.4}" ry="10" fill="#7a4a24" opacity=".2"/>`;
}
const soPulse = (x, y, r, col) => `<g class="sp-pulse" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col || '#ffd23f'}" stroke-width="6"/></g>`;
// the big 9-1-1 sign
function soBig911(cx, cy){
  return ['9', '1', '1'].map((d, i) => `<g transform="translate(${cx + (i - 1) * 84} ${cy})"><circle r="38" fill="#e8433b" ${spS(3.5)}/><circle r="30" fill="#ff6b5f"/>${soText(0, 17, d, 48, '#fff', 0)}</g>`).join('');
}
function soAmbulance(x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s})">`
    + `<path d="M-150 -20 v-90 q0 -10 10 -10 h170 q10 0 10 10 v90 z" fill="#fff" ${spS(5)}/>`
    + `<path d="M40 -20 v-70 h50 q14 0 22 14 l26 40 v16 z" fill="#fff" ${spS(5)}/><path d="M52 -80 h34 q8 0 12 8 l16 26 h-62 z" fill="#bfe6ff" ${spS(4)}/>`
    + `<rect x="-150" y="-60" width="290" height="14" fill="#e8433b"/><path d="M-70 -100 h20 v-20 h-20 v20 h-20 v20 h20 v20 h20 v-20 h20 v-20 h-20 z" fill="#e8433b" ${spS(3)} transform="translate(0 30) scale(0.8)"/>`
    + `<g class="sp-pulse" style="transform-origin:0px -128px"><rect x="-16" y="-138" width="32" height="18" rx="6" fill="#4f9bff" ${spS(3)}/></g>`
    + `<circle cx="-90" cy="-16" r="26" fill="#3a3a44" ${spS(4)}/><circle cx="-90" cy="-16" r="11" fill="#dfe6ee"/><circle cx="90" cy="-16" r="26" fill="#3a3a44" ${spS(4)}/><circle cx="90" cy="-16" r="11" fill="#dfe6ee"/></g>`;
}

addPics({
  // Dad fell and can't get up. Alex sees it.
  'sos-dad-fell': (o) => {
    const u = soU();
    const alex = spActor('alex', 90, 270, 0.5, 1, { shF: -150, elF: -140, shB: -150, elB: -140, mouth: [0.7, -0.6], brows: 0.2, look: [1, 0.5] });
    return spStage(soRoom(u) + soDadDown(250, 266, 0.42, -1) + alex.svg
      + `<g transform="translate(296 108)" class="sp-float">${MC_EMOTE.sweat}</g>` + soText(214, 120, soL(o, 'OW!', '¡AY!'), 30, '#ff7a1a', 5));
  },
  // 9-1-1: the number to call.
  'sos-911': (o) => {
    return spStage(`<rect width="400" height="300" fill="#fff6dd"/>` + spSparkles([[30, 40, 0.9], [370, 50, 1], [40, 260, 0.8], [360, 262, 0.9]])
      + soPhone(200, 52, 0.7, `<path d="M-10 -12 q4 -6 8 -2 l4 6 q2 4 -2 6 q4 8 10 10 q2 -4 6 -2 l6 4 q4 4 -2 8 q-20 4 -30 -30 z" fill="#3fc46f" ${spS(2)}/>`)
      + soBig911(200, 168) + soText(200, 268, soL(o, 'nine - one - one', 'nueve - uno - uno'), 26, '#e8433b', 5));
  },
  // Get the phone.
  'sos-phone': (o) => {
    const u = soU();
    const pose = { shF: -80, elF: -40, mouth: [0.4, 0.2], brows: 0.8, look: [1, 0.6], head: 6 };
    const alex = spActor('alex', 150, 270, 0.52, 1, pose);
    const h = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 160];
    return spStage(soRoom(u) + soDadDown(320, 266, 0.36, -1) + alex.svg + soPhone(h[0] + 6, h[1] - 10, 0.5, '') + soPulse(h[0] + 6, h[1] - 10, 30));
  },
  // Dial 9-1-1: a big keypad, the 9 and the 1 light up.
  'sos-dial': (o) => {
    let keys = '';
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''].forEach((k, i) => {
      if (!k) return;
      const x = 130 + (i % 3) * 70, y = 60 + Math.floor(i / 3) * 58, on = k === '9' || k === '1';
      keys += `<g><circle cx="${x}" cy="${y}" r="25" fill="${on ? '#e8433b' : '#fff'}" ${spS(3)}/>${soText(x, y + 11, k, 30, on ? '#fff' : SP_INK, 0)}</g>`;
    });
    const alex = spActor('alex', 46, 300, 0.46, 1, { shF: -120, elF: -20, mouth: [0.4, 0.6], brows: 0.8, look: [1, -0.4] });
    return spStage(`<rect width="400" height="300" fill="#e7f4ff"/><rect x="88" y="20" width="224" height="270" rx="28" fill="#2f3340" ${spS(4)}/><rect x="100" y="30" width="200" height="252" rx="18" fill="#dff1ff"/>`
      + keys + soPulse(270, 176, 31, '#ffd23f') + alex.svg);
  },
  // I can do it!
  'sos-can-do': (o) => {
    const u = soU();
    const pose = { shF: -170, elF: -10, shB: -40, elB: -60, happy: true, mouth: [0.6, 1] };
    const alex = spActor('alex', 200, 272, 0.58, 1, pose);
    const h = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [220, 60];
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' }) + alex.svg + soPhone(h[0], h[1] - 10, 0.45, soText(0, 8, '911', 13, '#e8433b', 0))
      + spSparkles([[70, 70, 1.2], [330, 80, 1.1], [90, 200, 0.9], [320, 210, 1]]));
  },
  // Tell the helper what is wrong: Alex on the phone, the 9-1-1 helper (headset) listens.
  'sos-talk': (o) => {
    const u = soU();
    const helper = `<g transform="translate(300 96)"><circle r="62" fill="#fff" ${spS(3)}/><clipPath id="${u}c"><circle r="58"/></clipPath><g clip-path="url(#${u}c)">`
      + (typeof MOVIE_CAST !== 'undefined' ? `<g transform="translate(6 150) scale(0.5)">${spPose(MOVIE_CAST.bear(), { mouth: [0.2, 0.8], brows: 0.9, look: [-1, 0] })}</g>` : '')
      + `<path d="M-44 -30 q44 -60 88 0" fill="none" stroke="${SP_INK}" stroke-width="7"/><rect x="-52" y="-36" width="16" height="26" rx="6" fill="#2f3340"/><path d="M-44 -10 q0 26 26 30" fill="none" stroke="#2f3340" stroke-width="5"/><circle cx="-16" cy="20" r="6" fill="#2f3340"/></g></g>`;
    return spStage(soRoom(u) + helper + `<path d="M196 150 q30 -20 46 -40" fill="none" stroke="#2f7fe0" stroke-width="5" stroke-dasharray="6 8"/>` + soAlexOnPhone(130, 270, 0.54, 1));
  },
  // "Someone is hurt!" (Dad on the floor behind Alex)
  'sos-hurt': (o) => {
    const u = soU();
    return spStage(soRoom(u) + soDadDown(300, 266, 0.36, -1) + soAlexOnPhone(130, 270, 0.52, 1, { mouth: [0.7, 0.1] })
      + spBubble(150, 14, 238, 56, soL(o, 'Someone is hurt!', '¡Alguien está lastimado!'), { size: soL(o, 26, 19), tail: 'left' }));
  },
  // Stay on the phone: don't hang up.
  'sos-stay-on': (o) => {
    const u = soU();
    const hangup = `<g transform="translate(300 110)"><circle r="44" fill="#fff" ${spS(3)}/><circle r="30" fill="#e8433b" ${spS(3)}/><g transform="rotate(135) scale(1.6) translate(-3 -2)"><path d="M-10 -12 q4 -6 8 -2 l4 6 q2 4 -2 6 q4 8 10 10 q2 -4 6 -2 l6 4 q4 4 -2 8 q-20 4 -30 -30 z" fill="#fff"/></g><circle r="44" fill="none" stroke="#e8433b" stroke-width="7"/><path d="M-31 -31 L31 31" stroke="#e8433b" stroke-width="7" stroke-linecap="round"/></g>`;
    return spStage(soRoom(u) + soAlexOnPhone(140, 270, 0.56, 1, { mouth: [0.2, 0.6], look: [1, -0.2] }) + hangup
      + `<g class="sp-pop"><circle cx="300" cy="210" r="0"/></g>`);
  },
  // Help is coming: the ambulance arrives.
  'sos-help-coming': (o) => {
    const u = soU();
    const alex = spActor('alex', 70, 262, 0.46, 1, { shF: -165, elF: -10, mouth: [0.6, 1], happy: true });
    return spStage(spStreet(u) + `<g class="sp-dash">${soAmbulance(270, 282, 0.62)}</g>` + alex.svg
      + soText(270, 70, soL(o, 'WEE-OO!', '¡UIU-UIU!'), 30, '#e8433b', 5) + spSparkles([[150, 60, 0.9]]));
  },
});
