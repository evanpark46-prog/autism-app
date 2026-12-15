// Validate Say It flashcard files: node validate.js <file.json> [...]
// File shape: { "topic": "<id>", "en": [[L1 cards],[L2 cards],[L3 cards]], "es": [[...],[...],[...]] }
// Card: { front, back, act, say: true, alts?, slots? } -- alts/slots ONLY on the first card of each phrase.
const fs = require('fs'), path = require('path');
const APP = require('path').resolve(__dirname, '../..');
require(APP + '/js/say-ladder.js');
const SL = globalThis.SayLadder;
let bad = 0;
const err = (f, m) => { bad++; console.log(`  ✗ ${f}: ${m}`); };
const SHOW = process.argv.includes('--show');
for (const file of process.argv.slice(2).filter(a => a !== '--show')) {
  const name = path.basename(file);
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { err(name, 'bad JSON: ' + e.message); continue; }
  const summary = [];
  for (const lang of ['en', 'es']) {
    const levels = d[lang];
    if (!Array.isArray(levels) || levels.length !== 3) { err(name, `${lang}: need 3 levels`); continue; }
    levels.forEach((cards, li) => {
      const where = `${lang} L${li + 1}`;
      if (cards.length < 8 || cards.length > 14) err(name, `${where}: ${cards.length} cards (want 8-14)`);
      cards.forEach((c, ci) => {
        ['front', 'back', 'act'].forEach(k => { if (typeof c[k] !== 'string' || !c[k].trim()) err(name, `${where} card ${ci}: missing ${k}`); });
        if (c.say !== true) err(name, `${where} card ${ci}: say must be true`);
        if (!/^“.+”$/.test(c.back || '')) err(name, `${where} card ${ci}: back must be wrapped in curly quotes “…”: ${c.back}`);
        if (/[{}]/.test(c.front || '')) err(name, `${where} card ${ci}: {slot} only allowed in alts`);
        const extra = Object.keys(c).filter(k => !['front', 'back', 'act', 'say', 'alts', 'slots'].includes(k));
        if (extra.length) err(name, `${where} card ${ci}: unknown keys ${extra}`);
      });
      const groups = SL.groupPhrases(cards);
      if (groups.length < 3 || groups.length > 6) err(name, `${where}: ${groups.length} phrases (want 4-5)`);
      // alts/slots only on first card of the phrase
      const seen = new Set();
      cards.forEach((c, ci) => {
        const k = SL.normalize(c.back);
        if (seen.has(k) && (c.alts || c.slots)) err(name, `${where} card ${ci}: alts/slots must be on the FIRST card of the phrase`);
        seen.add(k);
        (c.alts || []).forEach(a => {
          const t = typeof a === 'string' ? a : a.front;
          (t.match(/\{(\w+)\}/g) || []).forEach(s => { const n = s.slice(1, -1); if (!c.slots || !Array.isArray(c.slots[n]) || !c.slots[n].length) err(name, `${where}: slot ${s} has no values (${c.back})`); });
        });
      });
      const counts = groups.map(g => {
        const pool = SL.buildPool(cards, g);
        const vs = pool.reduce((n, fam) => n + fam.variants.length, 0);
        pool.forEach(fam => fam.variants.forEach(v => { if (/[{}]/.test(v.front)) err(name, `${where}: unfilled slot in "${v.front}"`); }));
        if (vs < 5) err(name, `${where}: phrase ${g.text} has only ${vs} situation versions (want >= 5)`);
        if (pool.length < 2) err(name, `${where}: phrase ${g.text} has only ${pool.length} kinds of situation (want >= 2)`);
        if (SHOW) { console.log(`\n[${where}] ${g.text}`); pool.forEach(fam => fam.variants.forEach(v => console.log(`   - ${v.front}  →  ${v.act}`))); }
        return `${pool.length}/${vs}`;
      });
      summary.push(`${where} ${groups.length} phrases [${counts.join(' ')}]`);
    });
  }
  console.log(`${name}: ${summary.join(' · ')}`);
}
console.log(bad ? `${bad} problem(s)` : 'all good');
process.exit(bad ? 1 : 0);
