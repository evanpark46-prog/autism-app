/* ==========================================================================
   Safety Superheroes — kid superheroes (one per lesson)
   Real kids in superhero costumes, drawn in a softer, more lifelike style
   than the old flat animal mascots: natural proportions, shaded skin, real
   eye shapes, hair with strands and shine, thin tinted outlines instead of
   thick black ink. Each kid has their own skin tone, hair, eyes and face;
   the costume (suit + cape + mask) is in the lesson's theme color with the
   hero's emblem on the chest. Pure inline SVG.
   Reuses ahDefs / ahBadgeSvg / ahTiming from js/animal-heroes.js (load
   this file after it). kidHeroSvg() has the same signature as
   animalHeroSvg(), which hands off to it for every lesson listed here.
   ========================================================================== */

// skin: 1 (lightest) .. 6 (deepest) · hair: style · hairColor · eyes: iris
// color · mask: 'domino' (default) / 'goggles' / 'none' · extras: freckles,
// glasses, headphones, hearingAid, dimples
const KID_HEROES = {
  'stranger-safety':       { skin: 3, hair: 'curly',    hairColor: 'black',      eyes: '#5a3a22', extras: ['dimples'] },
  'street-safety':         { skin: 1, hair: 'short',    hairColor: 'blonde',     eyes: '#4f7fb5', extras: ['freckles'] },
  'lost-safety':           { skin: 5, hair: 'puffs',    hairColor: 'black',      eyes: '#3d2516', extras: ['dimples'] },
  'emergency-safety':      { skin: 2, hair: 'ponytail', hairColor: 'brown',      eyes: '#6a7d3a' },
  'fire-safety':           { skin: 4, hair: 'buzz',     hairColor: 'black',      eyes: '#4a2c18' },
  'earthquake-safety':     { skin: 2, hair: 'bob',      hairColor: 'black',      eyes: '#3d2516' },
  'rainyweather-safety':   { skin: 6, hair: 'braids',   hairColor: 'black',      eyes: '#3a2414' },
  'selfadvocacy-safety':   { skin: 3, hair: 'wavy',     hairColor: 'darkbrown',  eyes: '#5a3a22' },
  'body-boundaries-safety':{ skin: 1, hair: 'long',     hairColor: 'lightbrown', eyes: '#5b8a5a' },
  'secrets-safety':        { skin: 4, hair: 'curly',    hairColor: 'darkbrown',  eyes: '#4a2c18', extras: ['freckles'] },
  'reporting-safety':      { skin: 2, hair: 'short',    hairColor: 'black',      eyes: '#3d2516', extras: ['glasses'] },
  'awareness-safety':      { skin: 5, hair: 'short',    hairColor: 'black',      eyes: '#3d2516' },
  'plan-safety':           { skin: 3, hair: 'ponytail', hairColor: 'black',      eyes: '#4a2c18', extras: ['dimples'] },
  'privacy-safety':        { skin: 2, hair: 'hijab',    hairColor: 'darkbrown',  eyes: '#5a3a22', scarf: '#8a6fd1' },
  'bullying-safety':       { skin: 6, hair: 'buzz',     hairColor: 'black',      eyes: '#3a2414', extras: ['dimples'] },
  'online-safety':         { skin: 1, hair: 'short',    hairColor: 'brown',      eyes: '#4f7fb5', extras: ['glasses'] },
  'cyberbullying-safety':  { skin: 4, hair: 'long',     hairColor: 'black',      eyes: '#3d2516' },
  'citizenship-safety':    { skin: 3, hair: 'puffs',    hairColor: 'darkbrown',  eyes: '#4a2c18' },
  'rights-safety':         { skin: 5, hair: 'braids',   hairColor: 'darkbrown',  eyes: '#3d2516' },
  'water-safety':          { skin: 2, hair: 'wavy',     hairColor: 'auburn',     eyes: '#4f7fb5', extras: ['freckles', 'lifevest'] },
  'home-safety':           { skin: 1, hair: 'bob',      hairColor: 'red',        eyes: '#5b8a5a', extras: ['freckles'] },
  'bike-safety':           { skin: 3, hair: 'short',    hairColor: 'darkbrown',  eyes: '#5a3a22', extras: ['bikehelmet'] },
  'peer-pressure-safety':  { skin: 6, hair: 'curly',    hairColor: 'black',      eyes: '#3a2414' },
  'elopement-safety':      { skin: 2, hair: 'short',    hairColor: 'lightbrown', eyes: '#6a7d3a', extras: ['headphones'] },
  'safehelper-safety':     { skin: 4, hair: 'ponytail', hairColor: 'darkbrown',  eyes: '#4a2c18' },
  'medical-safety':        { skin: 5, hair: 'bob',      hairColor: 'black',      eyes: '#3d2516', extras: ['glasses'] },
  'selfregulation-safety': { skin: 3, hair: 'wavy',     hairColor: 'black',      eyes: '#4a2c18', extras: ['headphones'] },
  'firstaid-safety':       { skin: 1, hair: 'ponytail', hairColor: 'blonde',     eyes: '#4f7fb5' },
  'seizure-safety':        { skin: 4, hair: 'short',    hairColor: 'black',      eyes: '#3d2516', extras: ['hearingAid'] },
  'money-safety':          { skin: 2, hair: 'buzz',     hairColor: 'brown',      eyes: '#5a3a22', extras: ['freckles'] },
  'dating-safety':         { skin: 5, hair: 'long',     hairColor: 'darkbrown',  eyes: '#3d2516' },
};

const KH_SKIN = ['#f7d9c0', '#efc29f', '#dba578', '#bf8556', '#93603b', '#62402a'];
const KH_HAIR = { black: '#1d1816', darkbrown: '#3a2417', brown: '#6a4227', auburn: '#86381c', blonde: '#d8ae5e', red: '#b24e26', lightbrown: '#94653b' };

// ---- color helpers ---------------------------------------------------------
function khHex(c){ const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function khMix(a, b, t){ const x = khHex(a), y = khHex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
const khDark = (c, t) => khMix(c, '#1a0c06', t);
const khLight = (c, t) => khMix(c, '#ffffff', t);

function khPalette(k){
  const skin = KH_SKIN[(k.skin || 3) - 1];
  const deep = (k.skin || 3) >= 5;
  const hair = KH_HAIR[k.hairColor] || k.hairColor || KH_HAIR.darkbrown;
  return {
    skin, skinLight: khLight(skin, deep ? 0.16 : 0.22), skinShade: khDark(skin, 0.2), skinLine: khDark(skin, deep ? 0.42 : 0.38),
    blush: deep ? '#c4543f' : '#f0857a', lip: khMix(khDark(skin, 0.25), '#c0505a', deep ? 0.25 : 0.45),
    hair, hairLight: khLight(hair, k.hairColor === 'black' ? 0.28 : 0.3), hairDark: khDark(hair, 0.35),
    brow: khDark(hair, 0.15), iris: k.eyes || '#5a3a22',
  };
}

// ---- defs: skin, hair and fabric shading -------------------------------------
function khDefs(uid, p, accent){
  return `<defs>`
    // face: lit from the upper left, rounder toward the edges
    + `<radialGradient id="${uid}sk" cx="42%" cy="36%" r="70%"><stop offset="0" stop-color="${p.skinLight}"/><stop offset=".55" stop-color="${p.skin}"/><stop offset="1" stop-color="${p.skinShade}"/></radialGradient>`
    + `<linearGradient id="${uid}nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${khDark(p.skin, 0.32)}"/><stop offset=".55" stop-color="${p.skinShade}"/><stop offset="1" stop-color="${p.skin}"/></linearGradient>`
    + `<radialGradient id="${uid}bl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${p.blush}" stop-opacity=".42"/><stop offset="1" stop-color="${p.blush}" stop-opacity="0"/></radialGradient>`
    + `<linearGradient id="${uid}hr" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="${p.hairLight}"/><stop offset=".45" stop-color="${p.hair}"/><stop offset="1" stop-color="${p.hairDark}"/></linearGradient>`
    + `<radialGradient id="${uid}ir" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="${khLight(p.iris, 0.35)}"/><stop offset=".7" stop-color="${p.iris}"/><stop offset="1" stop-color="${khDark(p.iris, 0.45)}"/></radialGradient>`
    // fabric: soft light on the left shoulder, shadow on the right
    + `<linearGradient id="${uid}fb" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>`
    + `<linearGradient id="${uid}fv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>`
    + (accent ? `<radialGradient id="${uid}bd" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` : '')
    + `</defs>`;
}

// ---- the face ------------------------------------------------------------------
const KH_FACE_D = 'M50 17.5 C60.6 17.5 67 25 67 35.2 C67 41.4 66.1 46.4 63.8 50.6 C60.8 56 56 59 50 59 C44 59 39.2 56 36.2 50.6 C33.9 46.4 33 41.4 33 35.2 C33 25 39.4 17.5 50 17.5 Z';

function khEar(x, flip, p, uid){
  const s = flip ? -1 : 1;
  return `<path d="M${x} 35.2 C${x - 3.4 * s} 34 ${x - 4.4 * s} 37.6 ${x - 3.9 * s} 40.6 C${x - 3.5 * s} 43.6 ${x - 1.8 * s} 45.4 ${x + 0.4 * s} 45" fill="${p.skin}" stroke="${p.skinLine}" stroke-width=".6"/>`
    + `<path d="M${x - 0.6 * s} 37.4 C${x - 2.4 * s} 37.2 ${x - 2.8 * s} 39.6 ${x - 2.2 * s} 41.4 C${x - 1.8 * s} 42.6 ${x - 1 * s} 43 ${x - 0.3 * s} 42.6" stroke="${p.skinShade}" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
}

// Almond eye: white, shaded iris, pupil, catchlights, a soft upper lid line,
// and a skin-colored lid (CSS .ah-lid) that closes for a blink.
function khEye(cx, cy, p, uid, flip){
  const s = flip ? -1 : 1, w = 3.55;
  const shape = `M${cx - w} ${cy + 0.2} C${cx - w * 0.55} ${cy - 2.05} ${cx + w * 0.55} ${cy - 2.15} ${cx + w} ${cy - 0.1} C${cx + w * 0.5} ${cy + 1.55} ${cx - w * 0.5} ${cy + 1.6} ${cx - w} ${cy + 0.2} Z`;
  const clip = `${uid}e${flip ? 'r' : 'l'}`;
  return `<g class="ah-eye"><clipPath id="${clip}"><path d="${shape}"/></clipPath>`
    + `<path d="${shape}" fill="#fbf7f2"/>`
    + `<g clip-path="url(#${clip})"><g class="ah-look">`
    + `<circle cx="${cx + 0.15 * s}" cy="${cy - 0.1}" r="1.85" fill="url(#${uid}ir)"/>`
    + `<circle cx="${cx + 0.15 * s}" cy="${cy - 0.1}" r="1.85" fill="none" stroke="${khDark(p.iris, 0.5)}" stroke-width=".3"/>`
    + `<circle cx="${cx + 0.15 * s}" cy="${cy - 0.1}" r=".85" fill="#120c09"/>`
    + `<circle cx="${cx + 0.75}" cy="${cy - 0.85}" r=".55" fill="#fff"/>`
    + `<circle cx="${cx - 0.45}" cy="${cy + 0.55}" r=".25" fill="#fff" opacity=".8"/>`
    + `</g><path d="M${cx - w} ${cy - 2.6} H${cx + w} V${cy - 0.5} C${cx + w * 0.4} ${cy - 1.3} ${cx - w * 0.4} ${cy - 1.3} ${cx - w} ${cy - 0.3} Z" fill="#000" opacity=".1"/></g>`
    // upper lid line + a few lashes on the outer corner
    + `<path d="M${cx - w - 0.2} ${cy + 0.25} C${cx - w * 0.55} ${cy - 2.2} ${cx + w * 0.55} ${cy - 2.3} ${cx + w + 0.25} ${cy - 0.15}" stroke="#2a1a12" stroke-width=".75" fill="none" stroke-linecap="round"/>`
    + `<path d="M${cx + w * s * 0.92} ${cy - 0.5 - (s > 0 ? 0.1 : 0)} l${0.7 * s} -0.6 M${cx + w * s * 0.7} ${cy - 1.2} l${0.5 * s} -0.75" stroke="#2a1a12" stroke-width=".45" stroke-linecap="round"/>`
    + `<path d="M${cx - w * 0.75} ${cy + 1.35} C${cx - w * 0.3} ${cy + 1.85} ${cx + w * 0.3} ${cy + 1.85} ${cx + w * 0.75} ${cy + 1.2}" stroke="${p.skinShade}" stroke-width=".4" fill="none" stroke-linecap="round" opacity=".8"/>`
    + `<g class="ah-lid"><path d="M${cx - w - 0.3} ${cy + 0.3} C${cx - w * 0.55} ${cy - 2.4} ${cx + w * 0.55} ${cy - 2.5} ${cx + w + 0.3} ${cy - 0.1} C${cx + w * 0.5} ${cy + 1.7} ${cx - w * 0.5} ${cy + 1.75} ${cx - w - 0.3} ${cy + 0.3} Z" fill="${p.skin}"/><path d="M${cx - w * 0.9} ${cy + 0.9} C${cx - w * 0.3} ${cy + 1.8} ${cx + w * 0.3} ${cy + 1.8} ${cx + w * 0.9} ${cy + 0.8}" stroke="#2a1a12" stroke-width=".7" fill="none" stroke-linecap="round"/></g>`
    + `</g>`;
}

function khBrows(p){
  const b = (x0, flip) => {
    const s = flip ? -1 : 1, x = x0;
    return `<path d="M${x - 3.6 * s} 32.6 C${x - 2 * s} 30.9 ${x + 1.2 * s} 30.5 ${x + 3.4 * s} 31.3 C${x + 1.2 * s} 31.4 ${x - 1.6 * s} 31.9 ${x - 3.6 * s} 33.3 Z" fill="${p.brow}" stroke="${p.brow}" stroke-width=".45" stroke-linejoin="round"/>`;
  };
  return b(43.4, false) + b(56.6, true);
}

function khNose(p){
  return `<path d="M51.3 38.5 C51.8 41.2 52.6 43.3 53 44.8 C53.2 45.9 52.6 46.6 51.6 46.7" stroke="${p.skinShade}" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".55"/>`
    + `<path d="M47.5 45.6 C47 46.6 47.8 47.4 48.8 47.2 M52.5 45.6 C53 46.6 52.2 47.4 51.2 47.2" stroke="${p.skinLine}" stroke-width=".55" fill="none" stroke-linecap="round"/>`
    + `<path d="M48.9 47.15 C49.6 47.55 50.4 47.55 51.1 47.15" stroke="${p.skinLine}" stroke-width=".45" fill="none" stroke-linecap="round" opacity=".6"/>`
    + `<ellipse cx="49.6" cy="45.3" rx="1.3" ry=".8" fill="#fff" opacity=".28"/>`;
}

// Friendly open smile: soft lips, a row of top teeth, a little tongue.
function khMouth(p, dimples){
  return `<path d="M45.4 50.6 C47.3 51.5 52.7 51.5 54.6 50.6 C53.9 53.9 52.2 55.2 50 55.2 C47.8 55.2 46.1 53.9 45.4 50.6 Z" fill="#5b2224"/>`
    + `<path d="M46.2 51.1 C48 51.7 52 51.7 53.8 51.1 L53.5 52.1 C51.8 52.6 48.2 52.6 46.5 52.1 Z" fill="#fbf6ef"/>`
    + `<path d="M47.6 54.1 C48.6 53.3 51.4 53.3 52.4 54.1 C51.7 54.9 50.9 55.15 50 55.15 C49.1 55.15 48.3 54.9 47.6 54.1 Z" fill="#d96a6e"/>`
    + `<path d="M45.4 50.6 C47.3 51.5 52.7 51.5 54.6 50.6 C53.9 53.9 52.2 55.2 50 55.2 C47.8 55.2 46.1 53.9 45.4 50.6 Z" fill="none" stroke="${p.lip}" stroke-width=".7" stroke-linejoin="round"/>`
    + `<path d="M47.4 55.9 C48.8 56.6 51.2 56.6 52.6 55.9" stroke="${p.skinShade}" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".6"/>`
    + `<path d="M44.8 50.1 C44.6 50.7 44.9 51.2 45.3 51.4 M55.2 50.1 C55.4 50.7 55.1 51.2 54.7 51.4" stroke="${p.skinLine}" stroke-width=".5" fill="none" stroke-linecap="round" opacity=".7"/>`
    + (dimples ? `<path d="M43.9 51.6 C43.7 52.4 43.9 53 44.3 53.4 M56.1 51.6 C56.3 52.4 56.1 53 55.7 53.4" stroke="${p.skinShade}" stroke-width=".55" fill="none" stroke-linecap="round" opacity=".8"/>` : '');
}

// Hero domino mask in the lesson color: fabric shading, a stitched edge,
// eye holes a little larger than the eyes.
function khMask(k, accent, uid){
  if (k.mask !== 'domino') return '';
  const hole = (cx, flip) => {
    const s = flip ? -1 : 1, w = 4.7;
    return `M${cx - w * s} ${39.2} C${cx - w * 0.5 * s} ${35.4} ${cx + w * 0.6 * s} ${35.3} ${cx + w * s} ${38.6} C${cx + w * 0.55 * s} ${41.9} ${cx - w * 0.55 * s} ${42.1} ${cx - w * s} ${39.2} Z`;
  };
  const outer = 'M50 37.6 C47 35.2 41.5 34.1 36.8 35 C35 35.4 33.6 36.2 32.6 37.2 L31.3 35.8 C31.4 38.6 32.4 41.4 34.3 43.1 C37 45.4 42.6 45.6 46.6 43.4 C48.2 42.5 49.2 41.8 50 41.8 C50.8 41.8 51.8 42.5 53.4 43.4 C57.4 45.6 63 45.4 65.7 43.1 C67.6 41.4 68.6 38.6 68.7 35.8 L67.4 37.2 C66.4 36.2 65 35.4 63.2 35 C58.5 34.1 53 35.2 50 37.6 Z';
  const d = outer + ' ' + hole(43.4, false) + ' ' + hole(56.6, true);
  return `<path d="${d}" fill-rule="evenodd" style="fill:${accent}" stroke="rgba(0,0,0,.45)" stroke-width=".55" stroke-linejoin="round"/>`
    + `<path d="${d}" fill-rule="evenodd" fill="url(#${uid}fv)"/>`
    + `<path d="M34.6 37.4 C38 35.9 43 35.6 46.8 37.2" stroke="#fff" stroke-opacity=".5" stroke-width=".8" fill="none" stroke-linecap="round"/>`
    + `<path d="M35.4 42.6 C38.4 44.4 43 44.6 46.2 42.8 M64.6 42.6 C61.6 44.4 57 44.6 53.8 42.8" stroke="#000" stroke-opacity=".22" stroke-width=".7" fill="none" stroke-dasharray="1 .8" stroke-linecap="round"/>`;
}

// ---- hair ------------------------------------------------------------------------
// Each style is a silhouette (back mass behind the head, front mass over the
// forehead) filled with a shaded gradient, then textured: coils for curly
// hair, flowing strands for straight hair. Texture is seeded per hero so it
// never changes between renders.
function khRng(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const khF = (n) => +n.toFixed(2);

// A scalloped "cloud" outline along an ellipse from angle a0 to a1 (degrees,
// 90 = straight up), n bumps. Returns path commands without the leading M.
function khCloudPts(cx, cy, rx, ry, a0, a1, n){
  const pts = [];
  for (let i = 0; i <= n; i++){ const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; pts.push([cx + rx * Math.cos(a), cy - ry * Math.sin(a)]); }
  return pts;
}
function khScallops(pts, bulge){
  let d = '';
  for (let i = 1; i < pts.length; i++){
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const r = Math.hypot(x1 - x0, y1 - y0) * (bulge || 0.62);
    d += ` A${khF(r)} ${khF(r)} 0 0 1 ${khF(x1)} ${khF(y1)}`;
  }
  return d;
}
// Coils: small open loops at random angles, light and dark, clipped to the hair.
function khCoils(rand, box, n, p, size){
  let s = '';
  for (let i = 0; i < n; i++){
    const x = box[0] + rand() * (box[2] - box[0]), y = box[1] + rand() * (box[3] - box[1]);
    const r = (size || 1.5) * (0.7 + rand() * 0.6), a = rand() * 360, light = rand() < 0.45;
    s += `<path d="M${khF(x - r)} ${khF(y)} A${khF(r)} ${khF(r)} 0 1 1 ${khF(x + r * 0.2)} ${khF(y + r * 0.95)}" transform="rotate(${khF(a)} ${khF(x)} ${khF(y)})" stroke="${light ? p.hairLight : p.hairDark}" stroke-width="${light ? 0.5 : 0.6}" stroke-opacity="${light ? 0.5 : 0.6}" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
// Strands: long soft curves from a part point outward/downward.
function khStrands(rand, from, ends, p){
  return ends.map(([x, y, cx, cy], i) => {
    const light = i % 3 === 0;
    return `<path d="M${khF(from[0] + (rand() - 0.5) * 3)} ${khF(from[1] + rand() * 1.5)} Q${khF(cx)} ${khF(cy)} ${khF(x)} ${khF(y)}" stroke="${light ? p.hairLight : p.hairDark}" stroke-width="${light ? 0.5 : 0.6}" stroke-opacity="${light ? 0.65 : 0.55}" fill="none" stroke-linecap="round"/>`;
  }).join('');
}
function khHairMass(d, uid, id, texture){
  return `<clipPath id="${uid}${id}"><path d="${d}"/></clipPath>`
    + `<path d="${d}" fill="url(#${uid}hr)" stroke="rgba(0,0,0,.35)" stroke-width=".5" stroke-linejoin="round"/>`
    + `<g clip-path="url(#${uid}${id})">${texture}</g>`;
}
// A soft sheen band (light from the upper left).
const khSheen = (d, p) => `<path d="${d}" stroke="${p.hairLight}" stroke-width="2.2" stroke-opacity=".35" fill="none" stroke-linecap="round"/>`;

const KH_HAIRSTYLES = {
  // a rounded cloud of tight curls framing the face
  curly: {
    back: (p, uid, rand) => {
      const pts = khCloudPts(50, 33, 21.5, 20.5, 205, -25, 15);
      const d = `M${khF(pts[0][0])} ${khF(pts[0][1])}` + khScallops(pts, 0.62) + ' L60 50 L40 50 Z';
      return khHairMass(d, uid, 'hb', khCoils(rand, [27, 11, 73, 46], 170, p, 1.3))
        + khSheen('M35 20 C39 15.5 45 13.5 51 13.5', p);
    },
    front: (p, uid, rand) => {
      // curls along the hairline: scalloped on top AND along the forehead edge
      const top = khCloudPts(50, 31, 17.8, 12, 175, 5, 9);
      const low = khCloudPts(50, 31.5, 16.2, 6.4, 8, 172, 8);
      const d = `M${khF(top[0][0])} ${khF(top[0][1])}` + khScallops(top, 0.6) + ` L${khF(low[0][0])} ${khF(low[0][1])}` + khScallops(low, 0.55) + ' Z';
      return khHairMass(d, uid, 'hf', khCoils(rand, [31, 18, 69, 30], 70, p, 1.15));
    },
    shadow: 'M33 30.5 C40 26.5 60 26.5 67 30.5 L67 33.6 C60 30.2 40 30.2 33 33.6 Z',
  },
  // short straight hair with a side part and a swept fringe
  short: {
    back: (p, uid, rand) => {
      const d = 'M32.4 38.5 C30.6 26 37.5 15.2 50 15.2 C62.5 15.2 69.4 26 67.6 38.5 C66.6 33.5 65.6 30.4 64.6 28.6 L35.4 28.6 C34.4 30.4 33.4 33.5 32.4 38.5 Z';
      return khHairMass(d, uid, 'hb', khStrands(rand, [44, 15.5], [[33, 36, 34, 22], [35, 30, 37, 20], [62, 22, 56, 15], [67, 36, 66, 22], [65, 30, 62, 19]], p));
    },
    front: (p, uid, rand) => {
      const d = 'M33.6 32.6 C33 24.6 39.4 17.6 48 17 C56.4 16.4 64.6 20.4 66.6 30.6 C64.4 27.2 61 25.4 57 24.8 C52 24.2 47 25.4 43.6 27.6 C40.6 29.6 37.6 31 33.6 32.6 Z';
      const ends = [[34.5, 31.5, 36, 23], [37.5, 30.2, 39, 22], [41, 28.8, 42, 21], [45, 27, 46, 20], [50, 25.4, 52, 20], [56, 24.8, 58, 20.5], [61, 25.6, 62, 21.5], [65.4, 28.6, 64.5, 23]];
      return khHairMass(d, uid, 'hf', khStrands(rand, [44.5, 17.2], ends, p))
        + khSheen('M38 22.6 C41.5 19.6 46 18.6 50.5 18.8', p);
    },
    shadow: 'M33.6 32.6 C37.6 31 40.6 29.6 43.6 27.6 C47 25.4 52 24.2 57 24.8 C61 25.4 64.4 27.2 66.6 30.6 L66.6 33 C64 30 60.6 28.4 56.6 27.9 C51.6 27.4 47 28.6 44 30.4 C40.8 32.4 37.6 33.8 33.6 35.2 Z',
  },
  // hair pulled back into a ponytail, smooth hairline
  ponytail: {
    back: (p, uid, rand) => {
      const tail = 'M62.6 21.5 C69 20.5 74.6 25 75.2 32.5 C75.8 40 73.8 47.5 71.2 53.5 C70.2 56 68.4 57.6 67.2 56.8 C68.6 50 68.8 43 67.4 36.4 C66.8 33 65.4 29.6 63.4 27.2 Z';
      const cap = 'M32.4 37.6 C30.8 25.6 38.4 15.6 50 15.6 C61.6 15.6 69.2 25.6 67.6 37.6 C66.8 33 65.8 30.4 64.6 28.6 L35.4 28.6 C34.2 30.4 33.2 33 32.4 37.6 Z';
      return khHairMass(tail, uid, 'ht', khStrands(rand, [64, 22], [[70, 54, 75, 36], [72.5, 50, 76, 32], [68.5, 55, 71, 38], [74, 40, 74, 28]], p))
        + khSheen('M67 23.4 C71.5 25 73.4 29.4 73.4 34', p)
        + khHairMass(cap, uid, 'hb', '')
        + `<path d="M61.6 22.6 C63.6 21 66 21.4 66.8 23.6 C66 25.8 63.4 26.6 61.8 25.2 Z" fill="${'#ffd23f'}" stroke="rgba(0,0,0,.4)" stroke-width=".5"/>`;
    },
    front: (p, uid, rand) => {
      const d = 'M33.4 33.2 C33 23.6 40 17 50 16.9 C60 17 67 23.6 66.6 33.2 C64.6 27.6 58.4 24.2 50.6 24.2 C42.4 24.2 35.6 27.6 33.4 33.2 Z';
      const ends = [[34, 32, 37, 22], [37.6, 28.8, 40, 21], [42, 26.4, 43.5, 20], [47, 24.8, 47.5, 19.6], [53, 24.6, 55, 19.8], [58.6, 25.8, 61, 20.6], [63.4, 28.4, 64.4, 22.4], [66.2, 31.6, 66.4, 24]];
      return khHairMass(d, uid, 'hf', khStrands(rand, [46, 17.2], ends, p)) + khSheen('M37.6 23.4 C41 19.8 45.6 18.6 50 18.7', p);
    },
    shadow: 'M33.4 33.2 C35.6 27.6 42.4 24.2 50.6 24.2 C58.4 24.2 64.6 27.6 66.6 33.2 L66.6 35.4 C64.4 30.4 58.4 27 50.6 27 C42.4 27 35.6 30.4 33.4 35.4 Z',
  },
  // two round afro puffs and a neat hairline
  puffs: {
    back: (p, uid, rand) => {
      const puff = (cx, cy) => { const pts = khCloudPts(cx, cy, 7.6, 7.2, 0, 360, 16); return `M${khF(pts[0][0])} ${khF(pts[0][1])}` + khScallops(pts, 0.55) + ' Z'; };
      const cap = 'M32.6 37.2 C31 25 38.6 15.8 50 15.8 C61.4 15.8 69 25 67.4 37.2 C66.6 32.8 65.6 30.2 64.4 28.4 L35.6 28.4 C34.4 30.2 33.4 32.8 32.6 37.2 Z';
      return khHairMass(puff(34.6, 20.4), uid, 'pl', khCoils(rand, [26, 12, 43, 28], 60, p, 1.05))
        + khHairMass(puff(65.4, 20.4), uid, 'pr', khCoils(rand, [57, 12, 74, 28], 60, p, 1.05))
        + khHairMass(cap, uid, 'hb', khCoils(rand, [31, 15, 69, 37], 40, p, 0.9))
        + `<path d="M39.4 25 C40.6 23.4 42 22.8 43.4 23.4 M60.6 25 C59.4 23.4 58 22.8 56.6 23.4" stroke="#ffd23f" stroke-width="1.8" stroke-linecap="round" fill="none"/>`;
    },
    front: (p, uid, rand) => {
      const d = 'M33.4 33 C33 23.8 40 17.2 50 17.1 C60 17.2 67 23.8 66.6 33 C64.6 27.8 58.4 24.6 50 24.6 C41.6 24.6 35.4 27.8 33.4 33 Z';
      return khHairMass(d, uid, 'hf', khCoils(rand, [33, 17, 67, 33], 50, p, 0.85))
        + `<path d="M50 17.4 L50 24.4" stroke="${p.hairDark}" stroke-width=".7" opacity=".8"/>`;
    },
    shadow: 'M33.4 33 C35.4 27.8 41.6 24.6 50 24.6 C58.4 24.6 64.6 27.8 66.6 33 L66.6 35.4 C64.4 30.6 58.4 27.4 50 27.4 C41.6 27.4 35.6 30.6 33.4 35.4 Z',
  },
  // chin-length bob with soft bangs
  bob: {
    back: (p, uid, rand) => {
      const d = 'M29.4 52.4 C27 38 29.6 14.2 50 14.2 C70.4 14.2 73 38 70.6 52.4 C69 55.4 65.6 56 63.4 54.4 L62.6 32 L37.4 32 L36.6 54.4 C34.4 56 31 55.4 29.4 52.4 Z';
      return khHairMass(d, uid, 'hb', khStrands(rand, [50, 15], [[30, 52, 26, 28], [32.6, 54, 29, 32], [35, 55, 32, 34], [70, 52, 74, 28], [67.4, 54, 71, 32], [65, 55, 68, 34]], p))
        + khSheen('M33 26 C35.6 19.6 41 16.4 47 15.8', p);
    },
    front: (p, uid, rand) => {
      const bangs = 'M33.2 34.4 C32.6 23.2 39.4 16.6 50 16.6 C60.6 16.6 67.4 23.2 66.8 34.4 C64.6 31.8 62.2 30.6 59.6 31.2 C57.2 29.6 54.4 29.4 52 30.6 C49.4 29.2 46.4 29.4 44 31 C41.2 30 38.6 30.6 36.6 32.2 C35.4 32.4 34.2 33.2 33.2 34.4 Z';
      const sideL = 'M33.6 30 C31.6 37 31.8 45.6 34.4 53.2 C35.8 52 36.4 47 36.4 40.4 C36.4 36 35.6 32.4 33.6 30 Z';
      const sideR = 'M66.4 30 C68.4 37 68.2 45.6 65.6 53.2 C64.2 52 63.6 47 63.6 40.4 C63.6 36 64.4 32.4 66.4 30 Z';
      const ends = [[35, 33, 37, 22], [38.6, 31.2, 40, 21], [43, 30.4, 44, 20], [47.6, 29.8, 48, 19.6], [52.2, 30.2, 53, 19.6], [56.6, 30, 58, 20.2], [61, 30.8, 62, 21.4], [65.6, 33, 65.4, 23]];
      return khHairMass(sideL, uid, 'sl', khStrands(rand, [34, 30], [[34.6, 52, 32, 40], [35.6, 50, 34.6, 40]], p))
        + khHairMass(sideR, uid, 'sr', khStrands(rand, [66, 30], [[65.4, 52, 68, 40], [64.4, 50, 65.4, 40]], p))
        + khHairMass(bangs, uid, 'hf', khStrands(rand, [50, 16.8], ends, p)) + khSheen('M38 22.6 C41.6 19 46 17.8 50.6 17.9', p);
    },
    shadow: 'M33.2 34.4 C34.2 33.2 35.4 32.4 36.6 32.2 C38.6 30.6 41.2 30 44 31 C46.4 29.4 49.4 29.2 52 30.6 C54.4 29.4 57.2 29.6 59.6 31.2 C62.2 30.6 64.6 31.8 66.8 34.4 L66.8 36.6 C64.6 34.4 62 33.6 59.4 34.2 C57 32.8 54.4 32.6 52 33.6 C49.4 32.4 46.4 32.6 44 34 C41.2 33.2 38.6 33.6 36.6 35 C35.2 35.4 34 36 33.2 36.8 Z',
    noEars: true,
  },
  // long straight hair over the shoulders, middle part
  long: {
    back: (p, uid, rand) => {
      const d = 'M50 14.4 C67.6 14.4 71.6 30 71 44 C70.6 54 72.6 64 76.6 72.4 C72 75.6 64.6 75.4 60.4 72 C61.4 66 62.4 58 62.6 50 L62.6 32 L37.4 32 L37.4 50 C37.6 58 38.6 66 39.6 72 C35.4 75.4 28 75.6 23.4 72.4 C27.4 64 29.4 54 29 44 C28.4 30 32.4 14.4 50 14.4 Z';
      const ends = [[25, 72, 28, 40], [28.6, 73.4, 30.4, 42], [32.6, 74, 33.4, 44], [36.6, 73, 36, 46], [75, 72, 72, 40], [71.4, 73.4, 69.6, 42], [67.4, 74, 66.6, 44], [63.4, 73, 64, 46]];
      return khHairMass(d, uid, 'hb', khStrands(rand, [50, 15], ends, p)) + khSheen('M32.4 30 C33.4 21 38.6 16.4 45 15.6', p);
    },
    front: (p, uid, rand) => {
      const d = 'M33.4 36 C32.8 23.4 39.4 16.6 50 16.6 C60.6 16.6 67.2 23.4 66.6 36 C64.8 29.6 60.4 25 54.6 23.6 C52.8 23.2 51.2 22.4 50 21.2 C48.8 22.4 47.2 23.2 45.4 23.6 C39.6 25 35.2 29.6 33.4 36 Z';
      const ends = [[33.8, 35, 36, 24], [36.6, 30.6, 40, 22], [41, 26.6, 44, 20.6], [46, 24, 48, 19.6], [54, 24, 52, 19.6], [59, 26.6, 56, 20.6], [63.4, 30.6, 60, 22], [66.2, 35, 64, 24]];
      return khHairMass(d, uid, 'hf', khStrands(rand, [50, 16.8], ends, p)) + khSheen('M37.4 24 C40.4 20 44.6 18.2 48.6 18', p)
        + `<path d="M36.6 30 C34.6 36 34.2 44 35 52 M63.4 30 C65.4 36 65.8 44 65 52" stroke="${p.hair}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    },
    shadow: 'M33.4 36 C35.2 29.6 39.6 25 45.4 23.6 C47.2 23.2 48.8 22.4 50 21.2 C51.2 22.4 52.8 23.2 54.6 23.6 C60.4 25 64.8 29.6 66.6 36 L66.6 38.4 C64.6 32.6 60.4 28.4 54.6 27 C52.8 26.6 51.2 25.8 50 24.6 C48.8 25.8 47.2 26.6 45.4 27 C39.6 28.4 35.4 32.6 33.4 38.4 Z',
    noEars: true,
  },
  // very short buzz cut
  buzz: {
    back: () => '',
    front: (p, uid, rand) => {
      const d = 'M33.3 34.6 C32.2 23.4 39.4 16.4 50 16.4 C60.6 16.4 67.8 23.4 66.7 34.6 C65.6 29.6 64.4 27.6 62.6 26.4 C59 24.8 54.6 24.2 50 24.2 C45.4 24.2 41 24.8 37.4 26.4 C35.6 27.6 34.4 29.6 33.3 34.6 Z';
      let dots = '';
      for (let i = 0; i < 160; i++){ const x = 33 + rand() * 34, y = 16 + rand() * 18; dots += `<circle cx="${khF(x)}" cy="${khF(y)}" r=".28" fill="${rand() < 0.5 ? p.hairDark : p.hairLight}" opacity=".55"/>`; }
      return khHairMass(d, uid, 'hf', dots) + khSheen('M38.6 21.6 C42 18.6 46 17.6 50 17.6', p);
    },
    shadow: 'M33.3 34.6 C34.4 29.6 35.6 27.6 37.4 26.4 C41 24.8 45.4 24.2 50 24.2 C54.6 24.2 59 24.8 62.6 26.4 C64.4 27.6 65.6 29.6 66.7 34.6 L66.7 36 C64.6 30.6 58 27.4 50 27.4 C42 27.4 35.4 30.6 33.3 36 Z',
  },
  // box braids hanging past the shoulders, neat parts on top
  braids: {
    back: (p, uid, rand) => {
      const braid = (x0, y0, x1, y1) => {
        let s = ''; const n = 11;
        for (let i = 0; i <= n; i++){ const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; s += `<ellipse cx="${khF(x)}" cy="${khF(y)}" rx="1.55" ry="2.1" fill="url(#${uid}hr)" stroke="${p.hairDark}" stroke-width=".4"/><path d="M${khF(x - 1)} ${khF(y - 0.6)} Q${khF(x)} ${khF(y + 0.5)} ${khF(x + 1)} ${khF(y - 0.6)}" stroke="${p.hairLight}" stroke-width=".35" fill="none" opacity=".7"/>`; }
        return s + `<rect x="${khF(x1 - 1.4)}" y="${khF(y1 + 1.6)}" width="2.8" height="1.6" rx=".6" fill="#ffd23f"/>`;
      };
      const cap = 'M32.4 38 C30.6 25.6 38.4 15.4 50 15.4 C61.6 15.4 69.4 25.6 67.6 38 C66.8 33.4 65.8 30.6 64.6 28.8 L35.4 28.8 C34.2 30.6 33.2 33.4 32.4 38 Z';
      return khHairMass(cap, uid, 'hb', '')
        + braid(32.6, 34, 29.6, 66) + braid(35.4, 32, 33.6, 70) + braid(29.6, 38, 25.6, 64)
        + braid(67.4, 34, 70.4, 66) + braid(64.6, 32, 66.4, 70) + braid(70.4, 38, 74.4, 64);
    },
    front: (p, uid, rand) => {
      const d = 'M33.4 33.2 C33 23.6 40 17 50 16.9 C60 17 67 23.6 66.6 33.2 C64.6 27.6 58.4 24.2 50.6 24.2 C42.4 24.2 35.6 27.6 33.4 33.2 Z';
      const parts = `<path d="M50 17 L50 24.2 M42.4 18.6 L41.4 25.4 M57.6 18.6 L58.6 25.4 M36.6 22.6 L35.6 28.6 M63.4 22.6 L64.4 28.6" stroke="${p.hairDark}" stroke-width=".55" opacity=".9"/>`;
      return khHairMass(d, uid, 'hf', khStrands(rand, [50, 16.6], [[36, 30, 40, 20], [45, 24.6, 46, 19], [55, 24.6, 54, 19], [64, 30, 60, 20]], p) + parts) + khSheen('M38 23 C41.4 19.6 45.6 18.4 49.4 18.5', p);
    },
    shadow: 'M33.4 33.2 C35.6 27.6 42.4 24.2 50.6 24.2 C58.4 24.2 64.6 27.6 66.6 33.2 L66.6 35.4 C64.4 30.4 58.4 27 50.6 27 C42.4 27 35.6 30.4 33.4 35.4 Z',
  },
  // medium wavy hair, side part
  wavy: {
    back: (p, uid, rand) => {
      const d = 'M29.6 50 C26.4 44 28.4 39 27.6 34 C27 24 35 14.4 50 14.4 C65 14.4 73 24 72.4 34 C71.6 39 73.6 44 70.4 50 C69.2 52.6 66.2 53.6 64 52.2 C64.6 48.6 63 46.6 63 43 L63 32 L37 32 L37 43 C37 46.6 35.4 48.6 36 52.2 C33.8 53.6 30.8 52.6 29.6 50 Z';
      const ends = [[30.6, 51, 26, 38], [33.4, 52.6, 30.6, 40], [69.4, 51, 74, 38], [66.6, 52.6, 69.4, 40]];
      return khHairMass(d, uid, 'hb', khStrands(rand, [46, 15], ends, p)) + khSheen('M32 27 C34 20 39.6 16 46 15.4', p);
    },
    front: (p, uid, rand) => {
      const d = 'M33.4 35.4 C31.6 24 39 16.2 49 16.2 C58.6 16.2 66.6 21.4 66.8 33 C65.4 29 62.4 27.4 59.6 27.8 C60.6 25.8 59.6 24.2 57.6 24 C54.4 23.8 50.8 24.4 47.6 25.8 C43.6 27.6 41 29.6 38.6 31.2 C36.4 32.6 34.6 33.6 33.4 35.4 Z';
      const sideL = 'M34 29.6 C31.4 34.6 33.6 38.4 32.2 42.6 C31.6 45.8 32.6 49 34.8 50.6 C35.6 47.8 34.8 45.4 35.8 42.6 C36.8 39.6 36 35.6 36.4 32.4 Z';
      const ends = [[34, 34.4, 36, 24], [37.6, 31.6, 39.6, 22], [42, 28.6, 43.6, 20.6], [47, 26, 47.4, 19.6], [53, 24.6, 54, 19.6], [58.6, 25, 60, 20.6], [63, 28, 63.4, 22], [66.4, 32, 66, 24.6]];
      return khHairMass(sideL, uid, 'sl', '')
        + khHairMass(d, uid, 'hf', khStrands(rand, [44, 16.6], ends, p)) + khSheen('M37.6 23 C40.6 19.6 44.6 18 48.6 17.8', p)
        + `<path d="M38.6 31.2 C40.4 31.6 41.2 33 40.6 34.6 M59.6 27.8 C61.4 28.6 62 30 61.6 31.6" stroke="${p.hairDark}" stroke-width=".6" fill="none" stroke-linecap="round" opacity=".7"/>`;
    },
    shadow: 'M33.4 35.4 C34.6 33.6 36.4 32.6 38.6 31.2 C41 29.6 43.6 27.6 47.6 25.8 C50.8 24.4 54.4 23.8 57.6 24 C59.6 24.2 60.6 25.8 59.6 27.8 C62.4 27.4 65.4 29 66.8 33 L66.8 35.6 C65 32 62.4 30.6 59.4 31 C57 28.4 53.6 27.8 49.6 29 C45.4 30.4 41.6 33 38.6 34.6 C36.6 35.6 34.8 36.6 33.4 38 Z',
  },
  // headscarf (hijab) in the hero's scarf color, framing the face
  hijab: {
    back: (p, uid, rand, k) => {
      const c = k.scarf || '#7a5cc6';
      const d = 'M50 11.6 C64.6 11.6 72.6 22.6 72.4 36.6 C72.2 46.6 70 54.6 65.6 60.4 C70.6 63.4 74.6 68.6 74.6 74.6 L25.4 74.6 C25.4 68.6 29.4 63.4 34.4 60.4 C30 54.6 27.8 46.6 27.6 36.6 C27.4 22.6 35.4 11.6 50 11.6 Z';
      return `<path d="${d}" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width=".55"/><path d="${d}" fill="url(#${uid}fb)"/>`
        + `<path d="M31 46 C33 56 39 62 47 64.6 M69 46 C67.4 54 63.6 59.4 58 62.6" stroke="#000" stroke-opacity=".16" stroke-width="1" fill="none" stroke-linecap="round"/>`
        + `<path d="M33 22 C36 16.6 42 13.6 48 13.2" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    },
    front: (p, uid, rand, k) => {
      const c = k.scarf || '#7a5cc6';
      const d = 'M34.4 38.4 C34.2 29.4 41 24.2 50 24.2 C59 24.2 65.8 29.4 65.6 38.4 C65.2 47 62.8 54.4 58.6 58.6 L60.6 60.4 C65.6 56 69.2 47.6 69.6 37.2 C70 24 61.6 15.8 50 15.8 C38.4 15.8 30 24 30.4 37.2 C30.8 47.6 34.4 56 39.4 60.4 L41.4 58.6 C37.2 54.4 34.8 47 34.4 38.4 Z';
      return `<path d="${d}" fill="${khDark(c, 0.1)}" stroke="rgba(0,0,0,.3)" stroke-width=".45"/><path d="${d}" fill="url(#${uid}fb)"/>`
        + `<path d="M35.6 37 C35.8 30 42 25.8 50 25.8 C58 25.8 64.2 30 64.4 37" stroke="#000" stroke-opacity=".14" stroke-width="1.4" fill="none"/>`;
    },
    shadow: 'M34 31 C38 25.4 62 25.4 66 31 L66 34.4 C62 28.6 38 28.6 34 34.4 Z',
    noEars: true,
  },
};

// ---- body: neck, suit, cape, collar, chest emblem ------------------------------------
function khLifeVest(uid){
  const side = (flip) => { const t = flip ? ' transform="matrix(-1 0 0 1 100 0)"' : ''; return `<path d="M24 100 C23.4 86 27.4 76 36 70.4 C39 69 41.4 68.6 43 68.8 C43.6 76 44 86 44.4 100 Z" fill="#ff7a1a" stroke="rgba(0,0,0,.4)" stroke-width=".6"${t}/><path d="M24 100 C23.4 86 27.4 76 36 70.4 C39 69 41.4 68.6 43 68.8 C43.6 76 44 86 44.4 100 Z" fill="url(#${uid}fb)"${t}/><path d="M25.6 86 L43.8 86 M25 93 L44 93" stroke="#e8e8e8" stroke-width="2" ${t}/>`; };
  return side(false) + side(true) + `<path d="M43.6 88 L56.4 88" stroke="#2b2b2b" stroke-width="1.4"/><rect x="47.6" y="86.6" width="4.8" height="2.8" rx=".6" fill="#3a3f58"/>`;
}

function khBody(k, p, accent, uid, emblemInner){
  const trim = k.trim || '#ffd23f';
  return ''
    // cape behind the shoulders
    + `<path class="ah-cape" d="M33 66 C20 69.5 10.5 82 8 100 L92 100 C89.5 82 80 69.5 67 66 Z" style="fill:${accent}"/>`
    + `<path d="M33 66 C20 69.5 10.5 82 8 100 L92 100 C89.5 82 80 69.5 67 66 Z" fill="#000" opacity=".28"/>`
    // neck with the chin's shadow
    + `<path d="M44.2 53 L44.2 64.5 C46 66.6 54 66.6 55.8 64.5 L55.8 53 Z" fill="url(#${uid}nk)" stroke="${p.skinLine}" stroke-width=".5"/>`
    // suit: shoulders and chest
    + `<path d="M14 100 C14.5 84 21.5 72.5 35 68.6 C39.5 67.3 43 66.4 44.6 64.6 C46.5 66.9 53.5 66.9 55.4 64.6 C57 66.4 60.5 67.3 65 68.6 C78.5 72.5 85.5 84 86 100 Z" style="fill:${accent}" stroke="rgba(0,0,0,.4)" stroke-width=".6"/>`
    + `<path d="M14 100 C14.5 84 21.5 72.5 35 68.6 C39.5 67.3 43 66.4 44.6 64.6 C46.5 66.9 53.5 66.9 55.4 64.6 C57 66.4 60.5 67.3 65 68.6 C78.5 72.5 85.5 84 86 100 Z" fill="url(#${uid}fb)"/>`
    // seams + muscle-free soft folds (it's a kid)
    + `<path d="M30 72 C33 80 34 90 33.5 100 M70 72 C67 80 66 90 66.5 100" stroke="#000" stroke-opacity=".16" stroke-width=".9" fill="none" stroke-linecap="round"/>`
    + `<path d="M24 76 C27 74.5 30.5 73.6 33.5 73.4" stroke="#fff" stroke-opacity=".35" stroke-width="1.1" fill="none" stroke-linecap="round"/>`
    // round collar in the trim color
    + `<path d="M43.8 64 C46 67.3 54 67.3 56.2 64 L58.6 66.2 C55.6 70.4 44.4 70.4 41.4 66.2 Z" fill="${trim}" stroke="rgba(0,0,0,.35)" stroke-width=".5"/>`
    + `<path d="M43.8 64 C46 67.3 54 67.3 56.2 64 L58.6 66.2 C55.6 70.4 44.4 70.4 41.4 66.2 Z" fill="url(#${uid}fv)"/>`
    // cape clasps on the shoulders
    + `<circle cx="34.5" cy="70.4" r="2.1" fill="${trim}" stroke="rgba(0,0,0,.4)" stroke-width=".5"/><circle cx="34" cy="69.8" r=".7" fill="#fff" opacity=".7"/>`
    + `<circle cx="65.5" cy="70.4" r="2.1" fill="${trim}" stroke="rgba(0,0,0,.4)" stroke-width=".5"/><circle cx="65" cy="69.8" r=".7" fill="#fff" opacity=".7"/>`
    + ((k.extras || []).indexOf('lifevest') !== -1 ? khLifeVest(uid) : '')
    + (typeof ahBadgeSvg === 'function' ? ahBadgeSvg(50, 79.6, 7, accent, emblemInner, uid) : '');
}


// Glasses, headphones (noise-reducing, the trim color), a hearing aid,
// and safety gear that the lesson teaches (bike helmet).
function khExtras(k, p, uid){
  const ex = k.extras || [], trim = k.trim || '#ffd23f';
  let s = '';
  if (ex.indexOf('hearingAid') !== -1) s += `<path d="M67.8 34.4 C70.6 34.6 71.4 38 69.6 40.6" stroke="#8fb8e8" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="69.4" cy="41" r=".8" fill="#5b88c0"/>`;
  if (ex.indexOf('glasses') !== -1){
    const lens = (cx) => `<rect x="${cx - 5}" y="35.2" width="10" height="7.6" rx="3.2" fill="#dff1ff" fill-opacity=".18" stroke="#2f3a4a" stroke-width=".95"/><path d="M${cx - 3.4} 36.6 L${cx - 1} 36.6" stroke="#fff" stroke-width=".6" stroke-linecap="round" opacity=".7"/>`;
    s += lens(43.4) + lens(56.6) + `<path d="M48.4 38.2 Q50 37 51.6 38.2" stroke="#2f3a4a" stroke-width=".9" fill="none"/><path d="M38.4 37.4 L33.4 36.6 M61.6 37.4 L66.6 36.6" stroke="#2f3a4a" stroke-width=".9" stroke-linecap="round"/>`;
  }
  if (ex.indexOf('headphones') !== -1){
    s += `<path d="M31.4 38 C29.6 22 38 12.6 50 12.6 C62 12.6 70.4 22 68.6 38" stroke="#3a3f58" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      + `<path d="M31.4 38 C29.6 22 38 12.6 50 12.6 C62 12.6 70.4 22 68.6 38" stroke="#fff" stroke-opacity=".25" stroke-width=".7" fill="none" stroke-linecap="round" transform="translate(-.4 -.6)"/>`
      + `<rect x="27.4" y="34" width="6.6" height="11" rx="3" fill="${trim}" stroke="rgba(0,0,0,.45)" stroke-width=".55"/><rect x="66" y="34" width="6.6" height="11" rx="3" fill="${trim}" stroke="rgba(0,0,0,.45)" stroke-width=".55"/>`
      + `<path d="M28.8 36.4 L28.8 41" stroke="#fff" stroke-opacity=".5" stroke-width=".8" stroke-linecap="round"/>`;
  }
  if (ex.indexOf('bikehelmet') !== -1){
    const d = 'M30.6 33.6 C29.4 20.6 38.4 11.6 50 11.6 C61.6 11.6 70.6 20.6 69.4 33.6 C66.6 31 61 29.6 50 29.6 C39 29.6 33.4 31 30.6 33.6 Z';
    s += `<path d="${d}" fill="${trim}" stroke="rgba(0,0,0,.45)" stroke-width=".6"/><path d="${d}" fill="url(#${uid}fv)"/>`
      + `<path d="M41 14 L43.6 28.6 M50 12 L50 29.4 M59 14 L56.4 28.6" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>`
      + `<path d="M34 24 C36.6 18 41.4 14.6 46.6 13.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
      + `<path d="M31.6 33 L33.2 44.6 M68.4 33 L66.8 44.6" stroke="#3a3f58" stroke-width="1.1" stroke-linecap="round"/><rect x="31.9" y="43.4" width="2.6" height="2" rx=".5" fill="#3a3f58"/><rect x="65.5" y="43.4" width="2.6" height="2" rx=".5" fill="#3a3f58"/>`;
  }
  return s;
}

function khHeadSvg(k, p, accent, uid){
  const hs = KH_HAIRSTYLES[k.hair] || KH_HAIRSTYLES.curly;
  const ex = k.extras || [];
  const seed = [...String(k.id || k.hair)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) + 1;
  const fc = `${uid}fc`;
  return `<g class="ah-head">`
    + hs.back(p, uid, khRng(seed), k)
    + (hs.noEars ? '' : khEar(33.4, false, p, uid) + khEar(66.6, true, p, uid))
    + `<clipPath id="${fc}"><path d="${KH_FACE_D}"/></clipPath>`
    + `<path d="${KH_FACE_D}" fill="url(#${uid}sk)"/>`
    + `<g clip-path="url(#${fc})">`
    + `<ellipse cx="40.6" cy="47.6" rx="4.2" ry="2.8" fill="url(#${uid}bl)"/><ellipse cx="59.4" cy="47.6" rx="4.2" ry="2.8" fill="url(#${uid}bl)"/>`
    + `<path d="${hs.shadow}" fill="${p.skinShade}" opacity=".55"/>`
    + `<path d="M63.5 30 C66.5 38 65.5 49 59 56 C64.5 53 67.5 46 67.2 37 Z" fill="${p.skinShade}" opacity=".45"/>`
    + (ex.indexOf('freckles') !== -1 ? [[40, 44.6], [41.8, 45.6], [39, 46], [43.2, 44.8], [60, 44.6], [58.2, 45.6], [61, 46], [56.8, 44.8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".35" fill="${p.skinLine}" opacity=".55"/>`).join('') : '')
    + `</g>`
    + `<path d="${KH_FACE_D}" fill="none" stroke="${p.skinLine}" stroke-width=".6"/>`
    + khEye(43.4, 39, p, uid, false) + khEye(56.6, 39, p, uid, true)
    + khMask(k, accent, uid)
    + khBrows(p) + khNose(p) + khMouth(p, ex.indexOf('dimples') !== -1)
    + hs.front(p, uid, khRng(seed * 3 + 1), k)
    + khExtras(k, p, uid)
    + `</g>`;
}

function kidHeroSvg(topicId, theme, emblemInner, opts){
  if (!KID_HEROES[topicId]) return '';
  const k = Object.assign({ id: topicId, trim: (typeof ANIMAL_HEROES !== 'undefined' && ANIMAL_HEROES[topicId] && ANIMAL_HEROES[topicId].trim) || '#ffd23f' }, KID_HEROES[topicId]);
  const accent = `var(--${theme}, #4b79bd)`;
  const tm = typeof ahTiming === 'function' ? ahTiming(topicId) : { uid: 'kh' + Math.random().toString(36).slice(2, 7), d1: 0, d2: 0 };
  const uid = 'k' + tm.uid;
  const p = khPalette(k);
  const style = `style="--ah-d:${tm.d1}s;--ah-d2:${tm.d2}s"`;
  const backdrop = !!(opts && opts.backdrop);
  const defs = (typeof ahDefs === 'function' ? ahDefs(uid).replace('</defs>', '') : '<defs>') + khDefs(uid, p, backdrop ? accent : null).replace('<defs>', '');
  if (opts && opts.headOnly){
    return `<svg class="ah ah--head kh" viewBox="24 8 52 60" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false" ${style}>`
      + defs + khHeadSvg(k, p, accent, uid) + '</svg>';
  }
  let bg = '';
  if (backdrop){
    bg = `<rect x="-5" y="-5" width="110" height="110" style="fill:${accent}"/><rect x="-5" y="-5" width="110" height="110" fill="url(#${uid}bd)"/>`
      + `<g opacity=".4">` + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(d => { const t = d * Math.PI / 180, t2 = (d + 11) * Math.PI / 180; return `<path d="M50 40 L${(50 + 80 * Math.cos(t)).toFixed(1)} ${(40 + 80 * Math.sin(t)).toFixed(1)} L${(50 + 80 * Math.cos(t2)).toFixed(1)} ${(40 + 80 * Math.sin(t2)).toFixed(1)} Z" fill="#fff"/>`; }).join('') + `</g>`;
  }
  return `<svg class="ah kh" viewBox="${backdrop ? '12 9 76 76' : '0 0 100 100'}" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false" ${style}>`
    + defs + bg
    + `<g class="ah-bob">` + khBody(k, p, accent, uid, emblemInner) + khHeadSvg(k, p, accent, uid) + `</g>`
    + `</svg>`;
}
