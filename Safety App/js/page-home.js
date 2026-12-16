/* ==========================================================================
   Safety Superheroes — Home page (index.html)
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* Home page: topic grid, grouped into categories with progress badges   */
/* ---------------------------------------------------------------------- */

// TOPIC_CATEGORIES / CATEGORY_ACCENT_VAR live in js/categories.js, shared
// with the badge collection page.

function topicCardHtml(meta, lang, completedIds, opts){
  const content = getTopicSummary(meta.id, lang);
  const done = completedIds.has(meta.id);
  const pinned = isFavorite(meta.id);
  const reveal = (opts && opts.noReveal) ? '' : ' reveal-on-scroll';
  return `
    <div class="topic-card-wrap">
      <button type="button" class="topic-card__pin ${pinned ? 'is-pinned' : ''}" data-pin-topic="${meta.id}"
        aria-pressed="${pinned}" aria-label="${t(pinned ? 'topic_card_unpin_label' : 'topic_card_pin_label')}"
        title="${t(pinned ? 'topic_card_unpin_label' : 'topic_card_pin_label')}">${pinned ? '★' : '☆'}</button>
      <a class="topic-card${reveal}" data-theme="${meta.theme}" href="topic.html?id=${encodeURIComponent(meta.id)}">
        ${done ? `<span class="topic-card__done" title="${t('topic_card_done_label')}" aria-label="${t('topic_card_done_label')}">✓</span>` : ''}
        <div class="topic-card__icon">${heroBadgeHtml(meta.id, lang, meta.theme, 64)}</div>
        <h3>${escapeHtml(content.title)}</h3>
        <p>${escapeHtml(content.tagline)}</p>
        <div class="topic-card__tags">
          <span class="tag">${t('mode_story')}</span>
          <span class="tag">${t('mode_flashcards')}</span>
          <span class="tag">${t('mode_video')}</span>
        </div>
      </a>
    </div>`;
}

/* ---------------------------------------------------------------------- */
/* Home page: "Meet your superheroes" wall -- one card per topic's hero,  */
/* linking straight into that topic's lesson.                             */
/* ---------------------------------------------------------------------- */

// All cards stay plain rectangles (.comic-panel) -- simple, predictable
// shapes read calmer for young autistic learners than a mix of cut-out
// hex/shield/tag silhouettes. See .shape-hex/.shape-shield/.shape-tag in
// styles.css if that variety is ever wanted again elsewhere.
const HERO_CARD_SHAPES = [''];

function heroCardHtml(meta, lang, index){
  const hero = heroFor(meta.id);
  if (!hero) return '';
  const data = hero[lang] || hero.en;
  const tilt = index % 2 === 0 ? 'hero-card--tilt-a' : 'hero-card--tilt-b';
  const shape = HERO_CARD_SHAPES[index % HERO_CARD_SHAPES.length];
  return `
    <a class="hero-card comic-panel ${tilt} ${shape} reveal-on-scroll" data-theme="${meta.theme}"
      href="topic.html?id=${encodeURIComponent(meta.id)}">
      ${heroPortraitHtml(meta.id, lang, meta.theme, 84)}
      <h3>${escapeHtml(data.name)}</h3>
      <span class="hero-card__power">${escapeHtml(data.power)}</span>
      <p class="hero-card__tagline">${escapeHtml(data.tagline)}</p>
    </a>`;
}

function renderHeroWall(){
  const wall = document.querySelector('[data-hero-wall]');
  const section = document.querySelector('[data-hero-wall-section]');
  if (!wall) return;

  if (typeof hasChosenAgeBand === 'function' && !hasChosenAgeBand()){
    if (section) section.hidden = true;
    wall.innerHTML = '';
    return;
  }
  if (section) section.hidden = false;

  const lang = getLang();
  const ageBand = typeof getAgeBand === 'function' ? getAgeBand() : 'all';
  const metas = TOPICS.filter(meta => topicMatchesAgeBand(meta, ageBand));
  wall.innerHTML = metas.map((meta, i) => heroCardHtml(meta, lang, i)).join('');
  initScrollReveal(wall);
}

// A single, static encouragement card -- one random hero saying one random
// supportive line, chosen once per page load (not looping, not flying).
// This is the "occasional supportive message" the flying squadron used to
// stand in for; picked once and cached so a language switch re-translates
// the same message instead of re-rolling a new one.
const HERO_TIP_COUNT = 8;
let heroTipChoice = null;

function renderHeroTip(){
  const el = document.querySelector('[data-hero-tip]');
  if (!el || typeof HEROES === 'undefined') return;
  if (!heroTipChoice){
    const ids = Object.keys(HEROES);
    heroTipChoice = {
      id: ids[Math.floor(Math.random() * ids.length)],
      msgIndex: Math.floor(Math.random() * HERO_TIP_COUNT) + 1,
    };
  }
  const meta = getTopicMeta(heroTipChoice.id);
  const hero = heroFor(heroTipChoice.id);
  if (!meta || !hero) { el.hidden = true; return; }
  const lang = getLang();
  const data = hero[lang] || hero.en;
  el.hidden = false;
  el.innerHTML = `
    ${heroPortraitHtml(heroTipChoice.id, lang, meta.theme, 56)}
    <div>
      <p class="hero-tip__message">${escapeHtml(t('hero_tip_msg_' + heroTipChoice.msgIndex))}</p>
      <p class="hero-tip__from">${escapeHtml(t('hero_tip_from', { name: data.name }))}</p>
    </div>`;
}

function wirePinButtons(container){
  container.querySelectorAll('[data-pin-topic]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(btn.dataset.pinTopic);
      renderTopicGrid();
    });
  });
}

function renderTopicGrid(){
  const grid = document.querySelector('[data-topic-grid]');
  if (!grid) return;

  // Nothing renders below the age tabs until one is picked -- the whole
  // point is to not hand a first-time visitor all 31 lessons at once.
  if (typeof hasChosenAgeBand === 'function' && !hasChosenAgeBand()){
    grid.innerHTML = '';
    return;
  }

  const lang = getLang();
  const ageBand = typeof getAgeBand === 'function' ? getAgeBand() : 'all';

  const analytics = loadAnalytics();
  const completedIds = new Set(Object.keys(analytics.topics).filter(id => analytics.topics[id].levelCompletes > 0));

  const favoriteIds = getFavorites();
  const favoriteMetas = favoriteIds.map(id => getTopicMeta(id)).filter(Boolean)
    .filter(meta => topicMatchesAgeBand(meta, ageBand));
  const favoritesHtml = favoriteMetas.length ? `
    <div class="topic-group" style="--group-accent:var(--rose-dark)">
      <h3>${t('home_favorites_heading')}</h3>
      <div class="grid grid-topics">${favoriteMetas
        .map(meta => topicCardHtml(meta, lang, completedIds, { noReveal: true })).join('')}</div>
    </div>` : '';

  const groupsHtml = TOPIC_CATEGORIES.map(group => {
    const metas = group.topics
      .map(id => getTopicMeta(id))
      .filter(Boolean)
      .filter(meta => topicMatchesAgeBand(meta, ageBand));
    if (!metas.length) return '';
    const cardsHtml = metas.map(meta => topicCardHtml(meta, lang, completedIds)).join('');
    return `
      <div class="topic-group" style="--group-accent:${CATEGORY_ACCENT_VAR[group.color]}">
        <h3>${t('home_category_' + group.key)}</h3>
        <div class="grid grid-topics">${cardsHtml}</div>
      </div>`;
  }).join('');

  const progressHtml = `<p class="home-progress">${t('home_progress_summary', { done: completedIds.size, total: TOPICS.length })}
    &nbsp;<a href="badges.html">${t('home_badges_link')}</a></p>`;

  const hasMap = typeof lessonMapHtml === 'function';
  const view = hasMap ? getHomeView() : 'cards';
  const toggleHtml = hasMap ? homeViewToggleHtml(view) : '';
  if (view === 'map'){
    // The map follows the learning plan's recommended order (Start here).
    if (typeof planMapGroups === 'function'){
      const groups = planMapGroups(ageBand).filter(g => g.metas.length);
      const lead = `<p class="map-lead">${escapeHtml(planT('map_lead'))}</p>`;
      grid.innerHTML = progressHtml + toggleHtml + lead + lessonMapHtml(groups, lang, completedIds, { nextId: planNextId(ageBand) });
      wireLessonMap(grid);
      return;
    }
    const mapGroups = TOPIC_CATEGORIES.map(group => ({
      title: t('home_category_' + group.key),
      accent: CATEGORY_ACCENT_VAR[group.color],
      metas: group.topics.map(id => getTopicMeta(id)).filter(Boolean).filter(meta => topicMatchesAgeBand(meta, ageBand)),
    })).filter(g => g.metas.length);
    grid.innerHTML = progressHtml + toggleHtml + lessonMapHtml(mapGroups, lang, completedIds);
    wireLessonMap(grid);
    return;
  }

  grid.innerHTML = progressHtml + toggleHtml + favoritesHtml + groupsHtml;
  if (hasMap) wireLessonMap(grid);
  wirePinButtons(grid);
  initScrollReveal(grid);
}

// Cards fade/rise into view the first time they scroll into the viewport,
// instead of all being visible at once. One-time per card (never re-hides
// on scrolling back up) to stay calm and predictable rather than flickering.
function initScrollReveal(container){
  const items = container.querySelectorAll('.reveal-on-scroll');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  items.forEach(el => observer.observe(el));
}

function initHomePage(){
  if (typeof initAgeGate === 'function') initAgeGate();
  if (typeof initPracticePath === 'function') initPracticePath();
  renderTopicGrid();
  renderHeroWall();
  renderHeroTip();
  window.addEventListener('safetylib:langchange', renderTopicGrid);
  window.addEventListener('safetylib:langchange', renderHeroWall);
  window.addEventListener('safetylib:langchange', renderHeroTip);
  window.addEventListener('safetylib:agebandchange', renderTopicGrid);
  window.addEventListener('safetylib:agebandchange', renderHeroWall);
  if (typeof initEmotionCheckin === 'function') initEmotionCheckin();
  if (typeof initLearningPlan === 'function') initLearningPlan();
}

