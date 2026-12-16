/* ==========================================================================
   Safety Superheroes — Learning plan
   The recommended order to learn the 31 lessons, what to do today, and the
   spaced-review schedule. Everything stays on this device (localStorage).

   How it works (Behavioral Skills Training + spaced practice):
   - Lessons are ordered in 5 steps, biggest risks and building blocks first
     (calm body, safe helper, getting lost, wandering, water, calling for help).
   - ONE new lesson at a time. A lesson is "learned in the app" once the
     learner has finished its story or Hero Movie AND done a flashcard
     session. Then it comes back for short reviews 1, 3, 7, 14 and 30 days
     later (any flashcard session or story replay on/after the due day).
   - "Mastered" = learned in the app + a grown-up saw the learner do it on
     their own in real life (the lesson's Real life tab) + its flashcard
     phrases learned.
   Nothing is ever locked: this only suggests.
   ========================================================================== */

const PLAN_KEY = 'safetylib_plan_v1';
const PLAN_DAY_MS = 86400000;
const PLAN_INTERVALS = [1, 3, 7, 14, 30];

const LEARNING_PHASES = [
  { key: 'foundations', topics: ['selfregulation-safety', 'safehelper-safety', 'lost-safety', 'elopement-safety', 'water-safety', 'emergency-safety'] },
  { key: 'outabout', topics: ['street-safety', 'stranger-safety', 'awareness-safety', 'bike-safety', 'plan-safety'] },
  { key: 'home', topics: ['fire-safety', 'home-safety', 'earthquake-safety', 'rainyweather-safety', 'firstaid-safety', 'seizure-safety', 'medical-safety'] },
  { key: 'body', topics: ['body-boundaries-safety', 'privacy-safety', 'secrets-safety', 'reporting-safety', 'dating-safety'] },
  { key: 'speaking', topics: ['selfadvocacy-safety', 'rights-safety', 'bullying-safety', 'peer-pressure-safety', 'money-safety', 'online-safety', 'cyberbullying-safety', 'citizenship-safety'] }
];
// Teens meet these risks sooner, so they move up to step 2.
const TEEN_EARLY = ['online-safety', 'peer-pressure-safety', 'money-safety', 'dating-safety'];

const PLAN_UI = {
  en: {
    phase_foundations: 'Foundations', phase_outabout: 'Out and about', phase_home: 'Home and emergencies', phase_body: 'My body', phase_speaking: 'Speaking up',
    step_label: 'Step {n}',
    map_lead: 'The map goes in the best order to learn. Start at the flag. Nothing is locked.',
    today_title: 'Today’s plan', today_lead: 'About 10–15 minutes. Do these and you’re done for today!',
    kind_start: 'Start here', kind_new: 'New lesson', kind_keep: 'Keep going', kind_review: 'Review', kind_real: 'Practice for real',
    part_watch: 'Watch the video', part_flash: 'Practice the flashcards', part_story: 'Try the story', part_real: 'Do it in real life with a grown-up',
    review_days: '{n} days since last time', review_day: '1 day since last time', review_today: 'Quick flashcard review',
    btn_go: 'Start', btn_done: 'Done', done_today: 'Done today',
    all_done: 'All done for today, hero! Come back tomorrow.',
    new_tomorrow: 'Next new lesson tomorrow: {title}',
    all_learned: 'Every lesson is learned. Keep up the reviews!',
    see_path: 'See the whole path on the map',
    status_new: 'Not started', status_started: 'Started', status_learned: 'Learned in the app', status_mastered: 'Mastered',
    next_review: 'Next review: {date}', review_due: 'Review due today',
    real_tab: 'Real life',
    real_lead: 'The last step happens away from the screen. Practice this lesson in the real place with your learner, then tap how it went.'
  },
  es: {
    phase_foundations: 'Bases', phase_outabout: 'Fuera de casa', phase_home: 'Casa y emergencias', phase_body: 'Mi cuerpo', phase_speaking: 'Hablar por mí',
    step_label: 'Paso {n}',
    map_lead: 'El mapa va en el mejor orden para aprender. Empieza en la bandera. Nada está bloqueado.',
    today_title: 'El plan de hoy', today_lead: 'Unos 10 a 15 minutos. ¡Haz esto y terminaste por hoy!',
    kind_start: 'Empieza aquí', kind_new: 'Lección nueva', kind_keep: 'Sigue', kind_review: 'Repaso', kind_real: 'Practica en la vida real',
    part_watch: 'Mira el video', part_flash: 'Practica las tarjetas', part_story: 'Haz el cuento', part_real: 'Hazlo en la vida real con un adulto',
    review_days: 'Hace {n} días', review_day: 'Hace 1 día', review_today: 'Repaso corto con tarjetas',
    btn_go: 'Empezar', btn_done: 'Listo', done_today: 'Hecho hoy',
    all_done: '¡Todo listo por hoy, héroe! Vuelve mañana.',
    new_tomorrow: 'Lección nueva mañana: {title}',
    all_learned: 'Todas las lecciones están aprendidas. ¡Sigue con los repasos!',
    see_path: 'Ver todo el camino en el mapa',
    status_new: 'Sin empezar', status_started: 'Empezada', status_learned: 'Aprendida en la app', status_mastered: 'Dominada',
    next_review: 'Próximo repaso: {date}', review_due: 'Repaso para hoy',
    real_tab: 'Vida real',
    real_lead: 'El último paso pasa lejos de la pantalla. Practique esta lección en el lugar real con su estudiante y luego toque cómo le fue.'
  }
};

function planLang(){ return (typeof getLang === 'function' && getLang() === 'es') ? 'es' : 'en'; }
function planT(key, vars){
  let s = (PLAN_UI[planLang()] || PLAN_UI.en)[key] || PLAN_UI.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
function planEsc(s){ return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function planDay(ts){
  const t = ts || Date.now();
  return Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / PLAN_DAY_MS);
}
function readPlan(){
  try {
    const p = JSON.parse(localStorage.getItem(PLAN_KEY) || 'null');
    if (p && p.topics) return p;
  } catch (e) {}
  return { topics: {}, done: { day: 0, items: {} } };
}
function writePlan(p){ try { localStorage.setItem(PLAN_KEY, JSON.stringify(p)); } catch (e) {} }

/* ---------- order ---------- */
function planPhases(ageBand){
  const phases = LEARNING_PHASES.map(p => ({ key: p.key, topics: p.topics.slice() }));
  if (ageBand === 'teen'){
    phases.forEach(p => { p.topics = p.topics.filter(id => TEEN_EARLY.indexOf(id) === -1); });
    phases[1].topics = TEEN_EARLY.concat(phases[1].topics);
  }
  const fits = id => {
    const meta = typeof getTopicMeta === 'function' ? getTopicMeta(id) : null;
    if (!meta) return false;
    return typeof topicMatchesAgeBand === 'function' ? topicMatchesAgeBand(meta, ageBand || 'all') : true;
  };
  return phases.map(p => ({ key: p.key, topics: p.topics.filter(fits) })).filter(p => p.topics.length);
}
function planOrder(ageBand){ return planPhases(ageBand).flatMap(p => p.topics); }
function planCurrentBand(){
  if (typeof hasChosenAgeBand === 'function' && !hasChosenAgeBand()) return 'all';
  return typeof getAgeBand === 'function' ? getAgeBand() : 'all';
}

/* ---------- where a lesson stands ---------- */
function planTopicState(id, analytics, plan){
  analytics = analytics || (typeof loadAnalytics === 'function' ? loadAnalytics() : { topics: {} });
  plan = plan || readPlan();
  const a = analytics.topics[id] || {};
  const say = (typeof SayLadder !== 'undefined' && SayLadder.topicSummary) ? SayLadder.topicSummary(id) : { phrases: 0, mastered: 0, nextDue: 0 };
  const storyDone = (a.levelCompletes || 0) > 0;
  const flashDone = say.phrases > 0;
  const inSitu = (a.inSitu && a.inSitu[0] && a.inSitu[0].result) || null;
  const learned = storyDone && flashDone;
  const mastered = learned && inSitu === 'independent' && say.mastered > 0 && say.mastered >= say.phrases;
  const status = mastered ? 'mastered' : learned ? 'learned' : (storyDone || flashDone || inSitu) ? 'started' : 'new';
  const sched = plan.topics[id] || null;
  // Learned before the plan existed (no schedule yet): due for a review now.
  const due = sched ? sched.due : (learned ? planDay() : 0);
  const nextPart = !storyDone && !flashDone ? 'watch' : !flashDone ? 'flash' : !storyDone ? 'story' : 'real';
  return { id, status, storyDone, flashDone, inSitu, learned, mastered, sched, due, nextPart, say };
}

/* ---------- activity hook (called from js/analytics.js) ---------- */
function planOnEvent(topicId, action){
  if (!topicId) return;
  const practice = action === 'say_session_done' || action === 'level_complete';
  const real = /^insitu_/.test(action || '');
  if (!practice && !real) return;
  const plan = readPlan();
  const today = planDay();
  if (plan.done.day !== today) plan.done = { day: today, items: {} };
  const st = planTopicState(topicId, null, plan);
  let e = plan.topics[topicId];
  if (!e && st.learned){
    e = plan.topics[topicId] = { learned: today, n: 0, due: today + PLAN_INTERVALS[0], last: today };
    plan.done.items[topicId] = 'learn';
  } else if (e && practice && today >= e.due){
    e.n += 1;
    e.due = today + PLAN_INTERVALS[Math.min(e.n, PLAN_INTERVALS.length - 1)];
    e.last = today;
    plan.done.items[topicId] = 'review';
  } else if (practice && !plan.done.items[topicId]){
    plan.done.items[topicId] = 'practice';
  }
  if (real) plan.done.items[topicId + '#real'] = 'real';
  writePlan(plan);
}

/* ---------- today ---------- */
function planToday(ageBand){
  const analytics = typeof loadAnalytics === 'function' ? loadAnalytics() : { topics: {} };
  const plan = readPlan();
  const today = planDay();
  const doneItems = plan.done.day === today ? plan.done.items : {};
  const order = planOrder(ageBand);
  const states = order.map(id => planTopicState(id, analytics, plan));
  const items = [];
  // 1. reviews that are due (oldest first), at most 2
  states.filter(s => s.learned && s.due && s.due <= today && !doneItems[s.id])
    .sort((x, y) => x.due - y.due).slice(0, 2)
    .forEach(s => items.push({ kind: 'review', id: s.id, days: s.sched ? today - s.sched.last : 0, href: `topic.html?id=${encodeURIComponent(s.id)}&mode=flashcards` }));
  // 2. one lesson in progress, else one new lesson (not if one was learned today)
  const learnedToday = Object.keys(doneItems).some(k => doneItems[k] === 'learn');
  const started = states.find(s => s.status === 'started');
  const fresh = states.find(s => s.status === 'new');
  const anyActivity = states.some(s => s.status !== 'new');
  let note = '';
  if (started){
    items.push({ kind: 'keep', id: started.id, part: started.nextPart, href: planPartHref(started.id, started.nextPart) });
  } else if (fresh && !learnedToday){
    items.push({ kind: anyActivity ? 'new' : 'start', id: fresh.id, part: 'watch', href: `topic.html?id=${encodeURIComponent(fresh.id)}` });
  } else if (fresh && learnedToday){
    note = 'tomorrow:' + fresh.id;
  } else if (!fresh && !started){
    note = 'all-learned';
  }
  // 3. a real-life practice for a lesson learned in the app but not yet done on their own
  const realNeeded = states.find(s => s.learned && s.inSitu !== 'independent' && !doneItems[s.id + '#real']);
  if (realNeeded) items.push({ kind: 'real', id: realNeeded.id, part: 'real', href: planPartHref(realNeeded.id, 'real') });
  // what's already been done today
  const done = Object.keys(doneItems).map(k => ({ id: k.replace('#real', ''), kind: doneItems[k] }))
    .filter(d => order.indexOf(d.id) !== -1);
  return { items, done, note, states, order };
}
function planPartHref(id, part){
  const mode = part === 'flash' || part === 'review' ? 'flashcards' : part === 'story' ? 'story' : part === 'real' ? 'reallife' : '';
  return `topic.html?id=${encodeURIComponent(id)}${mode ? '&mode=' + mode : ''}`;
}
function planNextId(ageBand){
  const p = planToday(ageBand);
  const it = p.items.find(i => i.kind === 'keep' || i.kind === 'new' || i.kind === 'start');
  return it ? it.id : null;
}

/* ---------- Home: Today card ---------- */
function planTitle(id){
  const lang = typeof getLang === 'function' ? getLang() : 'en';
  try { return getTopicSummary(id, lang).title; } catch (e) { return id; }
}
function planHero(id, size){
  const meta = typeof getTopicMeta === 'function' ? getTopicMeta(id) : null;
  if (!meta || typeof heroBadgeHtml !== 'function') return '';
  return heroBadgeHtml(id, typeof getLang === 'function' ? getLang() : 'en', meta.theme, size || 56);
}
function planItemHtml(it){
  const kindKey = { review: 'kind_review', keep: 'kind_keep', new: 'kind_new', start: 'kind_start', real: 'kind_real' }[it.kind];
  let sub = '';
  if (it.kind === 'review') sub = it.days > 1 ? planT('review_days', { n: it.days }) : it.days === 1 ? planT('review_day') : planT('review_today');
  else if (it.part) sub = planT('part_' + it.part);
  return `
    <li class="today-item today-item--${it.kind}">
      <span class="today-item__hero" aria-hidden="true">${planHero(it.id, 56)}</span>
      <span class="today-item__body">
        <span class="today-item__kind">${planEsc(planT(kindKey))}</span>
        <strong class="today-item__title">${planEsc(planTitle(it.id))}</strong>
        <span class="today-item__sub">${planEsc(sub)}</span>
      </span>
      <a class="btn btn-primary today-item__go" href="${it.href}">${planEsc(planT('btn_go'))} ▶</a>
    </li>`;
}
function renderTodayCard(){
  const mount = document.querySelector('[data-today-plan]');
  if (!mount) return;
  const band = planCurrentBand();
  const p = planToday(band);
  const doneHtml = p.done.length ? `<ul class="today-done">${p.done.slice(0, 4).map(d => `
      <li><span aria-hidden="true">✓</span> ${planEsc(planTitle(d.id))} <small>${planEsc(planT(d.kind === 'real' ? 'kind_real' : d.kind === 'review' ? 'kind_review' : d.kind === 'learn' ? 'kind_new' : 'kind_keep'))}</small></li>`).join('')}</ul>` : '';
  let foot = '';
  if (!p.items.length) foot = `<p class="today-card__all">${planEsc(planT('all_done'))}</p>`;
  if (p.note.indexOf('tomorrow:') === 0) foot += `<p class="today-card__note">${planEsc(planT('new_tomorrow', { title: planTitle(p.note.slice(9)) }))}</p>`;
  else if (p.note === 'all-learned') foot += `<p class="today-card__note">${planEsc(planT('all_learned'))}</p>`;
  mount.innerHTML = `
    <section class="today-card" aria-labelledby="today-title">
      <div class="today-card__head">
        <h2 id="today-title"><span aria-hidden="true">📅</span> ${planEsc(planT('today_title'))}</h2>
        <span class="today-card__date">${planEsc(new Date().toLocaleDateString(planLang() === 'es' ? 'es' : 'en-US', { weekday: 'long', month: 'short', day: 'numeric' }))}</span>
      </div>
      <p class="today-card__lead">${planEsc(planT('today_lead'))}</p>
      ${p.items.length ? `<ol class="today-list">${p.items.map(planItemHtml).join('')}</ol>` : ''}
      ${foot}
      ${doneHtml}
      <p class="today-card__more"><a href="#home-map" data-today-map>${planEsc(planT('see_path'))} ↓</a></p>
    </section>`;
  const link = mount.querySelector('[data-today-map]');
  if (link) link.addEventListener('click', e => {
    const grid = document.querySelector('[data-topic-grid]');
    if (grid && grid.children.length){ e.preventDefault(); grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
}

/* ---------- Home map groups (the Start-here route) ---------- */
function planMapGroups(ageBand){
  const accents = ['var(--green)', 'var(--blue)', 'var(--rose)', 'var(--purple)', 'var(--amber)'];
  return planPhases(ageBand).map((p, i) => ({
    label: planT('step_label', { n: i + 1 }),
    title: planT('phase_' + p.key),
    accent: accents[i % accents.length],
    metas: p.topics.map(id => getTopicMeta(id)).filter(Boolean)
  }));
}

/* ---------- Lesson page: status line ---------- */
function planStatusHtml(id){
  const st = planTopicState(id);
  const today = planDay();
  let extra = '';
  if (st.learned && st.due){
    if (st.due <= today) extra = planT('review_due');
    else {
      const d = new Date(Date.now() + (st.due - today) * PLAN_DAY_MS);
      extra = planT('next_review', { date: d.toLocaleDateString(planLang() === 'es' ? 'es' : 'en-US', { weekday: 'long', month: 'short', day: 'numeric' }) });
    }
  }
  const icon = { new: '○', started: '◐', learned: '✓', mastered: '★' }[st.status];
  return `<p class="plan-status plan-status--${st.status}"><span class="plan-status__chip">${icon} ${planEsc(planT('status_' + st.status))}</span>${extra ? ` <span class="plan-status__due">${planEsc(extra)}</span>` : ''}</p>`;
}

function initLearningPlan(){
  renderTodayCard();
  window.addEventListener('safetylib:langchange', () => setTimeout(renderTodayCard, 0));
  window.addEventListener('safetylib:agebandchange', renderTodayCard);
  // Coming back to the tab after a lesson: refresh.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) renderTodayCard(); });
  window.addEventListener('pageshow', e => { if (e.persisted) renderTodayCard(); });
}
