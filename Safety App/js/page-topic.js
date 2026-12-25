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
  // 'say' = adaptive Say It practice (js/say-ladder.js); 'alone' = flip cards.
  let flashMode = 'say';
  const sayState = {
    level: null, lang: null, cards: [], session: null, trial: null, phase: 'intro',
    trialStarted: false, modeled: false, heard: null, lastAnswer: null, log: [],
    listening: false, recognition: null, manual: false, timers: [], token: 0,
    recording: null, recordError: false, toolsOpen: false, breakOffered: false, returnTo: 'intro',
  };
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
    renderPlanStatus();
    labelRealTab();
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
  // chooser / Say It intro and summary) it's just a static intro. During actual
  // flashcard practice it becomes a tappable companion: `interactiveCtx`
  // (an { prompt, onTap } pair supplied by the caller) turns it into a
  // hint button whose message and action depend on exactly where the
  // learner is (flip card, or a Say It try where tapping it says the phrase).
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
    if (mode === 'reallife') renderRealLife();
    else if (mode === 'story') renderStory();
    else if (mode === 'flashcards') renderFlashcards();
    else if (mode === 'video') renderVideo();
  }

  /* ---------------- Story mode ---------------- */

  function renderLevelChooser(panel){
    const levelKeys = [0, 1, 2].map(i => [`level${i + 1}_label`, levelDescKey(i, meta.id)]);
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
  // used on the story level-complete screen.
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

  function wireInSituCard(meta, content, rootEl){
    const root = rootEl || document.querySelector('[data-in-situ-root]');
    if (!root) return;
    root.querySelectorAll('[data-in-situ-result]').forEach(btn => {
      btn.addEventListener('click', () => {
        const noteEl = root.querySelector('[data-in-situ-note]');
        const note = noteEl ? noteEl.value.trim() : '';
        recordInSitu(meta.id, btn.dataset.inSituResult, note);
        root.innerHTML = inSituCardInnerHtml(meta, content) + `<p class="in-situ-saved" role="status">${t('in_situ_saved_confirm')}</p>`;
        wireInSituCard(meta, content, root);
        renderPlanStatus();
      });
    });
  }

  // Step 4 of every lesson: practice it in the real place (Behavioral Skills
  // Training's in-situ step), with the learning plan's status for the lesson.
  function renderRealLife(){
    const panel = document.querySelector('[data-panel="reallife"]');
    if (!panel) return;
    stopSpeaking();
    const content = currentContent();
    const lead = typeof planT === 'function' ? planT('real_lead') : '';
    panel.innerHTML = `
      <div class="reallife-wrap">
        ${lead ? `<p class="reallife-lead">${escapeHtml(lead)}</p>` : ''}
        ${content.practicePrompt ? inSituCardHtml(meta, content) : ''}
      </div>`;
    wireInSituCard(meta, content, panel.querySelector('[data-in-situ-root]'));
  }

  function renderPlanStatus(){
    if (!taglineEl || typeof planStatusHtml !== 'function') return;
    let el = taglineEl.parentNode.querySelector('[data-plan-status]');
    if (!el){
      el = document.createElement('div');
      el.setAttribute('data-plan-status', '');
      taglineEl.parentNode.appendChild(el);
    }
    el.innerHTML = planStatusHtml(meta.id);
  }

  function labelRealTab(){
    const label = document.querySelector('[data-plan-real-label]');
    if (label && typeof planT === 'function') label.textContent = planT('real_tab');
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
        renderPlanStatus();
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

  function isSayCardSafe(card){
    return typeof SayLadder !== 'undefined' ? SayLadder.isSayCard(card) : !!(card && card.say);
  }

  function renderFlashLevelChooser(panel){
    renderHeroBuddy();
    const levelKeys = [0, 1, 2].map(i => [`level${i + 1}_label`, levelDescKey(i, meta.id)]);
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
        <button type="button" class="flash-mode-btn ${active === 'say' ? 'is-active' : ''}" data-flash-mode="say" aria-pressed="${active === 'say'}">${t('flash_mode_say')}</button>
        <button type="button" class="flash-mode-btn ${active === 'alone' ? 'is-active' : ''}" data-flash-mode="alone" aria-pressed="${active === 'alone'}">${t('flash_mode_alone')}</button>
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
    clearSayTimers();
    stopSayListening();
    if (typeof MyVoice !== 'undefined') MyVoice.stop();

    if (flashState.level === null){
      renderFlashLevelChooser(panel);
      return;
    }

    if (flashMode === 'say'){
      renderSay(panel);
      return;
    }

    const cards = getFlashcardsForLevel(currentContent(), flashState.level);
    const card = cards[flashState.index];
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-flash-change-level>${t('level_change')}</button>`;

    panel.innerHTML = `
      <div class="flashcard-wrap">
        <div class="flash-level-bar">${changeLevelBtn}${flashLearnLink()}</div>
        ${flashModeToggleHtml('alone')}
        <div class="flashcard ${flashState.flipped ? 'flipped' : ''}" data-flashcard tabindex="0" role="button"
             aria-pressed="${flashState.flipped}" aria-label="${t('flash_flip')}">
          <div class="flashcard__inner">
            <div class="flashcard__face flashcard__face--front">
              <div class="flashcard__label">${isSayCardSafe(card) ? t('say_label') : t('flash_front_label')}</div>
              <div class="flashcard__text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.front, getLang()) : escapeHtml(card.front)}</div>
            </div>
            <div class="flashcard__face flashcard__face--back">
              <div class="flashcard__label">${t('flash_back_label')}</div>
              <div class="flashcard__text">${typeof wrapGlossaryHtml === 'function' ? wrapGlossaryHtml(card.back, getLang()) : escapeHtml(card.back)}</div>
              ${card.act ? `<div class="flashcard__act"><strong>${t('say_do_label')}</strong> ${escapeHtml(card.act)}</div>` : ''}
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

  /* ---------------- Say It practice (adaptive) ----------------
     The engine (which phrase next, how much help, when it's learned) is in
     js/say-ladder.js. This part draws it and runs one try:
       1. read the situation aloud
       2. step 0: the hero says the phrase right away and the child echoes;
          later steps: a wait bar runs first (time delay), and the hero only
          says it if the child hasn't answered when it fills
       3. the child or a grown-up taps the result (or the mic hears it)
       4. feedback, then the "do it" action (say it, then do it)            */

  function clearSayTimers(){
    sayState.timers.forEach(id => clearTimeout(id));
    sayState.timers = [];
    sayState.token += 1;
  }
  function sayLater(fn, ms){
    const token = sayState.token;
    const id = setTimeout(() => { if (token === sayState.token && sayPanelLive()) fn(); }, ms);
    sayState.timers.push(id);
  }
  function sayPanelLive(){
    const panel = document.querySelector('[data-panel="flashcards"]');
    return !!(panel && panel.classList.contains('active') && flashMode === 'say');
  }
  function stopSayListening(){
    if (sayState.recognition){
      try { sayState.recognition.abort(); } catch (err) { /* already stopped */ }
      sayState.recognition = null;
    }
    sayState.listening = false;
  }

  // Speaks text, then calls `then` once (when speech ends, or after a
  // length-based fallback if the device can't speak or the event is lost).
  function speakThen(text, then){
    const token = sayState.token;
    let called = false;
    const finish = () => { if (called || token !== sayState.token) return; called = true; then(); };
    const words = String(text).split(/\s+/).length;
    const canSpeak = (typeof SPEECH_SUPPORTED !== 'undefined' && SPEECH_SUPPORTED) || typeof recordedKeys === 'function';
    sayLater(finish, canSpeak ? 1500 + words * 650 : 800 + words * 300);
    if (typeof speakQueue === 'function' && typeof voiceProfileFor === 'function'){
      speakQueue(text, voiceProfileFor(null), { done: () => setTimeout(finish, 250) });
    }
  }

  // Says the phrase as the model: the grown-up's own recording if there is
  // one, otherwise the app voice.
  function sayModel(text, then){
    const lang = getLang();
    if (typeof MyVoice !== 'undefined' && MyVoice.has(lang, text)){
      const token = sayState.token;
      if (typeof stopSpeaking === 'function') stopSpeaking();
      MyVoice.play(lang, text).then(ok => {
        if (token !== sayState.token) return;
        if (ok){ if (then) then(); }
        else speakThen(text, then || (() => {}));
      });
      return;
    }
    speakThen(text, then || (() => {}));
  }

  function phraseTokensHtml(mask, revealAll){
    return mask.map(tok => {
      if (revealAll || !tok.hidden) return `<span class="say-word${tok.partial && !revealAll ? ' is-partial' : ''}">${escapeHtml(revealAll && tok.partial ? '' : tok.text)}</span>`;
      const width = Math.max(2, Math.min(7, tok.text.length));
      return `<span class="say-word is-hidden" data-word="${escapeHtml(tok.text)}" style="--w:${width}ch" aria-label="blank"></span>`;
    }).join(' ');
  }

  function ladderHtml(step){
    const rungs = Array.from({ length: SayLadder.MAX_STEP + 1 }, (_, i) =>
      `<span class="say-rung${i <= step ? ' is-on' : ''}"></span>`).join('');
    return `<div class="say-ladder" role="img" aria-label="${t('say_ladder_label', { step: step + 1 })}" title="${t('say_ladder_label', { step: step + 1 })}">${rungs}</div>`;
  }

  // The visible "hero climb": five labeled rungs (most help at the bottom),
  // the lesson's hero standing on the current one, and streak dots showing
  // how many more successes until the next climb. This is the adapting the
  // learner can see: it steps down after a miss and up after a streak.
  function climbHtml(step, streak, need, opts){
    const o = opts || {};
    const max = SayLadder.MAX_STEP;
    const rungs = [];
    for (let i = max; i >= 0; i--){
      const here = i === step;
      rungs.push(`<li class="say-climb__rung${i < step ? ' is-past' : ''}${here ? ' is-here' : ''}${here && o.anim ? ` is-${o.anim}` : ''}">
        <span class="say-climb__hero" aria-hidden="true">${here ? heroPortraitHtml(meta.id, getLang(), meta.theme, 34) : ''}</span>
        <span class="say-climb__label">${t('say_rung_' + i)}</span>
      </li>`);
    }
    const left = Math.max(0, need - streak);
    const dots = need > 1 || step >= max ? `<div class="say-climb__dots" aria-hidden="true">${Array.from({ length: need }, (_, i) => `<span class="say-dot${i < streak ? ' is-on' : ''}"></span>`).join('')}</div>` : '';
    const note = o.mastered ? t('say_learned')
      : left <= 0 ? ''
      : step >= max ? (left === 1 ? t('say_streak_top_1') : t('say_streak_top', { n: left }))
      : (left === 1 ? t('say_streak_more_1') : t('say_streak_more', { n: left }));
    return `<div class="say-climb" role="img" aria-label="${escapeHtml(t('say_climb_title'))}: ${escapeHtml(t('say_rung_' + step))}. ${escapeHtml(note)}">
      <ol class="say-climb__rungs">${rungs.join('')}</ol>
      <div class="say-climb__streak">${dots}<span class="say-climb__note">${escapeHtml(note)}</span></div>
    </div>`;
  }

  function daysDotsHtml(entry){
    if (entry.mastered) return `<span class="say-learned">${t('say_learned')}</span>`;
    const n = (entry.cleanDays || []).length;
    return `<span class="say-days" aria-label="${n} / ${SayLadder.DAYS_TO_MASTER}">${Array.from({ length: SayLadder.DAYS_TO_MASTER }, (_, i) => i < n ? '●' : '○').join(' ')}</span>`;
  }

  const SAY_RESULT_ICON = { own: '⭐', help: '🤝', notyet: '🔁' };

  function sayChrome(){
    const changeLevelBtn = `<button type="button" class="btn btn-ghost" data-flash-change-level>${t('level_change')}</button>`;
    return `<div class="flash-level-bar">${changeLevelBtn}${flashLearnLink()}</div>${flashModeToggleHtml('say')}`;
  }

  // Hero Learn (learn.html) teaches these same cards step by step and
  // remembers which ones the learner has mastered.
  function flashLearnLink(){
    return `<a class="btn btn-secondary" href="learn.html?id=${encodeURIComponent(meta.id)}&amp;level=${flashState.level || 0}">🧠 ${escapeHtml(t('flash_learn_link'))}</a>`;
  }

  function renderSay(panel){
    const cards = getFlashcardsForLevel(currentContent(), flashState.level);
    const lang = getLang();
    if (sayState.level !== flashState.level || sayState.lang !== lang){
      sayState.level = flashState.level;
      sayState.lang = lang;
      sayState.session = null;
      sayState.phase = 'intro';
    }
    sayState.cards = cards;
    if (sayState.phase === 'board') return renderSayBoard(panel, cards);
    if (sayState.phase === 'done') return renderSayDone(panel, cards);
    if (sayState.phase === 'trial' || sayState.phase === 'feedback'){
      if (sayState.session && sayState.trial) return sayState.phase === 'trial' ? renderSayTrial(panel, cards) : renderSayFeedback(panel, cards);
    }
    renderSayIntro(panel, cards);
  }

  function newSaySession(cards){
    sayState.session = SayLadder.createSession({ topicId: meta.id, level: flashState.level, lang: getLang(), cards });
    sayState.log = [];
    sayState.breakOffered = false;
  }

  function renderSayIntro(panel, cards){
    renderHeroBuddy();
    // A preview session shows which phrases today's practice will use; it's
    // the same pick the real session makes, nothing is saved by previewing.
    const preview = SayLadder.createSession({ topicId: meta.id, level: flashState.level, lang: getLang(), cards });
    const statusByKey = new Map(SayLadder.levelStatus(meta.id, flashState.level, getLang(), cards).map(s => [s.phrase.key, s]));
    const items = preview.targets.map(target => {
      const status = statusByKey.get(target.phrase.key);
      return `<li class="say-today-item"><span class="say-today-phrase">${escapeHtml(target.phrase.text)}</span>${status ? daysDotsHtml(status.entry) : ''}</li>`;
    }).join('');
    panel.innerHTML = `
      <div class="flashcard-wrap say-wrap">
        ${sayChrome()}
        <div class="say-intro">
          <h2>${t('say_intro_heading')}</h2>
          <p class="story-text">${t('say_intro_lead')}</p>
          ${preview.bonus ? `<p class="say-note">${t('say_intro_bonus')}</p>` : ''}
          <h3 class="say-subhead">${t('say_intro_today')}</h3>
          <ul class="say-today">${items}</ul>
          <div class="say-actions">
            <button type="button" class="btn btn-primary say-big" data-say-start>${t('say_start')}</button>
            <button type="button" class="btn btn-secondary" data-say-board>${t('say_board_btn')}</button>
          </div>
          <details class="say-grownup">
            <summary>${t('say_how_title')}</summary>
            <p>${t('say_how_body')}</p>
            <button type="button" class="btn btn-ghost" data-say-reset>${t('say_reset')}</button>
          </details>
        </div>
      </div>`;
    wireFlashChrome(panel);
    panel.querySelector('[data-say-start]').addEventListener('click', () => {
      newSaySession(cards);
      nextSayTrial();
    });
    panel.querySelector('[data-say-board]').addEventListener('click', () => { sayState.returnTo = 'intro'; sayState.phase = 'board'; renderFlashcards(); });
    panel.querySelector('[data-say-reset]').addEventListener('click', () => {
      if (!window.confirm(t('say_reset_confirm'))) return;
      SayLadder.resetLevel(meta.id, flashState.level, getLang());
      renderFlashcards();
    });
  }

  function nextSayTrial(){
    const trial = sayState.session.next();
    sayState.trial = trial;
    sayState.trialStarted = false;
    sayState.modeled = false;
    sayState.heard = null;
    sayState.lastAnswer = null;
    sayState.phase = trial ? 'trial' : 'done';
    renderFlashcards();
  }

  function renderSayTrial(panel, cards){
    const trial = sayState.trial;
    const card = cards[trial.cardIdx];
    const sayCard = SayLadder.isSayCard(card);
    // The situation comes from the phrase's pool (js/say-ladder.js): after
    // getting stuck it's a new one; later the hard one comes back once.
    const scenario = trial.scenario || { front: card.front, act: card.act, reason: 'rotate' };
    const badge = scenario.reason === 'switch' ? t('say_badge_new')
      : scenario.reason === 'checkback' ? t('say_badge_again') : '';
    // Repetition the learner can see: "Again! 2 of 3" while a new phrase is
    // said a few times in a row, "Let's try it together" right after a miss.
    const item = trial.item;
    const massTotal = (SayLadder.LEVEL_PLAN[flashState.level] || SayLadder.LEVEL_PLAN[2]).mass;
    const lastRes = item.results && item.results[item.results.length - 1];
    const repeatTag = item.filler ? ''
      : trial.repeat && lastRes && lastRes.r === 'notyet' ? t('say_again_retry')
      : item.massLeft > 0 ? t('say_again_mass', { i: massTotal - item.massLeft + 1, n: massTotal }) : '';
    const phrase = trial.item.phrase.text;
    const echoStep = trial.step === 0;
    const showMic = SPEECH_RECOGNITION_SUPPORTED && !sayState.manual;
    const prog = sayState.session.progress();
    const stars = sayState.session.targets.map(target =>
      `<span class="say-star${target.done ? ' is-done' : ''}" aria-hidden="true">${target.done ? '★' : '☆'}</span>`).join('');
    const lang = getLang();
    const hasMine = typeof MyVoice !== 'undefined' && MyVoice.has(lang, phrase);
    const canRecord = typeof MyVoice !== 'undefined' && MyVoice.RECORDING_SUPPORTED;

    panel.innerHTML = `
      <div class="flashcard-wrap say-wrap">
        ${sayChrome()}
        <div class="say-stars" aria-label="${prog.done} / ${prog.total}">${stars}</div>
        <div class="say-card${echoStep ? ' is-echo' : ''}" data-say-card>
          <div class="flashcard__label">${sayCard ? t('say_label') : t('remember_label')}</div>
          ${badge ? `<div class="say-badge say-badge--${scenario.reason}">${badge}</div>` : ''}
          ${repeatTag ? `<div class="say-badge say-badge--repeat" data-say-repeat>${repeatTag}</div>` : ''}
          <p class="say-situation" data-say-situation>${escapeHtml(scenario.front)}</p>
          <div class="say-phrase${sayState.modeled ? ' is-revealed' : ''}" data-say-phrase>${phraseTokensHtml(trial.mask, sayState.modeled)}</div>
          <div class="say-wait" data-say-wait hidden><span data-say-wait-fill></span></div>
          <p class="say-cue" data-say-cue aria-live="polite"></p>
        </div>
        <div class="say-answers">
          ${showMic ? `<button type="button" class="mic-btn${sayState.listening ? ' is-listening' : ''}" data-say-mic aria-label="${sayState.listening ? t('speak_cancel_btn') : t('speak_mic_btn')}">🎤</button>
          ${sayState.listening ? `<p class="speak-hint">${t('speak_listening')}</p>` : ''}` : ''}
          ${sayState.heard ? `<p class="speak-transcript">${t('say_heard')} “${escapeHtml(sayState.heard)}” ${t('say_heard_retry')}</p>` : ''}
          <div class="say-kid-btns">
            <button type="button" class="btn say-kid say-kid--said" data-say-kid="said">${t('say_kid_said')}</button>
            ${echoStep || sayState.modeled
              ? `<button type="button" class="btn say-kid say-kid--notyet" data-say-result="notyet">${t('say_kid_notyet')}</button>`
              : `<button type="button" class="btn say-kid say-kid--help" data-say-kid="help">${t('say_kid_help')}</button>`}
          </div>
        </div>
        ${climbHtml(trial.step, trial.streak || 0, trial.need || 1)}
        <details class="say-grownup" ${sayState.toolsOpen ? 'open' : ''} data-say-tools>
          <summary>${t('say_grownup_tools')}</summary>
          <p class="say-subhead">${t('say_grownup_mark')}</p>
          <div class="say-result-btns">
            ${echoStep || sayState.modeled ? '' : `<button type="button" class="btn say-result say-result--own" data-say-result="own">${t('say_btn_own')}</button>`}
            <button type="button" class="btn say-result say-result--help" data-say-result="help">${echoStep ? t('say_btn_echo') : t('say_btn_help')}</button>
            <button type="button" class="btn say-result say-result--notyet" data-say-result="notyet">${t('say_btn_notyet')}</button>
          </div>
          <p class="say-note">${t('say_buttons_help')}</p>
          ${SPEECH_RECOGNITION_SUPPORTED ? `<button type="button" class="btn btn-ghost say-mic-toggle" data-say-mic-toggle>${sayState.manual ? t('speak_mic_retry_toggle') : t('speak_manual_toggle')}</button>` : ''}
          <div class="say-actions">
            <button type="button" class="btn btn-secondary" data-say-hear>${t('say_hear_now')}</button>
            ${canRecord ? `<button type="button" class="btn btn-secondary" data-say-record>${sayState.recording ? t('say_record_stop') : t('say_record')}</button>` : ''}
            ${hasMine ? `<button type="button" class="btn btn-ghost" data-say-record-delete>${t('say_record_delete')}</button>` : ''}
          </div>
          ${hasMine ? `<p class="say-note">${t('say_record_saved')}</p>` : ''}
          ${canRecord ? `<p class="say-note">${t('say_record_note')}</p>` : ''}
          ${sayState.recordError ? `<p class="say-note">${t('say_record_failed')}</p>` : ''}
          <button type="button" class="btn btn-ghost" data-say-end>${t('say_end')}</button>
        </details>
      </div>`;

    wireFlashChrome(panel);
    const cueEl = panel.querySelector('[data-say-cue]');
    const phraseEl = panel.querySelector('[data-say-phrase]');
    const waitEl = panel.querySelector('[data-say-wait]');
    const waitFill = panel.querySelector('[data-say-wait-fill]');

    const reveal = () => {
      phraseEl.classList.add('is-revealed');
      phraseEl.innerHTML = phraseTokensHtml(trial.mask, true);
    };
    const model = (afterCue) => {
      sayState.modeled = true;
      waitEl.hidden = true;
      reveal();
      const ownBtn = panel.querySelector('[data-say-result="own"]');
      if (ownBtn) ownBtn.remove();
      // Once the hero has said it, "Help me" becomes "Not yet".
      const helpBtn = panel.querySelector('[data-say-kid="help"]');
      if (helpBtn){
        helpBtn.outerHTML = `<button type="button" class="btn say-kid say-kid--notyet" data-say-result="notyet">${t('say_kid_notyet')}</button>`;
        const ny = panel.querySelector('.say-kid-btns [data-say-result="notyet"]');
        if (ny) ny.addEventListener('click', () => answerSay('notyet'));
      }
      cueEl.textContent = t('say_together');
      sayModel(phrase, () => { cueEl.textContent = afterCue || t('say_together'); });
    };

    renderHeroBuddy({ prompt: t('say_companion_prompt'), onTap: () => { clearSayTimers(); model(); } });

    // Time delay: the bar fills for `delay` seconds; if the child hasn't
    // answered by then, the hero says it (so they never sit stuck).
    const startWait = () => {
      if (echoStep){
        cueEl.textContent = t('say_echo_cue');
        model(t('say_your_turn'));
        return;
      }
      cueEl.textContent = t('say_your_turn');
      const seconds = trial.delay * (typeof speechRateMult === 'function' ? Math.max(1, 1 / speechRateMult()) : 1);
      waitEl.hidden = false;
      waitFill.style.transitionDuration = `${seconds}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => { waitFill.style.width = '100%'; }));
      sayLater(() => { if (!sayState.listening) model(); }, seconds * 1000);
    };
    // The try's timeline: read the situation, then wait or model. A redraw
    // mid-try (mic toggle, tools) doesn't re-read; it restarts the wait.
    if (!sayState.trialStarted){
      sayState.trialStarted = true;
      speakThen(badge ? `${badge.replace(/^[^\p{L}]+/u, '')} ${scenario.front}` : scenario.front, startWait);
    } else if (sayState.modeled){
      cueEl.textContent = t('say_together');
    } else if (sayState.listening || sayState.recording){
      cueEl.textContent = t('say_your_turn');
    } else {
      startWait();
    }

    panel.querySelectorAll('[data-say-result]').forEach(btn => {
      btn.addEventListener('click', () => answerSay(btn.dataset.sayResult));
    });
    // The kid's two buttons. "I said it!" counts as no help only if the hero
    // hadn't said it yet on this try; "Help me" makes the hero say it now
    // (the try goes on, and saying it after that counts as "with help").
    panel.querySelectorAll('[data-say-kid]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.sayKid === 'said') answerSay(sayState.modeled || echoStep ? 'help' : 'own');
        else { clearSayTimers(); model(t('say_your_turn')); }
      });
    });
    const micBtn = panel.querySelector('[data-say-mic]');
    if (micBtn) micBtn.addEventListener('click', () => {
      if (sayState.listening){ stopSayListening(); renderFlashcards(); return; }
      startSayListening(phrase);
    });
    const micToggle = panel.querySelector('[data-say-mic-toggle]');
    if (micToggle) micToggle.addEventListener('click', () => { sayState.manual = !sayState.manual; stopSayListening(); rerenderSay(); });
    const tools = panel.querySelector('[data-say-tools]');
    tools.addEventListener('toggle', () => { sayState.toolsOpen = tools.open; });
    panel.querySelector('[data-say-hear]').addEventListener('click', () => { clearSayTimers(); model(); });
    panel.querySelector('[data-say-end]').addEventListener('click', () => { clearSayTimers(); stopSayListening(); sayState.phase = 'done'; renderFlashcards(); });
    const recBtn = panel.querySelector('[data-say-record]');
    if (recBtn) recBtn.addEventListener('click', () => {
      sayState.recordError = false;
      if (sayState.recording){
        const handle = sayState.recording;
        sayState.recording = null;
        handle.stop().then(() => rerenderSay());
        return;
      }
      clearSayTimers();
      if (typeof stopSpeaking === 'function') stopSpeaking();
      MyVoice.record(getLang(), phrase).then(handle => {
        sayState.recording = handle;
        rerenderSay();
      }).catch(() => { sayState.recordError = true; rerenderSay(); });
    });
    const delBtn = panel.querySelector('[data-say-record-delete]');
    if (delBtn) delBtn.addEventListener('click', () => { MyVoice.remove(getLang(), phrase).then(() => rerenderSay()); });
  }

  // Re-draws the current try without restarting its timeline or speech.
  function rerenderSay(){
    const panel = document.querySelector('[data-panel="flashcards"]');
    if (!panel || flashMode !== 'say') return;
    clearSayTimers();
    renderSay(panel);
  }

  function startSayListening(phrase){
    if (!SPEECH_RECOGNITION_SUPPORTED) return;
    // Listening pauses the wait bar; the hero won't talk over the child.
    clearSayTimers();
    if (typeof stopSpeaking === 'function') stopSpeaking();
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = getLang() === 'es' ? 'es-ES' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    sayState.recognition = recognition;
    sayState.listening = true;
    rerenderSay();
    recognition.onresult = (e) => {
      const alts = Array.from(e.results[0] || []).map(a => a.transcript);
      sayState.recognition = null;
      sayState.listening = false;
      if (alts.some(alt => speechMatches(alt, phrase))){
        answerSay(sayState.modeled || sayState.trial.step === 0 ? 'help' : 'own');
        return;
      }
      sayState.heard = alts[0] || '';
      rerenderSay();
    };
    recognition.onerror = (e) => {
      sayState.recognition = null;
      sayState.listening = false;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') sayState.manual = true;
      rerenderSay();
    };
    recognition.onend = () => {
      if (sayState.listening){ sayState.recognition = null; sayState.listening = false; rerenderSay(); }
    };
    try { recognition.start(); }
    catch (err){ sayState.recognition = null; sayState.listening = false; sayState.manual = true; rerenderSay(); }
  }

  function answerSay(result){
    if (sayState.phase !== 'trial' || !sayState.trial) return;
    clearSayTimers();
    stopSayListening();
    if (typeof stopSpeaking === 'function') stopSpeaking();
    if (typeof MyVoice !== 'undefined') MyVoice.stop();
    const trial = sayState.trial;
    const outcome = sayState.session.answer(trial, result, SayLadder.saveEntry);
    sayState.log.push({ key: trial.item.key, result, step: trial.step, filler: !!trial.item.filler });
    sayState.lastAnswer = { result, outcome };
    sayState.phase = 'feedback';
    if (typeof trackEvent === 'function') trackEvent(meta.id, 'say_try');
    renderFlashcards();
  }

  function renderSayFeedback(panel, cards){
    const trial = sayState.trial;
    const card = cards[trial.cardIdx];
    const act = (trial.scenario && trial.scenario.act) || card.act || '';
    const { result, outcome } = sayState.lastAnswer;
    const phrase = trial.item.phrase.text;
    const icon = SAY_RESULT_ICON[result];
    const headline = result === 'own' ? t('say_fb_own') : result === 'help' ? t('say_fb_help') : t('say_fb_notyet');
    const strong = result === 'own' && outcome && outcome.reachedTop && !trial.item.filler;
    const offerBreak = sayState.session.notYetStreak >= 3 && !sayState.breakOffered;
    if (offerBreak) sayState.breakOffered = true;
    // What changed, in words: the visible side of the adapting.
    const filler = !!trial.item.filler;
    let adapt = '';
    if (!filler && outcome){
      if (outcome.climbed) adapt = `${t('say_fb_climbed')} ${t('say_rung_hint_' + Math.min(SayLadder.MAX_STEP, outcome.step))}`;
      else if (outcome.dropped) adapt = t('say_fb_dropped');
      else if (outcome.pace === 'slower') adapt = t('say_fb_slower');
      else if (outcome.pace === 'faster') adapt = t('say_fb_faster');
    }
    const climbAnim = !filler && outcome ? (outcome.climbed ? 'up' : outcome.dropped ? 'down' : outcome.success ? 'win' : '') : '';

    panel.innerHTML = `
      <div class="flashcard-wrap say-wrap">
        ${sayChrome()}
        <div class="say-card say-feedback say-feedback--${result}">
          <div class="say-feedback__icon" aria-hidden="true">${icon}</div>
          <p class="say-feedback__head" data-say-fb-head>${headline}</p>
          <p class="say-phrase is-revealed say-feedback__phrase" data-say-fb-phrase>${escapeHtml(phrase)}</p>
          ${result === 'notyet' ? `<p class="say-note">${outcome && outcome.switching ? t('say_fb_notyet_new') : t('say_fb_notyet_more')}</p>` : ''}
          ${adapt ? `<p class="say-adapt${outcome.climbed ? ' is-up' : ''}" data-say-adapt>${escapeHtml(adapt)}</p>` : ''}
          ${strong ? `<p class="say-strong">💪 ${t('say_fb_strong')}</p>` : ''}
          ${act ? `<div class="say-do"><span class="say-do__label">${t('say_do_label')}</span> <span data-say-fb-act>${escapeHtml(act)}</span></div>` : ''}
        </div>
        ${filler ? '' : climbHtml(outcome.entry.mastered ? SayLadder.MAX_STEP : Math.min(outcome.entry.step, SayLadder.MAX_STEP),
          outcome.streak || 0, outcome.need || 1, { anim: climbAnim, mastered: outcome.entry.mastered })}
        ${offerBreak ? `
          <div class="say-break">
            <p>${t('say_break_q')}</p>
            <div class="say-actions">
              <button type="button" class="btn btn-primary" data-say-break>${t('say_break_yes')}</button>
              <button type="button" class="btn btn-secondary" data-say-next>${t('say_break_no')}</button>
            </div>
          </div>` : `<button type="button" class="btn btn-primary say-big" data-say-next>${t('say_next')}</button>`}
      </div>`;
    wireFlashChrome(panel);
    renderHeroBuddy();
    if (typeof playCorrectDing === 'function' && result !== 'notyet') { try { playCorrectDing(); } catch (e) {} }

    // Spoken: the praise (or "listen"), the phrase as a model on a miss, and
    // the action to do next.
    // After the feedback is spoken, the next try starts by itself (no extra
    // tap for the child); "Next" still works to go sooner. Not when a break
    // is being offered.
    const autoNext = () => { if (!offerBreak) sayLater(() => nextSayTrial(), 1400); };
    const spoken = result === 'notyet'
      ? [headline, phrase, act].filter(Boolean).join(' ')
      : [headline, adapt.replace(/^[^\p{L}]+/u, ''), act].filter(Boolean).join(' ');
    if (result === 'notyet' && typeof MyVoice !== 'undefined' && MyVoice.has(getLang(), phrase)){
      speakThen(headline, () => sayModel(phrase, () => { if (act) speakThen(act, autoNext); else autoNext(); }));
    } else {
      speakThen(spoken, autoNext);
    }

    panel.querySelectorAll('[data-say-next]').forEach(btn => btn.addEventListener('click', () => {
      clearSayTimers();
      nextSayTrial();
    }));
    const breakBtn = panel.querySelector('[data-say-break]');
    if (breakBtn) breakBtn.addEventListener('click', () => { clearSayTimers(); sayState.phase = 'done'; renderFlashcards(); });
    const nextBtn = panel.querySelector('[data-say-next]');
    if (nextBtn) nextBtn.focus({ preventScroll: true });
  }

  function renderSayDone(panel, cards){
    renderHeroBuddy();
    // One finished flashcard session = one practice for the learning plan.
    if (sayState.session && !sayState.session.planTracked && (sayState.log || []).length){
      sayState.session.planTracked = true;
      trackEvent(meta.id, 'say_session_done', { level: flashState.level });
      renderPlanStatus();
    }
    const status = SayLadder.levelStatus(meta.id, flashState.level, getLang(), cards);
    // Situations still on a phrase's "stuck" list: good ones to act out at home.
    const tricky = status.flatMap(({ phrase, entry }) => (entry.stuck || []).map(x => ({ phrase: phrase.text, text: x.text })));
    const trickyHtml = tricky.length ? `
        <div class="say-tricky">
          <h3 class="say-subhead">${t('say_tricky_heading')}</h3>
          <p class="say-note">${t('say_tricky_lead')}</p>
          <ul>${tricky.map(x => `<li><span>${escapeHtml(x.text)}</span> <strong>→ ${escapeHtml(x.phrase)}</strong></li>`).join('')}</ul>
        </div>` : '';
    const rows = status.map(({ phrase, entry }) => {
      const mine = (sayState.log || []).filter(l => l.key.endsWith('|' + phrase.key) && !l.filler);
      const today = ['own', 'help', 'notyet']
        .map(r => { const n = mine.filter(l => l.result === r).length; return n ? `<span class="say-count">${SAY_RESULT_ICON[r]}${n}</span>` : ''; })
        .join('');
      return `<tr>
        <td class="say-table__phrase">${escapeHtml(phrase.text)}</td>
        <td class="say-table__today">${today || '—'}</td>
        <td>${entry.tries ? ladderHtml(entry.mastered ? SayLadder.MAX_STEP : entry.step) : '—'}</td>
        <td>${daysDotsHtml(entry)}</td>
      </tr>`;
    }).join('');
    panel.innerHTML = `
      <div class="flashcard-wrap say-wrap">
        ${sayChrome()}
        <div class="speak-summary">
          <div class="story-complete__badge">🎉</div>
          <h2>${t('say_done_heading')}</h2>
          <p>${t('say_done_lead')}</p>
        </div>
        <div class="say-table-wrap">
          <table class="say-table">
            <thead><tr><th>${t('say_col_phrase')}</th><th>${t('say_col_today')}</th><th>${t('say_col_help')}</th><th>${t('say_col_days')}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <p class="say-note">${t('say_done_note')}</p>
        ${trickyHtml}
        <div class="say-actions">
          <button type="button" class="btn btn-primary" data-say-board>${t('say_board_btn')}</button>
          <button type="button" class="btn btn-secondary" data-say-again>${t('say_again')}</button>
        </div>
      </div>`;
    wireFlashChrome(panel);
    if (typeof maybeAutoSpeak === 'function') maybeAutoSpeak(t('say_done_heading'), 200);
    panel.querySelector('[data-say-board]').addEventListener('click', () => { sayState.returnTo = 'done'; sayState.phase = 'board'; renderFlashcards(); });
    panel.querySelector('[data-say-again]').addEventListener('click', () => {
      newSaySession(cards);
      nextSayTrial();
    });
  }

  // One-tap phrase board (like an AAC "quick phrases" page): every phrase in
  // this level as a big button that speaks it. Useful in real life, and for
  // learners who answer by tapping instead of talking.
  function renderSayBoard(panel, cards){
    renderHeroBuddy();
    const status = SayLadder.levelStatus(meta.id, flashState.level, getLang(), cards);
    panel.innerHTML = `
      <div class="flashcard-wrap say-wrap">
        ${sayChrome()}
        <h2>${t('say_board_heading')}</h2>
        <p class="story-text">${t('say_board_lead')}</p>
        <div class="say-board">
          ${status.map(({ phrase, entry }, i) => `
            <button type="button" class="say-board__btn${entry.mastered ? ' is-learned' : ''}" data-say-board-phrase="${i}">
              <span class="say-board__text">${escapeHtml(phrase.text)}</span>
              ${daysDotsHtml(entry)}
            </button>`).join('')}
        </div>
        <button type="button" class="btn btn-ghost" data-say-board-back>${t('say_board_back')}</button>
      </div>`;
    wireFlashChrome(panel);
    panel.querySelectorAll('[data-say-board-phrase]').forEach(btn => btn.addEventListener('click', () => {
      clearSayTimers();
      const phrase = status[Number(btn.dataset.sayBoardPhrase)].phrase.text;
      panel.querySelectorAll('.say-board__btn').forEach(b => b.classList.remove('is-speaking'));
      btn.classList.add('is-speaking');
      sayModel(phrase, () => btn.classList.remove('is-speaking'));
    }));
    panel.querySelector('[data-say-board-back]').addEventListener('click', () => {
      sayState.phase = sayState.returnTo === 'done' ? 'done' : 'intro';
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
    const thumbUrl = (meta && meta.image) || 'img/generated/park-safe.webp';   // local picture: nothing loads from YouTube until the learner presses play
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
    // ?mode=flashcards|story|video|reallife opens that part (Today's plan links).
    const wanted = new URLSearchParams(location.search).get('mode');
    const valid = ['flashcards', 'story', 'video', 'reallife'].indexOf(wanted) !== -1 && document.querySelector(`.mode-tab[data-mode="${wanted}"]`);
    setActiveTab(valid ? wanted : (hasFilm ? 'story' : 'video'));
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

