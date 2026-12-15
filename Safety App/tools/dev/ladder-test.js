const path = (process.argv[2] || require('path').resolve(__dirname, '../..'));
const mem = {};
globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
require(path + '/js/say-ladder.js');
global.window = global; global.TOPIC_CONTENT = {};
eval(require('fs').readFileSync(path + '/content/stranger-safety.js', 'utf8'));
const L = SayLadder;
const cards = TOPIC_CONTENT['stranger-safety'].en.story.levels[0].flashcards;
console.log('phrases', L.groupPhrases(cards).map(p => p.text + ' x' + p.cards.length));
for (const t of ['No, thank you!', 'No! I won’t go!', 'I need to check with my mom or dad first.', 'Can you help me find my parents?'])
  console.log([0,1,2,3,4].map(s => L.maskPhrase(t, s).map(w => w.hidden ? '___' : w.text).join(' ')).join('  |  '));
console.log([2,3].map(s => L.maskPhrase('“No!”', s).map(w => w.hidden ? '___' : w.text).join(' ')));

function runDay(day, policy, label){
  const now = Date.UTC(2026, 11, 14 + day, 15);
  const s = L.createSession({ topicId: 'stranger-safety', level: 0, lang: 'en', cards, now });
  const log = [];
  let tr, n = 0;
  while ((tr = s.next()) && n < 60){
    const r = policy(tr);
    s.answer(tr, r, L.saveEntry);
    log.push(`${tr.item.filler ? 'F' : 'T'}:${tr.item.phrase.text.slice(0, 10)}@${tr.step}=${r}`);
    n++;
  }
  console.log(`\n${label} day ${day}: ${n} trials, targets ${s.targets.map(t => t.phrase.text.slice(0,12) + (t.review ? '(rev)' : '')).join(', ')}`);
  console.log('  ' + log.join('  '));
}
// Fast learner: always says it on own once step>=1 (step 0 = echo -> 'help')
const fast = tr => tr.step === 0 ? 'help' : 'own';
for (let d = 0; d < 6; d++) runDay(d, fast, 'FAST');
const st = L.levelStatus('stranger-safety', 0, 'en', cards);
console.log(st.map(x => `${x.phrase.text}: step ${x.entry.step} days ${x.entry.cleanDays.length} mastered ${x.entry.mastered}`).join('\n'));
// Struggling learner on fresh store
for (const k of Object.keys(mem)) delete mem[k];
const slow = tr => tr.step <= 1 ? (Math.random() < 0.6 ? 'help' : 'notyet') : (Math.random() < 0.4 ? 'own' : 'notyet');
for (let d = 0; d < 2; d++) runDay(d, slow, 'SLOW');
