/* ==========================================================================
   Safety Superheroes — Certificate (certificate.html)
   A printable "Certificate of Achievement" for a completed lesson, shown
   with that lesson's own hero. Requires the topic to actually be complete
   (same levelCompletes signal the home page checkmark / badges page use) --
   visiting with no id, an unknown id, or an unfinished topic sends the
   learner to their badges instead of printing a certificate for nothing.
   ========================================================================== */

function initCertificatePage(){
  const root = document.querySelector('[data-certificate-root]');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  if (params.has('class')) { initClassCertificates(root, params.get('id')); return; }
  const meta = params.get('id') ? getTopicMeta(params.get('id')) : null;
  if (!meta){
    window.location.href = 'badges.html';
    return;
  }

  const analytics = loadAnalytics();
  const done = !!(analytics.topics[meta.id] && analytics.topics[meta.id].levelCompletes > 0);

  const LEARNER_NAME_KEY = 'safetylib_learner_name';
  function getLearnerName(){ try { return localStorage.getItem(LEARNER_NAME_KEY) || ''; } catch (e) { return ''; } }
  function setLearnerName(name){ try { localStorage.setItem(LEARNER_NAME_KEY, name); } catch (e) { /* ignore */ } }

  function render(){
    const lang = getLang();

    if (!done){
      root.innerHTML = `
        <section class="hero">
          <h1 data-i18n="certificate_locked_title">Not finished yet</h1>
          <p>${escapeHtml(t('certificate_locked_body', { title: getTopicSummary(meta.id, lang).title }))}</p>
          <p class="hero-actions">
            <a class="btn btn-primary" href="topic.html?id=${encodeURIComponent(meta.id)}">${t('certificate_locked_cta')}</a>
          </p>
        </section>`;
      applyStaticI18n(root);
      return;
    }

    const content = getTopicSummary(meta.id, lang);
    const hero = heroFor(meta.id);
    const heroData = hero ? (hero[lang] || hero.en) : null;
    const today = new Date().toLocaleDateString(lang === 'es' ? 'es' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    root.innerHTML = `
      <section class="hero no-print">
        <h1 data-i18n="certificate_title">Certificate of Achievement</h1>
        <p data-i18n="certificate_lead">Print this out, or just admire it on screen.</p>
      </section>
      <div class="certificate-sheet comic-panel" data-theme="${meta.theme}">
        ${heroData ? heroPortraitHtml(meta.id, lang, meta.theme, 110) : ''}
        <p class="certificate-kicker font-comic">${t('certificate_kicker')}</p>
        <label class="certificate-name-label visually-hidden" for="certificate-name">${t('certificate_name_label')}</label>
        <input type="text" id="certificate-name" class="certificate-name" data-certificate-name
          placeholder="${escapeHtml(t('certificate_name_placeholder'))}" value="${escapeHtml(getLearnerName())}">
        <p class="certificate-body">${escapeHtml(t('certificate_body', { title: content.title }))}</p>
        ${heroData ? `<p class="certificate-hero font-comic">${escapeHtml(t('certificate_hero_line', { name: heroData.name, power: heroData.power }))}</p>` : ''}
        <p class="certificate-date">${escapeHtml(today)}</p>
      </div>
      <p class="hero-actions no-print">
        <button type="button" class="btn btn-primary btn-lg" data-certificate-print>${t('certificate_print_btn')}</button>
        <a class="btn btn-secondary" href="badges.html">${t('certificate_back_link')}</a>
      </p>`;

    const nameInput = root.querySelector('[data-certificate-name]');
    if (nameInput) nameInput.addEventListener('input', () => setLearnerName(nameInput.value));
    const printBtn = root.querySelector('[data-certificate-print]');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }

  render();
  window.addEventListener('safetylib:langchange', render);
}


/* ---------- Class certificates (certificate.html?class=1[&id=X]) ----------
   For teachers: type the students' names (one per line), pick a lesson (or
   the general "Safety Superhero" award), and print one certificate per
   student. Nothing is saved except the last list on this device. */
const CC_UI = {
  en: { title: 'Class certificates', lead: 'Type your students’ names, one per line. Each name gets its own certificate page.',
    names: 'Students’ names (one per line)', lesson: 'Award for', general: 'Being a Safety Superhero (general award)',
    teacher: 'Signed by (teacher)', print: 'Print all certificates', preview: 'Preview', back: '← Teacher Guide',
    general_body: 'is a Safety Superhero! For learning to make safe choices and to ask for help.',
    signed: 'Teacher', count: '{n} certificates ready' },
  es: { title: 'Certificados para la clase', lead: 'Escribe los nombres de tus estudiantes, uno por línea. Cada nombre tiene su propio certificado.',
    names: 'Nombres de los estudiantes (uno por línea)', lesson: 'Premio por', general: 'Ser un Súper Héroe de la Seguridad (premio general)',
    teacher: 'Firmado por (docente)', print: 'Imprimir todos los certificados', preview: 'Vista previa', back: '← Guía para docentes',
    general_body: '¡es Súper Héroe de la Seguridad! Por aprender a tomar decisiones seguras y a pedir ayuda.',
    signed: 'Docente', count: '{n} certificados listos' },
};
const CC_KEY = 'safetylib_class_cert_v1';
function initClassCertificates(root, presetId){
  const ui = k => (CC_UI[getLang()] || CC_UI.en)[k];
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(CC_KEY)) || {}; } catch (e) {}
  const state = { names: saved.names || '', id: presetId && getTopicMeta(presetId) ? presetId : (saved.id || ''), teacher: saved.teacher || '' };
  const save = () => { try { localStorage.setItem(CC_KEY, JSON.stringify(state)); } catch (e) {} };
  function sheets(){
    const lang = getLang();
    const names = state.names.split(/\r?\n/).map(n => n.trim()).filter(Boolean);
    const meta = state.id ? getTopicMeta(state.id) : null;
    const title = meta ? getTopicSummary(meta.id, lang).title : '';
    const hero = meta && typeof heroFor === 'function' ? heroFor(meta.id) : null, heroData = hero ? (hero[lang] || hero.en) : null;
    const today = new Date().toLocaleDateString(lang === 'es' ? 'es' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    return { n: names.length, html: names.map(name => `
      <div class="certificate-sheet comic-panel cc-sheet" data-theme="${meta ? meta.theme : 'amber'}">
        ${meta && heroData && typeof heroPortraitHtml === 'function' ? heroPortraitHtml(meta.id, lang, meta.theme, 110) : '<div class="cc-badge" aria-hidden="true">🦸</div>'}
        <p class="certificate-kicker font-comic">${t('certificate_kicker')}</p>
        <p class="certificate-name cc-name">${escapeHtml(name)}</p>
        <p class="certificate-body">${escapeHtml(meta ? t('certificate_body', { title }) : ui('general_body'))}</p>
        ${heroData ? `<p class="certificate-hero font-comic">${escapeHtml(t('certificate_hero_line', { name: heroData.name, power: heroData.power }))}</p>` : ''}
        <div class="cc-sign"><span>${escapeHtml(today)}</span><span>${state.teacher ? escapeHtml(state.teacher) : '____________________'}<br><small>${ui('signed')}</small></span></div>
      </div>`).join('') };
  }
  function render(){
    const lang = getLang();
    root.innerHTML = `
      <section class="hero no-print"><h1>${ui('title')}</h1><p>${ui('lead')}</p></section>
      <div class="cc-form card no-print">
        <label class="cc-field"><strong>${ui('names')}</strong><textarea rows="8" data-cc-names placeholder="Maya&#10;Leo&#10;Sam">${escapeHtml(state.names)}</textarea></label>
        <label class="cc-field"><strong>${ui('lesson')}</strong>
          <select data-cc-lesson><option value="">${ui('general')}</option>
            ${TOPICS.map(m => `<option value="${m.id}" ${m.id === state.id ? 'selected' : ''}>${escapeHtml(getTopicSummary(m.id, lang).title)}</option>`).join('')}</select></label>
        <label class="cc-field"><strong>${ui('teacher')}</strong><input type="text" data-cc-teacher value="${escapeHtml(state.teacher)}"></label>
        <p class="hero-actions"><button type="button" class="btn btn-primary btn-lg" data-cc-print>🖨️ ${ui('print')}</button>
          <a class="btn btn-ghost" href="teacher.html">${ui('back')}</a> <span class="cc-count" data-cc-count></span></p>
      </div>
      <div class="cc-sheets" data-cc-sheets></div>`;
    const draw = () => { const s = sheets(); root.querySelector('[data-cc-sheets]').innerHTML = s.html; root.querySelector('[data-cc-count]').textContent = s.n ? ui('count').replace('{n}', s.n) : ''; };
    root.querySelector('[data-cc-names]').addEventListener('input', e => { state.names = e.target.value; save(); draw(); });
    root.querySelector('[data-cc-lesson]').addEventListener('change', e => { state.id = e.target.value; save(); draw(); });
    root.querySelector('[data-cc-teacher]').addEventListener('input', e => { state.teacher = e.target.value; save(); draw(); });
    root.querySelector('[data-cc-print]').addEventListener('click', () => window.print());
    draw();
  }
  render();
  window.addEventListener('safetylib:langchange', render);
}
