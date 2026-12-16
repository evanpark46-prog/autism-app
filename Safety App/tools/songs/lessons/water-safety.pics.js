// Pictures for "Can You Watch Me Swim?" (water-safety). Lifeguard Bruno (bear)
// is the grown-up who watches; Nutty is the friend in the water.
const wtT = (o, en, es) => (o.lang === 'es' ? es : en);
// sky + tiled pool deck; the pool fills the right side (x 200..400, waterline y 240)
const wtPool = (u, opts) => {
  const o = opts || {};
  return `<defs><linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient></defs>`
    + `<rect width="400" height="300" fill="url(#${u}sky)"/><g class="sp-sun"><circle cx="350" cy="44" r="22" fill="#ffd84d"/></g>`
    + `<rect x="0" y="200" width="400" height="100" fill="#f2e6cf"/><path d="M0 200 h400" ${spS(3)}/>`
    + `<g stroke="#e0cfae" stroke-width="2"><path d="M0 236 h200 M0 270 h200 M50 200 v100 M110 200 v100 M170 200 v100"/></g>`
    + (o.noPool ? '' : `<rect x="${o.poolX || 200}" y="232" width="${400 - (o.poolX || 200)}" height="68" fill="#4fc0ee" ${spS(3)}/>`
      + `<g class="sp-float" fill="none" stroke="#c8f0ff" stroke-width="3" stroke-linecap="round"><path d="M${(o.poolX || 200) + 20} 254 q10 -6 20 0 t20 0 M${(o.poolX || 200) + 100} 276 q10 -6 20 0 t20 0 M${(o.poolX || 200) + 60} 290 q10 -6 20 0 t20 0"/></g>`);
};
// see-through water drawn over a swimmer's body below the waterline
const wtWater = (x0) => `<rect x="${x0 || 200}" y="240" width="${400 - (x0 || 200)}" height="60" fill="#4fc0ee" opacity=".88"/><path d="M${x0 || 200} 240 h${400 - (x0 || 200)}" stroke="#c8f0ff" stroke-width="4"/>`;
// tall lifeguard chair; top platform at y 150
const wtChair = (x) => `<g><path d="M${x - 30} 232 L${x - 18} 150 M${x + 30} 232 L${x + 18} 150 M${x - 26} 205 h52 M${x - 22} 178 h44" stroke="${SP_INK}" stroke-width="9" stroke-linecap="round"/>`
  + `<path d="M${x - 30} 232 L${x - 18} 150 M${x + 30} 232 L${x + 18} 150 M${x - 26} 205 h52 M${x - 22} 178 h44" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
  + `<rect x="${x - 28}" y="142" width="56" height="12" rx="4" fill="#ec3b2e" ${spS(2.5)}/></g>`;
const wtRing = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle r="22" fill="none" stroke="${SP_INK}" stroke-width="17"/><circle r="22" fill="none" stroke="#fff" stroke-width="11"/>`
  + `<circle r="22" fill="none" stroke="#ec3b2e" stroke-width="11" stroke-dasharray="17.3 17.3"/></g>`;
const wtBall = (x, y) => `<g transform="translate(${x} ${y})"><circle r="16" fill="#fff" ${spS(2.5)}/><path d="M0 -16 a16 16 0 0 1 16 0 L0 0 z" fill="#ff5a5a"/><path d="M-16 0 a16 16 0 0 1 8 -14 L0 0 z" fill="#4f9bff"/><path d="M0 16 a16 16 0 0 1 -14 -8 L0 0 z" fill="#ffd23f"/><circle r="16" fill="none" ${spS(2.5)}/></g>`;
// orange life jacket drawn over Alex's chest (hx, hy = head centre, s = scale)
const wtJacket = (hx, hy, s) => `<g transform="translate(${hx} ${hy}) scale(${s / 0.56})"><path d="M-25 30 h50 l4 48 h-58 z" fill="#ff7a1a" ${spS(3)}/><path d="M0 30 v48" ${spS(2.5)}/>`
  + `<path d="M-22 48 h44 M-22 64 h44" stroke="${SP_INK}" stroke-width="2.5"/><rect x="-5" y="44" width="10" height="8" fill="#ccc" ${spS(1.5)}/><rect x="-5" y="60" width="10" height="8" fill="#ccc" ${spS(1.5)}/></g>`;
const wtTag = (x, y, w, text, col, size) => `<g class="sp-pop"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="46" rx="14" fill="${col}" ${spS(3)}/><text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="${size || 26}" fill="#fff">${escapeSvg(text)}</text></g>`;
const wtNo = (x, y, r) => `<g class="sp-pop"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#d7263d" stroke-width="9"/><path d="M${x - r * 0.7} ${y - r * 0.7} L${x + r * 0.7} ${y + r * 0.7}" stroke="#d7263d" stroke-width="9" stroke-linecap="round"/></g>`;

addPics({
  // A sunny pool. Alex wants to swim!
  'water-pool': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 110, 272, 0.56, 1, { shF: -125, elF: -25, shB: -140, elB: 20, happy: true, mouth: [0.8, 1] });
    return spStage(wtPool(u) + wtBall(300, 250) + alex.svg + spSparkles([[250, 220, 0.8], [360, 222, 0.7]]));
  },
  // Stop at the edge and wait.
  'water-wait': (o) => {
    const u = 'sp' + (++spUid);
    const pose = { shF: -98, elF: -12, mouth: [0.7, 0.1], brows: 0.5, look: [1, 0] };
    const alex = spActor('alex', 100, 272, 0.56, 1, pose);
    const hand = alex.rig ? alex.at(...spHandAt(alex.rig, pose, 'F')) : [200, 180];
    return spStage(wtPool(u) + alex.svg
      + `<g class="sp-pulse" style="transform-origin:${hand[0] + 16}px ${hand[1] - 6}px">${spPalm(hand[0] + 16, hand[1] - 6, 1.1, '#fff1c9')}</g>`
      + wtTag(300, 60, 160, wtT(o, 'WAIT!', '¡ESPERA!'), '#d7263d', wtT(o, 30, 26)));
  },
  // Where is a grown-up? The lifeguard chair is empty.
  'water-where-grownup': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 110, 272, 0.56, 1, { mouth: [0.4, 0], brows: 0.8, look: [1, -0.6] });
    return spStage(wtPool(u) + wtChair(300) + alex.svg + spQuestion(176, 110) + spQuestion(300, 110));
  },
  // No grown-up yet: nobody is watching, so no swimming.
  'water-no-grownup': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 100, 272, 0.56, 1, { mouth: [0.3, -0.3], brows: 0.6, look: [1, -0.3] });
    return spStage(wtPool(u) + wtChair(300) + alex.svg + wtNo(300, 110, 46));
  },
  // "Can you watch me swim?" Alex asks Lifeguard Bruno.
  'water-watch-me': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 270, 272, 0.54, -1, { shF: -70, elF: -40, mouth: [0.6, 0.6], brows: 1, look: [1, -0.3] });
    const bear = spActor('bear', 90, 272, 0.44, 1, { mouth: [0.4, 1], brows: 1, look: [1, 0.3] });
    return spStage(wtPool(u, { poolX: 330 }) + bear.svg + alex.svg
      + spBubble(112, 14, 280, 56, wtT(o, 'Can you watch me swim?', '¿Me miras nadar?'), { size: wtT(o, 22, 26), color: '#1f5fc7', tail: 'right' }));
  },
  // Swimming while Bruno watches. Thank you!
  'water-swim-safe': (o) => {
    const u = 'sp' + (++spUid);
    const bear = spActor('bear', 90, 150, 0.36, 1, { mouth: [0.4, 1], brows: 1, look: [1, 0.5] });
    const alex = spActor('alex', 300, 292, 0.5, -1, { shF: -150, elF: -10, shB: -150, elB: -10, happy: true, mouth: [0.8, 1] });
    return spStage(wtPool(u) + wtChair(90) + bear.svg + alex.svg + wtWater() + spHeart(190, 120, 0.9) + spSparkles([[250, 150, 0.8], [360, 160, 0.8]]));
  },
  // A boat ride on the lake with Dad.
  'water-boat': (o) => {
    const u = 'sp' + (++spUid);
    const dad = spActor('dad', 250, 266, 0.42, -1, { mouth: [0.4, 1], brows: 1, look: [1, 0.3] });
    const alex = spActor('alex', 150, 266, 0.5, 1, { happy: true, mouth: [0.8, 1] });
    const hy = alex.rig ? alex.at(...alex.rig.P.head)[1] : 180;
    const dh = dad.rig ? dad.at(...dad.rig.P.head) : [250, 170];
    return spStage(spPark(u, { trees: false }) + `<rect x="0" y="210" width="400" height="90" fill="#4fa8e0"/><path d="M0 210 h400" ${spS(3)}/>`
      + dad.svg + wtJacket(dh[0], dh[1] + 10, 0.62) + alex.svg + wtJacket(150, hy, 0.5)
      + `<path d="M60 236 h280 q-20 50 -60 50 h-160 q-40 0 -60 -50 z" fill="#c9773b" ${spS(4)}/><path d="M76 252 h248" stroke="#a65d28" stroke-width="4"/>`
      + `<g class="sp-float" fill="none" stroke="#c8f0ff" stroke-width="3" stroke-linecap="round"><path d="M20 290 q10 -6 20 0 t20 0 M340 284 q10 -6 20 0 t20 0"/></g>`);
  },
  // Life jacket first! Snap, click.
  'water-jacket': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 170, 276, 0.62, 1, { shF: 0, elF: -120, shB: 0, elB: -120, happy: true, mouth: [0.7, 1] });
    const hd = alex.rig ? alex.at(...alex.rig.P.head) : [170, 160];
    return spStage(wtPool(u, { poolX: 300 }) + alex.svg + wtJacket(hd[0], hd[1], 0.62)
      + `<g class="sp-pop"><text x="250" y="200" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="30" fill="#ff7a1a" stroke="${SP_INK}" stroke-width="1.5">${wtT(o, 'CLICK!', '¡CLIC!')}</text></g>`
      + spSparkles([[90, 150, 0.8], [260, 140, 0.8]]));
  },
  // Wet floor, slippery! Don't run.
  'water-wet-floor': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 110, 272, 0.56, 1, { mouth: [0.5, -0.2], brows: 0.6, look: [1, 0.6] });
    return spStage(wtPool(u, { poolX: 320 }) + `<g fill="#9fdcff" opacity=".9"><ellipse cx="220" cy="262" rx="44" ry="10"/><ellipse cx="160" cy="288" rx="30" ry="7"/></g>`
      + `<g transform="translate(250 230)"><path d="M-26 0 L0 -84 L26 0 z" fill="#ffd23f" ${spS(3.5)}/><path d="M-8 -26 q8 -14 8 -24 M2 -28 l12 0" ${spS(3)}/><circle cx="0" cy="-58" r="6" fill="${SP_INK}"/><path d="M-6 -48 l-4 18 M6 -48 l8 14" ${spS(3)}/></g>`
      + alex.svg + `<g transform="translate(160 110)">${MC_EMOTE['!']}</g>`);
  },
  // Walking feet by the pool.
  'water-walk': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 160, 274, 0.56, 1, { hipF: -20, kneeF: 20, hipB: 15, kneeB: 20, shF: 15, shB: -15, mouth: [0.5, 1], brows: 1, look: [1, 0.2] });
    const step = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="11" fill="#d8c39c" transform="rotate(90 ${x} ${y})"/>`;
    return spStage(wtPool(u, { poolX: 300 }) + step(40, 282) + step(76, 290) + step(108, 282) + alex.svg
      + wtTag(200, 50, 200, wtT(o, 'WALK', 'DESPACIO'), '#3fc46f', 28));
  },
  // A friend in the water needs help.
  'water-friend-help': (o) => {
    const u = 'sp' + (++spUid);
    const nutty = spActor('nutty', 300, 272, 0.95, -1, { shF: -30, elF: -40, mouth: [0.8, -0.4], brows: 0, look: [0, -0.5] });
    const alex = spActor('alex', 90, 272, 0.54, 1, { mouth: [0.8, -0.2], brows: 0.2, look: [1, 0.2] });
    return spStage(wtPool(u) + alex.svg + nutty.svg + wtWater()
      + `<g class="sp-wiggle" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M250 236 l-12 -12 M350 236 l12 -12 M262 226 l-6 -16 M338 226 l6 -16"/></g>`
      + `<g transform="translate(150 110)">${MC_EMOTE['!']}</g>`
      + spBubble(214, 20, 150, 52, wtT(o, 'Help!', '¡Ayuda!'), { size: 30, color: '#d7263d', tail: 'right' }));
  },
  // Alex shouts for a grown-up: "Help! Come quick!"
  'water-shout': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 230, 272, 0.56, -1, { shF: -120, elF: -40, mouth: [1, 0.2], brows: 0.3, look: [1, -0.3] });
    const hd = alex.rig ? alex.at(...alex.rig.P.head) : [230, 170];
    return spStage(wtPool(u, { poolX: 290 }) + alex.svg
      + `<g transform="translate(${hd[0] - 44} ${hd[1] + 10}) scale(-1 1)"><g class="sp-pulse" fill="none" stroke="#d7263d" stroke-width="5" stroke-linecap="round"><path d="M0 -14 q10 14 0 28"/><path d="M14 -24 q16 24 0 48"/><path d="M28 -34 q22 34 0 68"/></g></g>`
      + spBubble(10, 14, 250, 56, wtT(o, 'Help! Come quick!', '¡Vengan rápido!'), { size: wtT(o, 26, 26), color: '#d7263d', tail: 'right' }));
  },
  // Don't jump in! Stay on the deck.
  'water-dont-jump': (o) => {
    const u = 'sp' + (++spUid);
    const alex = spActor('alex', 110, 272, 0.56, 1, { mouth: [0.6, 0.2], brows: 0.6, look: [1, 0.2] });
    return spStage(wtPool(u) + alex.svg
      + `<path d="M170 170 q60 -70 120 40" fill="none" stroke="${SP_INK}" stroke-width="11" stroke-linecap="round" stroke-dasharray="2 18"/>`
      + `<path d="M170 170 q60 -70 120 40" fill="none" stroke="#ffd23f" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 18"/>`
      + wtNo(240, 140, 44));
  },
  // Lifeguard Bruno comes quick with a float.
  'water-lifeguard': (o) => {
    const u = 'sp' + (++spUid);
    const bear = spActor('bear', 180, 274, 0.44, 1, { hipF: -40, kneeF: 40, hipB: 30, kneeB: 40, shF: -80, elF: -10, mouth: [0.5, 0.6], brows: 1, look: [1, 0.3] });
    const hand = bear.rig ? bear.at(...spHandAt(bear.rig, { hipF: -40, kneeF: 40, hipB: 30, kneeB: 40, shF: -80, elF: -10 }, 'F')) : [240, 200];
    const nutty = spActor('nutty', 330, 274, 0.85, -1, { shF: -30, elF: -40, mouth: [0.5, 0.4], brows: 0.6, look: [1, -0.2] });
    const alex = spActor('alex', 60, 272, 0.46, 1, { shF: -100, elF: -10, mouth: [0.6, 0.6], brows: 1, look: [1, 0] });
    return spStage(wtPool(u, { poolX: 260 }) + alex.svg + `<g class="sp-dash">${bear.svg}</g>` + wtRing(hand[0] + 10, hand[1], 0.9) + nutty.svg + wtWater(260));
  },
});
