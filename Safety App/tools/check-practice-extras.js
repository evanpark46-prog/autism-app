// Checks content/practice/<id>.js (Fun Practice & Review extras). usage: node tools/check-practice-extras.js [id ...]
// Each file must register PRACTICE_EXTRAS[id] with: motto, 4 tips, 5–6 vocab, 8 safeOrNot (4 safe + 4 not),
// 5 fillBlank (exactly one ___, distinct answers), 3 challenge, riddle, draw, 3 talk; every text in en + es;
// no he/she for Alex.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..'), dir = path.join(ROOT, 'content/practice');
const C = vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8') + ';CONTENT');
const only = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && (!only.length || only.includes(f.replace(/\.js$/, ''))));
let problems = 0;
const bad = (id, m) => { problems++; console.log(`  ${id}: ${m}`); };
const ok = t => t && typeof t.en === 'string' && t.en.trim() && typeof t.es === 'string' && t.es.trim();
const pron = /\bAlex(?:'s|’s)?\b[^.!?]{0,40}?\b(he|she|him|his|hers)\b/i;
for (const f of files) {
  const id = f.replace(/\.js$/, ''), sb = { PRACTICE_EXTRAS: {} };
  try { vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), sb); } catch (e) { bad(id, 'does not load: ' + e.message); continue; }
  const X = sb.PRACTICE_EXTRAS[id];
  if (!C.en[id]) bad(id, 'no such lesson');
  if (!X) { bad(id, 'does not register PRACTICE_EXTRAS[id]'); continue; }
  const texts = [];
  const need = (key, n0, n1) => { const a = X[key]; if (!Array.isArray(a) || a.length < n0 || a.length > n1) bad(id, `${key}: want ${n0}${n1 > n0 ? '–' + n1 : ''}, got ${Array.isArray(a) ? a.length : 'none'}`); return Array.isArray(a) ? a : []; };
  if (!ok(X.motto)) bad(id, 'motto needs en + es'); else texts.push(X.motto);
  need('tips', 4, 4).forEach((t, i) => { if (!ok(t)) bad(id, `tips[${i}] needs en + es`); if (!t.icon) bad(id, `tips[${i}] needs an icon`); texts.push(t); });
  need('vocab', 5, 6).forEach((v, i) => { if (!ok(v.word) || !ok(v.mean)) bad(id, `vocab[${i}] needs word + mean in en + es`); texts.push(v.word, v.mean); });
  const so = need('safeOrNot', 8, 8);
  so.forEach((s, i) => { if (!ok(s) || typeof s.safe !== 'boolean') bad(id, `safeOrNot[${i}] needs en + es + safe:true/false`); texts.push(s); });
  const nSafe = so.filter(s => s.safe).length; if (so.length && nSafe !== 4) bad(id, `safeOrNot: want 4 safe + 4 not safe, got ${nSafe} safe`);
  const fb = need('fillBlank', 5, 5);
  fb.forEach((b, i) => { if (!ok(b) || !ok(b.answer)) bad(id, `fillBlank[${i}] needs en + es + answer`);
    for (const l of ['en', 'es']) if (b[l] && (b[l].match(/___/g) || []).length !== 1) bad(id, `fillBlank[${i}] ${l} needs exactly one ___`);
    texts.push(b, b.answer); });
  for (const l of ['en', 'es']) { const a = fb.map(b => (b.answer && b.answer[l] || '').toLowerCase()); if (new Set(a).size !== a.length) bad(id, `fillBlank answers repeat in ${l} (the word box needs distinct words)`); }
  need('challenge', 3, 3).forEach((c, i) => { if (!ok(c)) bad(id, `challenge[${i}] needs en + es`); texts.push(c); });
  if (!X.riddle || !ok(X.riddle.q) || !ok(X.riddle.a)) bad(id, 'riddle needs q + a in en + es'); else texts.push(X.riddle.q, X.riddle.a);
  if (!ok(X.draw)) bad(id, 'draw needs en + es'); else texts.push(X.draw);
  need('talk', 3, 3).forEach((t, i) => { if (!ok(t)) bad(id, `talk[${i}] needs en + es`); texts.push(t); });
  for (const t of texts) { const m = t && t.en && t.en.match(pron); if (m) bad(id, `pronoun for Alex? "…${m[0]}…"`); }
}
console.log(`${files.length} file(s), ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
