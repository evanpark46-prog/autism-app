// Insert Say It cards (fc/<topic>.json) into js/data.js as story.levels[i].flashcards (EN + ES).
// usage: node merge.js <data.js> <file.json> [...]
const fs = require('fs');
const file = process.argv[2] || require('path').resolve(__dirname, '../../js/data.js');
let lines = fs.readFileSync(file, 'utf8').split('\n');
const q = s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const block = (cards, ind) => [ind + 'flashcards: ['].concat(cards.map(c =>
  `${ind}  { front: ${q(c.front)}, back: ${q(c.back)}, act: ${q(c.act)}, say: true${c.alts ? `,\n${ind}    alts: ${JSON.stringify(c.alts)},\n${ind}    slots: ${JSON.stringify(c.slots || {})}` : ''} },`)).concat([ind + '],']).join('\n').split('\n');
function langRange(lang){
  const s = lines.findIndex(l => l === `  ${lang}: {`);
  if (s < 0) throw new Error('no lang ' + lang);
  let e = lines.findIndex((l, i) => i > s && /^  [a-z]{2}: \{$/.test(l));
  if (e < 0) e = lines.length;
  return [s, e];
}
function topicRange(lang, id){
  const [ls, le] = langRange(lang);
  const s = lines.findIndex((l, i) => i > ls && i < le && l === `    '${id}': {`);
  if (s < 0) throw new Error(`no topic ${id} in ${lang}`);
  let e = lines.findIndex((l, i) => i > s && i < le && /^    '[a-z-]+': \{$/.test(l));
  if (e < 0) e = le;
  return [s, e];
}
for (const jf of process.argv.slice(3)) {
  const d = JSON.parse(fs.readFileSync(jf, 'utf8'));
  for (const lang of ['en', 'es']) {
    const [s, e] = topicRange(lang, d.topic);
    const recaps = [];
    for (let i = s; i < e; i++) if (/^ {12}recap: \[$/.test(lines[i])) recaps.push(i);
    if (recaps.length !== 3) throw new Error(`${d.topic} ${lang}: found ${recaps.length} level recaps`);
    // bottom-up so indexes stay valid
    for (let li = 2; li >= 0; li--) {
      let j = recaps[li];
      while (!/^ {12}\],$/.test(lines[j])) j++;
      if (/^ {12}flashcards: \[/.test(lines[j + 1])) throw new Error(`${d.topic} ${lang} L${li + 1} already has flashcards`);
      lines.splice(j + 1, 0, ...block(d[lang][li], ' '.repeat(12)));
    }
  }
  console.log('merged', d.topic);
}
fs.writeFileSync(file, lines.join('\n'));
