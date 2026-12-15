const path = (process.argv[2] || require('path').resolve(__dirname, '../..'));
const mem = {};
globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
require(path + '/js/say-ladder.js');
global.window = global; global.TOPIC_CONTENT = {};
eval(require('fs').readFileSync(path + '/content/stranger-safety.js', 'utf8'));
const L = SayLadder;
for (const lang of ['en', 'es']) for (const lv of [0, 1, 2]) {
  const cards = TOPIC_CONTENT['stranger-safety'][lang].story.levels[lv].flashcards;
  const counts = L.groupPhrases(cards).map(p => { const pool = L.buildPool(cards, p); return `${pool.length} kinds/${pool.reduce((n, f) => n + f.variants.length, 0)} versions`; });
  const bad = L.groupPhrases(cards).flatMap(p => L.buildPool(cards, p).flatMap(f => f.variants)).filter(v => /\{|\}/.test(v.front));
  console.log(lang, 'L' + (lv + 1), counts.join(' | '), bad.length ? 'UNFILLED ' + bad[0].front : '');
}
const cards = TOPIC_CONTENT['stranger-safety'].en.story.levels[0].flashcards;
// A child who gets stuck on anything about cars, otherwise does fine.
const policy = tr => /\b(car|ride)\b/i.test(tr.scenario.front) ? 'notyet' : (tr.step === 0 ? 'help' : 'own');
for (let day = 0; day < 2; day++) {
  const now = Date.UTC(2026, 11, 14 + day, 15);
  const s = L.createSession({ topicId: 't', level: 0, lang: 'en', cards, now });
  let tr, n = 0;
  console.log(`\nDAY ${day + 1}`);
  while ((tr = s.next()) && n < 40) {
    const r = policy(tr);
    s.answer(tr, r, L.saveEntry);
    console.log(`${tr.item.filler ? '  (filler)' : ''} [${tr.item.phrase.text}] step${tr.step} ${tr.scenario.reason}${tr.scenario.isNew ? ' NEW' : ''}: ${tr.scenario.front} -> ${r}`);
    n++;
  }
}
const st = L.levelStatus('t', 0, 'en', cards);
console.log('\nstuck lists:', JSON.stringify(st.map(x => [x.phrase.text, x.entry.stuck])));
