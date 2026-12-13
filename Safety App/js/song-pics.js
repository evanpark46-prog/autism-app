/* ==========================================================================
   Safety Superheroes — Hero Jukebox: sing-along pictures
   One big, simple picture per sung line, so a child who can't read yet
   still knows what the words mean. Pictures use the SAME characters as the
   Hero Movies (js/movie-cast.js: Alex, Dad, the goat grown-up), posed as
   stills, plus the lesson's own animal hero.

   Every picture is a 400x300 SVG. Parts with class "sp-actor" bounce to the
   beat (js/page-songs.js moves them); "sp-wiggle", "sp-float" and "sp-pop"
   are CSS loops (css/styles.css, .song-pic). [data-tile] elements light up
   word by word (see hl in js/songs-data.js).

   Add a new picture: write a function in SONG_PICS that returns the inner
   SVG, using the helpers below.
   ========================================================================== */

let spUid = 0;
const SP_INK = '#2b2b2b';
const spS = (w) => `stroke="${SP_INK}" stroke-width="${w || 3}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---- posing the movie cast -------------------------------------------------
   pose: joint angles in degrees (shF/elF/shB/elB = arms, hipF/kneeF/hipB/
   kneeB = legs, head), mouth: [open 0..1, smile -1..1], happy: closed happy
   eyes, look: [x, y] pupils, candy: show the lollipop in the front hand.
   0 = hanging straight down; -90 = arm straight forward; -170 = arm up. */
function spPose(rig, pose){
  let svg = rig.svg;
  ['shF', 'elF', 'shB', 'elB', 'hipF', 'kneeF', 'hipB', 'kneeB'].forEach(k => {
    if (pose[k] == null) return;
    const p = rig.P[k];
    svg = svg.replace(`<g class="mc-${k}">`, `<g class="mc-${k}" transform="rotate(${pose[k]} ${p[0]} ${p[1]})">`);
  });
  if (pose.head) svg = svg.replace('<g class="mc-head">', `<g class="mc-head" transform="rotate(${pose.head} ${rig.P.neck[0]} ${rig.P.neck[1]})">`);
  if (pose.mouth && typeof mcMouthPath === 'function'){
    svg = svg.replace(/(class="mc-mouth" d=")[^"]*/, `$1${mcMouthPath(rig.mouth.x, rig.mouth.y, rig.mouth.w, pose.mouth[0], pose.mouth[1])}`);
  }
  if (pose.happy){
    svg = svg.replace(/class="mc-happy" style="display:none"/g, 'class="mc-happy"').replace(/<g class="mc-eye"/g, '<g class="mc-eye" style="display:none"');
  }
  if (pose.look){
    const E = rig.eye;
    svg = svg.replace(/<g class="mc-pupil">/g, `<g class="mc-pupil" transform="translate(${(pose.look[0] * E.rx * 0.38).toFixed(1)} ${(pose.look[1] * E.ry * 0.32).toFixed(1)})">`);
  }
  if (pose.candy) svg = svg.replace('class="mc-prop-candy" style="display:none"', 'class="mc-prop-candy"');
  if (pose.brows){
    // simple brows: [lift 0..1] (raised = surprised / friendly)
    const E = rig.eye, fc = rig.fc, y = fc[1] + E.dy - E.ry - 6 - pose.brows * 5;
    [-1, 1].forEach((s, i) => {
      const x = fc[0] + s * E.gap;
      svg = svg.replace(`<path class="mc-brow" data-i="${i}" d=""`, `<path class="mc-brow" data-i="${i}" d="M${x - E.rx} ${y + 2} q${E.rx} -5 ${E.rx * 2} 0"`);
    });
  }
  return svg;
}
// Where a hand ends up (rig-local coords) for a pose: shoulder > elbow > hand.
function spHandAt(rig, pose, side){
  const s = rig.P['sh' + side], e0 = rig.P['el' + side], half = e0[1] - s[1];
  const a1 = (pose['sh' + side] || 0) * Math.PI / 180, a2 = a1 + (pose['el' + side] || 0) * Math.PI / 180;
  const ex = s[0] - half * Math.sin(a1), ey = s[1] + half * Math.cos(a1);
  return [ex - half * Math.sin(a2), ey + half * Math.cos(a2)];
}
// Place a posed cast member: x/y = feet in scene coords, s = scale, face -1 = looking left.
function spActor(name, x, y, s, face, pose, extra){
  if (typeof MOVIE_CAST === 'undefined' || !MOVIE_CAST[name]) return { svg: '', rig: null, at: () => [x, y] };
  const rig = MOVIE_CAST[name]();
  const f = face || 1;
  const at = (lx, ly) => [x + lx * s * f, y + ly * s];
  return {
    rig, at,
    svg: `<g class="sp-actor"><g transform="translate(${x} ${y}) scale(${(s * f).toFixed(3)} ${s.toFixed(3)})">${spPose(rig, pose || {})}${extra || ''}</g></g>`,
  };
}

/* ---- scenery + small parts ------------------------------------------------- */
function spPark(uid, opts){
  const o = opts || {};
  return `<defs><linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.sky1 || '#8fd3ff'}"/><stop offset="1" stop-color="${o.sky2 || '#dff4ff'}"/></linearGradient></defs>`
    + `<rect width="400" height="300" fill="url(#${uid}sky)"/>`
    + `<g class="sp-sun"><circle cx="338" cy="52" r="26" fill="#ffd84d"/><circle cx="338" cy="52" r="36" fill="#ffd84d" opacity=".25"/></g>`
    + `<g class="sp-cloud" fill="#fff" opacity=".95"><ellipse cx="80" cy="50" rx="34" ry="13"/><ellipse cx="100" cy="42" rx="22" ry="14"/><ellipse cx="62" cy="44" rx="16" ry="11"/></g>`
    + `<g class="sp-cloud sp-cloud--2" fill="#fff" opacity=".85"><ellipse cx="230" cy="34" rx="26" ry="10"/><ellipse cx="245" cy="28" rx="16" ry="10"/></g>`
    + `<path d="M0 214 Q90 178 190 204 T400 196 V300 H0 Z" fill="#9edc7a"/>`
    + `<path d="M0 236 Q120 214 230 232 T400 226 V300 H0 Z" fill="#7cc95a"/>`
    + (o.trees === false ? '' : spTree(28, 222, 0.9) + spTree(372, 214, 0.8))
    + `<g fill="#fff"><circle cx="60" cy="268" r="3"/><circle cx="150" cy="282" r="3"/><circle cx="330" cy="272" r="3"/></g>`
    + `<g fill="#ff7aa8"><circle cx="64" cy="270" r="2"/><circle cx="334" cy="274" r="2"/></g><g fill="#ffd84d"><circle cx="154" cy="284" r="2"/></g>`;
}
function spTree(x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 V-40 H6 V0 Z" fill="#9a6a3f" ${spS(2.5)}/><circle cx="0" cy="-58" r="28" fill="#4fae4a" ${spS(2.5)}/><circle cx="-16" cy="-46" r="16" fill="#5cbf55" ${spS(2.5)}/><circle cx="16" cy="-44" r="15" fill="#5cbf55" ${spS(2.5)}/><circle cx="-8" cy="-66" r="7" fill="#fff" opacity=".35"/></g>`;
}
function spStreet(uid){
  return `<defs><linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs>`
    + `<rect width="400" height="300" fill="url(#${uid}sky)"/>`
    + `<g class="sp-cloud" fill="#fff"><ellipse cx="70" cy="46" rx="30" ry="12"/><ellipse cx="88" cy="38" rx="18" ry="12"/></g>`
    + `<g ${spS(2.5)}><rect x="12" y="96" width="92" height="120" fill="#ffb27a"/><rect x="104" y="120" width="80" height="96" fill="#ffe08a"/><rect x="296" y="104" width="96" height="112" fill="#a8c8ff"/></g>`
    + `<g fill="#fff" ${spS(2)}><rect x="28" y="112" width="22" height="22"/><rect x="66" y="112" width="22" height="22"/><rect x="120" y="136" width="20" height="20"/><rect x="152" y="136" width="20" height="20"/><rect x="312" y="122" width="24" height="24"/><rect x="352" y="122" width="24" height="24"/></g>`
    + `<rect x="0" y="214" width="400" height="34" fill="#d9d4cc" ${spS(2)}/><rect x="0" y="248" width="400" height="52" fill="#6b6f78"/>`
    + `<g fill="#fff">${[20, 100, 180, 260, 340].map(x => `<rect x="${x}" y="272" width="40" height="6" rx="3"/>`).join('')}</g>`;
}
function spBubble(x, y, w, h, text, opts){
  const o = opts || {};
  const tx = o.tail || 'left', fill = o.fill || '#fff', col = o.color || SP_INK;
  const tail = tx === 'left' ? `M${x + 18} ${y + h - 2} l-14 18 l30 -16` : tx === 'right' ? `M${x + w - 18} ${y + h - 2} l14 18 l-30 -16` : '';
  return `<g class="sp-pop">`
    + `<path d="${tail}" fill="${fill}" ${spS(3)}/>`
    + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(22, h / 2)}" fill="${fill}" ${spS(3)}/>`
    + `<path d="${tail}" fill="${fill}"/>`
    + `<text x="${x + w / 2}" y="${y + h / 2 + (o.size || 30) * 0.36}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${o.size || 30}" fill="${col}">${escapeSvg(text)}</text></g>`;
}
function escapeSvg(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function spQuestion(x, y, s, color){
  return `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-float"><text x="0" y="0" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="54" fill="${color || '#2f7fe0'}" stroke="${SP_INK}" stroke-width="2.5" paint-order="stroke">?</text></g></g>`;
}
function spHeart(x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-float"><path d="M0 6 C-24 -10 -15 -32 0 -20 C15 -32 24 -10 0 6 Z" fill="#ff5d8f" ${spS(2.5)}/></g></g>`;
}
function spSparkles(list){
  return list.map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-twinkle" style="animation-delay:${(i * 0.27).toFixed(2)}s"><path d="M0 -14 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#ffd23f" ${spS(2)}/></g></g>`).join('');
}
function spSpeedLines(x, y){
  return `<g class="sp-speed" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M${x} ${y} h-36"/><path d="M${x + 6} ${y + 22} h-46"/><path d="M${x} ${y + 44} h-30"/></g>`;
}
function spPuppy(x, y, s){
  return `<g class="sp-actor"><g transform="translate(${x} ${y}) scale(${s || 1})">`
    + `<ellipse cx="0" cy="-2" rx="34" ry="5" fill="#244a18" opacity=".18"/>`
    + `<path class="sp-wag" d="M-26 -30 q-18 -10 -14 -28" fill="none" stroke="${SP_INK}" stroke-width="9" stroke-linecap="round"/><path class="sp-wag" d="M-26 -30 q-18 -10 -14 -28" fill="none" stroke="#d9a066" stroke-width="5" stroke-linecap="round"/>`
    + `<rect x="-28" y="-44" width="50" height="30" rx="15" fill="#d9a066" ${spS(3)}/>`
    + `<path d="M-20 -16 v14 M-6 -16 v14 M8 -16 v14 M18 -16 v14" ${spS(6)}/><path d="M-20 -16 v14 M-6 -16 v14 M8 -16 v14 M18 -16 v14" stroke="#d9a066" stroke-width="3" stroke-linecap="round"/>`
    + `<circle cx="22" cy="-52" r="18" fill="#d9a066" ${spS(3)}/>`
    + `<path d="M8 -64 q-10 4 -8 22 q8 0 12 -12 z" fill="#8a5a34" ${spS(2.5)}/>`
    + `<ellipse cx="34" cy="-46" rx="10" ry="7" fill="#f6e1c5"/><circle cx="40" cy="-50" r="3.5" fill="${SP_INK}"/>`
    + `<circle cx="24" cy="-56" r="3" fill="${SP_INK}"/><circle cx="25" cy="-57" r="1" fill="#fff"/>`
    + `<path d="M30 -40 q5 4 9 0" fill="none" ${spS(2)}/><rect x="6" y="-40" width="18" height="5" rx="2" fill="#ff6b5a" ${spS(1.5)}/>`
    + `</g></g>`;
}
function spLollipopBig(x, y, s){
  let sw = '';
  for (let i = 0; i < 10; i++){
    const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2, r = 22;
    sw += `<path d="M0 0 L${(Math.cos(a0) * r).toFixed(1)} ${(Math.sin(a0) * r).toFixed(1)} A${r} ${r} 0 0 1 ${(Math.cos(a1) * r).toFixed(1)} ${(Math.sin(a1) * r).toFixed(1)} Z" fill="${i % 2 ? '#fff' : '#ff4f8b'}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s || 1})"><g class="sp-wiggle"><rect x="-3" y="0" width="6" height="40" rx="3" fill="#fff" ${spS(2.5)}/>${sw}<circle r="22" fill="none" ${spS(3)}/></g></g>`;
}
function spPalm(x, y, s, color){
  // a big open "stop" hand
  return `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-16 22 q-10 -10 -10 -30 v-14 q0 -6 6 -6 q6 0 6 6 v8 v-26 q0 -6 6 -6 q6 0 6 6 v20 v-26 q0 -6 6 -6 q6 0 6 6 v26 v-20 q0 -6 6 -6 q6 0 6 6 v34 l6 -10 q4 -6 9 -3 q5 3 2 9 l-12 24 q-6 12 -20 12 z" fill="${color || '#fff'}" ${spS(3)}/></g>`;
}

const spStage = (inner) => `<svg class="song-pic__svg" viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">${inner}</svg>`;

/* ---- the pictures ----------------------------------------------------------- */
const SONG_PICS = {
  // A grown-up Alex doesn't know waves hello. Strangers look like anyone else.
  'someone-new': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 112, 268, 0.5, 1, { look: [1, -0.2], brows: 1, mouth: [0.05, 0.1] });
    const goat = spActor('goat', 282, 268, 0.5, -1, { shF: -160, elF: -20, mouth: [0.25, 0.8], brows: 0.6, look: [1, 0.2] });
    return spStage(spPark(u) + goat.svg + alex.svg + spQuestion(150, 92, 0.9));
  },
  'stranger-treat': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -78, elF: -30, mouth: [0.25, 0.9], brows: 0.6, look: [1, 0.4], head: -6 };
    const goat = spActor('goat', 290, 268, 0.5, -1, pose);
    const hand = goat.at(...spHandAt(goat.rig || { P: {} }, pose, 'F'));
    const alex = spActor('alex', 104, 268, 0.5, 1, { look: [1, 0], brows: 0.8 });
    return spStage(spPark(u) + alex.svg + goat.svg + (goat.rig ? spLollipopBig(hand[0] - 4, hand[1] - 34, 1) : '') + spQuestion(144, 96, 0.8));
  },
  'stranger-puppy': (o) => {
    const u = 'sp' + (++spUid);
    const goat = spActor('goat', 300, 268, 0.5, -1, { shF: -40, elF: -10, mouth: [0.3, 0.9], brows: 0.6, look: [1, 0.8], head: 8 });
    const alex = spActor('alex', 96, 268, 0.5, 1, { look: [1, 0.6], brows: 1 });
    return spStage(spPark(u) + alex.svg + goat.svg + spPuppy(214, 268, 0.95) + spQuestion(136, 96, 0.8));
  },
  'stranger-car': (o) => {
    const u = 'sp' + (++spUid);
    const car = typeof mcCar === 'function' ? `<g transform="translate(286 258) scale(0.5)">${mcCar('#8ec5ff')}</g>` : '';
    const goat = spActor('goat', 214, 262, 0.46, -1, { shB: -110, elB: -20, shF: -30, mouth: [0.3, 0.9], brows: 0.6, look: [1, 0.2] });
    const alex = spActor('alex', 84, 262, 0.46, 1, { look: [1, 0], brows: 1 });
    return spStage(spStreet(u) + car + goat.svg + alex.svg + spQuestion(122, 102, 0.8));
  },
  // Alex holds up a hand: "NO!"
  'say-no': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.75, 0.1], brows: 0.2, look: [1, -0.1] };
    const alex = spActor('alex', 132, 272, 0.6, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [230, 180];
    const goat = spActor('goat', 340, 268, 0.42, -1, { shF: -20, mouth: [0.05, -0.1], brows: 1, look: [1, 0.2], head: 6 });
    const word = o.lang === 'es' ? '¡NO!' : 'NO!';
    return spStage(spPark(u, { trees: false }) + goat.svg + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 14}px ${hand[1] - 6}px">${spPalm(hand[0] + 14, hand[1] - 6, 1.05, '#ffe0e0')}</g>`
      + spBubble(8, 10, 118, 54, word, { size: 36, color: '#d7263d', tail: 'right' }));
  },
  // Alex runs to a grown-up who takes care of them (Dad, arms open).
  'run-to-grownup': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 120, 270, 0.48, 1, { hipF: -45, kneeF: 55, hipB: 40, kneeB: 50, shF: 50, elF: -80, shB: -60, elB: -50, mouth: [0.4, 0.6], look: [1, 0], brows: 0.6 });
    const dad = spActor('dad', 312, 270, 0.48, -1, { shF: -120, elF: -20, shB: -120, elB: -20, mouth: [0.3, 1], brows: 1, look: [1, 0.3] });
    return spStage(spPark(u) + dad.svg + `<g class="sp-dash">${alex.svg}${spSpeedLines(70, 150)}</g>` + spHeart(218, 108, 0.9));
  },
  // Alex tells: a speech bubble with "!", Dad listens.
  'tell-grownup': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 142, 272, 0.5, 1, { shF: -120, elF: -40, mouth: [0.6, 0.3], brows: 0.8, look: [1, -0.6] });
    const dad = spActor('dad', 278, 272, 0.5, -1, { shF: -12, elF: -30, shB: 10, head: 12, mouth: [0.05, 0.7], brows: 0.9, look: [1, 0.7] });
    return spStage(spPark(u) + dad.svg + alex.svg
      + `<g class="sp-pop"><path d="M108 70 l-10 22 l26 -14" fill="#fff" ${spS(3)}/><rect x="60" y="20" width="110" height="58" rx="22" fill="#fff" ${spS(3)}/><path d="M108 70 l-10 22 l26 -14" fill="#fff"/>`
      + `<g ${spS(5)} fill="none"><path d="M82 40 h40"/><path d="M82 56 h28"/></g><text x="146" y="62" font-family="Fredoka, sans-serif" font-weight="700" font-size="36" fill="#d7263d" text-anchor="middle">!</text></g>`);
  },
  'who-is-that': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 118, 272, 0.56, 1, { shF: -150, elF: -130, mouth: [0.05, -0.2], brows: 1, look: [1, -0.8], head: -6 });
    // thought bubble with a grown-up Alex has never met
    const goatHead = typeof MOVIE_CAST !== 'undefined' ? (() => { const g = MOVIE_CAST.goat(); return `<g transform="translate(292 238) scale(0.56)">${spPose(g, { mouth: [0.05, 0.5], look: [-1, 0] })}</g>`; })() : '';
    return spStage(spPark(u, { trees: false })
      + `<g class="sp-pop"><circle cx="196" cy="150" r="7" fill="#fff" ${spS(2.5)}/><circle cx="212" cy="124" r="11" fill="#fff" ${spS(2.5)}/>`
      + `<ellipse cx="292" cy="92" rx="90" ry="72" fill="#fff" ${spS(3)}/>`
      + `<clipPath id="${u}c"><ellipse cx="292" cy="92" rx="86" ry="68"/></clipPath><g clip-path="url(#${u}c)">${goatHead}</g>`
      + `</g>` + alex.svg + spQuestion(360, 60, 0.85) + spQuestion(226, 52, 0.7, '#ff7a1a'));
  },
  // The lesson hero cheers with Alex (happy, ears up).
  'hero-cheer': (o) => {
    const u = 'sp' + (++spUid);
    const hero = typeof animalHeroSvg === 'function' ? animalHeroSvg(o.topicId, o.theme, o.emblem || '', {}) : '';
    const alex = spActor('alex', 104, 272, 0.5, 1, { shF: -165, elF: -10, shB: -160, elB: 10, happy: true, mouth: [0.6, 1] });
    return spStage(spPark(u, { sky1: '#ffd6ec', sky2: '#fff4d6' })
      + `<g class="sp-actor"><g transform="translate(196 34) scale(1.9)">${hero.replace(' width="100%" height="100%"', ' width="100" height="100"')}</g></g>`
      + alex.svg + spSparkles([[60, 60, 1.2], [370, 70, 1], [180, 30, 0.8], [340, 210, 1.1], [40, 160, 0.9]]));
  },
  // The three big tiles: NO (stop hand) / GO (running feet) / TELL (speech).
  'no-go-tell': (o) => {
    const words = (o.song && o.song.tiles && (o.song.tiles[o.lang] || o.song.tiles.en)) || ['NO', 'GO', 'TELL'];
    const cols = [['#ff6b6b', '#d7263d'], ['#3fc46f', '#1e8a47'], ['#4f9bff', '#1f5fc7']];
    const icons = [
      spPalm(0, -14, 1.25, '#fff'),
      `<g transform="translate(0 -16)"><path d="M-28 -10 h36 v-14 l26 24 l-26 24 v-14 h-36 z" fill="#fff" ${spS(3)}/></g>`,
      `<g transform="translate(0 -16)"><path d="M-6 16 l-12 14 l26 -12" fill="#fff" ${spS(3)}/><rect x="-32" y="-28" width="64" height="46" rx="16" fill="#fff" ${spS(3)}/><path d="M-6 16 l-12 14 l26 -12" fill="#fff"/><text x="0" y="5" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="30" fill="#1f5fc7">!</text></g>`,
    ];
    let tiles = '';
    [0, 1, 2].forEach(i => {
      const x = 70 + i * 130;
      const fs = words[i].length > 4 ? 26 : 34;
      tiles += `<g class="song-tile" data-tile="${i}" style="transform-origin:${x}px 150px">`
        + `<rect x="${x - 58}" y="62" width="116" height="176" rx="22" fill="${cols[i][0]}" ${spS(3.5)}/>`
        + `<rect x="${x - 50}" y="70" width="100" height="40" rx="14" fill="#fff" opacity=".22"/>`
        + `<g transform="translate(${x} 140)">${icons[i]}</g>`
        + `<text x="${x}" y="222" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${fs}" fill="#fff" stroke="${cols[i][1]}" stroke-width="5" paint-order="stroke">${escapeSvg(words[i])}</text></g>`;
    });
    return spStage(`<rect width="400" height="300" fill="#fff6dd"/><g opacity=".5">${spSparkles([[30, 30, 0.8], [372, 34, 0.9], [200, 274, 0.8]])}</g>` + tiles);
  },
};

function songPicSvg(key, o){
  const fn = SONG_PICS[key];
  if (!fn) return spStage(`<rect width="400" height="300" fill="#fff6dd"/>`);
  try { return fn(o || {}); } catch (e) { console.error('song pic', key, e); return spStage(`<rect width="400" height="300" fill="#fff6dd"/>`); }
}
