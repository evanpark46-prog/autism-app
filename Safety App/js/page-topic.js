/* ==========================================================================
   Safety Superheroes — Topic page (topic.html)
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* Topic page                                                             */
/* ---------------------------------------------------------------------- */

function initTopicPage(){
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  // No id at all -> friendly default (first topic). An id that doesn't match
  // any known topic is a broken/stale link -- redirect home instead of
  // silently rendering an unrelated topic.
  const meta = requestedId ? getTopicMeta(requestedId) : TOPICS[0];
  if (!meta){
    window.location.href = 'index.html';
    return;
  }

  const heroEl = document.querySelector('[data-topic-hero]');
  const titleEl = document.querySelector('[data-topic-title]');
  const taglineEl = document.querySelector('[data-topic-tagline]');
  const heroBuddyEl = document.querySelector('[data-hero-buddy]');

  trackEvent(meta.id, 'topic_open');

  let mode = 'story';
  const storyState = {
    level: null, index: 0, answered: false, lastCorrect: false, trackedComplete: false,
    missed: [], missedSteps: new Set(),
  };
  let activeTypewriterClear = null;
  function stopActiveTypewriter(){
    if (activeTypewriterClear){ activeTypewriterClear(); activeTypewriterClear = null; }
  }

  // Records a question the learner got wrong on their first attempt at a given
  // step (deduped per step object), so it can be re-shown as a review flashcard
  // on the level-complete screen. Doesn't fire again on repeat wrong attempts.
  function recordMiss(step, front, back){
    if (storyState.missedSteps.has(step)) return;
    storyState.missedSteps.add(step);
    storyState.missed.push({ front, back });
  }

  // Shown right alongside the plain feedback text after a wrong answer, in
  // every story step type (decision/sequence/dialogue), for every topic --
  // an explicit "here's the correct action, modeled" beat (the video-
  // modeling principle) rather than leaving the learner to infer the fix
  // purely from feedback wording. Stands in for a real modeling video clip
  // using the hero + narrated correct choice, since most topics don't have
  // a real video yet; swap in an actual clip here later if one exists.
  function modelingCalloutHtml(correctChoice){
    if (typeof heroFor !== 'function' || !heroFor(meta.id)) return '';
    const lang = getLang();
    const hero = heroFor(meta.id);
    const data = hero[lang] || hero.en;
    return `
      <div class="story-modeling" data-story-modeling>
        <div class="story-modeling__portrait">${heroPortraitHtml(meta.id, lang, meta.theme, 44)}</div>
        <div class="story-modeling__body">
          <p class="story-modeling__label">${escapeHtml(t('story_modeling_label', { name: data.name }))}</p>
          <p class="story-modeling__text">${escapeHtml(correctChoice.text)}</p>
        </div>
        ${speakButtonHtml().replace('data-speak-btn', 'data-modeling-speak')}
      </div>`;
  }

  function wireModelingSpeak(panel, correctChoice){
    const btn = panel.querySelector('[data-modeling-speak]');
    if (btn) btn.addEventListener('click', () => speakOrStop(() => speak(correctChoice.text)));
  }

  // "What happens next..." consequence chain. A wrong choice can carry an
  // optional `outcome` array of short beats that play out what happens
  // AFTER that choice (one tap per beat), before the app rewinds to the
  // lesson + modeled correct answer + Try again. Choices without `outcome`
  // keep the old single-line feedback, so un-authored topics are unchanged.
  function choiceOutcome(choice){
    if (!choice || choice.correct || !choice.outcome) return null;
    const beats = Array.isArray(choice.outcome) ? choice.outcome : [choice.outcome];
    return beats.filter(Boolean).length ? beats.filter(Boolean) : null;
  }

  function outcomeChainHtml(beats){
    return `
      <div class="story-chain" data-chain role="status" aria-live="polite">
        <p class="story-chain__label">${escapeHtml(t('story_chain_label'))}</p>
        <ol class="story-chain__beats">
          ${beats.map((b, i) => `
            <li class="story-chain__beat" data-chain-beat="${i}" ${i === 0 ? '' : 'hidden'}>
              <span class="story-chain__text">${escapeHtml(b)}</span>
              ${SPEECH_SUPPORTED ? `<button type="button" class="speak-btn" data-chain-speak="${i}" aria-label="${t('read_aloud')}" title="${t('read_aloud')}">🔊</button>` : ''}
            </li>`).join('')}
        </ol>
        <button type="button" class="btn btn-secondary story-chain__next" data-chain-next>
          ${escapeHtml(beats.length > 1 ? t('story_chain_next') : t('story_chain_rewind'))}
        </button>
      </div>`;
  }

  // Reveals beats one at a time; calls onDone once the learner taps Rewind.
  function wireOutcomeChain(root, beats, onDone){
    const chain = root.querySelector('[data-chain]');
    if (!chain) return;
    let shown = 1;
    const nextBtn = chain.querySelector('[data-chain-next]');
    chain.querySelectorAll('[data-chain-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakOrStop(() => speak(beats[Number(btn.dataset.chainSpeak)])));
    });
    nextBtn.addEventListener('click', () => {
      if (shown < beats.length){
        const beatEl = chain.querySelector(`[data-chain-beat="${shown}"]`);
        beatEl.hidden = false;
        if (typeof maybeAutoSpeak === 'function') maybeAutoSpeak(beats[shown], 50);
        shown += 1;
        if (shown === beats.length) nextBtn.textContent = t('story_chain_rewind');
        return;
      }
      nextBtn.remove();
      chain.classList.add('is-done');
      onDone();
      const lesson = root.querySelector('.story-outcome[data-after-chain] .story-outcome__text');
      if (lesson && typeof maybeAutoSpeak === 'function') maybeAutoSpeak(lesson.textContent, 50);
    });
  }
  const flashState = { level: null, index: 0, flipped: false, hintLevel: 0 };
  let flashMode = 'alone';

  // "Guided" walks the learner through every card in two phases: (1) drill —
  // repeat each phrase several times before moving to the next card, since
  // repetition matters most for younger/less-verbal learners; then (2) a
  // supportive, Quizlet-style multiple-choice quiz over the same deck.
  const guidedState = {
    level: null, phase: 'drill',
    order: [], cardPos: 0, reps: 0, repsNeeded: 4,
    listening: false, activeRecognition: null, manual: false,
    lastHeardMatched: null, transcript: '',
    quizOrder: [], quizIndex: 0, quizChoices: [], quizType: null,
    quizStatement: '', quizStatementCorrect: false, quizAnswered: false,
    quizWrongTries: 0, quizHint: false, quizRevealed: false,
    quizCorrect: 0, quizTotal: 0,
    // Cards where at least one wrong choice was clicked before landing on
    // the right one (or the answer had to be revealed) -- getting there
    // eventually via narrowed-down guessing isn't the same as knowing it,
    // so these get re-shown on the done screen instead of counting as
    // mastered and moved past.
    missed: [],
  };
  function repsForLevel(levelIdx){
    const reps = [5, 4, 3];
    return reps[levelIdx] || 3;
  }
  function shuffledOrder(n){
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  const LEARN_SCHEDULE_KEY = 'safetylib_learn_schedule_v1';
  function readLearnSchedule(){
    try { return JSON.parse(localStorage.getItem(LEARN_SCHEDULE_KEY) || '{}'); }
    catch (err) { return {}; }
  }
  function writeLearnSchedule(schedule){
    try { localStorage.setItem(LEARN_SCHEDULE_KEY, JSON.stringify(schedule)); }
    catch (err) { /* storage may be unavailable */ }
  }
  function learnCardKey(levelIdx, cardIdx){ return `${meta.id}:${levelIdx}:${cardIdx}`; }
  function dueLearnCards(levelIdx, cardCount){
    const schedule = readLearnSchedule();
    const now = Date.now();
    const due = Array.from({ length: cardCount }, (_, cardIdx) => ({
      cardIdx,
      item: schedule[learnCardKey(levelIdx, cardIdx)] || { due: 0 },
    })).filter(entry => (entry.item.due || 0) <= now);
    if (due.length) return due.sort((a, b) => (a.item.due || 0) - (b.item.due || 0)).map(entry => entry.cardIdx);
    const next = Array.from({ length: cardCount }, (_, cardIdx) => ({
      cardIdx,
      due: schedule[learnCardKey(levelIdx, cardIdx)]?.due || 0,
    })).sort((a, b) => a.due - b.due)[0];
    return next ? [next.cardIdx] : [];
  }
  function recordLearnResult(levelIdx, cardIdx, correct){
    const schedule = readLearnSchedule();
    const key = learnCardKey(levelIdx, cardIdx);
    const previous = schedule[key] || { interval: 0, ease: 2.3, reps: 0, lapses: 0 };
    if (correct){
      const intervals = [1, 3, 7, 14, 30, 60, 120];
      const nextInterval = previous.interval ? Math.round(previous.interval * previous.ease) : intervals[previous.reps] || 1;
      schedule[key] = {
        interval: Math.min(nextInterval, 365),
        ease: Math.min(2.8, previous.ease + 0.1),
        reps: previous.reps + 1,
        lapses: previous.lapses || 0,
        due: Date.now() + Math.min(nextInterval, 365) * 86400000,
      };
    } else {
      schedule[key] = {
        interval: 0,
        ease: Math.max(1.3, previous.ease - 0.2),
        reps: 0,
        lapses: (previous.lapses || 0) + 1,
        due: Date.now() + 6 * 3600000,
      };
    }
    writeLearnSchedule(schedule);
  }
  function resetGuided(levelIdx, cardCount){
    guidedState.phase = 'drill';
    const dueCards = dueLearnCards(levelIdx, cardCount);
    guidedState.order = shuffledOrder(dueCards.length).map(i => dueCards[i]);
    guidedState.cardPos = 0;
    guidedState.reps = 0;
    guidedState.repsNeeded = repsForLevel(levelIdx);
    guidedState.listening = false;
    guidedState.activeRecognition = null;
    guidedState.manual = false;
    guidedState.lastHeardMatched = null;
    guidedState.transcript = '';
    guidedState.quizOrder = [];
    guidedState.quizIndex = 0;
    guidedState.quizChoices = [];
    guidedState.quizType = null;
    guidedState.quizStatement = '';
    guidedState.quizStatementCorrect = false;
    guidedState.quizAnswered = false;
    guidedState.quizWrongTries = 0;
    guidedState.quizHint = false;
    guidedState.quizRevealed = false;
    guidedState.quizCorrect = 0;
    guidedState.quizTotal = 0;
    guidedState.missed = [];
  }
  function buildQuizChoices(cards, correctIdx){
    const correctCard = cards[correctIdx];
    const otherIdxs = cards.map((_, i) => i).filter(i => i !== correctIdx);
    const shuffledOthers = shuffledOrder(otherIdxs.length).map(i => otherIdxs[i]);
    const distractors = shuffledOthers.slice(0, Math.min(3, shuffledOthers.length))
      .map(i => ({ text: cards[i].back, correct: false, eliminated: false }));
    const choices = [{ text: correctCard.back, correct: true, eliminated: false }, ...distractors];
    return shuffledOrder(choices.length).map(i => choices[i]);
  }

  function buildLearnQuestion(cards, entry){
    const card = cards[entry.cardIdx];
    guidedState.quizType = entry.type;
    guidedState.quizChoices = [];
    guidedState.quizStatement = '';
    guidedState.quizStatementCorrect = false;
    guidedState.quizAnswered = false;
    if (entry.type === 'multiple'){
      guidedState.quizChoices = buildQuizChoices(cards, entry.cardIdx);
    } else if (entry.type === 'truefalse'){
      const makeTrue = Math.random() >= 0.5;
      const other = cards.find((candidate, i) => i !== entry.cardIdx && candidate.back !== card.back);
      guidedState.quizStatementCorrect = makeTrue || !other;
      guidedState.quizStatement = guidedState.quizStatementCorrect ? card.back : other.back;
    }
  }
  const videoState = { previewing: false, previewIndex: 0, previewAnswered: false, player: null, nextCheckpoint: 0, awaitingAnswer: false, checkpointTimer: null, embedRetried: false };

  function currentContent(){
    return getTopicContent(meta.id, getLang());
  }

  function renderHero(){
    const content = currentContent();
    if (heroEl) heroEl.dataset.theme = meta.theme;
    if (titleEl){
      titleEl.textContent = content.title;
      titleEl.dataset.rainbow = '';
      titleEl.removeAttribute('aria-label');
      if (typeof rainbowize === 'function') rainbowize(titleEl);
    }
    if (taglineEl) taglineEl.textContent = content.tagline;
    document.title = `${content.title} — ${t('brand')}`;
    renderHeroPin();
    renderHeroBuddy();
    renderSongLink();
  }

  // Lessons with a Hero Jukebox song (js/songs-data.js) get a pill under the tagline.
  function renderSongLink(){
    if (!taglineEl || typeof songFor !== 'function') return;
    const song = songFor(meta.id);
    let link = taglineEl.parentNode.querySelector('.topic-song-link');
    if (!song){ if (link) link.remove(); return; }
    if (!link){
      link = document.createElement('a');
      link.className = 'topic-song-link';
      taglineEl.insertAdjacentElement('afterend', link);
    }
    const es = getLang() === 'es';
    link.href = `songs.html?id=${encodeURIComponent(meta.id)}`;
    link.innerHTML = `<span aria-hidden="true">🎵</span> ${escapeHtml(es ? 'Canta la canción' : 'Sing the song')}: <strong>${escapeHtml(song.title[es ? 'es' : 'en'] || song.title.en)}</strong>`;
  }

  // The superhero buddy for this lesson -- shown once here in the always-
  // visible topic-hero header, so it "accompanies" the learner across the
  // Video/Flashcards/Story tabs. On Video/Story (and the flashcard level
  // chooser / guided-done screen) it's just a static intro. During actual
  // flashcard practice it becomes a tappable companion: `interactiveCtx`
  // (an { prompt, onTap } pair supplied by the caller) turns it into a
  // hint button whose message and action depend on exactly where the
  // learner is (plain flip card, guided drill, or guided quiz).
  function renderHeroBuddy(interactiveCtx){
    if (!heroBuddyEl || typeof heroFor !== 'function') return;
    const hero = heroFor(meta.id);
    if (!hero){ heroBuddyEl.hidden = true; return; }
    const lang = getLang();
    const data = hero[lang] || hero.en;
    heroBuddyEl.hidden = false;

    const introText = interactiveCtx ? interactiveCtx.prompt : t('hero_buddy_intro', { tagline: data.tagline });
    heroBuddyEl.innerHTML = `
      ${heroPortraitHtml(meta.id, lang, meta.theme, 60)}
      <div class="speech-bubble">
        <span class="hero-buddy__name">${escapeHtml(data.name)}</span>
        <span class="hero-buddy__power font-comic">${escapeHtml(data.power)}</span>
        <span class="hero-buddy__intro">${escapeHtml(introText)}</span>
      </div>`;

    if (!interactiveCtx){
      heroBuddyEl.className = 'hero-buddy';
      heroBuddyEl.removeAttribute('role');
      heroBuddyEl.removeAttribute('tabindex');
      heroBuddyEl.removeAttribute('aria-label');
      heroBuddyEl.onclick = null;
      heroBuddyEl.onkeydown = null;
      return;
    }

    heroBuddyEl.className = 'hero-buddy hero-buddy--tappable';
    heroBuddyEl.setAttribute('role', 'button');
    heroBuddyEl.tabIndex = 0;
    heroBuddyEl.setAttribute('aria-label', t('companion_aria_label', { name: data.name }));
    heroBuddyEl.onclick = interactiveCtx.onTap;
    heroBuddyEl.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); interactiveCtx.onTap(); }
    };
  }

  function renderHeroPin(){
    const pinBtn = document.querySelector('[data-topic-hero-pin]');
    if (!pinBtn || typeof isFavorite !== 'function') return;
    const pinned = isFavorite(meta.id);
    pinBtn.hidden = false;
    pinBtn.classList.toggle('is-pinned', pinned);
    pinBtn.textContent = pinned ? '★' : '☆';
    pinBtn.setAttribute('aria-pressed', String(pinned));
    const label = t(pinned ? 'topic_card_unpin_label' : 'topic_card_pin_label');
    pinBtn.setAttribute('aria-label', label);
    pinBtn.title = label;
    pinBtn.onclick = () => {
      toggleFavorite(meta.id);
      renderHeroPin();
    };
  }

  function setActiveTab(nextMode){
    stopSpeaking();
    stopActiveTypewriter();
    if (mode === 'video' && nextMode !== 'video'){
      // Switching away from the Video tab shouldn't leave the video playing
      // (audio and checkpoint-skipping alike) somewhere the learner can't see it.
      clearCheckpointWatch();
      if (videoState.player && typeof videoState.player.pauseVideo === 'function'){
        videoState.player.pauseVideo();
      }
    }
    mode = nextMode;
    document.querySelectorAll('.mode-tab').forEach(tab => {
      const isActive = tab.dataset.mode === mode;
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });
    document.querySelectorAll('.mode-panel').forEach(panel => {
      panel.classList.toggle('active', panel.dataset.panel === mode);
    });
    if (mode === 'flashcards') trackEvent(meta.id, 'flashcards_open');
    else if (mode === 'video') trackEvent(meta.id, 'video_open');
    renderActivePanel();
  }

  function renderActivePanel(){
    if (mode === 'story') renderStory();
    else if (mode === 'flashcards') renderFlashcards();
    else if (mode === 'video') renderVideo();
  }

  /* ---------------- Story mode ---------------- */

  function renderLevelChooser(panel){
    const levelKeys = [
      ['level1_label', 'level1_desc'],
      ['level2_label', 'level2_desc'],
      ['level3_label', 'level3_desc'],
    ];
    const hasFilm = typeof FILM_EPISODES !== 'undefined' && FILM_EPISODES[meta.id] && typeof movieIntro === 'function';
    const hasMovie = hasFilm || (typeof MOVIE_EPISODES !== 'undefined' && MOVIE_EPISODES[meta.id] && typeof movieIntro === 'function');
    const es = getLang() === 'es';
    if (hasFilm){   // this lesson's Hero Movie replaces the scenario story (the story still makes the Hero Stories book)
      panel.innerHTML = `<div class="story-movie" data-movie-inline></div>
        <p class="book-topic-link"><a href="storybook.html?id=${encodeURIComponent(meta.id)}&level=0">${escapeHtml(t('book_topic_link'))}</a></p>`;
      movieIntro(panel.querySelector('[data-movie-inline]'), meta.id);
      return;
    }
    panel.innerHTML = `
      ${hasMovie ? `<div class="story-movie" data-movie-inline></div>` : ''}
      <div class="story-stage">
        <div class="story-body">
          <h2>${hasMovie ? (es ? 'Más práctica: niveles de la historia' : 'More practice: story levels') : t('level_select_heading')}</h2>
          <p class="story-text">${t('level_select_lead')}</p>
          <div class="level-grid">
            ${levelKeys.map(([labelKey, descKey], i) => `
              <button type="button" class="level-card" data-level="${i}">
                <span class="level-card__num">${i + 1}</span>
                <span class="level-card__label">${t(labelKey)}</span>
                <span class="level-card__desc">${t(descKey)}</span>
              </button>`).join('')}
          </div>
          <p class="book-topic-link"><a href="storybook.html?id=${encodeURIComponent(meta.id)}&level=0">${escapeHtml(t('book_topic_link'))}</a></p>
        </div>
      </div>`;
    if (hasMovie) movieIntro(panel.querySelector('[data-movie-inline]'), meta.id);
    panel.querySelectorAll('[data-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        storyState.level = Number(btn.dataset.level);
        storyState.index = 0;
        storyState.answered = false;
        storyState.chosenIndex = undefined;
        storyState.trackedComplete = false;
        storyState.missed = [];
        storyState.missedSteps = new Set();
        trackEvent(meta.id, 'level_start', { level: storyState.level });
        renderStory();
      });
    });
  }

  // Builds the "review what tripped you up" section shown on the level-complete
  // screen: one flip-card per question missed on its first attempt this
  // playthrough (front = the question, back = the correct answer + why).
  function renderReviewSectionHtml(missed){
    if (!missed.length){
      return `<p class="story-feedback good mt-lg">${t('story_review_empty')}</p>`;
    }
    return `
      <div class="mt-lg">
        <h3>${t('story_review_heading')}</h3>
        <p class="story-text">${t('story_review_lead')}</p>
        <div class="review-grid">
          ${missed.map(m => `
            <div class="review-card" data-review-card tabindex="0" role="button" aria-label="${t('flash_flip')}">
              <div class="review-card__inner">
                <div class="review-card__face review-card__face--front">${escapeHtml(m.front)}</div>
                <div class="review-card__face review-card__face--back">${escapeHtml(m.back)}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // Shared flip-toggle wiring for renderReviewSectionHtml()'s cards --
  // used on both the story level-complete screen and the guided-quiz done
  // screen.
  function wireReviewCards(panel){
    panel.querySelectorAll('[data-review-card]').forEach(card => {
      const toggle = () => card.classList.toggle('flipped');
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(); } });
    });
  }

  // The real-world half of Behavioral Skills Training: a short caregiver
  // script (Tell/Show/Practice/Check-in) plus a place to record whether the
  // learner actually performed the skill in the real environment -- in-app
  // mastery reliably fails to generalize without that step. History (not a
  // single flag) since one good check today doesn't guarantee the skill
  // still holds up next month. See recordInSitu()/getInSituHistory() in
  // js/analytics.js.
  function inSituResultLabelKey(result){
    return result === 'not-yet' ? 'in_situ_result_notyet' : `in_situ_result_${result}`;
  }

  function inSituCardInnerHtml(meta, content){
    const history = typeof getInSituHistory === 'function' ? getInSituHistory(meta.id) : [];
    const historyHtml = history.length ? `
      <div class="in-situ-history">
        <h4>${t('in_situ_history_heading')}</h4>
        <ul>
          ${history.slice(0, 5).map(entry => `
            <li>
              <span class="in-situ-history__result in-situ-history__result--${entry.result}">${t(inSituResultLabelKey(entry.result))}</span>
              <span class="in-situ-history__date">${escapeHtml(new Date(entry.date).toLocaleDateString(getLang() === 'es' ? 'es' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' }))}</span>
              ${entry.note ? `<span class="in-situ-history__note">${escapeHtml(entry.note)}</span>` : ''}
            </li>`).join('')}
        </ul>
      </div>` : '';

    return `
      <div class="practice-card__label">${t('in_situ_heading')}</div>
      <ol class="in-situ-steps">
        <li><strong>${t('in_situ_step_tell_label')}</strong> ${escapeHtml(content.practicePrompt)}</li>
        <li><strong>${t('in_situ_step_show_label')}</strong> ${t('in_situ_step_show_body')}</li>
        <li><strong>${t('in_situ_step_practice_label')}</strong> ${t('in_situ_step_practice_body')}</li>
        <li><strong>${t('in_situ_step_checkin_label')}</strong> ${t('in_situ_step_checkin_body')}</li>
      </ol>
      <div class="in-situ-record">
        <p class="in-situ-record__heading">${t('in_situ_record_heading')}</p>
        <div class="in-situ-record__buttons">
          <button type="button" class="btn btn-secondary" data-in-situ-result="independent">${t('in_situ_result_independent')}</button>
          <button type="button" class="btn btn-secondary" data-in-situ-result="coached">${t('in_situ_result_coached')}</button>
          <button type="button" class="btn btn-secondary" data-in-situ-result="not-yet">${t('in_situ_result_notyet')}</button>
        </div>
        <label class="in-situ-record__note-label" for="in-situ-note-${meta.id}">${t('in_situ_note_label')}</label>
        <input type="text" id="in-situ-note-${meta.id}" class="in-situ-record__note" data-in-situ-note placeholder="${escapeHtml(t('in_situ_note_placeholder'))}">
      </div>
      ${historyHtml}`;
  }

  function inSituCardHtml(meta, content){
    return `<div class="in-situ-card" data-in-situ-root>${inSituCardInnerHtml(meta, content)}</div>`;
  }

  function wireInSituCard(meta, content){
    const root = document.querySelector('[data-in-situ-root]');
    if (!root) return;
    root.querySelectorAll('[data-in-situ-result]').forEach(btn => {
      btn.addEventListener('click', () => {
        const noteEl = root.querySelector('[data-in-situ-note]');
        const note = noteEl ? noteEl.value.trim() : '';
        recordInSitu(meta.id, btn.dataset.inSituResult, note);
        root.innerHTML = inSituCardInnerHtml(meta, content) + `<p class="in-situ-saved" role="status">${t('in_situ_saved_confirm')}</p>`;
        wireInSituCard(meta, content);
      });
    });
  }

  function renderStory(){
    const panel = document.querySelector('[data-panel="story"]');
    if (!panel) return;
    stopSpeaking();
    stopActiveTypewriter();
    renderHeroBuddy();

    if (storyState.level === null){
      renderLevelChooser(panel);
      return;
    }

    const content = currentContent();
    const story = content.story;
    const level = story.levels[storyState.level];
    const steps = level.steps;
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-change-level>${t('level_change')}</button>`;

    if (storyState.index >= steps.length){
      let justCompleted = false;
      if (!storyState.trackedComplete){
        storyState.trackedComplete = true;
        justCompleted = true;
        trackEvent(meta.id, 'level_complete', { level: storyState.level });
        const fanfared = typeof playHeroFanfare === 'function' && playHeroFanfare();
        if (!fanfared && typeof playCompletionChime === 'function') playCompletionChime();
      }
      const practiceHtml = content.practicePrompt ? inSituCardHtml(meta, content) : '';
      const heroUnlock = typeof heroFor === 'function' ? heroFor(meta.id) : null;
      const heroUnlockData = heroUnlock ? (heroUnlock[getLang()] || heroUnlock.en) : null;
      const powerUnlockHtml = heroUnlockData ? `
        <div class="comic-panel comic-panel--tilt power-unlock">
          <div class="comic-burst power-unlock__burst"><span class="font-comic">${t('power_unlocked_label')}</span></div>
          ${heroPortraitHtml(meta.id, getLang(), meta.theme, 84)}
          <div>
            <div class="power-unlock__name">${escapeHtml(heroUnlockData.name)}</div>
            <p class="power-unlock__tagline">${escapeHtml(heroUnlockData.tagline)}</p>
            <a class="power-unlock__certificate" href="certificate.html?id=${encodeURIComponent(meta.id)}">${t('certificate_print_link')}</a>
          </div>
        </div>` : '';
      const villain = typeof villainData === 'function' ? villainData(meta.id, getLang()) : null;
      const beaten = villain && villainBeaten(meta.id, storyState.level);
      const villainHtml = villain ? `
        <div class="villain-callout ${beaten ? 'villain-callout--done' : ''}">
          <div class="villain-callout__art" aria-hidden="true">${villainSvg(meta.id, beaten)}</div>
          <div class="villain-callout__text">
            <p class="villain-callout__title">${escapeHtml(t(beaten ? 'villain_callout_done_title' : 'villain_callout_title', { villain: villain.name }))}</p>
            ${beaten ? '' : `<p class="villain-callout__body">${escapeHtml(t('villain_callout_body'))}</p>`}
            <a class="btn ${beaten ? 'btn-secondary' : 'btn-primary btn-lg'}" href="villain.html?id=${encodeURIComponent(meta.id)}&level=${storyState.level}">${escapeHtml(beaten ? t('villain_callout_again') : t('villain_callout_btn', { villain: villain.name }))}</a>
          </div>
        </div>` : '';
      panel.innerHTML = `
        <div class="story-stage">
          <div class="story-complete">
            <div class="topic-badge ${justCompleted ? 'topic-badge--stamp' : ''}" data-theme="${meta.theme}">
              ${heroPortraitHtml(meta.id, getLang(), meta.theme, 58)}
            </div>
            <h2>${t('story_complete_title')}</h2>
            ${villainHtml}
            ${powerUnlockHtml}
            <div class="speak-row center">
              <p style="margin:0" data-recap-lead>${escapeHtml(t('story_complete_lead'))}</p>
              ${speakButtonHtml()}
            </div>
            <ul class="recap-list">${level.recap.map((r, i) => `<li data-recap-item="${i}">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(r, getLang()) : escapeHtml(r)}</li>`).join('')}</ul>
            ${renderReviewSectionHtml(storyState.missed)}
            ${practiceHtml}
            <div class="hero-actions mt-lg">
              <button type="button" class="btn btn-primary" data-story-replay>${t('story_replay')}</button>
              <button type="button" class="btn btn-secondary" data-story-review-flashcards>${t('story_review_flashcards_btn')}</button>
              <a class="btn btn-secondary" href="worksheet.html?id=${encodeURIComponent(meta.id)}&level=${storyState.level}">${t('story_practice_ws_btn')}</a>
              ${changeLevelBtn}
              <a class="btn btn-secondary" href="index.html">${t('story_back_to_topics')}</a>
            </div>
          </div>
        </div>`;
      wireInSituCard(meta, content);
      panel.querySelector('[data-story-replay]').addEventListener('click', () => {
        storyState.index = 0;
        storyState.answered = false;
        storyState.trackedComplete = false;
        storyState.missed = [];
        storyState.missedSteps = new Set();
        renderStory();
      });
      panel.querySelector('[data-change-level]').addEventListener('click', () => {
        storyState.level = null;
        renderStory();
      });
      panel.querySelector('[data-story-review-flashcards]').addEventListener('click', () => {
        flashState.level = storyState.level;
        flashState.index = 0;
        flashState.flipped = false;
        flashMode = 'alone';
        document.querySelector('[data-mode="flashcards"]').click();
      });
      wireReviewCards(panel);
      const recapSegments = [{ el: panel.querySelector('[data-recap-lead]'), text: t('story_complete_lead') }]
        .concat(level.recap.map((r, i) => ({ el: panel.querySelector(`[data-recap-item="${i}"]`), text: r })));
      wireSpeakButtonHighlighted(panel, recapSegments, null, '. ');
      return;
    }

    const step = steps[storyState.index];
    // Visible "Step X of Y" alongside the dot row -- so a learner always
    // knows how much is left, not just relative progress from the dots.
    const dots = `
      <span class="story-progress__label">${t('story_of', { current: storyState.index + 1, total: steps.length })}</span>
      <span class="story-progress__dots">${steps.map((_, i) => {
        const cls = i < storyState.index ? 'done' : (i === storyState.index ? 'current' : '');
        return `<span class="story-progress__dot ${cls}"></span>`;
      }).join('')}</span>`;

    if (step.type === 'dialogue'){
      renderDialogueStep(panel, step, steps, dots, changeLevelBtn);
      return;
    }
    if (step.type === 'matching'){
      renderMatchingStep(panel, step, steps, dots, changeLevelBtn);
      return;
    }

    const isChoiceStep = step.type === 'decision' || step.type === 'sequence';
    let choicesHtml = '';
    let footerHtml = '';
    let feedbackHtml = '';
    let modelingHtml = '';
    const sequenceHtml = step.type === 'sequence' && step.stepsSoFar
      ? `<ol class="sequence-list">${step.stepsSoFar.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
      : '';

    if (isChoiceStep){
      choicesHtml = `<div class="story-choices">${step.choices.map((choice, i) => {
        let cls = 'choice-btn';
        if (storyState.answered && i === storyState.chosenIndex){
          cls += choice.correct ? ' correct' : ' incorrect';
        }
        return `<button type="button" class="${cls}" data-choice="${i}" ${storyState.answered ? 'disabled' : ''}>${escapeHtml(choice.text)}</button>`;
      }).join('')}</div>`;

      if (storyState.answered){
        const chosen = step.choices[storyState.chosenIndex];
        const feedbackText = chosen.feedback || (chosen.correct ? t('feedback_good_default') : t('feedback_bad_default'));
        const beats = choiceOutcome(chosen);
        feedbackHtml = chosen.correct
          ? `<div class="story-feedback good">${escapeHtml(feedbackText)}</div>`
          : `<div class="story-outcome" role="status" ${beats ? 'data-after-chain hidden' : ''}>
              <p class="story-outcome__label">${escapeHtml(t(beats ? 'story_rewind_label' : 'story_consequence_label'))}</p>
              <p class="story-outcome__text">${escapeHtml(feedbackText)}</p>
            </div>`;
        if (beats) feedbackHtml = outcomeChainHtml(beats) + feedbackHtml;
        footerHtml = chosen.correct
          ? `<button type="button" class="btn btn-primary" data-story-next>${t('story_continue')}</button>`
          : `<button type="button" class="btn btn-secondary" data-story-retry ${beats ? 'data-after-chain hidden' : ''}>${t('story_try_again')}</button>`;
        if (!chosen.correct){
          modelingHtml = modelingCalloutHtml(step.choices.find(c => c.correct));
          if (beats && modelingHtml) modelingHtml = `<div data-after-chain hidden>${modelingHtml}</div>`;
        }
      }
    } else {
      footerHtml = `<button type="button" class="btn btn-primary" data-story-next>${t('story_next')}</button>`;
    }

    const chosenForIllustration = isChoiceStep && storyState.answered ? step.choices[storyState.chosenIndex] : null;
    const showWrongIllustration = !!(chosenForIllustration && !chosenForIllustration.correct);
    const answerStateClass = chosenForIllustration
      ? (chosenForIllustration.correct ? ' is-answer-right' : ' is-answer-wrong')
      : '';
    // A picture made for this exact answer (or this scene) wins; otherwise
    // the lesson's shared artwork.
    const ownPic = (chosenForIllustration && choiceImageSrc(meta.id, storyState.level, storyState.index, storyState.chosenIndex))
      || choiceImageSrc(meta.id, storyState.level, storyState.index, 'scene');
    const picHtml = ownPic
      ? choiceImageHtml(ownPic, t(showWrongIllustration ? 'story_consequence_image_alt' : 'story_scene_illustration_alt', { topic: currentContent().title }))
      : (step.illustration ? getIllustration(step.illustration, showWrongIllustration) : '');
    const illustrationHtml = picHtml
      ? `<div class="story-illustration story-illustration--scene${answerStateClass}" data-answer-badge-right="${escapeHtml(t('story_pic_right'))}" data-answer-badge-wrong="${escapeHtml(t('story_pic_wrong'))}">${picHtml}</div>`
      : '';

    panel.innerHTML = `
      <div class="story-stage">
        <div class="story-level-bar">${changeLevelBtn}</div>
        <div class="story-progress">${dots}</div>
        ${illustrationHtml}
        <div class="story-text-layout">
          <section class="story-question-panel" aria-label="${t('story_question_label')}">
            <div class="story-kicker">${escapeHtml(step.kicker || '')}</div>
            ${sequenceHtml}
            ${choicesHtml}
            ${feedbackHtml}
            ${modelingHtml}
            <div class="story-footer">
              ${footerHtml}
            </div>
          </section>
          <section class="story-reading-panel" aria-label="${t('story_reading_label')}">
            <p class="story-panel-label">${t('story_reading_label')}</p>
            ${typeof symbolRowHtml === 'function' ? symbolRowHtml(step.text, getLang()) : ''}
            <div class="speak-row">
              <p class="story-text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(step.text, getLang()) : escapeHtml(step.text)}</p>
              ${speakButtonHtml()}
            </div>
          </section>
        </div>
      </div>`;

    panel.querySelector('[data-change-level]').addEventListener('click', () => {
      storyState.level = null;
      renderStory();
    });

    if (isChoiceStep && storyState.answered && !step.choices[storyState.chosenIndex].correct){
      wireModelingSpeak(panel, step.choices.find(c => c.correct));
      const beats = choiceOutcome(step.choices[storyState.chosenIndex]);
      if (beats){
        wireOutcomeChain(panel, beats, () => {
          panel.querySelectorAll('[data-after-chain]').forEach(el => { el.hidden = false; });
          const retryBtn = panel.querySelector('[data-story-retry]');
          if (retryBtn) retryBtn.focus();
        });
      }
    }

    if (isChoiceStep){
      panel.querySelectorAll('[data-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
          storyState.answered = true;
          storyState.chosenIndex = Number(btn.dataset.choice);
          const chosen = step.choices[storyState.chosenIndex];
          if (!chosen.correct){
            const correctChoice = step.choices.find(c => c.correct);
            recordMiss(step, step.text, correctChoice.feedback || correctChoice.text);
          }
          renderStory();
        });
      });
      const retry = panel.querySelector('[data-story-retry]');
      if (retry) retry.addEventListener('click', () => {
        storyState.answered = false;
        storyState.chosenIndex = undefined;
        renderStory();
      });
    }
    const speakSegments = [{ el: panel.querySelector('.story-text'), text: step.text }];
    if (isChoiceStep){
      panel.querySelectorAll('[data-choice]').forEach((btn, i) => {
        if (typeof readChoicesAloud !== 'function' || readChoicesAloud()) speakSegments.push({ el: btn, text: step.choices[i].text });
      });
    }
    wireSpeakButtonHighlighted(panel, speakSegments, null, '. ', !(isChoiceStep && storyState.answered));
    if (isChoiceStep && storyState.answered && typeof maybeAutoSpeak === 'function'){
      const chosenNow = step.choices[storyState.chosenIndex];
      const chainBeats = choiceOutcome(chosenNow);
      maybeAutoSpeak(chainBeats ? chainBeats[0] : (chosenNow.feedback || (chosenNow.correct ? t('feedback_good_default') : t('feedback_bad_default'))));
    }
    const next = panel.querySelector('[data-story-next]');
    if (next) next.addEventListener('click', () => {
      storyState.index += 1;
      storyState.answered = false;
      storyState.chosenIndex = undefined;
      renderStory();
    });
  }

  /* ---------------- Matching step (tap-to-pair) ---------------- */

  function renderMatchingStep(panel, step, steps, dots, changeLevelBtn){
    const pairs = step.pairs;
    const rightOrder = pairs.map((_, i) => i);
    for (let i = rightOrder.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = rightOrder[i]; rightOrder[i] = rightOrder[j]; rightOrder[j] = tmp;
    }
    let selectedLeft = null;
    const matchedLeft = new Set();
    const matchedRight = new Set();
    let missRecorded = false;

    function allMatched(){ return matchedLeft.size === pairs.length; }

    function render(){
      const leftHtml = pairs.map((p, i) => {
        let cls = 'matching-item';
        if (matchedLeft.has(i)) cls += ' matched';
        else if (selectedLeft === i) cls += ' selected';
        return `<button type="button" class="${cls}" data-left="${i}" ${matchedLeft.has(i) ? 'disabled' : ''}>${escapeHtml(p.left)}</button>`;
      }).join('');
      const rightHtml = rightOrder.map((origIdx, slot) => {
        let cls = 'matching-item';
        if (matchedRight.has(slot)) cls += ' matched';
        return `<button type="button" class="${cls}" data-right="${slot}" ${matchedRight.has(slot) ? 'disabled' : ''}>${escapeHtml(pairs[origIdx].right)}</button>`;
      }).join('');
      const footerHtml = allMatched()
        ? `<button type="button" class="btn btn-primary" data-story-next>${t('story_continue')}</button>`
        : '';

      panel.innerHTML = `
        <div class="story-stage">
          <div class="story-level-bar">${changeLevelBtn}</div>
          <div class="story-progress">${dots}</div>
          ${step.illustration ? `<div class="story-illustration story-illustration--scene">${getIllustration(step.illustration)}</div>` : ''}
          <div class="story-text-layout">
            <section class="story-question-panel" aria-label="${t('story_question_label')}">
              <div class="story-kicker">${escapeHtml(step.kicker || '')}</div>
              <p class="story-panel-label">${t('story_question_label')}</p>
              <div class="matching-col">${leftHtml}</div>
              <div class="story-footer"></div>
            </section>
            <section class="story-reading-panel" aria-label="${t('story_reading_label')}">
              <p class="story-panel-label">${t('story_reading_label')}</p>
              <div class="speak-row">
                <p class="story-text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(step.text, getLang()) : escapeHtml(step.text)}</p>
                ${speakButtonHtml()}
              </div>
              <div class="matching-col">${rightHtml}</div>
              <div class="story-footer">${footerHtml}</div>
            </div>
          </section>
        </div>`;

      panel.querySelector('[data-change-level]').addEventListener('click', () => {
        storyState.level = null;
        renderStory();
      });
      wireSpeakButtonHighlighted(panel, [{ el: panel.querySelector('.story-text'), text: step.text }]);

      panel.querySelectorAll('[data-left]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedLeft = selectedLeft === Number(btn.dataset.left) ? null : Number(btn.dataset.left);
          render();
        });
      });
      panel.querySelectorAll('[data-right]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (selectedLeft === null) return;
          const slot = Number(btn.dataset.right);
          const origIdx = rightOrder[slot];
          if (origIdx === selectedLeft){
            matchedLeft.add(selectedLeft);
            matchedRight.add(slot);
            selectedLeft = null;
            render();
            return;
          }
          btn.classList.add('wrong');
          const leftBtn = panel.querySelector(`[data-left="${selectedLeft}"]`);
          if (leftBtn) leftBtn.classList.add('wrong');
          if (!missRecorded){
            missRecorded = true;
            const correctSummary = pairs.map(p => `${p.left} → ${p.right}`).join(' · ');
            recordMiss(step, step.text, correctSummary);
          }
          setTimeout(() => {
            selectedLeft = null;
            render();
          }, 700);
        });
      });

      const next = panel.querySelector('[data-story-next]');
      if (next) next.addEventListener('click', () => {
        storyState.index += 1;
        storyState.answered = false;
        storyState.chosenIndex = undefined;
        renderStory();
      });
    }

    render();
  }

  /* ---------------- Dialogue mode (talk-to-a-character steps) ---------------- */

  function getDialogueSceneNumber(){
    const levels = currentContent().story.levels;
    let sceneNumber = 0;
    for (let levelIndex = 0; levelIndex < levels.length; levelIndex++){
      const levelSteps = levels[levelIndex].steps;
      for (let stepIndex = 0; stepIndex < levelSteps.length; stepIndex++){
        if (levelSteps[stepIndex].type !== 'dialogue') continue;
        sceneNumber += 1;
        if (levelIndex === storyState.level && stepIndex === storyState.index){
          return sceneNumber;
        }
      }
    }
    return 1;
  }

  function renderDialogueStep(panel, step, steps, dots, changeLevelBtn){
    let lineIndex = 0;
    let answered = false;
    const dialogueSceneNumber = getDialogueSceneNumber();
    const dlgLevel = storyState.level, dlgStep = storyState.index;
    const dlgScenePic = choiceImageSrc(meta.id, dlgLevel, dlgStep, 'scene');
    let dialogueIllustration = getDialogueIllustration(
      meta.id,
      dialogueSceneNumber,
      t('story_scene_illustration_alt', { topic: currentContent().title })
    );
    // Pictures made for this exact scene / answers take over the shared panel.
    const dlgHasOwnPics = dlgScenePic || step.choices.some((c, i) => choiceImageSrc(meta.id, dlgLevel, dlgStep, i));
    if (dlgHasOwnPics){
      const base = dlgScenePic || dialogueArtworkFile(meta.id, dialogueSceneNumber, false)
        || (step.illustration && typeof ILLUSTRATIONS !== 'undefined' && ILLUSTRATIONS[step.illustration] ? ILLUSTRATIONS[step.illustration].file : '');
      if (base){
        dialogueIllustration = `<img src="${base}" data-dialogue-image data-dialogue-base-src="${base}" data-dialogue-consequence-src="${dialogueArtworkFile(meta.id, dialogueSceneNumber, true) || base}" alt="${escapeHtml(t('story_scene_illustration_alt', { topic: currentContent().title }))}" loading="eager">`;
      }
    }
    let dlgChosen = null;
    function showChoicePicture(){
      if (dlgChosen == null) return;
      const own = choiceImageSrc(meta.id, dlgLevel, dlgStep, dlgChosen);
      const img = own && panel.querySelector('[data-dialogue-image]');
      if (img) img.src = own;
    }

    function setConsequenceVisual(showConsequence){
      const sceneEl = panel.querySelector('[data-dialogue-scene]');
      if (sceneEl) sceneEl.classList.toggle('is-consequence', showConsequence);
      const artEl = panel.querySelector('.story-illustration--dialogue');
      if (artEl){
        artEl.classList.toggle('is-consequence', showConsequence);
        artEl.classList.toggle('is-answer-wrong', showConsequence);
        artEl.classList.remove('is-answer-right');
        artEl.setAttribute('data-answer-badge-right', t('story_pic_right'));
        artEl.setAttribute('data-answer-badge-wrong', t('story_pic_wrong'));
      }
      const image = artEl && artEl.querySelector('[data-dialogue-image]');
      if (!image) return;
      const hasConsequenceArt = image.dataset.dialogueConsequenceSrc !== image.dataset.dialogueBaseSrc;
      image.src = showConsequence && hasConsequenceArt
        ? image.dataset.dialogueConsequenceSrc
        : image.dataset.dialogueBaseSrc;
      image.alt = showConsequence && hasConsequenceArt
        ? t('story_consequence_image_alt', { topic: currentContent().title })
        : t('story_scene_illustration_alt', { topic: currentContent().title });
    }

    function goToNextStep(){
      storyState.index += 1;
      storyState.answered = false;
      storyState.chosenIndex = undefined;
      renderStory();
    }

    function setFooter(html){
      panel.querySelector('[data-dialogue-footer]').innerHTML = html;
    }

    function showNextFooter(label){
      setFooter(`<button type="button" class="btn btn-primary" data-dialogue-go-next>${label}</button>`);
      panel.querySelector('[data-dialogue-go-next]').addEventListener('click', goToNextStep);
    }

    function showRetryFooter(correctChoice){
      setFooter(`
        ${modelingCalloutHtml(correctChoice)}
        <button type="button" class="btn btn-secondary" data-dialogue-retry>${t('story_try_again')}</button>`);
      wireModelingSpeak(panel, correctChoice);
      panel.querySelector('[data-dialogue-retry]').addEventListener('click', () => {
        answered = false;
        setConsequenceVisual(false);
        panel.querySelector('[data-dialogue-box]').classList.remove('is-consequence');
        setFooter('');
        showLine(step.lines.length - 1, { instant: true });
      });
    }

    function revealChoices(){
      const choicesEl = panel.querySelector('[data-dialogue-choices]');
      choicesEl.hidden = false;
      choicesEl.innerHTML = step.choices.map((c, i) =>
        `<button type="button" class="choice-btn" data-choice="${i}">${escapeHtml(c.text)}</button>`).join('');
      choicesEl.querySelectorAll('[data-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
          const choice = step.choices[Number(btn.dataset.choice)];
          dlgChosen = Number(btn.dataset.choice);
          answered = true;
          choicesEl.querySelectorAll('[data-choice]').forEach(b => { b.disabled = true; });
          btn.classList.add(choice.correct ? 'correct' : 'incorrect');
          if (!choice.correct){
            const correctChoice = step.choices.find(c => c.correct);
            const lastLine = step.lines[step.lines.length - 1];
            recordMiss(step, lastLine.text, correctChoice.feedback || correctChoice.text);
          }
          showReplyLine(choice);
        });
      });
    }

    function showReplyLine(choice){
      const text = choice.feedback || (choice.correct ? t('feedback_good_default') : t('feedback_bad_default'));
      const speakerEl = panel.querySelector('[data-dialogue-speaker]');
      const textEl = panel.querySelector('[data-dialogue-text]');
      const advanceEl = panel.querySelector('[data-dialogue-advance]');
      const replySpeaker = step.replySpeaker || step.lines[step.lines.length - 1].speaker || '';
      const showConsequence = !choice.correct;
      const beats = choiceOutcome(choice);
      if (beats){
        setConsequenceVisual(true);
        showChoicePicture();
        panel.querySelector('[data-dialogue-box]').classList.add('is-consequence');
        advanceEl.style.visibility = 'hidden';
        const playBeat = (i) => {
          setFooter('');
          const speaker = t('story_chain_label');
          speakerEl.textContent = speaker;
          wireDialogueSpeakHighlighted(textEl, beats[i], speaker);
          const c = typeWriter(textEl, beats[i], () => {
            activeTypewriterClear = null;
            const last = i === beats.length - 1;
            setFooter(`<button type="button" class="btn btn-secondary" data-chain-next>${escapeHtml(last ? t('story_chain_rewind') : t('story_chain_next'))}</button>`);
            panel.querySelector('[data-chain-next]').addEventListener('click', () => {
              if (!last){ playBeat(i + 1); return; }
              setFooter('');
              const rewindSpeaker = t('story_rewind_label');
              speakerEl.textContent = rewindSpeaker;
              wireDialogueSpeakHighlighted(textEl, text, rewindSpeaker);
              const c2 = typeWriter(textEl, text, () => {
                activeTypewriterClear = null;
                showRetryFooter(step.choices.find(cc => cc.correct));
              });
              activeTypewriterClear = () => c2.finish();
            });
          });
          activeTypewriterClear = () => c.finish();
        };
        playBeat(0);
        return;
      }
      const displayedSpeaker = showConsequence ? t('story_consequence_label') : replySpeaker;
      setConsequenceVisual(showConsequence);
      showChoicePicture();
      panel.querySelector('[data-dialogue-box]').classList.toggle('is-consequence', showConsequence);
      speakerEl.textContent = displayedSpeaker;
      advanceEl.style.visibility = 'hidden';
      wireDialogueSpeakHighlighted(textEl, text, displayedSpeaker);
      const controller = typeWriter(textEl, text, () => {
        activeTypewriterClear = null;
        if (choice.correct){
          const art = panel.querySelector('.story-illustration--dialogue');
          if (art) art.classList.add('is-answer-right');
          showNextFooter(t('story_continue'));
        }
        else showRetryFooter(step.choices.find(c => c.correct));
      });
      activeTypewriterClear = () => controller.finish();
    }

    // Word-highlighted read-aloud for dialogue lines needs the typewriter
    // reveal to be finished first -- both write into the same element, and
    // the typewriter's own ticking would otherwise stomp the word <span>s
    // this wraps the text in mid-speech. Clicking the speak button while a
    // line is still revealing just finishes it instantly (the same thing
    // that would happen a moment later anyway) before speaking it.
    function wireDialogueSpeakHighlighted(textEl, text, speaker){
      if (!SPEECH_SUPPORTED) return;
      const btn = panel.querySelector('[data-speak-btn]');
      if (!btn) return;
      btn.onclick = (e) => {
        e.stopPropagation();
        if (activeTypewriterClear) activeTypewriterClear();
        speakOrStop(() => speakWithHighlight([{ el: textEl, text }], speaker));
      };
      if (typeof maybeAutoRead === 'function') maybeAutoRead(btn, 350);
    }

    function showLine(idx, opts){
      lineIndex = idx;
      const line = step.lines[idx];
      const speakerEl = panel.querySelector('[data-dialogue-speaker]');
      const textEl = panel.querySelector('[data-dialogue-text]');
      const advanceEl = panel.querySelector('[data-dialogue-advance]');
      const choicesEl = panel.querySelector('[data-dialogue-choices]');
      choicesEl.hidden = true;
      choicesEl.innerHTML = '';
      setFooter('');
      speakerEl.textContent = line.speaker || '';
      advanceEl.style.visibility = 'hidden';
      wireDialogueSpeakHighlighted(textEl, line.text, line.speaker);
      const controller = typeWriter(textEl, line.text, () => {
        activeTypewriterClear = null;
        const isLast = idx === step.lines.length - 1;
        if (isLast && step.choices && !answered){
          revealChoices();
        } else if (isLast && !step.choices){
          showNextFooter(t('story_next'));
        } else {
          advanceEl.style.visibility = 'visible';
        }
      }, { instant: opts && opts.instant });
      activeTypewriterClear = () => controller.finish();
    }

    function handleBoxActivate(){
      if (activeTypewriterClear){ activeTypewriterClear(); return; }
      const isLast = lineIndex === step.lines.length - 1;
      if (!isLast) showLine(lineIndex + 1);
    }

    panel.innerHTML = `
      <div class="story-stage">
        <div class="story-level-bar">${changeLevelBtn}</div>
        <div class="story-progress">${dots}</div>
        ${dialogueIllustration ? `<div class="story-illustration story-illustration--scene story-illustration--dialogue">${dialogueIllustration}</div>` : ''}
        <div class="story-text-layout">
          <section class="story-question-panel dialogue-question-panel" aria-label="${t('story_question_label')}">
            <p class="story-panel-label">${t('story_question_label')}</p>
            <div class="story-choices" data-dialogue-choices hidden></div>
            <div class="story-footer">
              <div data-dialogue-footer></div>
            </div>
          </section>
          <section class="story-reading-panel dialogue-reading-panel" data-dialogue-scene aria-label="${t('story_reading_label')}">
            <p class="story-panel-label">${t('story_reading_label')}</p>
            <div class="dialogue-box" data-dialogue-box tabindex="0" role="button" aria-label="${t('story_next')}">
              <div class="dialogue-speaker" data-dialogue-speaker></div>
              <div class="speak-row">
                <p class="dialogue-text" data-dialogue-text></p>
                ${speakButtonHtml()}
              </div>
              <span class="dialogue-advance" data-dialogue-advance aria-hidden="true">▼</span>
            </div>
          </div>
          </section>
        </div>
      </div>`;

    panel.querySelector('[data-change-level]').addEventListener('click', () => {
      storyState.level = null;
      renderStory();
    });
    const box = panel.querySelector('[data-dialogue-box]');
    box.addEventListener('click', handleBoxActivate);
    box.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); handleBoxActivate(); }
    });

    showLine(0);
  }

  /* ---------------- Flashcards mode ---------------- */

  // Topics migrated to level-specific flashcards store them on
  // story.levels[i].flashcards; topics not yet migrated only have one flat
  // topic-level flashcards array, which is used for every level as a fallback.
  function getFlashcardsForLevel(content, levelIdx){
    const level = content.story.levels[levelIdx];
    if (level && level.flashcards && level.flashcards.length) return level.flashcards;
    return content.flashcards || [];
  }

  function renderFlashLevelChooser(panel){
    renderHeroBuddy();
    const levelKeys = [
      ['level1_label', 'level1_desc'],
      ['level2_label', 'level2_desc'],
      ['level3_label', 'level3_desc'],
    ];
    panel.innerHTML = `
      <div class="flashcard-wrap">
        <h2>${t('flash_level_select_heading')}</h2>
        <p class="story-text">${t('flash_level_select_lead')}</p>
        <div class="level-grid">
          ${levelKeys.map(([labelKey, descKey], i) => `
            <button type="button" class="level-card" data-flash-level="${i}">
              <span class="level-card__num">${i + 1}</span>
              <span class="level-card__label">${t(labelKey)}</span>
              <span class="level-card__desc">${t(descKey)}</span>
            </button>`).join('')}
        </div>
      </div>`;
    panel.querySelectorAll('[data-flash-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        flashState.level = Number(btn.dataset.flashLevel);
        flashState.index = 0;
        flashState.flipped = false;
        flashState.hintLevel = 0;
        renderFlashcards();
      });
    });
  }

  function flashModeToggleHtml(active){
    return `
      <div class="flash-mode-toggle" role="group" aria-label="${t('flash_mode_group_label')}">
        <button type="button" class="flash-mode-btn ${active === 'alone' ? 'is-active' : ''}" data-flash-mode="alone" aria-pressed="${active === 'alone'}">${t('flash_mode_alone')}</button>
        <button type="button" class="flash-mode-btn ${active === 'guided' ? 'is-active' : ''}" data-flash-mode="guided" aria-pressed="${active === 'guided'}">${t('flash_mode_guided')}</button>
      </div>`;
  }

  function wireFlashChrome(panel){
    const changeLevelBtn = panel.querySelector('[data-flash-change-level]');
    if (changeLevelBtn) changeLevelBtn.addEventListener('click', () => {
      flashState.level = null;
      renderFlashcards();
    });
    panel.querySelectorAll('[data-flash-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.flashMode === flashMode) return;
        flashMode = btn.dataset.flashMode;
        renderFlashcards();
      });
    });
  }

  function renderFlashcards(){
    const panel = document.querySelector('[data-panel="flashcards"]');
    if (!panel) return;
    stopSpeaking();

    if (flashState.level === null){
      renderFlashLevelChooser(panel);
      return;
    }

    if (flashMode === 'guided'){
      renderGuided(panel);
      return;
    }

    const cards = getFlashcardsForLevel(currentContent(), flashState.level);
    const card = cards[flashState.index];
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-flash-change-level>${t('level_change')}</button>`;

    panel.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flash-level-bar">${changeLevelBtn}</div>
        ${flashModeToggleHtml('alone')}
        <div class="flashcard ${flashState.flipped ? 'flipped' : ''}" data-flashcard tabindex="0" role="button"
             aria-pressed="${flashState.flipped}" aria-label="${t('flash_flip')}">
          <div class="flashcard__inner">
            <div class="flashcard__face flashcard__face--front">
              <div class="flashcard__label">${t('flash_front_label')}</div>
              <div class="flashcard__text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.front, getLang()) : escapeHtml(card.front)}</div>
            </div>
            <div class="flashcard__face flashcard__face--back">
              <div class="flashcard__label">${t('flash_back_label')}</div>
              <div class="flashcard__text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.back, getLang()) : escapeHtml(card.back)}</div>
            </div>
          </div>
        </div>
        <div class="flashcard-controls">
          ${speakButtonHtml()}
          <button type="button" class="btn btn-secondary" data-flash-prev ${flashState.index === 0 ? 'disabled' : ''}>${t('flash_prev')}</button>
          <span class="flashcard-counter">${t('flash_counter', { current: flashState.index + 1, total: cards.length })}</span>
          <button type="button" class="btn btn-secondary" data-flash-next ${flashState.index === cards.length - 1 ? 'disabled' : ''}>${t('flash_next')}</button>
        </div>
        <button type="button" class="btn btn-ghost" data-flash-restart>${t('flash_restart')}</button>
      </div>`;

    const flashTextEl = panel.querySelector(flashState.flipped ? '.flashcard__face--back .flashcard__text' : '.flashcard__face--front .flashcard__text');
    wireSpeakButtonHighlighted(panel, [{ el: flashTextEl, text: flashState.flipped ? card.back : card.front }]);
    wireFlashChrome(panel);

    const hero = typeof heroFor === 'function' ? heroFor(meta.id) : null;
    const heroName = hero ? (hero[getLang()] || hero.en).name : null;
    if (flashState.flipped){
      renderHeroBuddy({
        prompt: t('companion_flash_replay_prompt'),
        onTap: () => speak(card.back, heroName),
      });
    } else if (flashState.hintLevel === 0){
      renderHeroBuddy({
        prompt: t('companion_flash_hint_prompt'),
        onTap: () => { flashState.hintLevel = 1; speak(card.front, heroName); renderFlashcards(); },
      });
    } else {
      renderHeroBuddy({
        prompt: t('companion_flash_more_help_prompt'),
        onTap: () => { flashState.flipped = true; renderFlashcards(); },
      });
    }

    const flip = () => { flashState.flipped = !flashState.flipped; renderFlashcards(); };
    const cardEl = panel.querySelector('[data-flashcard]');
    cardEl.addEventListener('click', flip);
    cardEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); flip(); }
    });
    panel.querySelector('[data-flash-prev]').addEventListener('click', () => {
      if (flashState.index > 0){ flashState.index -= 1; flashState.flipped = false; flashState.hintLevel = 0; renderFlashcards(); }
    });
    panel.querySelector('[data-flash-next]').addEventListener('click', () => {
      if (flashState.index < cards.length - 1){ flashState.index += 1; flashState.flipped = false; flashState.hintLevel = 0; renderFlashcards(); }
    });
    panel.querySelector('[data-flash-restart]').addEventListener('click', () => {
      flashState.index = 0; flashState.flipped = false; flashState.hintLevel = 0; renderFlashcards();
    });
  }

  function stopGuidedListening(){
    if (guidedState.activeRecognition){
      try { guidedState.activeRecognition.abort(); } catch (err) { /* already stopped */ }
      guidedState.activeRecognition = null;
    }
    guidedState.listening = false;
  }

  function startGuidedListening(card, onHeard){
    if (!SPEECH_RECOGNITION_SUPPORTED){
      guidedState.manual = true;
      renderFlashcards();
      return;
    }
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = getLang() === 'es' ? 'es-ES' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    guidedState.activeRecognition = recognition;
    guidedState.listening = true;
    renderFlashcards();

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      guidedState.activeRecognition = null;
      guidedState.listening = false;
      guidedState.transcript = transcript;
      guidedState.lastHeardMatched = speechMatches(transcript, card.back);
      onHeard();
    };
    recognition.onerror = (e) => {
      guidedState.activeRecognition = null;
      guidedState.listening = false;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'permission-denied'){
        guidedState.manual = true;
      }
      renderFlashcards();
    };
    recognition.onend = () => {
      if (guidedState.listening){
        guidedState.activeRecognition = null;
        guidedState.listening = false;
        renderFlashcards();
      }
    };
    try {
      recognition.start();
    } catch (err){
      guidedState.activeRecognition = null;
      guidedState.listening = false;
      guidedState.manual = true;
      renderFlashcards();
    }
  }

  function renderGuided(panel){
    stopSpeaking();
    const cards = getFlashcardsForLevel(currentContent(), flashState.level);
    if (guidedState.level !== flashState.level){
      guidedState.level = flashState.level;
      resetGuided(flashState.level, cards.length);
    }
    if (guidedState.phase === 'drill') { renderGuidedDrill(panel, cards); return; }
    if (guidedState.phase === 'quiz') { renderGuidedQuiz(panel, cards); return; }
    renderGuidedDone(panel, cards);
  }

  function renderGuidedDrill(panel, cards){
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-flash-change-level>${t('level_change')}</button>`;
    const card = cards[guidedState.order[guidedState.cardPos]];
    const showManual = guidedState.manual || !SPEECH_RECOGNITION_SUPPORTED;

    let matchNoteHtml = '';
    if (guidedState.lastHeardMatched !== null){
      matchNoteHtml = `<p class="speak-transcript">${guidedState.lastHeardMatched ? t('guided_drill_heard_match') : t('guided_drill_heard_note')} “${escapeHtml(guidedState.transcript)}”</p>`;
    }

    let controlsHtml;
    if (showManual){
      controlsHtml = `
        <p class="speak-manual-note">${SPEECH_RECOGNITION_SUPPORTED ? t('guided_manual_note') : t('guided_no_mic_note')}</p>
        <button type="button" class="btn btn-primary" data-guided-manual-rep>${t('guided_said_it_btn')}</button>
        ${SPEECH_RECOGNITION_SUPPORTED ? `<button type="button" class="btn btn-ghost" data-speak-mic-retry>${t('speak_mic_retry_toggle')}</button>` : ''}
      `;
    } else if (guidedState.listening){
      controlsHtml = `
        <button type="button" class="mic-btn is-listening" data-guided-cancel aria-label="${t('speak_cancel_btn')}">🎤</button>
        <p class="speak-hint">${t('speak_listening')}</p>
      `;
    } else {
      controlsHtml = `
        <button type="button" class="mic-btn" data-guided-mic aria-label="${t('speak_mic_btn')}">🎤</button>
        <p class="speak-hint">${t('guided_tap_to_repeat')}</p>
        <button type="button" class="btn btn-ghost" data-speak-manual-toggle>${t('speak_manual_toggle')}</button>
      `;
    }

    const dots = Array.from({ length: guidedState.repsNeeded }, (_, i) =>
      `<span class="rep-dot ${i < guidedState.reps ? 'done' : ''}"></span>`).join('');

    panel.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flash-level-bar">${changeLevelBtn}</div>
        ${flashModeToggleHtml('guided')}
        <p class="guided-phase-label">${t('guided_drill_phase_label')}</p>
        <div class="speak-quiz-card">
          <div class="flashcard__label">${t('speak_prompt_label')}</div>
          <div class="flashcard__text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.front, getLang()) : escapeHtml(card.front)}</div>
          <div class="guided-target-phrase" data-guided-target>${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.back, getLang()) : escapeHtml(card.back)}</div>
          ${speakButtonHtml()}
        </div>
        <div class="rep-dots">${dots}</div>
        <p class="speak-hint">${t('guided_rep_indicator', { done: guidedState.reps, total: guidedState.repsNeeded })}</p>
        <div class="speak-controls">${controlsHtml}</div>
        ${matchNoteHtml}
        <div class="flashcard-controls">
          <span class="flashcard-counter">${t('flash_counter', { current: guidedState.cardPos + 1, total: cards.length })}</span>
        </div>
      </div>`;

    wireSpeakButtonHighlighted(panel, [{ el: panel.querySelector('[data-guided-target]'), text: card.back }]);
    wireFlashChrome(panel);

    const drillHero = typeof heroFor === 'function' ? heroFor(meta.id) : null;
    const drillHeroName = drillHero ? (drillHero[getLang()] || drillHero.en).name : null;
    renderHeroBuddy({
      prompt: t('companion_drill_prompt'),
      onTap: () => speak(card.back, drillHeroName),
    });

    const advanceRep = () => {
      guidedState.reps += 1;
      if (guidedState.reps >= guidedState.repsNeeded){
        guidedState.cardPos += 1;
        guidedState.reps = 0;
        guidedState.lastHeardMatched = null;
        guidedState.transcript = '';
        if (guidedState.cardPos >= guidedState.order.length){
          guidedState.phase = 'quiz';
          const questionTypes = ['multiple', 'truefalse', 'written'];
          guidedState.quizOrder = shuffledOrder(guidedState.order.length).map((orderIdx, i) => ({
            cardIdx: guidedState.order[orderIdx],
            type: questionTypes[i % questionTypes.length],
          }));
          guidedState.quizIndex = 0;
          guidedState.quizType = null;
        }
      }
      renderFlashcards();
    };

    const manualRepBtn = panel.querySelector('[data-guided-manual-rep]');
    if (manualRepBtn) manualRepBtn.addEventListener('click', advanceRep);
    const micBtn = panel.querySelector('[data-guided-mic]');
    if (micBtn) micBtn.addEventListener('click', () => startGuidedListening(card, advanceRep));
    const cancelBtn = panel.querySelector('[data-guided-cancel]');
    if (cancelBtn) cancelBtn.addEventListener('click', () => { stopGuidedListening(); renderFlashcards(); });
    const manualToggle = panel.querySelector('[data-speak-manual-toggle]');
    if (manualToggle) manualToggle.addEventListener('click', () => { guidedState.manual = true; renderFlashcards(); });
    const micRetry = panel.querySelector('[data-speak-mic-retry]');
    if (micRetry) micRetry.addEventListener('click', () => { guidedState.manual = false; renderFlashcards(); });
  }

  function renderGuidedQuiz(panel, cards){
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-flash-change-level>${t('level_change')}</button>`;

    if (guidedState.quizIndex >= guidedState.quizOrder.length){
      guidedState.phase = 'done';
      renderGuidedDone(panel, cards);
      return;
    }

    const entry = guidedState.quizOrder[guidedState.quizIndex];
    const cardIdx = entry.cardIdx;
    const card = cards[cardIdx];
    if (guidedState.quizType === null){
      buildLearnQuestion(cards, entry);
    }

    const gotItRight = guidedState.quizChoices.some(c => c.correct && c.picked)
      || (guidedState.quizAnswered && guidedState.lastHeardMatched)
      || (guidedState.quizAnswered && guidedState.quizType === 'written' && guidedState.lastHeardMatched);
    const showNext = gotItRight || guidedState.quizRevealed || guidedState.quizAnswered;

    const choicesHtml = guidedState.quizChoices.map((choice, i) => {
      let cls = 'choice-btn';
      if (choice.picked) cls += choice.correct ? ' correct' : ' incorrect';
      else if (choice.correct && guidedState.quizRevealed) cls += ' correct';
      const disabled = choice.eliminated || showNext;
      return `<button type="button" class="${cls}" data-quiz-choice="${i}" ${disabled ? 'disabled' : ''}>${escapeHtml(choice.text)}</button>`;
    }).join('');

    let feedbackHtml = '';
    if (guidedState.quizAnswered && gotItRight){
      feedbackHtml = `<div class="story-feedback good">${t('feedback_good_default')}</div>`;
    } else if (guidedState.quizAnswered || (guidedState.quizWrongTries > 0 && !guidedState.quizRevealed)){
      feedbackHtml = `<div class="story-feedback bad">${t('guided_quiz_try_again')}</div>`;
    }

    let questionBody = '';
    if (guidedState.quizType === 'truefalse'){
      questionBody = `
        <p class="learn-question-prompt">${t('learn_truefalse_prompt')}</p>
        <div class="learn-statement">${escapeHtml(guidedState.quizStatement)}</div>
        <div class="story-choices learn-boolean-choices">
          <button type="button" class="choice-btn ${guidedState.quizAnswered && guidedState.quizStatementCorrect ? 'correct' : ''}" data-quiz-boolean="true" ${showNext ? 'disabled' : ''}>${t('learn_true')}</button>
          <button type="button" class="choice-btn ${guidedState.quizAnswered && !guidedState.quizStatementCorrect ? 'correct' : ''}" data-quiz-boolean="false" ${showNext ? 'disabled' : ''}>${t('learn_false')}</button>
        </div>`;
    } else if (guidedState.quizType === 'written'){
      questionBody = `
        <p class="learn-question-prompt">${t('learn_written_prompt')}</p>
        <label class="learn-written-label" for="learn-written-answer">${t('learn_written_label')}</label>
        <input id="learn-written-answer" class="learn-written-input" type="text" autocomplete="off" placeholder="${t('learn_written_placeholder')}" value="${escapeHtml(guidedState.transcript || '')}" ${showNext ? 'disabled' : ''}>
        <button type="button" class="btn btn-primary" data-learn-submit ${showNext ? 'disabled' : ''}>${t('learn_check_answer')}</button>`;
    } else {
      questionBody = `<div class="story-choices">${choicesHtml}</div>`;
    }

    const progress = guidedState.quizOrder.length
      ? Math.round((guidedState.quizIndex / guidedState.quizOrder.length) * 100)
      : 0;
    const typeKey = guidedState.quizType === 'truefalse' ? 'learn_type_truefalse' : guidedState.quizType === 'written' ? 'learn_type_written' : 'learn_type_multiple';

    panel.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flash-level-bar">${changeLevelBtn}</div>
        ${flashModeToggleHtml('guided')}
        <div class="learn-progress" aria-label="${t('learn_progress', { current: guidedState.quizIndex + 1, total: guidedState.quizOrder.length })}">
          <div class="learn-progress__meta"><span>${t('guided_quiz_phase_label')}</span><strong>${t('learn_progress', { current: guidedState.quizIndex + 1, total: guidedState.quizOrder.length })}</strong></div>
          <div class="learn-progress__track"><span style="width:${progress}%"></span></div>
        </div>
        <p class="guided-phase-label">${t(typeKey)}</p>
        <div class="speak-quiz-card">
          <div class="flashcard__label">${t('speak_prompt_label')}</div>
          <div class="flashcard__text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.front, getLang()) : escapeHtml(card.front)}</div>
          ${speakButtonHtml()}
        </div>
        ${questionBody}
        ${feedbackHtml}
        ${guidedState.quizRevealed ? `<p class="learn-answer">${t('learn_answer_label')}: <strong>${escapeHtml(card.back)}</strong></p>` : ''}
        <div class="flashcard-controls">
          <span class="flashcard-counter">${t('flash_counter', { current: guidedState.quizIndex + 1, total: guidedState.quizOrder.length })}</span>
          ${showNext ? `<button type="button" class="btn btn-primary" data-quiz-next>${t('flash_next')}</button>` : ''}
        </div>
      </div>`;

    wireSpeakButtonHighlighted(panel, [{ el: panel.querySelector('.speak-quiz-card .flashcard__text'), text: card.front }]);
    wireFlashChrome(panel);

    if (showNext){
      renderHeroBuddy();
    } else if (!guidedState.quizHint){
      renderHeroBuddy({
        prompt: t('companion_quiz_hint_prompt'),
        onTap: () => {
          guidedState.quizHint = true;
          const remainingWrong = guidedState.quizChoices.filter(c => !c.correct && !c.eliminated);
          if (remainingWrong.length > 1) remainingWrong[0].eliminated = true;
          renderFlashcards();
        },
      });
    } else {
      renderHeroBuddy({
        prompt: t('companion_quiz_more_help_prompt'),
        onTap: () => {
          guidedState.quizRevealed = true;
          guidedState.quizTotal += 1;
          recordLearnResult(flashState.level, cardIdx, false);
          guidedState.missed.push({ front: card.front, back: card.back });
          renderFlashcards();
        },
      });
    }

    panel.querySelectorAll('[data-quiz-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.quizChoice);
        const choice = guidedState.quizChoices[i];
        choice.picked = true;
        if (choice.correct){
          guidedState.quizCorrect += 1;
          guidedState.quizTotal += 1;
          recordLearnResult(flashState.level, cardIdx, guidedState.quizWrongTries === 0);
          // Narrowing choices down by guessing wrong ones first still ends
          // in a "correct" click -- that's not the same as knowing it, so
          // it goes on the missed list for review just like a real miss.
          if (guidedState.quizWrongTries > 0){
            guidedState.missed.push({ front: card.front, back: card.back });
          }
        } else {
          choice.eliminated = true;
          guidedState.quizWrongTries += 1;
        }
        renderFlashcards();
      });
    });
    panel.querySelectorAll('[data-quiz-boolean]').forEach(btn => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.quizBoolean === 'true';
        guidedState.quizAnswered = true;
        guidedState.lastHeardMatched = answer === guidedState.quizStatementCorrect;
        guidedState.quizRevealed = !guidedState.lastHeardMatched;
        guidedState.quizTotal += 1;
        recordLearnResult(flashState.level, cardIdx, guidedState.lastHeardMatched);
        if (guidedState.lastHeardMatched) guidedState.quizCorrect += 1;
        else guidedState.missed.push({ front: card.front, back: card.back });
        renderFlashcards();
      });
    });
    const writtenSubmit = panel.querySelector('[data-learn-submit]');
    if (writtenSubmit) writtenSubmit.addEventListener('click', () => {
      const input = panel.querySelector('#learn-written-answer');
      const answer = input ? input.value.trim() : '';
      guidedState.transcript = answer;
      guidedState.lastHeardMatched = typeof speechMatches === 'function' ? speechMatches(answer, card.back) : normalizeForCompare(answer) === normalizeForCompare(card.back);
      guidedState.quizAnswered = true;
      guidedState.quizRevealed = !guidedState.lastHeardMatched;
      guidedState.quizTotal += 1;
      recordLearnResult(flashState.level, cardIdx, guidedState.lastHeardMatched);
      if (guidedState.lastHeardMatched) guidedState.quizCorrect += 1;
      else guidedState.missed.push({ front: card.front, back: card.back });
      renderFlashcards();
    });
    const nextBtn = panel.querySelector('[data-quiz-next]');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      if (!gotItRight && !entry.requeued){
        guidedState.quizOrder.push({ cardIdx, type: 'written', requeued: true });
      }
      guidedState.quizIndex += 1;
      guidedState.quizChoices = [];
      guidedState.quizType = null;
      guidedState.quizStatement = '';
      guidedState.quizStatementCorrect = false;
      guidedState.quizAnswered = false;
      guidedState.quizWrongTries = 0;
      guidedState.quizHint = false;
      guidedState.quizRevealed = false;
      guidedState.lastHeardMatched = null;
      guidedState.transcript = '';
      renderFlashcards();
    });
  }

  function renderGuidedDone(panel, cards){
    renderHeroBuddy();
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-flash-change-level>${t('level_change')}</button>`;
    panel.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flash-level-bar">${changeLevelBtn}</div>
        ${flashModeToggleHtml('guided')}
        <div class="speak-summary">
          <div class="story-complete__badge">🎉</div>
          <h2>${t('guided_done_heading')}</h2>
          <p>${t('guided_done_body', { total: cards.length })}</p>
          <p class="learn-spaced-note">${t('learn_spaced_note')}</p>
          ${guidedState.quizTotal > 0 ? `<p>${t('guided_done_quiz_note', { correct: guidedState.quizCorrect, total: guidedState.quizTotal })}</p>` : ''}
          <button type="button" class="btn btn-primary" data-guided-restart>${t('flash_restart')}</button>
        </div>
        ${renderReviewSectionHtml(guidedState.missed)}
      </div>`;
    wireFlashChrome(panel);
    wireReviewCards(panel);
    panel.querySelector('[data-guided-restart]').addEventListener('click', () => {
      resetGuided(flashState.level, cards.length);
      renderFlashcards();
    });
  }

  /* ---------------- Video mode ---------------- */

  function renderVideo(){
    const panel = document.querySelector('[data-panel="video"]');
    if (!panel) return;
    stopSpeaking();
    renderHeroBuddy();
    const video = currentContent().video;

    if (!video.youtubeId) renderVideoPreviewMode(panel, video);
    else renderVideoPlayerMode(panel, video);
    addHeroMovieCallout(panel);
  }

  // Lessons with an interactive Hero Movie (js/movie-data.js) get a big link above the video.
  function addHeroMovieCallout(panel){
    if (typeof MOVIE_EPISODES === 'undefined' || !MOVIE_EPISODES[meta.id] || panel.querySelector('.hero-movie-callout')) return;
    if (typeof FILM_EPISODES !== 'undefined' && FILM_EPISODES[meta.id]) return;   // the film has its own tab
    const es = getLang() === 'es';
    panel.insertAdjacentHTML('afterbegin', `<a class="hero-movie-callout comic-panel" href="movie.html?id=${meta.id}">
      <span class="hero-movie-callout__icon" aria-hidden="true">🎬</span>
      <span><strong>${es ? '¡Mira la Película de Héroes!' : 'Watch the Hero Movie!'}</strong>
      <span class="hero-movie-callout__sub">${es ? 'Una caricatura donde TÚ eliges. Mira qué pasa después de cada decisión.' : 'A cartoon where YOU choose. See what happens after each choice.'}</span></span></a>`);
  }

  function renderVideoPreviewMode(panel, video){
    if (videoState.previewing){
      const cp = video.checkpoints[videoState.previewIndex];
      if (!cp){
        panel.innerHTML = `
          <div class="story-stage">
            <div class="story-complete">
              <div class="story-complete__badge">✅</div>
              <h2>${t('story_complete_title')}</h2>
              <button type="button" class="btn btn-secondary mt-lg" data-video-preview-again>${t('video_preview_btn')}</button>
            </div>
          </div>`;
        panel.querySelector('[data-video-preview-again]').addEventListener('click', () => {
          videoState.previewIndex = 0;
          videoState.previewAnswered = false;
          renderVideo();
        });
        return;
      }

      let feedback = '';
      let footer = '';
      const choicesHtml = cp.choices.map((choice, i) => {
        let cls = 'choice-btn';
        if (videoState.previewAnswered && i === videoState.chosenIndex){
          cls += choice.correct ? ' correct' : ' incorrect';
        }
        return `<button type="button" class="${cls}" data-choice="${i}" ${videoState.previewAnswered ? 'disabled' : ''}>${escapeHtml(choice.text)}</button>`;
      }).join('');

      if (videoState.previewAnswered){
        const chosen = cp.choices[videoState.chosenIndex];
        feedback = `<div class="story-feedback ${chosen.correct ? 'good' : 'bad'}">${chosen.correct ? t('feedback_good_default') : t('feedback_bad_default')}</div>`;
        footer = chosen.correct
          ? `<button type="button" class="btn btn-primary" data-story-next>${t('story_continue')}</button>`
          : `<button type="button" class="btn btn-secondary" data-story-retry>${t('story_try_again')}</button>`;
      }

      panel.innerHTML = `
        <div class="story-stage">
          <div class="story-body">
            <div class="story-kicker">${t('video_checkpoint_label', { time: formatTime(cp.time) })}</div>
            <div class="speak-row">
              <p class="story-text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(cp.question, getLang()) : escapeHtml(cp.question)}</p>
              ${speakButtonHtml()}
            </div>
            <div class="story-choices">${choicesHtml}</div>
            ${feedback}
            <div class="story-footer">${footer}</div>
          </div>
        </div>`;

      const previewSegments = [{ el: panel.querySelector('.story-text'), text: cp.question }]
        .concat([...panel.querySelectorAll('[data-choice]')].map((btn, i) => ({ el: btn, text: cp.choices[i].text })));
      wireSpeakButtonHighlighted(panel, previewSegments, null, '. ');
      panel.querySelectorAll('[data-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
          videoState.previewAnswered = true;
          videoState.chosenIndex = Number(btn.dataset.choice);
          renderVideo();
        });
      });
      const retry = panel.querySelector('[data-story-retry]');
      if (retry) retry.addEventListener('click', () => {
        videoState.previewAnswered = false;
        renderVideo();
      });
      const next = panel.querySelector('[data-story-next]');
      if (next) next.addEventListener('click', () => {
        videoState.previewIndex += 1;
        videoState.previewAnswered = false;
        renderVideo();
      });
      return;
    }

    const chips = video.checkpoints.map(cp => `<span class="checkpoint-chip">${t('video_checkpoint_label', { time: formatTime(cp.time) })}</span>`).join('');
    panel.innerHTML = `
      <div class="story-stage">
        <div class="story-body center">
          <div style="font-size:2.4rem">🎬</div>
          <h3>${t('video_no_id_title')}</h3>
          <p>${t('video_no_id_body')}</p>
          <button type="button" class="btn btn-primary" data-video-preview>${t('video_preview_btn')}</button>
          <p class="video-note" style="margin-top:18px;font-weight:800;">${t('video_checkpoints_heading')}</p>
          <div class="checkpoint-list center" style="justify-content:center">${chips}</div>
          <p class="video-note">${t('video_setup_note')}</p>
          <a class="btn btn-secondary mt-lg" href="worksheet.html?id=${encodeURIComponent(meta.id)}">${t('video_worksheet_btn')}</a>
        </div>
      </div>`;
    panel.querySelector('[data-video-preview]').addEventListener('click', () => {
      videoState.previewing = true;
      videoState.previewIndex = 0;
      videoState.previewAnswered = false;
      renderVideo();
    });
  }

  // Shows a static thumbnail + play button instead of embedding the
  // YouTube player right away -- opening a topic (video is the default
  // tab) shouldn't eagerly load YouTube's iframe API and player for a
  // video the learner may not even watch. The real embed only loads once
  // tapped. (Previously used the youtube-nocookie.com host for privacy,
  // but removed it while chasing a real embed failure -- it wasn't the
  // cause, so this stays on the default host until there's a reason to
  // believe nocookie is safe to bring back.)
  function renderVideoPlayerMode(panel, video){
    videoState.embedRetried = false;
    const chips = video.checkpoints.map(cp => `<span class="checkpoint-chip">${t('video_checkpoint_label', { time: formatTime(cp.time) })}</span>`).join('');
    const thumbUrl = `https://img.youtube.com/vi/${encodeURIComponent(video.youtubeId)}/hqdefault.jpg`;
    panel.innerHTML = `
      <div class="video-frame-wrap">
        <button type="button" class="video-play-facade" data-video-play aria-label="${t('video_play_label')}">
          <img src="${thumbUrl}" alt="" loading="lazy" decoding="async">
          <span class="video-play-facade__icon" aria-hidden="true">▶</span>
        </button>
      </div>
      <p class="video-note" style="font-weight:800;">${t('video_checkpoints_heading')}</p>
      <div class="checkpoint-list">${chips}</div>
      <p><a class="btn btn-secondary mt-lg" href="worksheet.html?id=${encodeURIComponent(meta.id)}">${t('video_worksheet_btn')}</a></p>`;

    const playBtn = panel.querySelector('[data-video-play]');
    if (playBtn) playBtn.addEventListener('click', () => startVideoPlayer(panel, video), { once: true });
  }

  function startVideoPlayer(panel, video){
    const frameWrap = panel.querySelector('.video-frame-wrap');
    if (!frameWrap) return;
    frameWrap.innerHTML = `
      <div data-yt-player></div>
      <div class="checkpoint-overlay" data-checkpoint-overlay>
        <div class="speak-row" style="color:#fff">
          <h3 data-checkpoint-question style="margin:0"></h3>
          ${speakButtonHtml()}
        </div>
        <div class="story-choices" data-checkpoint-choices></div>
        <button type="button" class="btn btn-primary" data-video-resume hidden>${t('video_resume')}</button>
      </div>`;

    videoState.nextCheckpoint = 0;
    videoState.awaitingAnswer = false;

    loadYouTubeApi().then(YT => {
      const target = panel.querySelector('[data-yt-player]');
      if (!target) return;
      videoState.player = new YT.Player(target, {
        videoId: video.youtubeId,
        playerVars: Object.assign({ rel: 0, origin: window.location.origin, autoplay: 1 },
          (typeof wantsCaptions === 'function' && wantsCaptions()) ? { cc_load_policy: 1, cc_lang_pref: getLang() } : {}),
        events: {
          onStateChange(e){
            if (e.data === YT.PlayerState.PLAYING){
              startCheckpointWatch(panel, video);
            }
            // A video can be shorter than a checkpoint's time -- when it ends,
            // show any questions that haven't come up yet (one at a time; each
            // answer resumes playback, which ends again and shows the next).
            if (e.data === YT.PlayerState.ENDED){
              const cp = video.checkpoints[videoState.nextCheckpoint];
              if (cp && !videoState.awaitingAnswer){
                clearCheckpointWatch();
                videoState.awaitingAnswer = true;
                showCheckpointOverlay(panel, cp);
              }
            }
          },
          onError(){
            // Some browsers/extensions strip the referrer YouTube needs to
            // confirm the embed, or the first attempt is just a transient
            // hiccup -- try once more (fresh player instance) before
            // settling on the calm fallback with a direct YouTube link.
            if (!videoState.embedRetried){
              videoState.embedRetried = true;
              if (videoState.player && typeof videoState.player.destroy === 'function'){
                videoState.player.destroy();
              }
              videoState.player = null;
              setTimeout(() => startVideoPlayer(panel, video), 400);
              return;
            }
            renderVideoEmbedError(panel, video);
          },
        },
      });
    });
  }

  function renderVideoEmbedError(panel, video){
    const frameWrap = panel.querySelector('.video-frame-wrap');
    if (!frameWrap) return;
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`;
    frameWrap.innerHTML = `
      <div class="story-stage">
        <div class="story-body center">
          <div style="font-size:2.4rem">🎬</div>
          <h3>${t('video_embed_error_title')}</h3>
          <p>${t('video_embed_error_body')}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-secondary" data-video-retry>${t('video_try_again_btn')}</button>
            <a class="btn btn-primary" href="${watchUrl}" target="_blank" rel="noopener">${t('video_watch_on_youtube_btn')}</a>
          </div>
        </div>
      </div>`;
    const retryBtn = frameWrap.querySelector('[data-video-retry]');
    if (retryBtn) retryBtn.addEventListener('click', () => {
      videoState.embedRetried = false;
      startVideoPlayer(panel, video);
    });
  }

  // requestAnimationFrame is throttled or fully suspended by the browser
  // while the tab isn't in the foreground, which used to let the video
  // keep playing unnoticed past a checkpoint until the learner switched
  // back -- setInterval keeps running (at worst throttled to ~1/sec) even
  // in a background tab, so a checkpoint is never missed by more than a
  // second or so. If we land past the checkpoint's time -- whether from
  // that background drift or from someone dragging the YouTube seek bar
  // forward to skip it -- snap back to the checkpoint's exact time before
  // showing it, instead of leaving the video sitting mid-sentence past it.
  // Seeking backward is never blocked, only forward drift/skips past an
  // unanswered checkpoint.
  function startCheckpointWatch(panel, video){
    clearCheckpointWatch();
    videoState.checkpointTimer = setInterval(() => {
      if (!videoState.player || videoState.awaitingAnswer) return;
      if (typeof videoState.player.getCurrentTime !== 'function') return;
      const t = videoState.player.getCurrentTime();
      const cp = video.checkpoints[videoState.nextCheckpoint];
      if (!cp || t < cp.time) return;
      videoState.awaitingAnswer = true;
      videoState.player.pauseVideo();
      if (t > cp.time + 1 && typeof videoState.player.seekTo === 'function'){
        videoState.player.seekTo(cp.time, true);
      }
      showCheckpointOverlay(panel, cp);
    }, 300);
  }

  function clearCheckpointWatch(){
    if (videoState.checkpointTimer){
      clearInterval(videoState.checkpointTimer);
      videoState.checkpointTimer = null;
    }
  }

  function showCheckpointOverlay(panel, cp){
    stopSpeaking();
    const overlay = panel.querySelector('[data-checkpoint-overlay]');
    const questionEl = panel.querySelector('[data-checkpoint-question]');
    const choicesEl = panel.querySelector('[data-checkpoint-choices]');
    const resumeBtn = panel.querySelector('[data-video-resume]');
    const speakBtn = panel.querySelector('[data-speak-btn]');

    questionEl.innerHTML = typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(cp.question, getLang()) : escapeHtml(cp.question);
    choicesEl.innerHTML = cp.choices.map((choice, i) =>
      `<button type="button" class="choice-btn" data-choice="${i}">${escapeHtml(choice.text)}</button>`).join('');
    resumeBtn.hidden = true;
    overlay.classList.add('active');

    if (speakBtn){
      const withChoices = typeof readChoicesAloud !== 'function' || readChoicesAloud();
      const checkpointSegments = [{ el: questionEl, text: cp.question }]
        .concat(withChoices ? [...choicesEl.querySelectorAll('[data-choice]')].map((btn, i) => ({ el: btn, text: cp.choices[i].text })) : []);
      speakBtn.onclick = () => speakOrStop(() => speakWithHighlight(checkpointSegments, null, '. '));
    }

    choicesEl.querySelectorAll('[data-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = cp.choices[Number(btn.dataset.choice)];
        choicesEl.querySelectorAll('[data-choice]').forEach(b => b.disabled = true);
        btn.classList.add(choice.correct ? 'correct' : 'incorrect');
        if (choice.correct){
          resumeBtn.hidden = false;
        } else {
          setTimeout(() => {
            choicesEl.querySelectorAll('[data-choice]').forEach(b => { b.disabled = false; b.classList.remove('incorrect'); });
          }, 1200);
        }
      });
    });

    resumeBtn.onclick = () => {
      overlay.classList.remove('active');
      videoState.awaitingAnswer = false;
      videoState.nextCheckpoint += 1;
      const ended = typeof videoState.player.getPlayerState === 'function'
        && typeof YT !== 'undefined' && videoState.player.getPlayerState() === YT.PlayerState.ENDED;
      if (ended){
        // Video already finished: go straight to any remaining question
        // instead of restarting the video from the beginning.
        const nextCp = (currentContent().video.checkpoints || [])[videoState.nextCheckpoint];
        if (nextCp){
          videoState.awaitingAnswer = true;
          showCheckpointOverlay(panel, nextCp);
        }
        return;
      }
      videoState.player.playVideo();
    };
  }

  let ytApiPromise = null;
  function loadYouTubeApi(){
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise(resolve => {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        resolve(window.YT);
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(script);
    });
    return ytApiPromise;
  }

  /* ---------------- Tabs + wiring ---------------- */

  document.querySelectorAll('.mode-tab').forEach((tab, i, tabs) => {
    tab.addEventListener('click', () => setActiveTab(tab.dataset.mode));
    tab.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(i + dir + tabs.length) % tabs.length];
      next.focus();
      setActiveTab(next.dataset.mode);
    });
  });

  window.addEventListener('safetylib:langchange', () => {
    renderHero();
    renderActivePanel();
  });
  window.addEventListener('safetylib:symbolmodechange', () => {
    if (mode === 'story') renderActivePanel();
  });

  const storyPanel = document.querySelector('[data-panel="story"]');
  if (storyPanel) storyPanel.innerHTML = `
    <div class="topic-loading">
      <div class="topic-loading__mascot">${typeof heroLoadingSceneHtml === 'function' && typeof ANIMAL_HEROES !== 'undefined' && ANIMAL_HEROES[meta.id] ? heroLoadingSceneHtml(meta.id, meta.theme, getLang()) : heroLandingSvg(meta.theme)}</div>
      <p>${t('topic_loading')}</p>
    </div>`;
  animateHeroLanding(storyPanel);

  // A lesson with a Hero Movie film: the film replaces the scenario, gets the first tab and opens first.
  const hasFilm = typeof FILM_EPISODES !== 'undefined' && !!FILM_EPISODES[meta.id];
  function labelFilmTab(){
    const tab = document.getElementById('tab-story'); if (!tab || !hasFilm) return;
    tab.innerHTML = `<span>🎬 ${getLang() === 'es' ? 'Película de héroes' : 'Hero Movie'}</span>`;
    if (tab.parentNode.firstElementChild !== tab) tab.parentNode.insertBefore(tab, tab.parentNode.firstElementChild);
  }
  labelFilmTab();
  window.addEventListener('safetylib:langchange', labelFilmTab);
  ensureTopicContentLoaded(meta.id).then(() => {
    renderHero();
    setActiveTab(hasFilm ? 'story' : 'video');
  }).catch(() => {
    if (storyPanel) storyPanel.innerHTML = `<p class="center">${t('topic_load_error')}</p>`;
  });
}

// Same calm-motion gate as js/herobg.js's squadron (Calm Mode forces it off
// regardless of OS setting; prefers-reduced-motion is honored in parallel) --
// duplicated locally since this file has no shared "is motion allowed"
// helper of its own to import.
function heroLandingMotionAllowed(){
  try {
    if (typeof getCalmMode === 'function' && getCalmMode()) return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { return false; }
}

// A single drop-in + settle + dust-puff beat (no repeat, no bounce chatter --
// this plays once while the lesson's content bundle is fetched). Under Calm
// Mode/reduced motion the static "already landed" markup from
// heroLandingSvg() is exactly what's shown, so skipping this is a graceful,
// intentional no-op, not a missing feature.
function animateHeroLanding(panel){
  if (!panel || typeof gsap === 'undefined' || !heroLandingMotionAllowed()) return;
  const figure = panel.querySelector('.hero-landing__figure');
  const dust = panel.querySelector('.hero-landing__dust');
  if (!figure) return;
  gsap.fromTo(figure, { y: -70, opacity: 0 }, {
    y: 0, opacity: 1, duration: 0.9, ease: 'power2.in',
    onComplete: () => {
      gsap.to(figure, { y: -6, duration: 0.35, ease: 'power1.out', yoyo: true, repeat: 1 });
      if (dust) gsap.fromTo(dust, { opacity: 0, scale: 0.6 }, {
        opacity: 1, scale: 1.15, duration: 0.4, ease: 'sine.out',
        onComplete: () => gsap.to(dust, { opacity: 0, duration: 0.6, delay: 0.3 }),
      });
    },
  });
}

