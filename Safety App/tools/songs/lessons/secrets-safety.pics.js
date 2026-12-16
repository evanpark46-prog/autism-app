// Secrets: a fun surprise (a present for Mom) is OK to keep for a little
// while; a yucky secret that makes your tummy hurt gets told to a grown-up.
const scU = () => 'sp' + (++spUid);
const scL = (o, en, es) => (o.lang === 'es' ? es : en);
const scText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
// Mom: a grown-up bunny (Dad's rig in a purple top, pink sun hat)
function scMom(x, y, s, face, pose){
  const a = spActor('dad', x, y, s, face, pose);
  a.svg = a.svg.replace(/#3fae6a/g, '#8a6fd1').replace(/#2f8c53/g, '#6d55b3').replace(/#8a6a4f/g, '#3d7be0').replace(/#d9cfe8/g, '#f7eef6').replace(/#f4d58d/g, '#ff9de0').replace(/#e05d5d/g, '#ffd84d');
  return a;
}
const scHome = () => `<rect width="400" height="300" fill="#fff0e0"/><rect x="0" y="238" width="400" height="62" fill="#e7b98a"/><path d="M0 238 H400" ${spS(2.5)}/>`
  + `<rect x="24" y="46" width="76" height="66" rx="6" fill="#bfe6ff" ${spS(3)}/><path d="M62 46 v66 M24 79 h76" ${spS(3)}/>`;
// a wrapped present
const scGift = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-30" y="-44" width="60" height="44" rx="4" fill="${col || '#ff6b9a'}" ${spS(3)}/><rect x="-34" y="-54" width="68" height="14" rx="4" fill="${col || '#ff6b9a'}" ${spS(3)}/><rect x="-6" y="-54" width="12" height="54" fill="#ffd84d" ${spS(2)}/><path d="M0 -54 q-22 -22 -24 -4 q0 6 24 4 q22 2 24 -4 q-2 -18 -24 4" fill="#ffd84d" ${spS(2.5)}/></g>`;
// "shh" finger at the mouth (a little hand + finger drawn near a point)
const scShh = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-3" y="-20" width="7" height="22" rx="3.5" fill="#fff" ${spS(2)}/><circle cx="0" cy="6" r="8" fill="#fff" ${spS(2)}/></g>`;
const scCheck = (x, y) => `<g class="sp-pop"><circle cx="${x}" cy="${y}" r="24" fill="#3fc46f" ${spS(3)}/><path d="M${x - 11} ${y} l8 8 l15 -16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const scTummy = (x, y) => `<g class="sp-wiggle"><path d="M${x - 10} ${y} q5 -10 10 0 t10 0" fill="none" stroke="#3fae6a" stroke-width="4" stroke-linecap="round"/><path d="M${x - 10} ${y + 10} q5 -10 10 0 t10 0" fill="none" stroke="#3fae6a" stroke-width="4" stroke-linecap="round"/></g>`;
const scCloud = (x, y) => `<g class="sp-float"><path d="M${x - 40} ${y} q0 -24 26 -24 q10 -20 34 -10 q22 -6 28 14 q20 2 18 20 z" fill="#8d98a8" ${spS(2.5)}/></g>`;

addPics({
  // Here's a present (a fun surprise), shh!
  'secret-present': (o) => {
    const nutty = spActor('nutty', 270, 252, 0.66, -1, { mouth: [0.3, 1], happy: true });
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -100, elF: -20, mouth: [0.5, 1], brows: 1, look: [1, 0.4] });
    return spStage(scHome() + nutty.svg + scGift(200, 270, 1) + alex.svg + spSparkles([[200, 180, 0.9], [340, 120, 0.8]]));
  },
  // Just for Mom!
  'secret-for-mom': (o) => {
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -80, elF: -60, shB: -70, elB: -60, mouth: [0.5, 1], happy: true });
    const momHead = typeof MOVIE_CAST !== 'undefined' ? (() => { const m = scMom(0, 0, 1, -1, { mouth: [0.4, 1], happy: true }); return `<g transform="translate(286 270) scale(0.5)">${m.svg}</g>`; })() : '';
    return spStage(scHome() + scGift(160, 250, 0.8)
      + `<g class="sp-pop"><circle cx="196" cy="150" r="7" fill="#fff" ${spS(2.5)}/><circle cx="212" cy="126" r="11" fill="#fff" ${spS(2.5)}/><ellipse cx="292" cy="96" rx="86" ry="78" fill="#fff" ${spS(3)}/>`
      + `<clipPath id="scm${spUid}"><ellipse cx="292" cy="96" rx="82" ry="74"/></clipPath><g clip-path="url(#scm${spUid})">${momHead}</g></g>`
      + alex.svg + spHeart(150, 160, 0.6));
  },
  // "That's a fun surprise!"
  'secret-surprise': (o) => {
    const alex = spActor('alex', 130, 272, 0.56, 1, { shF: -165, elF: -10, shB: -160, elB: 10, mouth: [0.7, 1], happy: true });
    return spStage(scHome() + scGift(290, 270, 1.2, '#4f9bff') + alex.svg
      + spBubble(170, 20, 220, 54, scL(o, 'Fun surprise!', '¡Qué sorpresa!'), { size: 28, color: '#1e8a47', tail: 'left' })
      + spSparkles([[60, 150, 1], [240, 150, 0.9], [360, 140, 0.8]]));
  },
  // Soon she'll know: Mom opens the present, everyone is happy.
  'secret-soon': (o) => {
    const mom = scMom(280, 270, 0.46, -1, { shF: -150, elF: -20, shB: -150, elB: 20, mouth: [0.7, 1], happy: true });
    const alex = spActor('alex', 120, 272, 0.54, 1, { shF: -165, elF: -10, mouth: [0.6, 1], happy: true });
    return spStage(scHome() + mom.svg + alex.svg + scGift(200, 272, 0.8) + spHeart(200, 170, 0.9) + spSparkles([[160, 110, 1], [340, 60, 1], [60, 160, 0.8]]));
  },
  // "Don't tell your mom." Someone whispers a yucky secret.
  'secret-dont-tell': (o) => {
    const gp = { shF: -150, elF: -150, mouth: [0.2, 0.3], brows: 0.3, look: [1, 0.6], head: 10 };
    const goat = spActor('goat', 290, 270, 0.48, -1, gp);
    const alex = spActor('alex', 130, 272, 0.54, 1, { mouth: [0.2, -0.6], brows: 0.1, look: [1, -0.3] });
    return spStage(scHome() + goat.svg + alex.svg
      + spBubble(170, 18, 210, 52, scL(o, 'Don’t tell!', '¡No le digas!'), { size: 28, tail: 'right' }));
  },
  // Yucky! My tummy hurts.
  'secret-yucky': (o) => {
    const alex = spActor('alex', 200, 272, 0.58, 1, { shF: -40, elF: -90, shB: -30, elB: -90, mouth: [0.3, -0.8], brows: 0.1, look: [0, 0.6], head: 6 });
    return spStage(scHome() + scCloud(200, 70) + alex.svg + scTummy(206, 210) + MC_EMOTE.sweat.replace('<path', '<path transform="translate(262 136)"'));
  },
  // "No! No yucky secrets!"
  'secret-no-yucky': (o) => {
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.2, look: [1, 0] };
    const alex = spActor('alex', 130, 272, 0.56, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 170];
    const goat = spActor('goat', 340, 270, 0.42, -1, { shF: -20, mouth: [0.05, -0.1], brows: 1, look: [1, 0.2], head: 6 });
    return spStage(scHome() + goat.svg + alex.svg + spPalm(hand[0] + 16, hand[1] - 4, 1, '#ffe0e0')
      + spBubble(150, 18, 240, 52, scL(o, 'No yucky secrets!', '¡Secretos feos no!'), { size: 24, color: '#d7263d', tail: 'left' }));
  },
  // I will tell! Alex tells Mom.
  'secret-will-tell': (o) => {
    const mom = scMom(280, 270, 0.46, -1, { shF: -30, elF: -40, head: 12, mouth: [0.05, 0.7], brows: 0.9, look: [1, 0.7] });
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -120, elF: -40, mouth: [0.6, 0.3], brows: 0.8, look: [1, -0.6] });
    return spStage(scHome() + mom.svg + alex.svg
      + `<g class="sp-pop"><path d="M108 104 l-10 22 l26 -14" fill="#fff" ${spS(3)}/><rect x="60" y="50" width="110" height="58" rx="22" fill="#fff" ${spS(3)}/><path d="M108 104 l-10 22 l26 -14" fill="#fff"/>`
      + `<g ${spS(5)} fill="none"><path d="M82 70 h40"/><path d="M82 86 h28"/></g><text x="146" y="92" font-family="Fredoka, sans-serif" font-weight="700" font-size="36" fill="#d7263d" text-anchor="middle">!</text></g>` + spHeart(214, 120, 0.6));
  },
  // Here's my grown-up: Mom comes in.
  'secret-see-mom': (o) => {
    const mom = scMom(290, 270, 0.46, -1, { shF: -120, elF: -20, shB: -110, elB: -20, mouth: [0.4, 1], brows: 1, look: [1, 0.3] });
    const alex = spActor('alex', 130, 272, 0.54, 1, { hipF: -26, kneeF: 26, hipB: 20, kneeB: 16, shF: -110, elF: -20, mouth: [0.4, 0.6], brows: 1, look: [1, -0.4] });
    return spStage(scHome() + mom.svg + alex.svg + spHeart(214, 100, 0.8));
  },
  // I can say... Mom bends down to listen.
  'secret-say': (o) => {
    const mom = scMom(270, 270, 0.46, -1, { shF: -60, elF: -30, head: 14, mouth: [0.2, 0.9], brows: 1, look: [1, 0.7] });
    const alex = spActor('alex', 150, 272, 0.54, 1, { shF: -10, mouth: [0.2, 0.1], brows: 0.6, look: [1, -0.6] });
    return spStage(scHome() + mom.svg + alex.svg + spHeart(210, 130, 0.7));
  },
  // "I have a yucky secret."
  'secret-tell-mom': (o) => {
    const mom = scMom(290, 270, 0.46, -1, { shF: -30, elF: -40, head: 12, mouth: [0.05, 0.7], brows: 0.9, look: [1, 0.7] });
    const alex = spActor('alex', 140, 272, 0.54, 1, { shF: -120, elF: -40, mouth: [0.6, -0.1], brows: 0.6, look: [1, -0.6] });
    return spStage(scHome() + mom.svg + alex.svg
      + spBubble(10, 18, 260, 52, scL(o, 'I have a yucky secret.', 'Tengo un secreto feo.'), { size: 21, tail: 'left' }));
  },
  // "Keep a secret?" a kid asks.
  'secret-keep': (o) => {
    const nutty = spActor('nutty', 270, 252, 0.66, -1, { shF: -150, elF: -130, mouth: [0.3, 0.5], brows: 0.8 });
    const alex = spActor('alex', 130, 272, 0.54, 1, { mouth: [0.1, 0], brows: 0.9, look: [1, 0] });
    return spStage(scHome() + nutty.svg + alex.svg
      + spBubble(190, 30, 200, 52, scL(o, 'Keep a secret?', '¿Un secreto?'), { size: 26, tail: 'right' }));
  },
  // First I ask...
  'secret-ask': (o) => {
    const alex = spActor('alex', 160, 272, 0.56, 1, { shF: -150, elF: -130, mouth: [0.2, 0.2], brows: 1, look: [1, -0.6], head: -6 });
    return spStage(scHome() + alex.svg + spQuestion(250, 120, 1.2) + spQuestion(290, 76, 0.8, '#ff7a1a'));
  },
  // "Is it a surprise?"
  'secret-is-surprise': (o) => {
    const nutty = spActor('nutty', 290, 252, 0.66, -1, { mouth: [0.2, 0.6], brows: 0.8 });
    const alex = spActor('alex', 130, 272, 0.54, 1, { shF: -110, elF: -40, mouth: [0.6, 0.4], brows: 1, look: [1, -0.2] });
    return spStage(scHome() + nutty.svg + alex.svg
      + spBubble(10, 18, 250, 52, scL(o, 'Is it a surprise?', '¿Es una sorpresa?'), { size: 26, tail: 'left' }) + scGift(220, 160, 0.5) + spQuestion(250, 140, 0.6));
  },
  // A fun surprise? I'll wait (a present + a check + a little clock).
  'secret-fun-wait': (o) => {
    const alex = spActor('alex', 110, 272, 0.54, 1, { shF: -60, elF: -60, mouth: [0.5, 1], happy: true });
    const clock = `<g transform="translate(300 90)"><circle r="34" fill="#fff" ${spS(3)}/><path d="M0 0 v-22 M0 0 l14 8" ${spS(4)}/><circle r="4" fill="${SP_INK}"/></g>`;
    return spStage(scHome() + scGift(250, 260, 1.1) + clock + scCheck(330, 190) + alex.svg + spSparkles([[200, 150, 0.9]]));
  },
});
