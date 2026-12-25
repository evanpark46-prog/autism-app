#!/usr/bin/env node
/* Collects every sentence the app reads aloud (lessons, Hero Stories, the
   games, Say It words, villains, UI text) in English and Spanish, splits
   them exactly the way js/voice-audio.js does in the browser, and writes
   tools/voice/sentences.json for tools/voice/generate.py to record.

     node tools/build-voice-list.js          # write the sentence list
     node tools/build-voice-list.js --index  # rebuild audio/narrator/<lang>/index.json (then copy to the safety-voice repo)
                                             # from the .mp3 files present

   Sentences are ordered by how often kids hear them (games and level 1
   lessons first) so a partial recording run already covers the most. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const VA = require(path.join(ROOT, 'js', 'voice-audio.js'));
require(path.join(ROOT, 'js', 'say-ladder.js')); // defines globalThis.SayLadder
const LANGS = ['en', 'es'];

function writeIndexes(){
  for (const lang of LANGS){
    const dir = path.join(ROOT, 'audio', 'narrator', lang);
    if (!fs.existsSync(dir)) continue;
    const keys = fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)).sort();
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(keys));
    console.log(lang, keys.length, 'recordings indexed');
  }
}
if (process.argv.includes('--index')){ writeIndexes(); process.exit(0); }

// Load a browser script and return its top-level const/let data objects.
function loadGlobals(file, ctx){
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const names = [...src.matchAll(/^(?:const|let|var)\s+([A-Z_][A-Z0-9_]*)\s*=\s*[{[]/gm)].map(m => m[1]);
  ctx = ctx || vm.createContext({ window: {}, document: undefined, console });
  vm.runInContext(src + '\n;this.__out = {' + names.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : null`).join(',') + '};', ctx);
  return ctx.__out;
}

const SKIP_KEYS = new Set(['id', 'type', 'illustration', 'cta', 'image', 'images', 'theme', 'icon', 'emblem', 'hero', 'topic', 'cat', 'e', 'emoji', 'scene', 'wall', 'floor', 'color', 'animal', 'fur', 'face', 'ears', 'snout', 'marks', 'markColor', 'beak', 'earColor', 'earInner', 'stress', 'lvl', 'href', 'url', 'key', 'kind', 'slots']);
function strings(value, out, key){
  if (typeof value === 'string'){
    if (SKIP_KEYS.has(key)) return;
    if (!/\p{L}{2}/u.test(value)) return;
    if (/^[a-z0-9_\-./]+$/.test(value)) return;      // ids, file names
    if (/[<>{}]/.test(value)) return;                 // html / templates
    out.push(value);
  } else if (Array.isArray(value)) value.forEach(v => strings(v, out, key));
  else if (value && typeof value === 'object') for (const k of Object.keys(value)) strings(value[k], out, k);
}

const list = new Map(); // lang|key -> {lang, key, text, p}
function add(lang, str, p){
  for (const s of VA.speechSentences(VA.cleanForSpeech(str))){
    const text = VA.voiceSentenceNorm(s.text);
    if (!text || !/[\p{L}\p{N}]/u.test(text)) continue;
    const key = VA.voiceKey(s.text);
    const id = lang + '|' + key;
    const had = list.get(id);
    if (had){
      if (had.text !== text) console.warn('KEY COLLISION', key, JSON.stringify(had.text), JSON.stringify(text));
      had.p = Math.min(had.p, p);
    } else list.set(id, { lang, key, text, p });
  }
}

// 0: the new hero games
const games = loadGlobals('js/hero-games-data.js');
for (const lang of LANGS){
  const out = [];
  // Every game's data (HERO_ROUTES, DANGER_SCENES, HELPER_SCENES, SAFETY_SIGNS, FREEZE_CUES, GO_BAG...)
  for (const name of Object.keys(games)) if (name !== 'HELP_CALL_SCRIPT' && games[name] && games[name][lang]) strings(games[name][lang], out);
  const script = JSON.parse(JSON.stringify(games.HELP_CALL_SCRIPT[lang]));
  for (const call of games.HELP_CALLS[lang]) out.push(call.what);
  strings(script, out);
  // Lines the game pages put together themselves.
  for (const sc of games.DANGER_SCENES[lang].concat(games.HELPER_SCENES[lang])) for (const it of sc.items) out.push(it.name + '.');
  for (const it of games.GO_BAG[lang].items) out.push(it.name + '.');
  const ui = loadGlobals('js/page-hero-games.js').HG_UI[lang];
  strings(ui, out);
  ['rule1', 'rule2', 'rule3', 'hrule1', 'hrule2', 'hrule3'].forEach(k => out.push(ui[k] + '.'));
  out.push(ui.bag_done + ' ' + games.GO_BAG[lang].end);
  out.push(ui.call_tips.replace(/ · /g, '. ') + '.');
  out.forEach(s => add(lang, s, 0));
  // Hero Learn reads a card's situation, then this question.
  add(lang, loadGlobals('js/page-learn.js').LN_UI[lang].what_say, 0);
}

// 1: Word Builder (word, meaning, example, the fill-in sentence read with a
// pause, the filled-in sentence, and the question prompts)
{
  const ctxW = vm.createContext({ window: {}, console });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'word-builder-data.js'), 'utf8') + ';this.W = VOCAB_WORDS; this.L = VOCAB_LEVELS;', ctxW);
  const pw = fs.readFileSync(path.join(ROOT, 'js', 'page-words.js'), 'utf8');
  vm.runInContext(pw.match(/function wbFillWith[\s\S]*?\n}/)[0] + ';this.wbFillWith = wbFillWith;', ctxW);
  const wb = loadGlobals('js/page-words.js').WB_UI;
  for (const lang of LANGS){
    const out = [];
    strings(wb[lang], out);
    for (const lv of ctxW.L) for (const u of lv.units){
      out.push(u.title[lang]);
      for (const id of u.words){
        const w = ctxW.W[lang][id];
        out.push(w.w, w.def, w.ex, `${w.w}. ${w.def} ${w.ex}`, `${w.w}. ${w.def}`, w.fill.replace(/_{2,}/g, '…'), ctxW.wbFillWith(w.fill, w.w));
        out.push(lv.id === 'l1' ? wb[lang].which_pic.replace('{w}', w.w) : wb[lang].which_word);
      }
    }
    out.forEach(s => add(lang, s, 1));
  }
}

// 1: Say It words (the word, its syllables / sound-it-out parts, meaning, example)
const words = loadGlobals('js/safety-words.js');
for (const lang of LANGS){
  for (const w of (words.SAFETY_WORDS[lang] || [])){
    [w.w, w.mean, w.ex].filter(Boolean).forEach(s => add(lang, s, 1));
    (w.syl || []).forEach(s => add(lang, s, 1));
    if (w.sounds) w.sounds.split(/[-\s]+/).filter(Boolean).forEach(s => add(lang, s.toLowerCase(), 1));
  }
}

// 2-5: lesson content (level 1 first)
const ctx = vm.createContext({ TOPIC_CONTENT: {} });
for (const f of fs.readdirSync(path.join(ROOT, 'content')).filter(f => f.endsWith('.js'))){
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', f), 'utf8'), ctx);
}
for (const id of Object.keys(ctx.TOPIC_CONTENT)){
  for (const lang of LANGS){
    const c = ctx.TOPIC_CONTENT[id][lang];
    if (!c) continue;
    const levels = (c.story && c.story.levels) || [];
    levels.forEach((lv, i) => {
      const out = []; strings(lv, out);
      // Say It builds extra situations from flashcard `alts` + `slots`
      // (js/say-ladder.js buildPool); record every version it can show.
      const cards = lv.flashcards || [];
      if (cards.some(card => card.alts)) SayLadder.groupPhrases(cards).forEach(ph =>
        SayLadder.buildPool(cards, ph).forEach(f => f.variants.forEach(v => { out.push(v.front); if (v.act) out.push(v.act); })));
      out.forEach(s => add(lang, s, 2 + Math.min(i, 2)));
    });
    const rest = Object.assign({}, c, { story: Object.assign({}, c.story, { levels: [] }) });
    const out = []; strings(rest, out); out.forEach(s => add(lang, s, 3));
  }
}

// 2-4: the hand-written Hero Stories picture books (content/books/<id>.js):
// story pages, questions, answer choices and feedback. js/page-storybook.js
// reads a page as its sentences, adding a full stop where a line has none.
{
  const bdir = path.join(ROOT, 'content', 'books');
  const bctx = vm.createContext({ BOOK_STORIES: {} });
  if (fs.existsSync(bdir)) for (const f of fs.readdirSync(bdir).filter(f => f.endsWith('.js'))){
    vm.runInContext(fs.readFileSync(path.join(bdir, f), 'utf8'), bctx);
  }
  const stop = s => /[.!?…:;]["”»’)]*$/.test(s.trim()) ? s : s.trim() + '.';
  for (const book of Object.values(bctx.BOOK_STORIES)){
    for (const lang of LANGS){
      const pick = x => (x && typeof x === 'object' && x[lang] != null ? x[lang] : null);
      book.levels.forEach((lv, i) => {
        const out = [];
        lv.pages.forEach(pg => (pg[lang] || []).forEach(t => out.push(t)));
        const q = src => {
          [src.q, src.hint, src.why, src.clueWhy, src.guessWhy].map(pick).filter(Boolean).filter(t => !/\{page:/.test(t)).forEach(t => out.push(stop(t)));
          (src.choices || []).map(pick).filter(Boolean).forEach(t => out.push(stop(t)));
          if (src.then) q(src.then);
        };
        (lv.questions || []).concat(lv.recap || []).forEach(q);
        ((lv.learned && lv.learned[lang]) || []).forEach(t => out.push(t));
        out.forEach(t => add(lang, t, 2 + Math.min(i, 2)));
      });
    }
  }
}

// 2: book covers and "The End" (js/page-storybook.js reads the cover as its
// title, "With <hero>" and "Starring <name>", each with a full stop). Only the
// default name Alex can be recorded; a learner's own name uses the device voice.
{
  const ui = loadGlobals('js/i18n.js').UI_STRINGS, sbui = loadGlobals('js/page-storybook.js').SB_UI || {}, heroes = loadGlobals('js/heroes.js').HEROES || {};
  const stop = s => /[.!?…:;]["”»’)]*$/.test(s.trim()) ? s.trim() : s.trim() + '.';
  const bdir = path.join(ROOT, 'content', 'books');
  const bctx = vm.createContext({ BOOK_STORIES: {} });
  if (fs.existsSync(bdir)) for (const f of fs.readdirSync(bdir).filter(f => f.endsWith('.js'))) vm.runInContext(fs.readFileSync(path.join(bdir, f), 'utf8'), bctx);
  for (const lang of LANGS){
    const T = ui[lang] || ui.en, S = sbui[lang] || sbui.en || {};
    const titles = new Set();
    for (const id of Object.keys(ctx.TOPIC_CONTENT)){ const c = ctx.TOPIC_CONTENT[id][lang]; if (c && c.title) titles.add(c.title); }
    for (const book of Object.values(bctx.BOOK_STORIES)) [book].concat(book.levels || []).forEach(lv => { const tt = lv.title && (typeof lv.title === 'string' ? lv.title : (lv.title[lang] || lv.title.en)); if (tt) titles.add(tt); });
    const out = [...titles].map(stop);
    if (S.with_hero) for (const h of Object.values(heroes)){ const hl = h && (h[lang] || h.en); if (hl && hl.name) out.push(stop(S.with_hero.replace('{hero}', hl.name))); }
    if (T.book_starring) out.push(stop(T.book_starring.replace('{name}', 'Alex')));
    if (T.book_the_end) out.push(stop(T.book_the_end));
    out.forEach(t => add(lang, t, 2));
  }
}

// 5: villains, hero tips, glossary, topic index text
for (const file of ['js/villains.js', 'js/heroes.js', 'js/animal-heroes.js', 'js/glossary.js', 'js/topics-index.js', 'js/story.js']){
  let g;
  try { g = loadGlobals(file); } catch (e){ console.warn('skip', file, e.message); continue; }
  for (const name of Object.keys(g)){
    const v = g[name];
    if (!v || typeof v !== 'object') continue;
    for (const lang of LANGS){
      const out = [];
      // Objects keyed by language, or arrays of objects with en/es fields.
      if (v[lang]) strings(v[lang], out);
      else JSON.stringify(v, (k, x) => { if (x && typeof x === 'object' && !Array.isArray(x) && x[lang] && typeof x[lang] !== 'function') strings(x[lang], out, k); return x; });
      out.forEach(s => add(lang, s, 5));
    }
  }
}

// 0: the guided tour's hero lines (js/tour.js), heard on a first visit
{
  const tg = loadGlobals('js/tour.js');
  for (const lang of LANGS){
    const out = [tg.TOUR_UI[lang].choose, tg.TOUR_UI[lang].welcome];
    Object.values(tg.TOUR_STEPS).flat().concat(tg.TOUR_COMMON_END)
      .forEach(st => [st, st.film || {}].forEach(src => ['kid', 'adult'].forEach(m => { if (src[m] && src[m][lang]) out.push(src[m][lang]); })));
    out.forEach(s => add(lang, s, 0));
  }
}

// 0: the break space (js/calmspace.js): "I need a break" activities, read aloud on request
{
  const bg = loadGlobals('js/calmspace.js');
  for (const lang of LANGS){
    const ui = bg.BREAK_UI[lang];
    ['pick', 'rest_pick', 'rest_text', 'rest_done', 'feel_q', 'done', 'upset_title', 'upset_text', 'help_card', 'breathe_in', 'breathe_out']
      .forEach(k => add(lang, ui[k], 0));
    for (const a of Object.values(bg.BREAK_ACTS)){
      if (a.intro) add(lang, a.intro[lang], 0);
      (a.steps || []).forEach(st => add(lang, st.text[lang], 0));
    }
  }
}

// 6: interface text
const i18n = loadGlobals('js/i18n.js');
for (const lang of LANGS){
  const out = []; strings(i18n.UI_STRINGS[lang], out); out.forEach(s => add(lang, s, 6));
}

const rows = [...list.values()].sort((a, b) => a.p - b.p || (a.lang === b.lang ? 0 : a.lang === 'en' ? -1 : 1));
const outDir = path.join(ROOT, 'tools', 'voice');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'sentences.json'), JSON.stringify(rows));
const byP = {};
rows.forEach(r => { const k = r.lang + ' p' + r.p; byP[k] = byP[k] || { n: 0, chars: 0 }; byP[k].n++; byP[k].chars += r.text.length; });
console.log(rows.length, 'sentences');
for (const k of Object.keys(byP).sort()) console.log(k, byP[k].n, 'sentences', Math.round(byP[k].chars / 14 / 60), 'min');
