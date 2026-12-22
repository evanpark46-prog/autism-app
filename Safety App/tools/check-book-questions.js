// Checks the hand-written reading questions in content/book-q/*.js against the lesson stories.
// usage: [MIN_INLINE=7] node tools/check-book-questions.js [id ...]   (MIN_INLINE = questions while reading, per level; default 3)
// - every after / look / reveal names a story step that becomes a page in that level
// - a normal question has exactly one right answer; a predict question has one `clue` guess
// - 2 answers at level 0 (Pre-K–K), 3 at levels 1–2
// - every text has English and Spanish
// - a question is asked on or after the page that answers it (predict: before the page that shows it)
// - no he / she / his / her right after "Alex" (Alex has no pronoun: the learner's name can replace it)
// - the id is listed in BOOK_Q_IDS (js/page-storybook.js)
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const sb = { BOOK_QUESTIONS: {} }; vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8') + ';this.C=CONTENT;', sb);
const dir = path.join(ROOT, 'content/book-q');
const only = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && (!only.length || only.includes(f.replace(/\.js$/, ''))));
const ids = files.map(f => f.replace(/\.js$/, ''));
const sbSrc = fs.readFileSync(path.join(ROOT, 'js/page-storybook.js'), 'utf8');
const listed = ((sbSrc.match(/const BOOK_Q_IDS = \[([^\]]*)\];/) || [, ''])[1].match(/'[\w-]+'/g) || []).map(x => x.slice(1, -1));
let problems = 0, total = 0;
const bad = (id, msg) => { problems++; console.log(`  ${id}: ${msg}`); };
const pagedSteps = lv => lv.steps.map((s, i) => {
  if (s.type === 'narrative') return s.text ? i : null;
  if (s.type === 'decision' || s.type === 'sequence') return (s.text || (s.choices || []).some(c => c.correct)) ? i : null;
  if (s.type === 'dialogue') return ((s.lines || []).length || (s.choices || []).some(c => c.correct)) ? i : null;
  return null;
}).filter(x => x != null);
const textOk = (t) => t && typeof t.en === 'string' && t.en.trim() && typeof t.es === 'string' && t.es.trim();
const pron = /\bAlex(?:'s|’s)?\b[^.!?]{0,40}?\b(he|she|him|his|hers)\b/i;
for (const f of files) {
  const id = f.replace(/\.js$/, '');
  vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sb);
  const set = sb.BOOK_QUESTIONS[id];
  if (!listed.includes(id)) bad(id, 'not in BOOK_Q_IDS');
  if (!set || !Array.isArray(set.levels)) { bad(id, 'does not register BOOK_QUESTIONS[id].levels'); continue; }
  const C = sb.C.en[id]; if (!C) { bad(id, 'no such lesson'); continue; }
  const L = C.story.levels;
  if (set.levels.length !== L.length) bad(id, `has ${set.levels.length} levels, lesson has ${L.length}`);
  set.levels.forEach((q, li) => {
    const lv = L[Math.min(li, L.length - 1)], paged = pagedSteps(lv), want = li === 0 ? 2 : 3;
    const lvEs = sb.C.es[id] && sb.C.es[id].story.levels[li];
    if (!lvEs || lvEs.steps.length !== lv.steps.length) bad(id, `L${li} Spanish story has a different number of steps`);
    const inline = q.questions || [], recap = q.recap || [];
    const minInline = +process.env.MIN_INLINE || 3;
    if (inline.length < minInline) bad(id, `L${li} only ${inline.length} questions in the book (want ${minInline}+)`);
    if (recap.length !== 2) bad(id, `L${li} recap has ${recap.length} questions (want 2)`);
    const kinds = new Set([...inline, ...recap].map(x => x.kind));
    if (kinds.size < 4) bad(id, `L${li} only ${kinds.size} kinds of question (${[...kinds]}) - mix them up`);
    const check = (x, where, isRecap) => {
      total++;
      const tag = `L${li} ${where} "${(x.q && x.q.en || '').slice(0, 40)}"`;
      if (!['recall', 'sequence', 'feeling', 'cause', 'vocab', 'predict', 'infer', 'theme'].includes(x.kind)) bad(id, `${tag} bad kind ${x.kind}`);
      if (!isRecap && !paged.includes(x.after)) bad(id, `${tag} after step ${x.after} is not a page`);
      if (isRecap && x.after != null) bad(id, `${tag} recap questions have no "after"`);
      if (x.kind === 'predict') {
        if (isRecap) bad(id, `${tag} predict can't be a recap question`);
        if (!paged.includes(x.reveal) || !(x.reveal > x.after)) bad(id, `${tag} reveal must be a later page`);
        if ((x.choices || []).filter(c => c.clue).length !== 1) bad(id, `${tag} predict needs exactly one clue guess`);
        if (!textOk(x.clueWhy) || !textOk(x.guessWhy)) bad(id, `${tag} predict needs clueWhy and guessWhy`);
      } else {
        if (!paged.includes(x.look)) bad(id, `${tag} look step ${x.look} is not a page`);
        if (!isRecap && x.look > x.after) bad(id, `${tag} asked before its answer page (look ${x.look} > after ${x.after})`);
      }
      const parts = [x].concat(x.then ? [x.then] : []);
      parts.forEach((p, pi) => {
        if (!textOk(p.q)) bad(id, `${tag} part ${pi} question needs en + es`);
        if ((p.choices || []).length !== want) bad(id, `${tag} part ${pi} has ${(p.choices || []).length} answers (want ${want})`);
        (p.choices || []).forEach(c => { if (!textOk(c)) bad(id, `${tag} an answer needs en + es`); });
        if (x.kind !== 'predict') {
          if ((p.choices || []).filter(c => c.ok).length !== 1) bad(id, `${tag} part ${pi} needs exactly one right answer`);
          if (!textOk(p.hint) || !textOk(p.why)) bad(id, `${tag} part ${pi} needs hint and why`);
        }
        const all = [p.q, p.hint, p.why, ...(p.choices || [])].filter(Boolean).map(t => t.en || '').join(' | ');
        const m = all.match(pron); if (m) bad(id, `${tag} pronoun for Alex? "…${m[0]}…"`);
      });
    };
    inline.forEach((x, i) => check(x, `q${i}`, false));
    recap.forEach((x, i) => check(x, `recap${i}`, true));
  });
}
console.log(`${ids.length} file(s), ${total} questions, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
