/* ==========================================================================
   Say It Ladder: adaptive "what to say" practice for the Flashcards tab.

   Research it follows (small single-case studies, used as design guides):
   - Script fading (Krantz & McClannahan 1993/1998): show the whole phrase,
     then hide words from the END, one step at a time.
   - Progressive time delay / errorless learning (NCAEP 2020 practice list):
     model the phrase right away at first, then wait a little longer before
     helping as the learner succeeds. The learner never sits on a blank.
   - Incremental rehearsal (Burns): mix each phrase being learned with
     phrases the learner already knows, so most tries are successes.
   - Mastery criteria (Fuller & Fienup 2018; Richling et al. 2019): a phrase
     counts as learned only when it is said with no help, fully faded, on
     3 different days.
   - Distributed practice (Haq et al. 2015): learned phrases come back after
     growing gaps (3, 7, 18... days).
   - Multiple exemplars: every card that shares the same `back` is one
     phrase, and its different situations take turns as the prompt.

   - Repetition to a criterion (discrete-trial teaching): help fades only
     after a STREAK of successes at the current step (3 in a row for the
     youngest, 2 later), not after one lucky try.
   - Massed, then expanding practice: a new phrase is said a few times back
     to back first; after that the gap between its tries grows as the
     learner succeeds (expanding rehearsal, Landauer & Bjork).
   - Error correction (model-lead-test): after a "not yet" the same phrase
     comes straight back with more help, so the next try is a success.

   "Adaptive" means each phrase has its own help step (0 = most help, 4 =
   none) and its own streak target. A miss steps the help back AND asks for
   one more success before fading next time; a learner who gets the first
   tries right climbs faster. So the amount of repetition follows the
   learner instead of a fixed count.

   Pure logic + a little browser storage; no DOM. The UI lives in
   js/page-topic.js (renderSay*). Also loadable in Node for tests.
   ========================================================================== */

(function(root){
  const STORE_KEY = 'safetylib_say_ladder_v1';
  const MAX_STEP = 4;
  const DAYS_TO_MASTER = 3;
  const DAY_MS = 86400000;

  // Help steps. delay = seconds the hero waits before saying it for you.
  //   0: hero says it first, you echo (0-second delay, errorless)
  //   1: whole phrase shown, hero waits
  //   2: last part hidden
  //   3: only the start shown
  //   4: nothing shown, just the situation (independent)
  const DELAYS = [0, 3, 4, 5, 6];

  // Per-level session shape (maxTries keeps a session to roughly 5-8
  // minutes; whatever isn't finished carries over to next time). Younger
  // learners get fewer new phrases at once,
  // a longer success streak before help fades (climb), more back-to-back
  // repetitions of a brand-new phrase (mass), and more tries allowed.
  const LEVEL_PLAN = [
    { maxTargets: 2, repCap: 16, maxReviews: 3, climb: 3, mass: 3, maxTries: 32 },
    { maxTargets: 3, repCap: 13, maxReviews: 4, climb: 2, mass: 2, maxTries: 36 },
    { maxTargets: 3, repCap: 11, maxReviews: 4, climb: 2, mass: 2, maxTries: 36 },
  ];
  const MAX_CLIMB = 4;

  function planFor(level){ return LEVEL_PLAN[level] || LEVEL_PLAN[2]; }

  function dayStamp(now){
    const d = new Date(now);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function normalize(text){
    return String(text || '')
      .toLowerCase()
      .replace(/[“”"‘’'«».,!?¡¿:;…]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Outer quotes are presentation, not part of what the learner says.
  function stripQuotes(text){
    return String(text || '').trim().replace(/^[“"«]\s*/, '').replace(/\s*[”"»]$/, '');
  }

  function isSayCard(card){
    return !!(card && (card.say || /^\s*[“"«]/.test(card.back || '')));
  }

  /* ---------- phrases (multiple exemplars) ---------- */

  // Groups a level's cards by spoken phrase. Every situation that leads to
  // the same words is a different example of one phrase.
  function groupPhrases(cards){
    const byKey = new Map();
    (cards || []).forEach((card, idx) => {
      const key = normalize(stripQuotes(card.back));
      if (!key) return;
      if (!byKey.has(key)) byKey.set(key, { key, text: stripQuotes(card.back), cards: [] });
      byKey.get(key).cards.push(idx);
    });
    return Array.from(byKey.values());
  }

  /* ---------- situations (new ones when stuck) ---------- */

  // Every situation a phrase can be practiced in. A "family" is one kind of
  // situation (one card's front, or one of its `alts` templates); a template
  // with {slots} makes many variants ("A stranger at the {place} says...").
  function buildPool(cards, phrase){
    const families = [];
    phrase.cards.forEach(ci => {
      const card = cards[ci];
      families.push({ id: `c${ci}`, cardIdx: ci, variants: [{ id: `c${ci}`, front: card.front, act: card.act || '' }] });
      (card.alts || []).forEach((alt, j) => {
        const tpl = typeof alt === 'string' ? alt : alt.front;
        const act = (typeof alt === 'object' && alt.act) || card.act || '';
        const slots = card.slots || {};
        const names = Array.from(new Set((tpl.match(/\{(\w+)\}/g) || []).map(m => m.slice(1, -1)))).filter(n => (slots[n] || []).length);
        let combos = [[]];
        names.forEach(n => {
          const next = [];
          combos.forEach(c => slots[n].forEach((_, k) => next.push(c.concat(k))));
          combos = next.slice(0, 60);
        });
        const variants = combos.map(c => ({
          id: `c${ci}a${j}:${c.join('.')}`,
          front: names.reduce((txt, n, i) => txt.split(`{${n}}`).join(slots[n][c[i]]), tpl),
          act,
        }));
        families.push({ id: `c${ci}a${j}`, cardIdx: ci, variants });
      });
    });
    return families;
  }

  /* ---------- script fading ---------- */

  // Returns [{ text, hidden }] tokens for the phrase at a help step. Words
  // disappear from the end first, so the learner always gets the opening.
  function maskPhrase(text, step){
    const words = stripQuotes(text).split(/\s+/).filter(Boolean);
    const n = words.length;
    if (!n) return [];
    let visible;
    if (step <= 1) visible = n;
    else if (step >= MAX_STEP) visible = 0;
    else if (step === 2) visible = n === 1 ? 0 : Math.min(n - 1, Math.max(1, Math.ceil(n * 0.6)));
    else visible = n <= 2 ? (n === 1 ? 0 : 1) : Math.max(1, Math.ceil(n * 0.3));
    return words.map((word, i) => {
      if (i < visible) return { text: word, hidden: false };
      // One-word phrases ("No!") keep a first-letter cue at step 2.
      if (n === 1 && step === 2) return { text: word.replace(/^([^A-Za-zÀ-ÿ]*[A-Za-zÀ-ÿ]).*$/, '$1…'), hidden: false, partial: true };
      return { text: word, hidden: true };
    });
  }

  function delayFor(step){ return DELAYS[Math.max(0, Math.min(MAX_STEP, step))]; }

  /* ---------- storage ---------- */

  function readStore(){
    try { return JSON.parse(root.localStorage.getItem(STORE_KEY) || '{}') || {}; }
    catch (err) { return {}; }
  }
  function writeStore(store){
    try { root.localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
    catch (err) { /* storage may be unavailable; practice still works */ }
  }
  function entryKey(topicId, level, lang, phraseKey){ return `${topicId}|${level}|${lang}|${phraseKey}`; }

  function freshEntry(){
    // seen: situation variant id -> times shown. stuck: situations where the
    // learner got stuck ([{ fam, text }]), to switch away from and come back to.
    // streak: successes in a row at the current step.
    return { step: 0, streak: 0, cleanDays: [], mastered: false, due: 0, interval: 0, last: 0, tries: 0, history: [], seen: {}, stuck: [] };
  }

  /* ---------- the adaptive rule ---------- */

  // result: 'own' (no help), 'help' (said it after the model / with help),
  // 'notyet' (didn't say it). need: successes in a row at a step before the
  // help fades (default 1). Returns a new entry; doesn't mutate.
  function applyResult(entry, result, now, need){
    need = Math.max(1, need || 1);
    const e = Object.assign(freshEntry(), entry || {});
    e.cleanDays = (e.cleanDays || []).slice();
    e.seen = Object.assign({}, e.seen || {});
    e.stuck = (e.stuck || []).slice();
    e.history = (e.history || []).slice(-29);
    const before = e.step;
    const today = dayStamp(now);
    e.tries += 1;
    e.last = now;

    if (e.mastered){
      // A spaced review of a learned phrase.
      if (result === 'own'){
        e.interval = Math.min(60, Math.max(3, Math.round((e.interval || 3) * 2.5)));
        e.due = now + e.interval * DAY_MS;
      } else {
        e.mastered = false;
        e.interval = 0;
        e.due = 0;
        e.step = result === 'help' ? 2 : 1;
        e.cleanDays = e.cleanDays.slice(0, result === 'help' ? DAYS_TO_MASTER - 1 : 0);
      }
    } else if (result === 'own' || (result === 'help' && e.step === 0)){
      // A success. (Step 0 is echo practice: the hero always says it first,
      // so saying it along IS the success there.)
      e.streak = (e.streak || 0) + 1;
      if (e.step >= MAX_STEP){
        // A day counts toward "learned" once the phrase was said with no
        // help, streak times in a row, that day.
        if (e.streak >= need && !e.cleanDays.includes(today)) e.cleanDays.push(today);
        if (e.cleanDays.length >= DAYS_TO_MASTER){
          e.mastered = true;
          e.interval = 3;
          e.due = now + 3 * DAY_MS;
        }
      } else if (e.streak >= need){
        e.step += 1;
        e.streak = 0;
      }
    } else if (result === 'notyet'){
      e.step = Math.max(0, e.step - 1);
      e.streak = 0;
    } else {
      // 'help' above step 0: same support next time, streak starts over.
      e.streak = 0;
    }
    e.history.push({ d: today, r: result, s: before });
    return e;
  }

  /* ---------- a practice session ---------- */

  // Picks today's phrases and returns a session object that hands out one
  // trial at a time and reschedules each phrase from the learner's answer.
  function createSession(opts){
    const { topicId, level, lang, cards } = opts;
    const now = opts.now || Date.now();
    const plan = planFor(level);
    const store = opts.store || readStore();
    const phrases = groupPhrases(cards);
    const today = dayStamp(now);

    const info = phrases.map(p => {
      const key = entryKey(topicId, level, lang, p.key);
      const entry = Object.assign(freshEntry(), store[key] || {});
      // A small warm-up step back on a new day: yesterday's last step is
      // usually a little too hard after a night's sleep.
      if (!entry.mastered && entry.last && dayStamp(entry.last) !== today && entry.step > 0){
        entry.step = Math.max(0, entry.step - 1);
      }
      return { phrase: p, key, entry };
    });

    // How many phrases to teach at once follows recent success: fewer when
    // most recent tries were "not yet", one more when nearly all went well.
    const recent = info.flatMap(x => x.entry.history || []).slice(-40)
      .filter(h => h.r !== 'help' || h.s > 0);
    const recentTail = recent.slice(-12);
    const successRate = recentTail.length >= 6
      ? recentTail.filter(h => h.r === 'own' || (h.r === 'help' && h.s === 0)).length / recentTail.length
      : null;
    let maxTargets = plan.maxTargets;
    if (successRate !== null && successRate < 0.4) maxTargets = Math.max(1, maxTargets - 1);
    if (successRate !== null && successRate > 0.85) maxTargets += 1;

    const reviews = info.filter(x => x.entry.mastered && x.entry.due <= now).slice(0, plan.maxReviews);
    // Phrases already said with no help on an earlier day only need a short
    // check today, so they don't use up a "new phrase" slot.
    const consolidating = info.filter(x => !x.entry.mastered && x.entry.cleanDays.length > 0);
    const learning = info.filter(x => !x.entry.mastered && x.entry.tries > 0 && !x.entry.cleanDays.length)
      .sort((a, b) => a.entry.step - b.entry.step);
    const fresh = info.filter(x => !x.entry.mastered && x.entry.tries === 0);
    const working = consolidating.concat(learning.concat(fresh).slice(0, maxTargets));
    // Known phrases sprinkled between target tries (incremental rehearsal):
    // learned ones not due yet, then anything already at a high step.
    let fillers = info.filter(x => x.entry.mastered && !reviews.includes(x));
    if (!fillers.length) fillers = info.filter(x => !working.includes(x) && !reviews.includes(x) && x.entry.step >= 3);
    // Nothing known yet (a first day, or a hard week): other phrases come in
    // as "say it with me" echoes. Every try in between is still a sure win,
    // and the target isn't drilled back to back.
    let echoFillers = false;
    if (!fillers.length){
      fillers = info.filter(x => !working.includes(x) && !reviews.includes(x));
      echoFillers = true;
    }

    // Everything learned and nothing due: offer a short "keep it fresh" round.
    let bonus = false;
    if (!working.length && !reviews.length){
      bonus = true;
      info.slice().sort((a, b) => (a.entry.due || 0) - (b.entry.due || 0)).slice(0, plan.maxTargets).forEach(x => reviews.push(x));
    }

    const targets = working.concat(reviews).map(x => ({
      key: x.key, phrase: x.phrase, entry: x.entry,
      review: x.entry.mastered, startStep: x.entry.step,
      // extra: how many more (or fewer) successes in a row this phrase needs
      // before help fades, adjusted after every try this session.
      extra: 0, massLeft: x.entry.tries === 0 ? plan.mass : 0, repeatNow: false,
      readyAt: 0, trials: 0, done: false, results: [],
      pool: buildPool(cards, x.phrase), lastFam: null, famUses: {}, checkedBack: {},
    }));
    const fillerList = fillers.map(x => ({
      key: x.key, phrase: x.phrase, entry: x.entry, filler: true, echo: echoFillers,
      startStep: x.entry.step, trials: 0, results: [],
      pool: buildPool(cards, x.phrase), lastFam: null, famUses: {}, checkedBack: {},
    }));

    // Successes in a row a phrase needs before its help fades. A learned
    // phrase coming back for review only needs one clean try.
    function needFor(item){
      if (item.review) return 1;
      return Math.max(1, Math.min(MAX_CLIMB, plan.climb + item.extra));
    }

    let clock = 0;
    let fillerPos = 0;
    let lastKey = null;
    let notYetStreak = 0;

    const random = opts.random || Math.random;
    const pickRandom = arr => arr[Math.floor(random() * arr.length)];

    // Chooses the situation for a phrase's next try:
    // - stuck last time ("not yet", or help twice in a row in the same
    //   situation): switch to a DIFFERENT kind of situation, in a version
    //   the learner hasn't seen
    // - said it alone, and a situation was hard before: go back to it once
    //   (does the skill carry over?)
    // - otherwise: the least-used kind, never the same one twice in a row
    function pickScenario(item){
      const pool = item.pool;
      const stuckFams = new Set((item.entry.stuck || []).map(x => x.fam));
      const last = item.results[item.results.length - 1];
      const prev = item.results[item.results.length - 2];
      const stuckNow = last && (last.r === 'notyet'
        || (last.r === 'help' && prev && prev.r === 'help' && prev.fam === last.fam && last.s > 0));
      let reason = 'rotate';
      let candidates;
      if (stuckNow){
        reason = 'switch';
        candidates = pool.filter(f => f.id !== item.lastFam && !stuckFams.has(f.id));
      } else if (last && last.r === 'own' && prev && prev.r === 'own' && !item.filler){
        // Two successes in a row elsewhere: now try the hard one again.
        candidates = pool.filter(f => stuckFams.has(f.id) && f.id !== item.lastFam && !item.checkedBack[f.id]);
        if (candidates.length) reason = 'checkback';
      }
      if (!candidates || !candidates.length){
        if (reason !== 'switch') reason = 'rotate';
        candidates = pool.filter(f => f.id !== item.lastFam && (reason !== 'rotate' || !stuckFams.has(f.id)));
      }
      if (!candidates.length) candidates = pool.filter(f => f.id !== item.lastFam);
      if (!candidates.length) candidates = pool;
      const seen = item.entry.seen || {};
      const unseenIn = f => f.variants.filter(v => !seen[v.id]);
      // Kinds of situation with something new in them first, then least used.
      const ranked = candidates.slice().sort((a, b) =>
        (unseenIn(b).length ? 1 : 0) - (unseenIn(a).length ? 1 : 0)
        || (item.famUses[a.id] || 0) - (item.famUses[b.id] || 0));
      const bestScore = f => [(unseenIn(f).length ? 1 : 0), -(item.famUses[f.id] || 0)].join('|');
      const top = ranked.filter(f => bestScore(f) === bestScore(ranked[0]));
      const family = reason === 'checkback' ? ranked[0] : pickRandom(top);
      const fresh = unseenIn(family);
      // A check-back replays the exact situation that was hard.
      const stuckRec = reason === 'checkback' ? (item.entry.stuck || []).find(x => x.fam === family.id) : null;
      const variant = (stuckRec && family.variants.find(v => v.id === stuckRec.variant))
        || (fresh.length ? pickRandom(fresh)
        : family.variants.slice().sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0))[0]);
      if (reason === 'checkback') item.checkedBack[family.id] = (item.checkedBack[family.id] || 0) + 1;
      item.lastFam = family.id;
      item.famUses[family.id] = (item.famUses[family.id] || 0) + 1;
      return { family: family.id, cardIdx: family.cardIdx, front: variant.front, act: variant.act, variant: variant.id, isNew: !seen[variant.id], reason };
    }

    function next(){
      const open = targets.filter(t => !t.done);
      if (!open.length || clock >= plan.maxTries) return null;
      // Back-to-back repeats are allowed on purpose: a brand-new phrase's
      // first tries, and the retry right after a "not yet".
      let item = open.find(t => t.repeatNow && t.key === lastKey)
        || open
          .filter(t => t.readyAt <= clock && (t.key !== lastKey || open.length === 1))
          .sort((a, b) => a.readyAt - b.readyAt)[0];
      if (!item){
        const usable = fillerList.filter(f => f.key !== lastKey && f.trials < 2);
        if (usable.length){
          item = usable[fillerPos % usable.length];
          fillerPos += 1;
        } else {
          const waiting = open.slice().sort((a, b) => a.readyAt - b.readyAt);
          item = waiting.find(t => t.key !== lastKey) || waiting[0];
        }
      }
      const scenario = pickScenario(item);
      lastKey = item.key;
      // Fillers are known phrases: show them faded, as a quick win.
      const step = item.filler ? (item.echo ? 0 : Math.max(item.entry.step, 3)) : item.entry.step;
      const need = item.filler ? 1 : needFor(item);
      return {
        item, cardIdx: scenario.cardIdx, scenario, step, delay: delayFor(step), mask: maskPhrase(item.phrase.text, step),
        need, streak: item.filler ? 0 : Math.min(item.entry.streak || 0, need), repeat: !!item.repeatNow,
      };
    }

    // Records the answer for the trial `next()` returned. `save` writes it.
    function answer(trial, result, save){
      const item = trial.item;
      clock += 1;
      item.trials += 1;
      const sc = trial.scenario || {};
      item.results.push({ r: result, s: trial.step, fam: sc.family });
      notYetStreak = result === 'notyet' ? notYetStreak + 1 : 0;

      // Situation bookkeeping, saved with the phrase: what's been shown, and
      // which kinds of situation were hard (cleared once said alone there).
      const noteScenario = entry => {
        if (!sc.variant) return entry;
        const e = Object.assign({}, entry, { seen: Object.assign({}, entry.seen || {}), stuck: (entry.stuck || []).slice() });
        e.seen[sc.variant] = (e.seen[sc.variant] || 0) + 1;
        const keys = Object.keys(e.seen);
        if (keys.length > 150) keys.slice(0, keys.length - 150).forEach(k => delete e.seen[k]);
        const prevSame = item.results[item.results.length - 2];
        const stuckHere = result === 'notyet'
          || (result === 'help' && trial.step > 0 && prevSame && prevSame.r === 'help' && prevSame.fam === sc.family);
        if (stuckHere && !e.stuck.some(x => x.fam === sc.family)) e.stuck.push({ fam: sc.family, variant: sc.variant, text: sc.front });
        if (result === 'own') e.stuck = e.stuck.filter(x => x.fam !== sc.family);
        return e;
      };

      if (item.filler){
        // Echo fillers are exposure only and never change the record.
        if (item.echo) return { result, entry: item.entry, done: false, scenario: sc };
        // A miss on a "known" phrase means it isn't known after all.
        if (result !== 'own'){
          const updated = noteScenario(applyResult(item.entry, result, opts.now || Date.now(), plan.climb));
          if (save) save(item.key, updated);
          item.entry = updated;
          const idx = fillerList.indexOf(item);
          if (idx >= 0) fillerList.splice(idx, 1);
          targets.push(Object.assign(item, { filler: false, review: false, readyAt: clock + 1, done: false }));
        }
        return { result, entry: item.entry, done: false, scenario: sc };
      }

      const need = needFor(item);
      const before = item.entry;
      const updated = noteScenario(applyResult(before, result, opts.now || Date.now(), need));
      item.entry = updated;
      if (save) save(item.key, updated);

      const success = result === 'own' || (result === 'help' && trial.step === 0);
      const climbed = updated.step > before.step;
      const dropped = updated.step < before.step;
      // Adapt the streak target for this phrase: a miss asks for one more
      // success before the next fade; a clean start (first 3 tries right,
      // no misses) asks for one fewer.
      let pace = null;
      if (!success && item.extra < 1){ item.extra += 1; pace = 'slower'; }
      else if (success && item.extra >= 0 && plan.climb > 1 && item.results.length === 3
        && item.results.every(r => r.r === 'own' || (r.r === 'help' && r.s === 0))){
        item.extra -= 1; pace = 'faster';
      }

      // Done for today: said with no help at the top step, streak times in a
      // row (or out of tries).
      const reachedTop = result === 'own' && trial.step >= MAX_STEP && (updated.streak || 0) >= need;
      // Before calling it done for today, go back once to a situation that
      // was hard, if there is one (and tries are left).
      const pendingCheck = (updated.stuck || []).some(x => !item.checkedBack[x.fam] && x.fam !== sc.family);
      item.repeatNow = false;
      if (item.massLeft > 0) item.massLeft -= 1;
      if (reachedTop && pendingCheck && item.trials < plan.repCap){
        item.readyAt = clock + 2;
      } else if (reachedTop || item.trials >= plan.repCap){
        item.done = true;
      } else if (result === 'notyet'){
        // Error correction: straight back, with more help.
        item.repeatNow = true;
        item.readyAt = clock;
      } else if (item.massLeft > 0){
        // A brand-new phrase: say it again right away.
        item.repeatNow = true;
        item.readyAt = clock;
      } else {
        // Expanding gaps: the more it's been said right today, the longer
        // until it comes back (1, then 2, then 3 other tries in between).
        const wins = item.results.filter(r => r.r === 'own' || (r.r === 'help' && r.s === 0)).length;
        item.readyAt = clock + (success ? Math.min(3, 1 + Math.floor(wins / 3)) : 1);
      }
      return {
        result, entry: updated, done: item.done, reachedTop, scenario: sc,
        switching: result === 'notyet' && item.pool.length > 1,
        success, climbed, dropped, pace, streak: updated.streak || 0, need: needFor(item), step: updated.step,
      };
    }

    function progress(){
      const total = targets.length;
      const done = targets.filter(t => t.done).length;
      return { total, done, tries: clock, maxTries: plan.maxTries };
    }

    return {
      next, answer, progress, targets, fillers: fillerList, bonus, maxTargets, successRate,
      get notYetStreak(){ return notYetStreak; },
      get trialCount(){ return clock; },
    };
  }

  function saveEntry(key, entry){
    const store = readStore();
    store[key] = entry;
    writeStore(store);
  }

  // All phrases of a level with where the learner is on each (phrase board,
  // grown-up summary).
  function levelStatus(topicId, level, lang, cards){
    const store = readStore();
    return groupPhrases(cards).map(p => {
      const entry = Object.assign(freshEntry(), store[entryKey(topicId, level, lang, p.key)] || {});
      return { phrase: p, entry };
    });
  }

  // One lesson's flashcard progress across levels and languages (the
  // learning plan uses it): phrases practiced, phrases learned (said with no
  // help on DAYS_TO_MASTER days), and when the next learned one is due.
  function topicSummary(topicId){
    const store = readStore();
    const prefix = topicId + '|';
    const best = {};
    Object.keys(store).forEach(k => {
      if (!k.startsWith(prefix)) return;
      const e = store[k] || {};
      if (!e.tries) return;
      const parts = k.split('|');
      const id = parts[1] + '|' + parts.slice(3).join('|');   // level|phrase (either language)
      const cur = best[id];
      if (!cur || (e.mastered && !cur.mastered) || (!!e.mastered === !!cur.mastered && (e.step || 0) > (cur.step || 0))) best[id] = e;
    });
    const list = Object.values(best);
    const mastered = list.filter(e => e.mastered);
    return {
      phrases: list.length,
      mastered: mastered.length,
      nextDue: mastered.length ? Math.min.apply(null, mastered.map(e => e.due || 0)) : 0,
      last: list.length ? Math.max.apply(null, list.map(e => e.last || 0)) : 0,
    };
  }

  function resetLevel(topicId, level, lang){
    const store = readStore();
    const prefix = `${topicId}|${level}|${lang}|`;
    Object.keys(store).forEach(k => { if (k.startsWith(prefix)) delete store[k]; });
    writeStore(store);
  }

  root.SayLadder = {
    MAX_STEP, DAYS_TO_MASTER, DELAYS, LEVEL_PLAN, MAX_CLIMB,
    normalize, stripQuotes, isSayCard, groupPhrases, buildPool, maskPhrase, delayFor,
    applyResult, createSession, saveEntry, levelStatus, resetLevel, dayStamp, topicSummary,
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* ==========================================================================
   Grown-up's own voice (idea from photo/voice story apps like Pictello):
   record a phrase once, and it plays as the model instead of the app voice.
   Stored only on this device, in IndexedDB.
   ========================================================================== */
(function(root){
  if (typeof window === 'undefined') return;
  const DB_NAME = 'safetylib_my_voice';
  const STORE = 'clips';
  const known = new Set();
  let dbPromise = null;

  function openDb(){
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB){ reject(new Error('no indexedDB')); return; }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    dbPromise.then(db => {
      const tx = db.transaction(STORE, 'readonly');
      const keysReq = tx.objectStore(STORE).getAllKeys();
      keysReq.onsuccess = () => { (keysReq.result || []).forEach(k => known.add(k)); };
    }).catch(() => {});
    return dbPromise;
  }
  function clipKey(lang, text){ return `${lang}|${SayLadder.normalize(SayLadder.stripQuotes(text))}`; }

  function put(key, blob){
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(blob, key);
      tx.oncomplete = () => { known.add(key); resolve(); };
      tx.onerror = () => reject(tx.error);
    }));
  }
  function get(key){
    return openDb().then(db => new Promise((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    }));
  }
  function remove(key){
    return openDb().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = () => { known.delete(key); resolve(); };
      tx.onerror = () => reject(tx.error);
    }));
  }

  let currentAudio = null;
  function stop(){
    if (currentAudio){ try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
  }
  // Resolves true when a recording played to the end, false if there's none.
  function play(lang, text){
    const key = clipKey(lang, text);
    if (!known.has(key)) return Promise.resolve(false);
    return get(key).then(blob => new Promise(resolve => {
      if (!blob){ resolve(false); return; }
      stop();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      currentAudio = audio;
      const done = ok => { URL.revokeObjectURL(url); if (currentAudio === audio) currentAudio = null; resolve(ok); };
      audio.onended = () => done(true);
      audio.onerror = () => done(false);
      audio.play().catch(() => done(false));
    })).catch(() => false);
  }

  const RECORDING_SUPPORTED = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

  // Starts recording; returns a promise for a { stop() } handle whose stop()
  // resolves once the clip is saved.
  function record(lang, text){
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      const chunks = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.start();
      return {
        stop(){
          return new Promise(resolve => {
            rec.onstop = () => {
              stream.getTracks().forEach(tr => tr.stop());
              const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
              put(clipKey(lang, text), blob).then(() => resolve(true), () => resolve(false));
            };
            rec.stop();
          });
        },
      };
    });
  }

  root.MyVoice = {
    RECORDING_SUPPORTED,
    has: (lang, text) => known.has(clipKey(lang, text)),
    play, stop, record,
    remove: (lang, text) => remove(clipKey(lang, text)),
    ready: () => openDb().then(() => true, () => false),
  };
  openDb().catch(() => {});
})(typeof window !== 'undefined' ? window : globalThis);
