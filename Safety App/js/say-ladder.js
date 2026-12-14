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

   "Adaptive" means each phrase has its own help step (0 = most help, 4 =
   none) that moves after every try, and the number of repetitions follows
   how the learner is doing rather than a fixed count.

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

  // Per-level session shape. Younger learners get fewer new phrases at once
  // and more repetitions allowed per phrase.
  const LEVEL_PLAN = [
    { maxTargets: 2, repCap: 8, maxReviews: 3 },
    { maxTargets: 3, repCap: 7, maxReviews: 4 },
    { maxTargets: 3, repCap: 6, maxReviews: 4 },
  ];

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
    return { step: 0, cleanDays: [], mastered: false, due: 0, interval: 0, last: 0, tries: 0, history: [] };
  }

  /* ---------- the adaptive rule ---------- */

  // result: 'own' (no help), 'help' (said it after the model / with help),
  // 'notyet' (didn't say it). Returns a new entry; doesn't mutate.
  function applyResult(entry, result, now){
    const e = Object.assign(freshEntry(), entry || {});
    e.cleanDays = (e.cleanDays || []).slice();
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
    } else if (result === 'own'){
      if (e.step >= MAX_STEP){
        if (!e.cleanDays.includes(today)) e.cleanDays.push(today);
        if (e.cleanDays.length >= DAYS_TO_MASTER){
          e.mastered = true;
          e.interval = 3;
          e.due = now + 3 * DAY_MS;
        }
      }
      e.step = Math.min(MAX_STEP, e.step + 1);
    } else if (result === 'help' && e.step === 0){
      // Step 0 is echo practice: the hero always says it first, so saying
      // it along is the success there and earns the first step up.
      e.step = 1;
    } else if (result === 'notyet'){
      e.step = Math.max(0, e.step - 1);
    }
    // Otherwise 'help' keeps the same step: same support, just sooner.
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
      readyAt: 0, trials: 0, done: false, results: [],
      lastCard: -1, cardUses: {},
    }));
    const fillerList = fillers.map(x => ({
      key: x.key, phrase: x.phrase, entry: x.entry, filler: true, echo: echoFillers,
      startStep: x.entry.step, trials: 0, results: [], lastCard: -1, cardUses: {},
    }));

    let clock = 0;
    let fillerPos = 0;
    let lastKey = null;
    let notYetStreak = 0;

    function pickCard(item){
      const options = item.phrase.cards;
      if (options.length === 1) return options[0];
      // Least-used situation first, never the same one twice in a row.
      const ranked = options
        .filter(c => c !== item.lastCard)
        .sort((a, b) => (item.cardUses[a] || 0) - (item.cardUses[b] || 0));
      return ranked[0];
    }

    function next(){
      const open = targets.filter(t => !t.done);
      if (!open.length) return null;
      let item = open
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
      const cardIdx = pickCard(item);
      item.lastCard = cardIdx;
      item.cardUses[cardIdx] = (item.cardUses[cardIdx] || 0) + 1;
      lastKey = item.key;
      // Fillers are known phrases: show them faded, as a quick win.
      const step = item.filler ? (item.echo ? 0 : Math.max(item.entry.step, 3)) : item.entry.step;
      return { item, cardIdx, step, delay: delayFor(step), mask: maskPhrase(item.phrase.text, step) };
    }

    // Records the answer for the trial `next()` returned. `save` writes it.
    function answer(trial, result, save){
      const item = trial.item;
      clock += 1;
      item.trials += 1;
      item.results.push({ r: result, s: trial.step });
      notYetStreak = result === 'notyet' ? notYetStreak + 1 : 0;

      if (item.filler){
        // Echo fillers are exposure only and never change the record.
        if (item.echo) return { result, entry: item.entry, done: false };
        // A miss on a "known" phrase means it isn't known after all.
        if (result !== 'own'){
          const updated = applyResult(item.entry, result, opts.now || Date.now());
          if (save) save(item.key, updated);
          item.entry = updated;
          const idx = fillerList.indexOf(item);
          if (idx >= 0) fillerList.splice(idx, 1);
          targets.push(Object.assign(item, { filler: false, review: false, readyAt: clock + 1, done: false }));
        }
        return { result, entry: item.entry, done: false };
      }

      const updated = applyResult(item.entry, result, opts.now || Date.now());
      item.entry = updated;
      if (save) save(item.key, updated);

      const reachedTop = result === 'own' && trial.step >= MAX_STEP;
      if (reachedTop || item.trials >= plan.repCap){
        item.done = true;
      } else {
        // Misses come back almost right away; successes after a known phrase
        // or two, so there's a short gap to remember across.
        item.readyAt = clock + (result === 'notyet' ? 1 : result === 'help' ? 2 : 2);
      }
      return { result, entry: updated, done: item.done, reachedTop };
    }

    function progress(){
      const total = targets.length;
      const done = targets.filter(t => t.done).length;
      return { total, done };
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

  function resetLevel(topicId, level, lang){
    const store = readStore();
    const prefix = `${topicId}|${level}|${lang}|`;
    Object.keys(store).forEach(k => { if (k.startsWith(prefix)) delete store[k]; });
    writeStore(store);
  }

  root.SayLadder = {
    MAX_STEP, DAYS_TO_MASTER, DELAYS, LEVEL_PLAN,
    normalize, stripQuotes, isSayCard, groupPhrases, maskPhrase, delayFor,
    applyResult, createSession, saveEntry, levelStatus, resetLevel, dayStamp,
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
