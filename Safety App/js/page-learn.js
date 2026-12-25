/* ==========================================================================
   Safety Superheroes — Hero Learn (learn.html)
   A "learn mode" for each lesson's hero-phrase flashcards (the 10 cards per
   grade band in content/<id>.js, story.levels[n].flashcards). Every card is
   a situation (front) and the words a hero says (back), plus what to do.

   Each card climbs three steps, saved in this browser only:
     0 New       -> "Meet it":     see the situation AND the phrase, hear it
     1 Met       -> "Pick it":     choose the phrase from 2-3 choices
     2 Familiar  -> "Remember it": say it, flip the card, check yourself
     3 Mastered
   A round takes up to 5 cards that aren't mastered and walks each one up
   the steps. A miss never loses anything: it shows the answer and the card
   comes back later in the round. No timer, no score to lose.

     learn.html                 -> pick a lesson (and a grade band)
     learn.html?id=X&level=N    -> learn that lesson's cards
   ========================================================================== */

const LN_UI = {
  en: {
    title: 'Hero Learn', lead: 'Learn the words a hero says, one card at a time. Cards you miss come back until you know them.',
    pick_level: 'Choose a level', all_games: '← All games', all_lessons: '← All lessons',
    mastered_of: '{n} of {total} mastered', start: 'Start', keep_going: 'Keep going', review: 'Practice again',
    seg_new: 'New', seg_learning: 'Learning', seg_mastered: 'Mastered',
    step_meet: 'Meet it', step_pick: 'Pick it', step_recall: 'Remember it',
    hero_says: 'A hero says:', what_say: 'What would a hero say?', what_do: 'What to do:',
    got_it: 'Got it ▶', next: 'Next ▶', read: '🔊 Read to me',
    say_first: 'Say it out loud first. Then flip the card.', flip: '🔄 Flip the card',
    knew: '✅ I knew it', still: '🔁 Still learning',
    right: 'Yes! That’s it.', not_quite: 'Not quite. Here’s the hero phrase:', back_later: 'This card will come back soon.',
    round_done: 'Round done!', round_lead: 'Great work, hero. Here’s how your cards are doing.',
    all_done: 'You mastered every card!', all_done_lead: 'You know all {total} hero phrases for {lesson}.',
    other_lesson: 'Pick another lesson', reset_q: 'Start this lesson over from New?',
    card_n: 'Card {n} of {total}', loading: 'Loading…', not_found: 'That lesson could not be found.',
    lesson_count: '{n} lessons', level_word: 'Level {n}', progress_label: 'Your cards',
  },
  es: {
    title: 'Aprende con tu héroe', lead: 'Aprende las palabras que dice un héroe, una tarjeta a la vez. Las que fallas vuelven hasta que te las sepas.',
    pick_level: 'Elige un nivel', all_games: '← Todos los juegos', all_lessons: '← Todas las lecciones',
    mastered_of: '{n} de {total} dominadas', start: 'Empezar', keep_going: 'Seguir', review: 'Practicar otra vez',
    seg_new: 'Nuevas', seg_learning: 'Aprendiendo', seg_mastered: 'Dominadas',
    step_meet: 'Conócela', step_pick: 'Elígela', step_recall: 'Recuérdala',
    hero_says: 'Un héroe dice:', what_say: '¿Qué diría un héroe?', what_do: 'Qué hacer:',
    got_it: 'Entendido ▶', next: 'Siguiente ▶', read: '🔊 Léemelo',
    say_first: 'Primero dilo en voz alta. Luego voltea la tarjeta.', flip: '🔄 Voltear la tarjeta',
    knew: '✅ Me la sabía', still: '🔁 Sigo aprendiendo',
    right: '¡Sí! Esa es.', not_quite: 'Casi. Esta es la frase del héroe:', back_later: 'Esta tarjeta volverá pronto.',
    round_done: '¡Ronda terminada!', round_lead: 'Buen trabajo, héroe. Así van tus tarjetas.',
    all_done: '¡Dominaste todas las tarjetas!', all_done_lead: 'Te sabes las {total} frases de héroe de {lesson}.',
    other_lesson: 'Elegir otra lección', reset_q: '¿Empezar esta lección otra vez desde cero?',
    card_n: 'Tarjeta {n} de {total}', loading: 'Cargando…', not_found: 'No se encontró esa lección.',
    lesson_count: '{n} lecciones', level_word: 'Nivel {n}', progress_label: 'Tus tarjetas',
  },
};
function lnT(key, vars){
  const lang = getLang();
  let s = (LN_UI[lang] && LN_UI[lang][key]) || LN_UI.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.split(`{${k}}`).join(vars[k]); });
  return s;
}

const LN_KEY = 'safetylib_learn_v1';
const LN_ROUND = 5;
function lnStore(){ try { return JSON.parse(localStorage.getItem(LN_KEY)) || {}; } catch (e) { return {}; } }
function lnSave(all){ try { localStorage.setItem(LN_KEY, JSON.stringify(all)); } catch (e) {} }
// Cards are remembered by a short hash of their English-or-Spanish front, so
// an edited card simply starts over as New instead of inheriting a stale step.
function lnHash(s){ let h = 2166136261; for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
function lnDeckKey(id, level){ return `${getLang()}:${id}:${level}`; }
function lnStages(id, level){ return lnStore()[lnDeckKey(id, level)] || {}; }
function lnSetStage(id, level, card, stage){
  const all = lnStore(), k = lnDeckKey(id, level);
  all[k] = all[k] || {}; all[k][lnHash(card.front)] = stage; lnSave(all);
}
function lnStageOf(stages, card){ return stages[lnHash(card.front)] || 0; }
function lnCounts(cards, stages){
  const c = { fresh: 0, learning: 0, mastered: 0 };
  cards.forEach(card => { const s = lnStageOf(stages, card); if (s >= 3) c.mastered++; else if (s > 0) c.learning++; else c.fresh++; });
  return c;
}
function lnShuffle(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function lnDefaultLevel(){
  const b = typeof getAgeBand === 'function' ? getAgeBand() : 'all';
  return b === 'teen' ? 2 : b === 'youth' ? 1 : 0;
}
function lnLessonTitle(id){ const s = getTopicSummary(id, getLang()); return (s && s.title) || id; }
function lnSay(text){ if (typeof stopSpeaking === 'function') stopSpeaking(); if (typeof speak === 'function') speak(text); }
function lnReadBtn(text){ return `<button type="button" class="ln-read" data-ln-read="${escapeHtml(text)}">${escapeHtml(lnT('read'))}</button>`; }
function lnWireRead(root){
  root.querySelectorAll('[data-ln-read]').forEach(b => {
    b.addEventListener('click', () => speakOrStop(() => speak(b.dataset.lnRead)));
    if (typeof maybeAutoRead === 'function') maybeAutoRead(b);
  });
}
function lnBar(cards, stages){
  const c = lnCounts(cards, stages);
  const seg = (cls, v, key) => v ? `<span class="ln-bar__seg ln-bar__seg--${cls}" style="flex:${v}" title="${escapeHtml(lnT(key))}: ${v}"></span>` : '';
  return `<div class="ln-progress">
    <div class="ln-bar" role="img" aria-label="${escapeHtml(`${lnT('seg_mastered')} ${c.mastered}, ${lnT('seg_learning')} ${c.learning}, ${lnT('seg_new')} ${c.fresh}`)}">
      ${seg('mastered', c.mastered, 'seg_mastered')}${seg('learning', c.learning, 'seg_learning')}${seg('new', c.fresh, 'seg_new')}
    </div>
    <ul class="ln-legend" aria-hidden="true">
      <li><span class="ln-dot ln-dot--new"></span>${escapeHtml(lnT('seg_new'))} <b>${c.fresh}</b></li>
      <li><span class="ln-dot ln-dot--learning"></span>${escapeHtml(lnT('seg_learning'))} <b>${c.learning}</b></li>
      <li><span class="ln-dot ln-dot--mastered"></span>${escapeHtml(lnT('seg_mastered'))} <b>${c.mastered}</b></li>
    </ul>
  </div>`;
}
function lnCardsFor(id, level){
  const c = getTopicContent(id, getLang());
  const lv = c && c.story && c.story.levels && c.story.levels[level];
  return ((lv && lv.flashcards) || []).filter(card => card.front && card.back);
}

function initLearnPage(){
  const root = document.querySelector('[data-learn-root]');
  if (!root) return;
  const qs = new URLSearchParams(location.search);
  const id = qs.get('id'), level = Math.max(0, Math.min(2, parseInt(qs.get('level'), 10) || 0));
  const render = () => { if (typeof stopSpeaking === 'function') stopSpeaking(); id ? lnOpen(root, id, level) : lnPicker(root); };
  render();
  window.addEventListener('safetylib:langchange', render);
}

/* ---------- Lesson picker ---------------------------------------------- */
let lnPickLevel = null;
function lnPicker(root){
  const lang = getLang();
  if (lnPickLevel === null) lnPickLevel = lnDefaultLevel();
  const band = typeof getAgeBand === 'function' ? getAgeBand() : 'all';
  const metas = TOPICS.filter(m => typeof topicMatchesAgeBand !== 'function' || topicMatchesAgeBand(m, band));
  const store = lnStore();
  const lvl = lnPickLevel;
  root.innerHTML = `
    <div class="hg-toolbar"><a class="hg-back" href="games.html">${escapeHtml(lnT('all_games'))}</a></div>
    <section class="ln-head">
      <h1>${escapeHtml(lnT('title'))}</h1>
      <p>${escapeHtml(lnT('lead'))}</p>
    </section>
    <div class="ln-levels" role="group" aria-label="${escapeHtml(lnT('pick_level'))}">
      ${[0, 1, 2].map(i => `<button type="button" class="ln-level ${i === lvl ? 'is-on' : ''}" aria-pressed="${i === lvl}" data-ln-level="${i}">
        <b>${escapeHtml(lnT('level_word', { n: i + 1 }))}</b><small>${escapeHtml(t(`level${i + 1}_desc`).split(' — ')[0])}</small></button>`).join('')}
    </div>
    <ul class="ln-lessons">
      ${metas.map(meta => {
        const st = store[`${lang}:${meta.id}:${lvl}`] || {};
        const m = Object.values(st).filter(v => v >= 3).length, seen = Object.keys(st).length;
        const pct = Math.min(100, m * 10);
        return `<li><a class="ln-lesson" data-theme="${meta.theme}" href="learn.html?id=${encodeURIComponent(meta.id)}&level=${lvl}">
          <span class="ln-lesson__pic" ${meta.image ? `style="background-image:url('${meta.image}')"` : ''} aria-hidden="true"></span>
          <span class="ln-lesson__hero" aria-hidden="true">${typeof heroPortraitHtml === 'function' ? heroPortraitHtml(meta.id, lang, meta.theme, 54) : '🦸'}</span>
          <span class="ln-lesson__title">${escapeHtml(lnLessonTitle(meta.id))}</span>
          <span class="ln-lesson__meter" aria-hidden="true"><span style="width:${pct}%"></span></span>
          <span class="ln-lesson__count">${m >= 10 ? '⭐ ' : ''}${escapeHtml(seen ? lnT('mastered_of', { n: m, total: 10 }) : lnT('start'))}</span>
        </a></li>`;
      }).join('')}
    </ul>`;
  root.querySelectorAll('[data-ln-level]').forEach(b => b.addEventListener('click', () => {
    lnPickLevel = +b.dataset.lnLevel; lnPicker(root);
    const on = root.querySelector('.ln-level.is-on'); if (on) on.focus();
  }));
}

/* ---------- One lesson ------------------------------------------------- */
let lnState = null;
function lnOpen(root, id, level){
  const meta = typeof getTopicMeta === 'function' ? getTopicMeta(id) : null;
  if (!meta){ root.innerHTML = `<div class="hg-toolbar"><a class="hg-back" href="learn.html">${escapeHtml(lnT('all_lessons'))}</a></div><p class="note-box">${escapeHtml(lnT('not_found'))}</p>`; return; }
  root.innerHTML = `<p class="ln-loading">${escapeHtml(lnT('loading'))}</p>`;
  // Wrong choices come from two other lessons, so a choice is never a phrase
  // that would ALSO be right for this situation (every phrase in a lesson is
  // a safe one), plus -- from level 2 up -- one from this lesson.
  const others = lnShuffle(TOPICS.filter(m => m.id !== id)).slice(0, 2).map(m => m.id);
  Promise.all([id].concat(others).map(x => ensureTopicContentLoaded(x).catch(() => null))).then(() => {
    const cards = lnCardsFor(id, level);
    const decoys = [];
    others.forEach(o => lnCardsFor(o, level).forEach(c => decoys.push(c.back)));
    lnState = { root, id, level, meta, cards, decoys };
    lnIntro();
  });
}

function lnShell(inner, stepLabel){
  const s = lnState;
  return `
    <div class="hg-toolbar"><a class="hg-back" href="learn.html">${escapeHtml(lnT('all_lessons'))}</a></div>
    <section class="ln-stage" data-theme="${s.meta.theme}">
      <header class="ln-stage__top">
        <span class="ln-stage__hero" aria-hidden="true">${heroPortraitHtml(s.id, getLang(), s.meta.theme, 56)}</span>
        <span class="ln-stage__name"><b>${escapeHtml(lnLessonTitle(s.id))}</b><small>${escapeHtml(lnT('level_word', { n: s.level + 1 }))}${stepLabel ? ` · ${escapeHtml(stepLabel)}` : ''}</small></span>
      </header>
      ${lnBar(s.cards, lnStages(s.id, s.level))}
      ${inner}
    </section>`;
}

function lnIntro(){
  const s = lnState, stages = lnStages(s.id, s.level), c = lnCounts(s.cards, stages);
  if (!s.cards.length){ s.root.innerHTML = lnShell(`<p class="note-box">${escapeHtml(lnT('not_found'))}</p>`); return; }
  if (c.mastered >= s.cards.length) return lnAllDone();
  s.root.innerHTML = lnShell(`
    <div class="ln-intro">
      <h1 class="ln-intro__title" tabindex="-1">${escapeHtml(lnT('title'))}: ${escapeHtml(lnLessonTitle(s.id))}</h1>
      <ol class="ln-steps">
        <li><span aria-hidden="true">👀</span> ${escapeHtml(lnT('step_meet'))}</li>
        <li><span aria-hidden="true">👆</span> ${escapeHtml(lnT('step_pick'))}</li>
        <li><span aria-hidden="true">🧠</span> ${escapeHtml(lnT('step_recall'))}</li>
      </ol>
      <button type="button" class="btn btn-primary ln-go" data-ln-go>${escapeHtml(c.fresh === s.cards.length ? lnT('start') : lnT('keep_going'))} ▶</button>
    </div>`);
  s.root.querySelector('[data-ln-go]').addEventListener('click', lnStartRound);
}

// A round: up to LN_ROUND cards that aren't mastered (cards already in
// progress first), each walked up from wherever it is. Finishing a step
// sends the card's NEXT step to the back of the line, so a brand-new card
// gets meet -> pick -> remember within one round, spaced out by the others.
function lnStartRound(){
  const s = lnState, stages = lnStages(s.id, s.level);
  const open = s.cards.filter(c => lnStageOf(stages, c) < 3);
  const pick = open.filter(c => lnStageOf(stages, c) > 0).concat(lnShuffle(open.filter(c => lnStageOf(stages, c) === 0))).slice(0, LN_ROUND);
  s.queue = lnShuffle(pick);
  s.misses = new Map();
  s.done = 0;
  lnNext();
}

function lnNext(){
  const s = lnState;
  if (!s.queue.length) return lnRoundDone();
  const card = s.queue.shift();
  const stage = lnStageOf(lnStages(s.id, s.level), card);
  if (stage >= 3) return lnNext();
  if (stage === 0) lnMeet(card); else if (stage === 1) lnPick(card); else lnRecall(card);
  // Each new card starts with the whole game box in view (on a phone the
  // buttons would otherwise sit below the screen edge).
  const st = s.root.querySelector('.ln-stage');
  if (st){ const r = st.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) window.scrollTo({ top: Math.max(0, scrollY + r.top - 8), behavior: 'auto' }); }
  const h = s.root.querySelector('.ln-card__front, .ln-intro__title');
  if (h){ h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
}

function lnAdvance(card, to){
  const s = lnState;
  lnSetStage(s.id, s.level, card, to);
  if (to < 3) s.queue.push(card);
  s.done++;
}

function lnMiss(card){
  const s = lnState, n = (s.misses.get(card) || 0) + 1;
  s.misses.set(card, n);
  lnSetStage(s.id, s.level, card, 1);
  // Come back after a couple of other cards, not straight away.
  if (n <= 2) s.queue.splice(Math.min(2, s.queue.length), 0, card);
}

function lnCardHtml(card, opts){
  opts = opts || {};
  return `<div class="ln-card ${opts.flip ? 'ln-card--flip' : ''}" data-ln-card>
    <div class="ln-card__inner">
      <div class="ln-card__face ln-card__face--front">
        <p class="ln-card__kicker">${escapeHtml(opts.kicker || '')}</p>
        <p class="ln-card__front">${escapeHtml(card.front)}</p>
        ${opts.showBack ? `<p class="ln-card__says">${escapeHtml(lnT('hero_says'))}</p><p class="ln-card__back">${escapeHtml(card.back)}</p>${card.act ? `<p class="ln-card__act"><b>${escapeHtml(lnT('what_do'))}</b> ${escapeHtml(card.act)}</p>` : ''}` : ''}
      </div>
      ${opts.flip ? `<div class="ln-card__face ln-card__face--back" aria-hidden="true">
        <p class="ln-card__says">${escapeHtml(lnT('hero_says'))}</p>
        <p class="ln-card__back">${escapeHtml(card.back)}</p>
        ${card.act ? `<p class="ln-card__act"><b>${escapeHtml(lnT('what_do'))}</b> ${escapeHtml(card.act)}</p>` : ''}
      </div>` : ''}
    </div>
  </div>`;
}

function lnMeet(card){
  const s = lnState;
  s.root.innerHTML = lnShell(`
    ${lnCardHtml(card, { kicker: '👀 ' + lnT('step_meet'), showBack: true })}
    <div class="ln-actions">${lnReadBtn(`${card.front} ${card.back} ${card.act || ''}`)}
      <button type="button" class="btn btn-primary" data-ln-ok>${escapeHtml(lnT('got_it'))}</button></div>`, lnT('step_meet'));
  lnWireRead(s.root);
  s.root.querySelector('[data-ln-ok]').addEventListener('click', () => { lnAdvance(card, 1); lnNext(); });
}

function lnPick(card){
  const s = lnState;
  const n = s.level === 0 ? 1 : 2; // wrong choices: Pre-K sees 2 choices, older 3
  const same = s.level >= 1 ? lnShuffle(s.cards.filter(c => c !== card && c.back !== card.back).map(c => c.back)).slice(0, s.level >= 2 ? 1 : 0) : [];
  const pool = lnShuffle(s.decoys.filter(b => b !== card.back && !same.includes(b)));
  const wrong = same.concat(pool).slice(0, n);
  const choices = lnShuffle([{ t: card.back, ok: true }].concat(wrong.map(w => ({ t: w, ok: false }))));
  s.root.innerHTML = lnShell(`
    ${lnCardHtml(card, { kicker: '👆 ' + lnT('what_say') })}
    <div class="ln-actions ln-actions--top">${lnReadBtn(`${card.front} ${lnT('what_say')}`)}</div>
    <div class="ln-choices">${choices.map((c, i) => `<button type="button" class="ln-choice" data-ln-choice="${i}">${escapeHtml(c.t)}</button>`).join('')}</div>
    <div class="ln-feedback" aria-live="polite"></div>`, lnT('step_pick'));
  lnWireRead(s.root);
  const fb = s.root.querySelector('.ln-feedback'), btns = [...s.root.querySelectorAll('[data-ln-choice]')];
  btns.forEach(b => b.addEventListener('click', () => {
    const c = choices[+b.dataset.lnChoice];
    btns.forEach(x => { x.disabled = true; if (choices[+x.dataset.lnChoice].ok) x.classList.add('is-right'); });
    if (c.ok){
      if (typeof playCorrectDing === 'function') playCorrectDing();
      fb.className = 'ln-feedback ln-feedback--right';
      fb.innerHTML = `<strong>✅ ${escapeHtml(lnT('right'))}</strong>${card.act ? ` ${escapeHtml(card.act)}` : ''}`;
      lnSay(`${card.back} ${card.act || ''}`);
      lnAdvance(card, 2);
    } else {
      b.classList.add('is-wrong');
      fb.className = 'ln-feedback ln-feedback--think';
      fb.innerHTML = `<strong>🤔 ${escapeHtml(lnT('not_quite'))}</strong> “${escapeHtml(card.back.replace(/^[“"«]|[”"»]$/g, ''))}” <em>${escapeHtml(lnT('back_later'))}</em>`;
      lnSay(card.back);
      lnMiss(card);
    }
    fb.insertAdjacentHTML('beforeend', `<p><button type="button" class="btn btn-primary" data-ln-next>${escapeHtml(lnT('next'))}</button></p>`);
    const nx = fb.querySelector('[data-ln-next]'); nx.addEventListener('click', lnNext); nx.focus();
  }));
}

function lnRecall(card){
  const s = lnState;
  s.root.innerHTML = lnShell(`
    ${lnCardHtml(card, { kicker: '🧠 ' + lnT('what_say'), flip: true })}
    <p class="ln-hint">${escapeHtml(lnT('say_first'))}</p>
    <div class="ln-actions" data-ln-flip-row>${lnReadBtn(`${card.front} ${lnT('what_say')}`)}
      <button type="button" class="btn btn-primary" data-ln-flip>${escapeHtml(lnT('flip'))}</button></div>
    <div class="ln-actions" data-ln-grade hidden>
      <button type="button" class="ln-grade ln-grade--still" data-ln-still>${escapeHtml(lnT('still'))}</button>
      <button type="button" class="ln-grade ln-grade--knew" data-ln-knew>${escapeHtml(lnT('knew'))}</button>
    </div>`, lnT('step_recall'));
  lnWireRead(s.root);
  const cardEl = s.root.querySelector('[data-ln-card]');
  s.root.querySelector('[data-ln-flip]').addEventListener('click', () => {
    cardEl.classList.add('is-flipped');
    cardEl.querySelector('.ln-card__face--front').setAttribute('aria-hidden', 'true');
    cardEl.querySelector('.ln-card__face--back').removeAttribute('aria-hidden');
    s.root.querySelector('[data-ln-flip-row]').hidden = true;
    s.root.querySelector('.ln-hint').hidden = true;
    const g = s.root.querySelector('[data-ln-grade]'); g.hidden = false;
    lnSay(`${card.back} ${card.act || ''}`);
    g.querySelector('[data-ln-knew]').focus();
  });
  s.root.querySelector('[data-ln-knew]').addEventListener('click', () => {
    if (typeof playCorrectDing === 'function') playCorrectDing();
    lnAdvance(card, 3); lnNext();
  });
  s.root.querySelector('[data-ln-still]').addEventListener('click', () => { lnMiss(card); lnNext(); });
}

function lnRoundDone(){
  const s = lnState, stages = lnStages(s.id, s.level), c = lnCounts(s.cards, stages);
  if (c.mastered >= s.cards.length) return lnAllDone();
  if (typeof playCompletionChime === 'function') playCompletionChime();
  s.root.innerHTML = lnShell(`
    <div class="ln-done">
      <p class="ln-done__burst" aria-hidden="true">🌟</p>
      <h1 class="ln-intro__title" tabindex="-1">${escapeHtml(lnT('round_done'))}</h1>
      <p>${escapeHtml(lnT('round_lead'))}</p>
      <p class="ln-done__big">${escapeHtml(lnT('mastered_of', { n: c.mastered, total: s.cards.length }))}</p>
      <div class="ln-actions">
        <a class="btn btn-secondary" href="learn.html">${escapeHtml(lnT('other_lesson'))}</a>
        <button type="button" class="btn btn-primary" data-ln-go>${escapeHtml(lnT('keep_going'))} ▶</button>
      </div>
    </div>`);
  s.root.querySelector('[data-ln-go]').addEventListener('click', lnStartRound);
  s.root.querySelector('.ln-intro__title').focus({ preventScroll: true });
}

function lnAllDone(){
  const s = lnState;
  if (typeof playCompletionChime === 'function') playCompletionChime();
  s.root.innerHTML = lnShell(`
    <div class="ln-done ln-done--all">
      <p class="ln-done__burst" aria-hidden="true">🏆</p>
      <h1 class="ln-intro__title" tabindex="-1">${escapeHtml(lnT('all_done'))}</h1>
      <p>${escapeHtml(lnT('all_done_lead', { total: s.cards.length, lesson: lnLessonTitle(s.id) }))}</p>
      <div class="ln-actions">
        <a class="btn btn-secondary" href="learn.html">${escapeHtml(lnT('other_lesson'))}</a>
        <button type="button" class="btn btn-primary" data-ln-again>🔁 ${escapeHtml(lnT('review'))}</button>
      </div>
    </div>`);
  s.root.querySelector('[data-ln-again]').addEventListener('click', () => {
    // Practice again: every card goes back to "Pick it" (no need to meet
    // cards the learner already knows), then climbs to Mastered again.
    s.cards.forEach(card => lnSetStage(s.id, s.level, card, 1));
    lnStartRound();
  });
  s.root.querySelector('.ln-intro__title').focus({ preventScroll: true });
}
