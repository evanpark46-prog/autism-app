// Simulated learners on the Say It ladder: how many tries per session, how
// many repetitions each target phrase gets, and how far the help fades.
// usage: node tools/dev/ladder-sim.js [level 0-2] [days]
const ROOT = require('path').resolve(__dirname, '../..');
const mem = {};
globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
require(ROOT + '/js/say-ladder.js');
global.window = global; global.TOPIC_CONTENT = {};
eval(require('fs').readFileSync(ROOT + '/content/stranger-safety.js', 'utf8'));
const L = SayLadder;
const level = +(process.argv[2] || 0), days = +(process.argv[3] || 4);
const cards = TOPIC_CONTENT['stranger-safety'].en.story.levels[level].flashcards;

let seed = 7;
const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// A learner: chance of answering with no help at a step grows with practice.
const LEARNERS = {
  fast: () => (tr, k) => tr.step === 0 ? 'help' : 'own',
  typical: () => (tr, k) => {
    if (tr.step === 0) return rand() < 0.9 ? 'help' : 'notyet';
    const p = Math.min(0.95, 0.55 + 0.06 * k - 0.07 * tr.step);
    const x = rand();
    return x < p ? 'own' : x < p + 0.25 ? 'help' : 'notyet';
  },
  struggling: () => (tr, k) => {
    if (tr.step === 0) return rand() < 0.65 ? 'help' : 'notyet';
    const p = Math.min(0.85, 0.3 + 0.04 * k - 0.07 * tr.step);
    const x = rand();
    return x < p ? 'own' : x < p + 0.3 ? 'help' : 'notyet';
  },
};

for (const [name, make] of Object.entries(LEARNERS)){
  for (const k of Object.keys(mem)) delete mem[k];
  const policy = make();
  const exposures = {};
  console.log(`\n=== ${name} learner, level ${level + 1}`);
  for (let d = 0; d < days; d++){
    const now = Date.UTC(2026, 11, 14 + d, 15);
    const s = L.createSession({ topicId: 'stranger-safety', level, lang: 'en', cards, now, random: rand });
    let tr, n = 0;
    const per = {}, events = [];
    while ((tr = s.next()) && n < 80){
      const key = tr.item.phrase.text;
      exposures[key] = (exposures[key] || 0) + 1;
      const r = policy(tr, exposures[key]);
      const out = s.answer(tr, r, L.saveEntry);
      if (!tr.item.filler){
        per[key] = per[key] || { n: 0, steps: [] };
        per[key].n += 1;
        per[key].steps.push(tr.step + (r === 'own' ? '+' : r === 'help' ? '~' : 'x'));
        if (out.pace) events.push(`${key.slice(0, 14)}: ${out.pace}`);
      }
      n++;
    }
    console.log(`day ${d + 1}: ${n} tries (${s.fillers.length} filler phrases)`);
    Object.entries(per).forEach(([k, v]) => console.log(`   ${k.slice(0, 28).padEnd(28)} ${String(v.n).padStart(2)}x  ${v.steps.join(' ')}`));
    if (events.length) console.log('   pace:', events.join('; '));
  }
  const st = L.levelStatus('stranger-safety', level, 'en', cards);
  console.log('end:', st.map(x => `${x.phrase.text.slice(0, 14)} s${x.entry.step}${x.entry.mastered ? '★' : ''} d${x.entry.cleanDays.length}`).join(' | '));
}
