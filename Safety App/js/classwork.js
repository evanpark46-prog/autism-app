/* ==========================================================================
   Safety Superheroes — Class practice (no accounts, no server)
   Teachers give the app as extra practice; families show progress back.

   Teacher (teacher.html):  "Give this as extra practice" picks lessons, an
     age group, an optional name and note -> a link + QR code + a printable
     family handout (EN and ES on one page). The link is
     index.html?assign=<code>; the code holds only the lesson list, age
     group, teacher name and note (nothing about the child).
   Student (any page):      opening the link saves the practice on this
     device (safetylib_assign_v1) and Home shows "Practice from <teacher>"
     with each lesson's status (from js/learning-plan.js) and a Start button.
   Report:                  "Show my teacher" builds a progress report from
     this device (lesson status, stories finished, flashcard phrases
     mastered, real-life checks, breaks used) and turns it into a code / QR
     that opens teacher.html?report=<code>. The family decides whether to
     share it; nothing is ever sent anywhere by the app.
   ========================================================================== */

const CW_KEY = 'safetylib_assign_v1';
const CW_UI = {
  en: {
    added: 'Your teacher’s practice was added! It is at the top of the Home page.',
    from: 'Practice from {name}', from_anon: 'Practice from your teacher', done_n: '{done} of {total} done',
    st_new: 'Not started', st_started: 'Started', st_learned: 'Learned ✓', st_mastered: 'Mastered ⭐',
    start: 'Start', keep: 'Keep going', review: 'Practice again', show: '📤 Show my teacher', remove: 'Remove this practice',
    remove_q: 'Remove this practice from this device?',
    rep_title: 'Progress report', rep_for: 'for {name}', rep_date: 'Made on {date}', rep_lesson: 'Lesson', rep_status: 'Status',
    rep_story: 'Stories finished', rep_cards: 'Flashcards mastered', rep_real: 'Real-life check', rep_breaks: 'Breaks taken: {n}',
    rep_upset: 'Times “I still feel upset” was chosen: {n}', rep_none: 'No lessons practiced yet.',
    rep_share: 'Show this QR code to your teacher, or copy the link and send it.', rep_copy: 'Copy link', rep_copied: 'Copied!',
    rep_print: 'Print', rep_close: 'Close', rep_private: 'This report only leaves this device if you share it.',
    real_independent: 'Did it alone', real_coached: 'With help', 'real_not-yet': 'Not yet', real_none: '—',
    // teacher
    t_title: 'Give this app as extra practice', t_lead: 'Pick lessons, then share one link or QR code with families. No accounts, no student data collected. When a student is done, the family can send you a progress report.',
    t_step1: '1. Pick lessons', t_step2: '2. Age group', t_step3: '3. Your name and a note (optional)', t_name_ph: 'e.g. Ms. Lee, Room 4', t_msg_ph: 'e.g. Please practice 10 minutes a day!',
    t_band_any: 'Let the family choose', t_make: 'Make my link', t_pick_one: 'Pick at least one lesson.',
    t_link: 'Your practice link', t_copy: 'Copy link', t_share: 'Share…', t_handout: '🖨️ Print a family handout', t_none_sel: '{n} lessons picked',
    t_rep_title: 'Read a progress report', t_rep_lead: 'Paste the link or code a family sent you.', t_rep_btn: 'Show report', t_rep_bad: 'That code could not be read. Check that the whole link was copied.',
    t_from_family: 'A family shared this progress report with you.',
    h_title: 'Safety practice from school', h_scan: 'Scan with a phone camera, or type the link.', h_steps: ['Open the link. The practice appears at the top of the Home page.', 'Do a little each day: watch, read, practice the flashcards.', 'When done, tap “Show my teacher” and send the report back.'],
    h_free: 'Free · English and Spanish · No accounts · Works on phones, tablets and computers',
  },
  es: {
    added: '¡Se agregó la práctica de tu maestro! Está arriba en la página de Inicio.',
    from: 'Práctica de {name}', from_anon: 'Práctica de tu maestro', done_n: '{done} de {total} listas',
    st_new: 'Sin empezar', st_started: 'Empezada', st_learned: 'Aprendida ✓', st_mastered: 'Dominada ⭐',
    start: 'Empezar', keep: 'Seguir', review: 'Practicar otra vez', show: '📤 Mostrar a mi maestro', remove: 'Quitar esta práctica',
    remove_q: '¿Quitar esta práctica de este dispositivo?',
    rep_title: 'Informe de progreso', rep_for: 'de {name}', rep_date: 'Hecho el {date}', rep_lesson: 'Lección', rep_status: 'Estado',
    rep_story: 'Cuentos terminados', rep_cards: 'Tarjetas dominadas', rep_real: 'En la vida real', rep_breaks: 'Descansos tomados: {n}',
    rep_upset: 'Veces que eligió “Todavía me siento mal”: {n}', rep_none: 'Todavía no hay lecciones practicadas.',
    rep_share: 'Muéstrale este código QR a tu maestro, o copia el enlace y envíalo.', rep_copy: 'Copiar enlace', rep_copied: '¡Copiado!',
    rep_print: 'Imprimir', rep_close: 'Cerrar', rep_private: 'Este informe solo sale de este dispositivo si tú lo compartes.',
    real_independent: 'Lo hizo solo', real_coached: 'Con ayuda', 'real_not-yet': 'Todavía no', real_none: '—',
    t_title: 'Dé esta app como práctica extra', t_lead: 'Elija lecciones y comparta un enlace o código QR con las familias. Sin cuentas y sin recopilar datos de estudiantes. Al terminar, la familia puede enviarle un informe de progreso.',
    t_step1: '1. Elija lecciones', t_step2: '2. Grupo de edad', t_step3: '3. Su nombre y una nota (opcional)', t_name_ph: 'p. ej. Sra. López, Salón 4', t_msg_ph: 'p. ej. ¡Practiquen 10 minutos al día!',
    t_band_any: 'Que la familia elija', t_make: 'Crear mi enlace', t_pick_one: 'Elija al menos una lección.',
    t_link: 'Su enlace de práctica', t_copy: 'Copiar enlace', t_share: 'Compartir…', t_handout: '🖨️ Imprimir hoja para familias', t_none_sel: '{n} lecciones elegidas',
    t_rep_title: 'Leer un informe de progreso', t_rep_lead: 'Pegue el enlace o el código que le envió la familia.', t_rep_btn: 'Ver informe', t_rep_bad: 'No se pudo leer ese código. Revise que se copió el enlace completo.',
    t_from_family: 'Una familia compartió con usted este informe de progreso.',
    h_title: 'Práctica de seguridad de la escuela', h_scan: 'Escanee con la cámara del teléfono o escriba el enlace.', h_steps: ['Abra el enlace. La práctica aparece arriba en la página de Inicio.', 'Practique un poco cada día: mirar, leer y repasar las tarjetas.', 'Al terminar, toque “Mostrar a mi maestro” y envíe el informe.'],
    h_free: 'Gratis · Inglés y español · Sin cuentas · Funciona en teléfonos, tabletas y computadoras',
  },
};
function cwLang(){ return (typeof getLang === 'function' && getLang() === 'es') ? 'es' : 'en'; }
function cwT(key, vars, lang){
  const L = CW_UI[lang || cwLang()] || CW_UI.en; let s = L[key] != null ? L[key] : CW_UI.en[key];
  if (vars && typeof s === 'string') for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
function cwEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

/* ---------- codes ---------- */
function cwEnc(obj){
  const s = unescape(encodeURIComponent(JSON.stringify(obj)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function cwDec(code){
  try {
    code = String(code || '').trim();
    const m = code.match(/[?&](?:assign|report)=([A-Za-z0-9_-]+)/); if (m) code = m[1];
    let b = code.replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
    return JSON.parse(decodeURIComponent(escape(atob(b))));
  } catch (e) { return null; }
}
const cwShort = id => id.replace(/-safety$/, '');
const cwLong = s => (s.endsWith('-safety') ? s : s + '-safety');
function cwValidId(id){ return typeof getTopicMeta === 'function' ? !!getTopicMeta(id) : true; }
function cwBase(){ return location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, ''); }
function cwQr(text){
  if (typeof qrcode !== 'function') return '';
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
}
function cwTitle(id, lang){ try { return getTopicSummary(id, lang || cwLang()).title; } catch (e) { return id; } }

/* ---------- the assignment on this device ---------- */
function cwGet(){ try { const a = JSON.parse(localStorage.getItem(CW_KEY) || 'null'); return a && Array.isArray(a.lessons) && a.lessons.length ? a : null; } catch (e) { return null; } }
function cwSave(a){ try { if (a) localStorage.setItem(CW_KEY, JSON.stringify(a)); else localStorage.removeItem(CW_KEY); } catch (e) { /* */ } }

function cwToast(text){
  const el = document.createElement('div');
  el.className = 'cw-toast'; el.setAttribute('role', 'status'); el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('is-gone'), 6500); setTimeout(() => el.remove(), 7200);
}

function cwReadIncoming(){
  const p = new URLSearchParams(location.search), code = p.get('assign');
  if (!code) return;
  const d = cwDec(code);
  p.delete('assign');
  try { history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash); } catch (e) { /* */ }
  if (!d || !Array.isArray(d.l)) return;
  const lessons = d.l.map(cwLong).filter(cwValidId).slice(0, 31);
  if (!lessons.length) return;
  cwSave({ lessons, band: d.b || '', from: String(d.f || '').slice(0, 60), msg: String(d.m || '').slice(0, 160), at: Date.now() });
  if (d.b && typeof setAgeBand === 'function' && typeof hasChosenAgeBand === 'function' && !hasChosenAgeBand()) { try { setAgeBand(d.b); } catch (e) { /* */ } }
  cwToast(cwT('added'));
}

/* ---------- progress ---------- */
const CW_STATUS = ['new', 'started', 'learned', 'mastered'];
const CW_REAL = [null, 'not-yet', 'coached', 'independent'];
function cwState(id){
  if (typeof planTopicState === 'function') { try { return planTopicState(id); } catch (e) { /* */ } }
  const a = (typeof loadAnalytics === 'function' ? loadAnalytics() : { topics: {} }).topics[id] || {};
  return { status: a.levelCompletes ? 'started' : 'new', nextPart: 'watch', say: { phrases: 0, mastered: 0 }, inSitu: null };
}
function cwReport(){
  const a = cwGet(), an = typeof loadAnalytics === 'function' ? loadAnalytics() : { topics: {} };
  const ids = a ? a.lessons : Object.keys(an.topics || {}).filter(cwValidId);
  const rows = ids.map(id => {
    const s = cwState(id), t = (an.topics || {})[id] || {};
    return [cwShort(id), CW_STATUS.indexOf(s.status), t.levelCompletes || 0, (s.say && s.say.mastered) || 0, (s.say && s.say.phrases) || 0, Math.max(0, CW_REAL.indexOf(s.inSitu))];
  });
  let br = {}; try { br = JSON.parse(localStorage.getItem('safetylib_breaks_v1') || '{}'); } catch (e) { /* */ }
  const name = typeof getProfile === 'function' ? (getProfile().name || '') : '';
  return { v: 1, n: name.slice(0, 40), d: (dt => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`)(new Date()), f: a ? a.from : '', t: rows, b: [br.total || 0, br.upset || 0] };
}
function cwReportHtml(r, lang){
  lang = lang || cwLang();
  const T = (k, v) => cwT(k, v, lang);
  const rows = (r.t || []).map(([sid, st, stories, mast, phr, real]) => {
    const id = cwLong(sid), status = CW_STATUS[st] || 'new', realKey = CW_REAL[real] || 'none';
    return `<tr><th scope="row">${cwEsc(cwTitle(id, lang))}</th><td><span class="cw-chip cw-chip--${status}">${cwEsc(T('st_' + status))}</span></td>
      <td>${stories}</td><td>${phr ? `${mast} / ${phr}` : '—'}</td><td>${cwEsc(T('real_' + realKey))}</td></tr>`;
  }).join('');
  return `<div class="cw-report">
    <h2 class="cw-report__title">📋 ${cwEsc(T('rep_title'))}${r.n ? ' ' + cwEsc(T('rep_for', { name: r.n })) : ''}</h2>
    <p class="cw-report__meta">${cwEsc(T('rep_date', { date: r.d || '' }))}${r.f ? ' · ' + cwEsc(T('from', { name: r.f }, lang)) : ''}</p>
    ${rows ? `<div class="cw-table-wrap"><table class="cw-table"><thead><tr><th scope="col">${cwEsc(T('rep_lesson'))}</th><th scope="col">${cwEsc(T('rep_status'))}</th><th scope="col">${cwEsc(T('rep_story'))}</th><th scope="col">${cwEsc(T('rep_cards'))}</th><th scope="col">${cwEsc(T('rep_real'))}</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p>${cwEsc(T('rep_none'))}</p>`}
    <p class="cw-report__breaks">🌿 ${cwEsc(T('rep_breaks', { n: (r.b || [])[0] || 0 }))}${(r.b || [])[1] ? ' · ' + cwEsc(T('rep_upset', { n: r.b[1] })) : ''}</p>
  </div>`;
}

function cwOpenReport(){
  const r = cwReport(), link = cwBase() + 'teacher.html?report=' + cwEnc(r);
  const dlg = document.createElement('dialog');
  dlg.className = 'cw-dialog';
  dlg.setAttribute('aria-label', cwT('rep_title'));
  dlg.innerHTML = `${cwReportHtml(r)}
    <div class="cw-share"><div class="cw-qr" role="img" aria-label="QR code">${cwQr(link)}</div>
      <div><p>${cwEsc(cwT('rep_share'))}</p><p class="cw-small">🔒 ${cwEsc(cwT('rep_private'))}</p>
      <div class="cw-actions no-print"><button type="button" class="btn btn-primary" data-cw-copy>${cwEsc(cwT('rep_copy'))}</button>
      <button type="button" class="btn btn-secondary" data-cw-print>${cwEsc(cwT('rep_print'))}</button>
      <button type="button" class="btn btn-ghost" data-cw-close>${cwEsc(cwT('rep_close'))}</button></div></div></div>`;
  document.body.appendChild(dlg);
  dlg.querySelector('[data-cw-copy]').addEventListener('click', e => cwCopy(link, e.currentTarget, cwT('rep_copied')));
  dlg.querySelector('[data-cw-print]').addEventListener('click', () => { document.documentElement.classList.add('cw-printing'); window.print(); document.documentElement.classList.remove('cw-printing'); });
  dlg.querySelector('[data-cw-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
}
function cwCopy(text, btn, done){
  const ok = () => { if (btn){ const o = btn.textContent; btn.textContent = done || '✓'; setTimeout(() => { btn.textContent = o; }, 1800); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, () => { window.prompt('', text); });
  else window.prompt('', text);
}

/* ---------- Home card ---------- */
function cwRenderHome(){
  const slot = document.querySelector('[data-class-practice]');
  if (!slot) return;
  const a = cwGet();
  if (!a){ slot.hidden = true; slot.innerHTML = ''; return; }
  const lang = cwLang();
  const states = a.lessons.map(id => ({ id, s: cwState(id) }));
  const done = states.filter(x => x.s.status === 'learned' || x.s.status === 'mastered').length;
  const hero = id => (typeof planHero === 'function' ? planHero(id, 48) : '');
  const href = (id, s) => (typeof planPartHref === 'function' ? planPartHref(id, s.nextPart) : 'topic.html?id=' + encodeURIComponent(id));
  slot.hidden = false;
  slot.innerHTML = `<div class="cw-card">
    <div class="cw-card__head"><h2 class="cw-card__title">📋 ${cwEsc(a.from ? cwT('from', { name: a.from }) : cwT('from_anon'))}</h2>
      <span class="cw-card__count">${cwEsc(cwT('done_n', { done, total: states.length }))}</span></div>
    ${a.msg ? `<p class="cw-card__msg">💬 “${cwEsc(a.msg)}”</p>` : ''}
    <div class="cw-meter" aria-hidden="true"><span style="width:${Math.round(done / states.length * 100)}%"></span></div>
    <ol class="cw-list">${states.map(({ id, s }) => `
      <li class="cw-item cw-item--${s.status}">
        <span class="cw-item__hero">${hero(id)}</span>
        <span class="cw-item__title">${cwEsc(cwTitle(id, lang))}</span>
        <span class="cw-chip cw-chip--${s.status}">${cwEsc(cwT('st_' + s.status))}</span>
        <a class="btn btn-small ${s.status === 'new' ? 'btn-primary' : 'btn-secondary'}" href="${href(id, s)}">${cwEsc(cwT(s.status === 'new' ? 'start' : (s.status === 'started' ? 'keep' : 'review')))}<span class="visually-hidden">: ${cwEsc(cwTitle(id, lang))}</span></a>
      </li>`).join('')}</ol>
    <div class="cw-card__foot"><button type="button" class="btn btn-primary" data-cw-show>${cwEsc(cwT('show'))}</button>
      <button type="button" class="cw-linkbtn" data-cw-remove>${cwEsc(cwT('remove'))}</button></div>
  </div>`;
  slot.querySelector('[data-cw-show]').addEventListener('click', cwOpenReport);
  slot.querySelector('[data-cw-remove]').addEventListener('click', () => { if (window.confirm(cwT('remove_q'))){ cwSave(null); cwRenderHome(); } });
}

/* ---------- Teacher page ---------- */
function cwMountTeacher(box){
  if (!box) return;
  const lang = cwLang(), T = k => cwT(k);
  const report = new URLSearchParams(location.search).get('report');
  const phases = typeof LEARNING_PHASES !== 'undefined' ? LEARNING_PHASES : [{ key: 'all', topics: TOPICS.map(t => t.id) }];
  const phaseName = k => (typeof planT === 'function' ? planT('phase_' + k) : '');
  const bands = (typeof AGE_BANDS !== 'undefined' ? AGE_BANDS : [{ code: 'toddler' }, { code: 'youth' }, { code: 'teen' }]);
  const bandLabel = b => (b.titleKey && typeof t === 'function') ? t(b.titleKey) : b.code;
  box.innerHTML = `
    ${report ? `<section class="cw-panel cw-panel--report" data-cw-incoming></section>` : ''}
    <section class="cw-panel" aria-labelledby="cw-assign-h">
      <h2 id="cw-assign-h">🏫 ${cwEsc(T('t_title'))}</h2>
      <p>${cwEsc(T('t_lead'))}</p>
      <form class="cw-form" data-cw-form novalidate>
        <fieldset><legend>${cwEsc(T('t_step1'))} <span class="cw-small" data-cw-count></span></legend>
          ${phases.map(p => `<div class="cw-phase"><h3>${cwEsc(phaseName(p.key))}</h3><div class="cw-checks">${p.topics.filter(cwValidId).map(id => `
            <label class="cw-check"><input type="checkbox" name="lesson" value="${id}"> <span>${cwEsc(cwTitle(id, lang))}</span></label>`).join('')}</div></div>`).join('')}
        </fieldset>
        <fieldset><legend>${cwEsc(T('t_step2'))}</legend><div class="cw-radios">
          <label class="cw-check"><input type="radio" name="band" value="" checked> <span>${cwEsc(T('t_band_any'))}</span></label>
          ${bands.map(b => `<label class="cw-check"><input type="radio" name="band" value="${b.code}"> <span>${cwEsc(bandLabel(b))}</span></label>`).join('')}
        </div></fieldset>
        <fieldset><legend>${cwEsc(T('t_step3'))}</legend>
          <div class="cw-fields"><input type="text" name="from" maxlength="60" placeholder="${cwEsc(T('t_name_ph'))}" aria-label="${cwEsc(T('t_name_ph'))}">
          <input type="text" name="msg" maxlength="160" placeholder="${cwEsc(T('t_msg_ph'))}" aria-label="${cwEsc(T('t_msg_ph'))}"></div>
        </fieldset>
        <p class="cw-error" data-cw-err role="alert" hidden></p>
        <button type="submit" class="btn btn-primary">${cwEsc(T('t_make'))}</button>
      </form>
      <div class="cw-out" data-cw-out hidden></div>
    </section>
    <section class="cw-panel" aria-labelledby="cw-read-h">
      <h2 id="cw-read-h">📋 ${cwEsc(T('t_rep_title'))}</h2>
      <p>${cwEsc(T('t_rep_lead'))}</p>
      <div class="cw-fields"><textarea rows="2" data-cw-code aria-label="${cwEsc(T('t_rep_lead'))}"></textarea>
      <button type="button" class="btn btn-secondary" data-cw-read>${cwEsc(T('t_rep_btn'))}</button></div>
      <div data-cw-read-out></div>
    </section>
    <div class="cw-handout" data-cw-handout aria-hidden="true"></div>`;

  const form = box.querySelector('[data-cw-form]'), out = box.querySelector('[data-cw-out]'), err = box.querySelector('[data-cw-err]');
  const count = () => { box.querySelector('[data-cw-count]').textContent = '· ' + cwT('t_none_sel', { n: form.querySelectorAll('input[name=lesson]:checked').length }); };
  form.addEventListener('change', count); count();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const lessons = [...form.querySelectorAll('input[name=lesson]:checked')].map(i => i.value);
    if (!lessons.length){ err.hidden = false; err.textContent = T('t_pick_one'); return; }
    err.hidden = true;
    const band = form.querySelector('input[name=band]:checked').value, from = form.from.value.trim(), msg = form.msg.value.trim();
    const link = cwBase() + 'index.html?assign=' + cwEnc({ v: 1, l: lessons.map(cwShort), b: band || undefined, f: from || undefined, m: msg || undefined });
    out.hidden = false;
    out.innerHTML = `<h3>${cwEsc(T('t_link'))}</h3>
      <div class="cw-share"><div class="cw-qr" role="img" aria-label="QR code">${cwQr(link)}</div>
      <div class="cw-share__side"><input type="text" readonly value="${cwEsc(link)}" class="cw-linkbox" aria-label="${cwEsc(T('t_link'))}">
        <div class="cw-actions"><button type="button" class="btn btn-primary" data-cw-copy>${cwEsc(T('t_copy'))}</button>
        ${navigator.share ? `<button type="button" class="btn btn-secondary" data-cw-share>${cwEsc(T('t_share'))}</button>` : ''}
        <button type="button" class="btn btn-secondary" data-cw-handout-btn>${cwEsc(T('t_handout'))}</button></div></div></div>`;
    out.querySelector('[data-cw-copy]').addEventListener('click', ev => cwCopy(link, ev.currentTarget, cwT('rep_copied')));
    const sh = out.querySelector('[data-cw-share]'); if (sh) sh.addEventListener('click', () => navigator.share({ title: 'Safety Superheroes', url: link }).catch(() => {}));
    out.querySelector('[data-cw-handout-btn]').addEventListener('click', () => cwPrintHandout(box, link, lessons, from, msg));
    out.querySelector('.cw-linkbox').addEventListener('focus', ev => ev.target.select());
  });
  const showReport = (code, into) => {
    const r = cwDec(code);
    into.innerHTML = r && Array.isArray(r.t) ? `<p class="cw-small">${cwEsc(T('t_from_family'))}</p>${cwReportHtml(r)}` : `<p class="cw-error" role="alert">${cwEsc(T('t_rep_bad'))}</p>`;
  };
  box.querySelector('[data-cw-read]').addEventListener('click', () => showReport(box.querySelector('[data-cw-code]').value, box.querySelector('[data-cw-read-out]')));
  if (report) showReport(report, box.querySelector('[data-cw-incoming]'));
}
// One printable page with both languages, so every family can read it.
function cwPrintHandout(box, link, lessons, from, msg){
  const h = box.querySelector('[data-cw-handout]');
  const side = lang => `<div class="cw-handout__half" lang="${lang}">
      <h2>🦸 ${cwEsc(cwT('h_title', null, lang))}</h2>
      ${from ? `<p><strong>${cwEsc(cwT('from', { name: from }, lang))}</strong></p>` : ''}${msg ? `<p>“${cwEsc(msg)}”</p>` : ''}
      <ul>${lessons.map(id => `<li>${cwEsc(cwTitle(id, lang))}</li>`).join('')}</ul>
      <ol>${cwT('h_steps', null, lang).map(s => `<li>${cwEsc(s)}</li>`).join('')}</ol></div>`;
  h.innerHTML = `<div class="cw-handout__qr">${cwQr(link)}<p>${cwEsc(cwT('h_scan', null, 'en'))}<br>${cwEsc(cwT('h_scan', null, 'es'))}</p><p class="cw-handout__url">${cwEsc(link)}</p></div>
    <div class="cw-handout__cols">${side('en')}${side('es')}</div><p class="cw-handout__free">${cwEsc(cwT('h_free', null, 'en'))}<br>${cwEsc(cwT('h_free', null, 'es'))}</p>`;
  document.documentElement.classList.add('cw-print-handout');
  window.print();
  document.documentElement.classList.remove('cw-print-handout');
}

function initClasswork(){
  cwReadIncoming();
  cwRenderHome();
  window.addEventListener('safetylib:langchange', cwRenderHome);
}
if (typeof document !== 'undefined'){
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initClasswork); else initClasswork();
}
