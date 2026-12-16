// Earthquake: a classroom that shakes; drop, get under the table, cover the
// head and neck, hold on until the shaking stops.
const eqU = () => 'sp' + (++spUid);
const eqL = (o, en, es) => (o.lang === 'es' ? es : en);
const eqText = (x, y, str, size, fill, sw) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${SP_INK}" stroke-width="${sw == null ? 4 : sw}" paint-order="stroke">${escapeSvg(str)}</text>`;
function eqRoom(u){
  return `<rect width="400" height="300" fill="#fff3cf"/><rect x="0" y="240" width="400" height="60" fill="#cfa77c"/><path d="M0 240 H400" ${spS(2.5)}/>`
    + `<rect x="120" y="40" width="160" height="80" rx="6" fill="#2f6b4f" ${spS(3)}/><path d="M140 70 q20 -14 40 0 M200 66 h50 M140 96 h80" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`;
}
// a shelf with books + a plant that wobble
function eqShelf(x, y, wobble){
  return `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="90" height="10" fill="#b07a4a" ${spS(2.5)}/>`
    + `<g class="${wobble ? 'sp-wiggle' : ''}"><rect x="6" y="-34" width="12" height="34" fill="#ff6b6b" ${spS(2)}/><rect x="20" y="-30" width="12" height="30" fill="#4f9bff" ${spS(2)}/><rect x="34" y="-36" width="12" height="36" fill="#ffd84d" ${spS(2)}/>`
    + `<path d="M62 0 l4 -18 h18 l4 18 z" fill="#ff9a3d" ${spS(2)}/><circle cx="75" cy="-28" r="12" fill="#3fc46f" ${spS(2)}/></g></g>`;
}
const eqShakes = (pts) => pts.map(([x, y]) => `<g class="sp-wiggle"><path d="M${x} ${y} l6 -8 l6 8 l6 -8 l6 8" fill="none" stroke="#e8433b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('');
// a sturdy table (top at y = top)
function eqTable(x, w, top){
  return `<g><rect x="${x}" y="${top}" width="${w}" height="16" rx="4" fill="#d98a3d" ${spS(3)}/><rect x="${x + 10}" y="${top + 16}" width="14" height="${240 - top - 14}" fill="#b56f2c" ${spS(3)}/><rect x="${x + w - 24}" y="${top + 16}" width="14" height="${240 - top - 14}" fill="#b56f2c" ${spS(3)}/></g>`;
}
// Alex low on hands and knees (rig turned 62 degrees; hands + knees on the floor)
function eqCrouch(x, floorY, s, face, extra){
  const pose = Object.assign({ hipF: -62, kneeF: 90, hipB: -58, kneeB: 90, shF: -58, elF: 0, shB: -66, elB: 0, head: -42, mouth: [0.2, 0.1], brows: 0.6, look: [1, -0.4] }, extra || {});
  const a = spActor('alex', 0, 0, 1, 1, pose);
  // cover: both arms wrapped over the back of the neck and head (drawn in rig coords)
  const arm = (dx) => `<path d="M${14 + dx} -128 Q${-34 + dx} -150 ${-16 + dx} -214" fill="none" stroke="${SP_INK}" stroke-width="29" stroke-linecap="round"/><path d="M${14 + dx} -128 Q${-34 + dx} -150 ${-16 + dx} -214" fill="none" stroke="#ffc928" stroke-width="21" stroke-linecap="round"/><circle cx="${-12 + dx}" cy="-222" r="13" fill="#f6f1ff" ${mcS(4)}/>`;
  const cover = extra && extra.cover ? arm(-8) + arm(8) : '';
  return `<g class="sp-actor"><g transform="translate(${x} ${floorY - 18 * s}) scale(${(face || 1) * s} ${s}) rotate(62)">${a.svg.replace(/<ellipse class="mc-shadow"[^>]*\/>/, '')}${cover}</g></g>`;
}
// Alex kneeling with both hands over the head and neck
function eqCover(x, floorY, s, face){
  const pose = { hipF: 4, kneeF: 92, hipB: 0, kneeB: 92, shF: -168, elF: -120, shB: -172, elB: -110, head: 14, mouth: [0.1, 0.2], brows: 0.5, look: [0.6, 0.8] };
  const a = spActor('alex', x, floorY + 30 * s, s, face, pose);
  return a.svg.replace(/<ellipse class="mc-shadow"[^>]*\/>/, '');
}
const eqCheck = (x, y) => `<g class="sp-pop"><circle cx="${x}" cy="${y}" r="26" fill="#3fc46f" ${spS(3)}/><path d="M${x - 12} ${y} l9 9 l16 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;

addPics({
  // The ground is shaking!
  'quake-shake': (o) => {
    const u = eqU();
    const alex = spActor('alex', 200, 272, 0.54, 1, { shF: -130, elF: -40, shB: -130, elB: -40, mouth: [0.7, -0.3], brows: 1, look: [0, -0.6] });
    return spStage(eqRoom(u) + eqShelf(10, 150, true) + eqShelf(300, 150, true) + `<g class="sp-wiggle">${alex.svg}</g>`
      + eqShakes([[100, 262], [280, 262], [150, 286], [240, 286]]));
  },
  // Rumble, boom!
  'quake-rumble': (o) => {
    const u = eqU();
    const alex = spActor('alex', 110, 272, 0.5, 1, { shF: -150, elF: -140, shB: -150, elB: -140, mouth: [0.7, -0.5], brows: 1, look: [1, -0.4] });
    return spStage(eqRoom(u) + eqShelf(290, 150, true) + alex.svg
      + `<g class="sp-wiggle">${eqText(270, 106, eqL(o, 'RUMBLE', 'BUM'), 34, '#ff9a3d', 5)}${eqText(290, 230, eqL(o, 'BOOM!', '¡BUM!'), 40, '#e8433b', 5)}</g>`
      + eqShakes([[200, 262], [330, 270], [60, 286]]));
  },
  // DROP / COVER / HOLD ON tiles (they light up with the words).
  'quake-tiles': (o) => {
    const words = (o.song && o.song.tiles && (o.song.tiles[o.lang] || o.song.tiles.en)) || ['DROP', 'COVER', 'HOLD ON'];
    const cols = [['#ff9a3d', '#c2620f'], ['#4f9bff', '#1f5fc7'], ['#3fc46f', '#1e8a47']];
    const icons = [
      `<path d="M-24 -40 v26 h-12 l36 34 l36 -34 h-12 v-26 z" transform="scale(0.8)" fill="#fff" ${spS(3)}/><path d="M-34 26 h68" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
      `<rect x="-40" y="-36" width="80" height="12" rx="4" fill="#fff" ${spS(3)}/><rect x="-34" y="-24" width="9" height="46" fill="#fff" ${spS(2.5)}/><rect x="25" y="-24" width="9" height="46" fill="#fff" ${spS(2.5)}/><circle cx="0" cy="6" r="12" fill="#fff" ${spS(2.5)}/><path d="M-12 0 q12 -14 24 0" fill="none" ${spS(4)}/>`,
      `<rect x="-44" y="-2" width="88" height="14" rx="4" fill="#fff" ${spS(3)}/><rect x="-20" y="-24" width="40" height="44" rx="14" fill="#fff" ${spS(3)}/><path d="M-20 -10 h30 M-20 2 h30 M-20 14 h28" ${spS(2.5)}/><path d="M18 -18 q10 6 4 22" fill="none" ${spS(3)}/>`,
    ];
    let tiles = '';
    [0, 1, 2].forEach(i => {
      const x = 70 + i * 130, w = words[i], fs = w.length > 6 ? 19 : w.length > 4 ? 24 : 30;
      tiles += `<g class="song-tile" data-tile="${i}" style="transform-origin:${x}px 150px">`
        + `<rect x="${x - 58}" y="62" width="116" height="176" rx="22" fill="${cols[i][0]}" ${spS(3.5)}/>`
        + `<rect x="${x - 50}" y="70" width="100" height="40" rx="14" fill="#fff" opacity=".22"/>`
        + `<g transform="translate(${x} 136)">${icons[i]}</g>`
        + `<text x="${x}" y="220" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${fs}" fill="#fff" stroke="${cols[i][1]}" stroke-width="5" paint-order="stroke">${escapeSvg(w)}</text></g>`;
    });
    return spStage(`<rect width="400" height="300" fill="#fff6dd"/><g opacity=".5">${spSparkles([[30, 30, 0.8], [372, 34, 0.9], [200, 274, 0.8]])}</g>` + tiles);
  },
  // Hold on tight: Alex under the table, holding a leg.
  'quake-hold': (o) => {
    const u = eqU();
    return spStage(eqRoom(u) + eqShelf(300, 150, true) + eqTable(90, 220, 120) + eqCrouch(140, 252, 0.54, 1, { shF: -100, elF: -30, mouth: [0.1, 0.3] })
      + eqShakes([[40, 270], [350, 276]]));
  },
  // ...till it stops: the shaking is over, Alex is safe.
  'quake-stops': (o) => {
    const u = eqU();
    return spStage(eqRoom(u) + eqShelf(300, 150, false) + eqTable(90, 220, 120) + eqCrouch(140, 252, 0.54, 1, { shF: -100, elF: -30, mouth: [0.3, 0.8] })
      + eqCheck(360, 80));
  },
  // Find a table.
  'quake-table': (o) => {
    const u = eqU();
    const alex = spActor('alex', 80, 272, 0.5, 1, { shF: -96, elF: -6, mouth: [0.5, 0.4], brows: 0.9, look: [1, 0.3] });
    return spStage(eqRoom(u) + eqTable(190, 190, 140) + alex.svg + `<g class="sp-pulse" style="transform-origin:285px 148px"><rect x="184" y="134" width="202" height="28" rx="10" fill="none" stroke="#ffd23f" stroke-width="5"/></g>` + eqShakes([[130, 286], [300, 286]]));
  },
  // Crawl under it.
  'quake-under': (o) => {
    const u = eqU();
    return spStage(eqRoom(u) + eqTable(150, 230, 120) + eqCrouch(140, 252, 0.54, 1) + `<g transform="translate(250 216)"><path d="M-30 -10 h30 v-14 l28 24 l-28 24 v-14 h-30 z" fill="#3fc46f" ${spS(3)}/></g>`);
  },
  // No table near? (an empty room)
  'quake-no-table': (o) => {
    const u = eqU();
    const alex = spActor('alex', 200, 272, 0.54, 1, { shF: -150, elF: -130, mouth: [0.2, -0.3], brows: 1, look: [-1, -0.2], head: -6 });
    return spStage(eqRoom(u) + alex.svg + spQuestion(110, 170, 1) + spQuestion(296, 160, 0.9, '#ff7a1a') + eqShakes([[60, 286], [320, 286]]));
  },
  // Cover my head and neck: kneel down low, hands over the head.
  'quake-cover-head': (o) => {
    const u = eqU();
    return spStage(eqRoom(u) + eqShelf(300, 150, true) + eqCrouch(150, 252, 0.62, 1, { shF: -10, shB: -10, head: -10, cover: true, mouth: [0.1, 0.2], look: [1, 0.3] })
      + `<g class="sp-pulse" style="transform-origin:250px 150px"><circle cx="250" cy="150" r="64" fill="none" stroke="#ffd23f" stroke-width="5" stroke-dasharray="12 8"/></g>`);
  },
});
