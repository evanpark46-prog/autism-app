/* ==========================================================================
   Safety Superheroes — Fun Practice & Review extras (worksheets + teacher guide)
   Per-lesson extras live in content/practice/<id>.js and register:
     PRACTICE_EXTRAS[id] = {
       motto      { en, es }           a short chant to remember the lesson
       tips       [{ icon, en, es }]   Hero Review Tips (3–5), kid words
       vocab      [{ word:{en,es}, mean:{en,es} }]   4–6 words for Word Match
       safeOrNot  [{ safe, en, es }]   8 short situations to sort (new ones,
                                       not the lesson's scenario choices)
       fillBlank  [{ en, es, answer:{en,es} }]   5 sentences with one ___
       challenge  [{ icon, en, es }]   3 try-it-at-home missions
       riddle     { q:{en,es}, a:{en,es} }
       draw       { en, es }           a drawing prompt
       talk       [{ en, es }]         3 discussion questions (teacher guide)
     }
   Reading questions come from content/book-q/<id>.js (BOOK_QUESTIONS).
   Check every file with: node tools/check-practice-extras.js
   ========================================================================== */
var PRACTICE_EXTRAS = {};
var BOOK_QUESTIONS = {};
const PX_LOADING = {};
function pxLoadScript(src){
  if (!PX_LOADING[src]){
    PX_LOADING[src] = new Promise(resolve => {
      const s = document.createElement('script');
      s.src = src; s.onload = () => resolve(true); s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }
  return PX_LOADING[src];
}
// Loads the lesson, its extras and its reading questions (missing files are fine).
function loadPracticeExtras(id){
  return Promise.all([
    typeof ensureTopicContentLoaded === 'function' ? ensureTopicContentLoaded(id) : null,
    PRACTICE_EXTRAS[id] ? null : pxLoadScript(`content/practice/${id}.js`),
    BOOK_QUESTIONS[id] ? null : pxLoadScript(`content/book-q/${id}.js`),
  ]);
}
// { en, es } -> text in the current language
function pxL(v, lang){ return v == null ? '' : (typeof v === 'string' ? v : (v[lang] != null ? v[lang] : v.en)); }
// Stable shuffle (same order every print, so the answer key matches): seeded by the lesson id.
function pxShuffle(arr, seedStr){
  let h = 2166136261; for (const ch of String(seedStr)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
