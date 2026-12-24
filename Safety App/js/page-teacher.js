/* ==========================================================================
   Safety Superheroes — For Teachers (teacher.html)
     teacher.html          one-page Teacher Guide to the whole app (printable)
     teacher.html?id=X     one-page lesson plan for lesson X (printable),
                           built from the lesson (js/data.js), its extras
                           (content/practice/<id>.js) and its reading
                           questions (content/book-q/<id>.js)
   ========================================================================== */
const TG = {
  en: {
    title: 'Teacher Guide', kicker: 'Safety Superheroes · For Teachers',
    lead: 'Free safety lessons for neurodivergent learners and every young learner, in English and Spanish.',
    print: 'Print this page', back: '← All lessons', plans: 'One-page lesson plans', plans_lead: 'Pick a lesson to print its one-page plan.',
    certs: 'Class certificates', certs_lead: 'Type your students’ names and print a certificate for each one.', certs_btn: 'Make class certificates',
    what: 'What’s inside',
    what_items: [
      '<strong>31 lessons</strong> on stranger safety, streets, fire, water, body boundaries, online safety, bullying, feelings and more.',
      '<strong>Hero Stories:</strong> each lesson as a book at 3 reading levels, plus 3 new picture books per lesson (one per grade band), read aloud, with reading-comprehension questions.',
      '<strong>Practice:</strong> “What should Alex do?” scenarios that show what happens after each choice, and interactive Hero Movies for stranger, fire and street safety.',
      '<strong>Printables:</strong> worksheets, Fun Practice sheets with review tips, and certificates.',
      '<strong>Review:</strong> flashcards, Word Builder, games and a Super Reader challenge.',
    ],
    how: 'A 15–20 minute lesson',
    how_items: [
      '<strong>Warm up (2 min):</strong> say the lesson’s hero motto together; ask one “What would you do?” question.',
      '<strong>Read or watch (5 min):</strong> open the Hero Story (pick the level) or the Hero Movie on the board.',
      '<strong>Practice (5 min):</strong> do the scenario together; let students vote on each choice, then see what happens.',
      '<strong>Talk (3 min):</strong> use the discussion questions on the lesson plan.',
      '<strong>Review and take home (5 min):</strong> a Fun Practice sheet; send home the Hero Challenge.',
    ],
    every: 'Built for every learner',
    every_items: ['Read to me (every page, question and answer)', 'Calm Mode, “I need a break” and gentle sounds', 'Symbol support and big text', 'English and Spanish on every screen', 'Three reading levels in every lesson, matched to the age group (Pre-K to teens)', 'Uses the learner’s own name in the stories'],
    goals: 'Fits the goals you already have',
    goals_body: 'IEP goals for safety, self-advocacy and functional communication; SEL skills (self-awareness, self-management, responsible decisions); health-education standards on personal safety.',
    why: 'How it teaches',
    why_body: 'Social stories, video modeling and practice with feedback: the learner sees the safe choice, tries it, and sees what happens after an unsafe one, gently and never scary.',
    privacy: 'Private by design',
    privacy_body: 'No accounts, no logins, no ads, no tracking. Progress stays on the device. Works offline after the first visit.',
    open: 'Open the app:',
    // lesson plan
    plan_kicker: 'One-page lesson plan', minutes: '15–20 minutes', levels: 'Levels',
    goals_h: 'Students will…', words_h: 'Key words', tips_h: 'Hero Review Tips', motto_h: 'Hero motto',
    flow_h: 'Lesson flow', talk_h: 'Discussion questions', story_h: 'The story at each level',
    home_h: 'Home connection', diff_h: 'Tips for every learner', links_h: 'In the app',
    flow: [
      ['Warm up', 'Say the motto together: “{motto}”. Ask: {q}'],
      ['Read or watch', 'Open the Hero Story “{title}” at the right level{movie}. Use “Read to me”.'],
      ['Practice', 'Do the scenario together. Pause at each choice: thumbs up or down? Then see what happens.'],
      ['Talk', 'Use the discussion questions below.'],
      ['Review', 'Print the Fun Practice sheet (Safe or Not Safe?, Word Match, Read & Answer).'],
      ['Take home', 'Send home the Hero Challenge and this week’s practice idea.'],
    ],
    movie: ' or play its Hero Movie',
    diff: ['Preview the topic first with learners who may find it upsetting; offer “I need a break”.', 'Pre-K–K: 2 answer choices, short sentences. Act it out with toys or role-play.', 'Grades 4+: ask “How do you know?” and let students explain the clue in the story.', 'Switch to Spanish for families at home: every page has both languages.'],
    links: ['Hero Story', 'Scenario practice', 'Worksheets', 'Fun Practice', 'Certificate'],
    sensitive: 'Sensitive topic: preview first and share with families.',
    note_btn: 'Note for families',
  },
  es: {
    title: 'Guía para docentes', kicker: 'Safety Superheroes · Para docentes',
    lead: 'Lecciones gratuitas de seguridad para estudiantes neurodivergentes y para todos los niños, en inglés y español.',
    print: 'Imprimir esta página', back: '← Todas las lecciones', plans: 'Planes de lección de una página', plans_lead: 'Elige una lección para imprimir su plan de una página.',
    certs: 'Certificados para la clase', certs_lead: 'Escribe los nombres de tus estudiantes e imprime un certificado para cada uno.', certs_btn: 'Hacer certificados para la clase',
    what: 'Qué incluye',
    what_items: [
      '<strong>31 lecciones</strong> sobre desconocidos, la calle, el fuego, el agua, los límites del cuerpo, internet, el acoso, los sentimientos y más.',
      '<strong>Cuentos de héroes:</strong> cada lección como libro en 3 niveles de lectura, y además 3 cuentos ilustrados nuevos por lección (uno por grupo de grados), leídos en voz alta, con preguntas de comprensión.',
      '<strong>Práctica:</strong> situaciones de “¿Qué debería hacer Alex?” que muestran qué pasa después de cada decisión, y películas de héroes interactivas sobre desconocidos, el fuego y la calle.',
      '<strong>Para imprimir:</strong> hojas de trabajo, hojas de práctica divertida con consejos de repaso y certificados.',
      '<strong>Repaso:</strong> tarjetas, Constructor de palabras, juegos y el reto de Súper Lector.',
    ],
    how: 'Una lección de 15–20 minutos',
    how_items: [
      '<strong>Calentamiento (2 min):</strong> digan juntos el lema del héroe; haz una pregunta de “¿Qué harías?”.',
      '<strong>Leer o ver (5 min):</strong> abre el cuento de héroes (elige el nivel) o la película de héroes en la pizarra.',
      '<strong>Practicar (5 min):</strong> hagan la situación juntos; que voten en cada decisión y vean qué pasa.',
      '<strong>Conversar (3 min):</strong> usa las preguntas para conversar del plan de lección.',
      '<strong>Repasar y llevar a casa (5 min):</strong> una hoja de práctica divertida; envía a casa el Reto de héroe.',
    ],
    every: 'Hecho para cada estudiante',
    every_items: ['Lectura en voz alta (cada página, pregunta y respuesta)', 'Modo calma, “Necesito un descanso” y sonidos suaves', 'Apoyo con símbolos y letra grande', 'Inglés y español en cada pantalla', 'Tres niveles de lectura en cada lección, según la edad (de preescolar a adolescentes)', 'Usa el nombre del estudiante en los cuentos'],
    goals: 'Se alinea con tus metas',
    goals_body: 'Metas del IEP de seguridad, autodefensa y comunicación funcional; habilidades socioemocionales (conciencia de sí, autocontrol, decisiones responsables); estándares de educación para la salud sobre seguridad personal.',
    why: 'Cómo enseña',
    why_body: 'Historias sociales, modelado con video y práctica con retroalimentación: el estudiante ve la decisión segura, la intenta y ve qué pasa después de una no segura, con suavidad y sin asustar.',
    privacy: 'Privada desde el diseño',
    privacy_body: 'Sin cuentas, sin inicio de sesión, sin anuncios, sin rastreo. El progreso se queda en el dispositivo. Funciona sin conexión después de la primera visita.',
    open: 'Abre la app:',
    plan_kicker: 'Plan de lección de una página', minutes: '15–20 minutos', levels: 'Niveles',
    goals_h: 'Los estudiantes…', words_h: 'Palabras clave', tips_h: 'Consejos de héroe', motto_h: 'Lema del héroe',
    flow_h: 'Pasos de la lección', talk_h: 'Preguntas para conversar', story_h: 'El cuento en cada nivel',
    home_h: 'Conexión con la casa', diff_h: 'Consejos para cada estudiante', links_h: 'En la app',
    flow: [
      ['Calentamiento', 'Digan juntos el lema: “{motto}”. Pregunta: {q}'],
      ['Leer o ver', 'Abre el cuento “{title}” en el nivel adecuado{movie}. Usa “Léeme”.'],
      ['Practicar', 'Hagan la situación juntos. Pausa en cada decisión: ¿pulgar arriba o abajo? Luego vean qué pasa.'],
      ['Conversar', 'Usa las preguntas para conversar de abajo.'],
      ['Repasar', 'Imprime la hoja de práctica divertida (¿Seguro o no seguro?, Une las palabras, Lee y responde).'],
      ['Llevar a casa', 'Envía a casa el Reto de héroe y la idea de práctica de la semana.'],
    ],
    movie: ' o pon su película de héroes',
    diff: ['Anticipa el tema con estudiantes a quienes pueda inquietar; ofrece “Necesito un descanso”.', 'Preescolar–kínder: 2 opciones, oraciones cortas. Represéntenlo con juguetes o actuando.', '4.º en adelante: pregunta “¿Cómo lo sabes?” y que expliquen la pista del cuento.', 'Cambia a español para las familias: cada página tiene los dos idiomas.'],
    links: ['Cuento de héroes', 'Práctica con situaciones', 'Hojas de trabajo', 'Práctica divertida', 'Certificado'],
    sensitive: 'Tema delicado: revísalo antes y compártelo con las familias.',
    note_btn: 'Nota para las familias',
  },
};
const TG_SENSITIVE = ['body-boundaries-safety', 'secrets-safety', 'dating-safety', 'seizure-safety', 'bullying-safety', 'cyberbullying-safety'];
function tgT(key){ const L = TG[getLang()] || TG.en; return L[key] != null ? L[key] : TG.en[key]; }
function tgAppUrl(){ return location.href.replace(/teacher\.html.*$/, ''); }

function renderTeacherOverview(root){
  const lang = getLang();
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const cats = typeof TOPIC_CATEGORIES !== 'undefined' ? TOPIC_CATEGORIES : [{ key: 'all', topics: TOPICS.map(t => t.id) }];
  root.innerHTML = `
    <div class="tg-toolbar no-print">
      <button type="button" class="btn btn-primary" data-tg-print>🖨️ ${tgT('print')}</button>
      <a class="btn btn-secondary" href="certificate.html?class=1">🏅 ${tgT('certs_btn')}</a>
      <a class="btn btn-secondary" href="teacher.html?note=family">🏠 ${tgT('note_btn')}</a>
    </div>
    <article class="tg-sheet">
      <p class="tg-kicker">${tgT('kicker')}</p>
      <h1>${tgT('title')}</h1>
      <p class="tg-lead">${tgT('lead')}</p>
      <div class="tg-grid">
        <section class="tg-box tg-box--blue"><h2>📚 ${tgT('what')}</h2>${list(tgT('what_items'))}</section>
        <section class="tg-box tg-box--yellow"><h2>⏱️ ${tgT('how')}</h2><ol>${tgT('how_items').map(x => `<li>${x}</li>`).join('')}</ol></section>
        <section class="tg-box tg-box--green"><h2>💚 ${tgT('every')}</h2>${list(tgT('every_items'))}</section>
        <section class="tg-box tg-box--orange"><h2>🎯 ${tgT('goals')}</h2><p>${tgT('goals_body')}</p><p class="no-print"><a href="standards.html"><strong>${getLang() === 'es' ? 'Ver la alineación con estándares y la evidencia →' : 'See the standards alignment and evidence →'}</strong></a></p><h2>🧠 ${tgT('why')}</h2><p>${tgT('why_body')}</p></section>
      </div>
      <section class="tg-box tg-box--plain"><h2>🔒 ${tgT('privacy')}</h2><p>${tgT('privacy_body')}</p></section>
      <p class="tg-url">${tgT('open')} <strong>${escapeHtml(tgAppUrl())}</strong></p>
    </article>
    <div class="no-print-guide" data-classwork></div>
    <section class="tg-plans no-print">
      <h2>${tgT('plans')}</h2>
      <p>${tgT('plans_lead')}</p>
      ${cats.map(c => `
        <h3>${escapeHtml(t('home_category_' + c.key) || '')}</h3>
        <div class="tg-plan-list">${c.topics.filter(id => getTopicMeta(id)).map(id => {
          const s = getTopicSummary(id, lang);
          return `<a class="btn btn-ghost tg-plan-link" href="teacher.html?id=${encodeURIComponent(id)}">${escapeHtml(s.title)}</a>`;
        }).join('')}</div>`).join('')}
    </section>`;
  root.querySelector('[data-tg-print]').addEventListener('click', () => window.print());
  if (typeof cwMountTeacher === 'function') cwMountTeacher(root.querySelector('[data-classwork]'));
  if (new URLSearchParams(location.search).get('report')){ const r = root.querySelector('[data-cw-incoming]'); if (r) r.scrollIntoView(); }
}

function renderTeacherLesson(root, id){
  const lang = getLang();
  const meta = getTopicMeta(id), content = getTopicContent(id, lang), X = PRACTICE_EXTRAS[id] || {};
  const L = v => escapeHtml(pxL(v, lang));
  const hero = typeof heroFor === 'function' ? heroFor(id) : null, heroData = hero ? (hero[lang] || hero.en) : null;
  const levels = (content.story && content.story.levels) || [];
  const goals = (levels[1] || levels[0] || { recap: [] }).recap.slice(0, 4);
  const qsets = BOOK_QUESTIONS[id] && BOOK_QUESTIONS[id].levels || [];
  const bookTalk = [];
  [1, 2].forEach(li => { const q = qsets[li]; if (!q) return; [...(q.recap || []), ...(q.questions || [])].filter(x => ['theme', 'infer', 'cause'].includes(x.kind)).slice(0, 1).forEach(x => bookTalk.push(pxL(x.q, lang).replace(/\{page:\d+\}/g, ''))); });
  const talk = [...(X.talk || []).map(x => pxL(x, lang)), ...bookTalk].slice(0, 5);
  const hasMovie = (typeof FILM_EPISODES !== 'undefined' && FILM_EPISODES[id]) || (typeof MOVIE_EPISODES !== 'undefined' && MOVIE_EPISODES[id]);
  const firstQ = talk[0] || '';
  const flow = tgT('flow').map(([h, b]) => [h, b.replace('{motto}', pxL(X.motto, lang) || '').replace('{q}', firstQ).replace('{title}', content.title).replace('{movie}', hasMovie ? tgT('movie') : '')]);
  const firstNarr = lv => { const s = (lv.steps || []).find(st => st.type === 'narrative' && st.text); return s ? s.text : ''; };
  const P = s => escapeHtml(typeof personalizeText === 'function' ? personalizeText(s) : s);
  root.innerHTML = `
    <div class="tg-toolbar no-print">
      <a class="btn btn-ghost" href="teacher.html">${tgT('back')}</a>
      <button type="button" class="btn btn-primary" data-tg-print>🖨️ ${tgT('print')}</button>
    </div>
    <article class="tg-sheet tg-sheet--plan" data-theme="${meta.theme}">
      <div class="tg-plan-head">
        ${heroData && typeof heroPortraitHtml === 'function' ? `<div class="tg-hero">${heroPortraitHtml(id, lang, meta.theme, 84)}</div>` : ''}
        <div>
          <p class="tg-kicker">${tgT('plan_kicker')} · ${tgT('minutes')} · ${tgT('levels')}: ${[0, 1, 2].map(i => escapeHtml(t(levelDescKey(i, id)).split(' — ')[0])).join(' · ')}</p>
          <h1>${escapeHtml(content.title)}</h1>
          <p class="tg-lead">${escapeHtml(content.tagline || '')}${heroData ? ` <span class="tg-heroname">🦸 ${escapeHtml(heroData.name)}: ${escapeHtml(heroData.tagline)}</span>` : ''}</p>
          ${TG_SENSITIVE.includes(id) ? `<p class="tg-sensitive">⚠️ ${tgT('sensitive')}</p>` : ''}
        </div>
      </div>
      <div class="tg-grid">
        <section class="tg-box tg-box--green"><h2>🎯 ${tgT('goals_h')}</h2><ul>${goals.map(g => `<li>${P(g)}</li>`).join('')}</ul></section>
        <section class="tg-box tg-box--blue"><h2>📖 ${tgT('words_h')}</h2><ul class="tg-words">${(X.vocab || []).map(v => `<li><strong>${L(v.word)}</strong>: ${L(v.mean)}</li>`).join('')}</ul></section>
      </div>
      <section class="tg-box tg-box--yellow"><h2>⏱️ ${tgT('flow_h')}</h2>
        <ol class="tg-flow">${flow.map(([h, b]) => `<li><strong>${escapeHtml(h)}:</strong> ${P(b)}</li>`).join('')}</ol></section>
      <div class="tg-grid">
        <section class="tg-box tg-box--orange"><h2>💬 ${tgT('talk_h')}</h2><ul>${talk.map(q => `<li>${P(q)}</li>`).join('')}</ul></section>
        <section class="tg-box tg-box--plain"><h2>⭐ ${tgT('tips_h')}</h2><ul>${(X.tips || []).map(tp => `<li>${tp.icon || '⭐'} ${P(pxL(tp, lang))}</li>`).join('')}</ul>
          ${X.motto ? `<p><strong>${tgT('motto_h')}:</strong> “${L(X.motto)}”</p>` : ''}</section>
      </div>
      <section class="tg-box tg-box--plain"><h2>📚 ${tgT('story_h')}</h2>
        <ul class="tg-levels">${levels.map((lv, i) => `<li><strong>${escapeHtml(t(`level${i + 1}_label`))}:</strong> ${P(firstNarr(lv))}</li>`).join('')}</ul></section>
      <div class="tg-grid">
        <section class="tg-box tg-box--green"><h2>🏠 ${tgT('home_h')}</h2>
          ${content.practicePrompt ? `<p>${P(content.practicePrompt)}</p>` : ''}
          <ul>${(X.challenge || []).map(c => `<li>☆ ${P(pxL(c, lang))}</li>`).join('')}</ul></section>
        <section class="tg-box tg-box--blue"><h2>💚 ${tgT('diff_h')}</h2><ul>${tgT('diff').map(d => `<li>${d}</li>`).join('')}</ul></section>
      </div>
      <p class="tg-url">${tgT('links_h')}: <strong>${escapeHtml(tgAppUrl())}topic.html?id=${escapeHtml(id)}</strong></p>
      <p class="tg-links no-print">${[
        `storybook.html?id=${id}&level=1`, `topic.html?id=${id}`, `worksheet.html?id=${id}`, `worksheet.html?id=${id}&fun=1`, `certificate.html?class=1&id=${id}`,
      ].map((href, i) => `<a class="btn btn-secondary" href="${href}">${tgT('links')[i]}</a>`).join(' ')}</p>
    </article>`;
  root.querySelector('[data-tg-print]').addEventListener('click', () => window.print());
}

/* ---------- One-page note for families (teacher.html?note=family[&both=1]) ---------- */
const TGN = {
  en: {
    kicker: 'Safety Superheroes · For Families', title: 'A note for families',
    lead: 'Our class is learning safety skills with Safety Superheroes, a free app with calm lessons for neurodivergent learners and every young learner, in English and Spanish.',
    week_h: 'This week’s lesson', week_practice: 'Practice at home:',
    learn_h: 'What your child is learning',
    learn: ['What to do when a stranger talks to you, and who the safe helpers are', 'Street, fire, water and home safety', 'Body boundaries, secrets that should be told, and how to ask for help', 'Online safety, bullying and calming big feelings'],
    home_h: 'Try it at home (10 minutes)',
    home: ['Scan the code or type the web address below. It works on a phone, tablet, Chromebook or computer.', 'Open the lesson your child is learning at school.', 'Read a Hero Story together. Tap “Read to me” to hear it aloud, in English or Spanish.', 'Try the Hero Challenge: one small thing to practice this week.'],
    help_h: 'Small ways to help',
    help: ['Say the lesson’s hero motto together, at home or in the car.', 'Act it out with toys or role-play: “What would you do if…?”', 'Notice safe choices and praise them out loud.', 'If a topic is upsetting, stop and take a break. Calm Mode and “I need a break” are on every page.'],
    privacy_h: 'Free and private',
    privacy: 'No accounts, no logins, no ads, no tracking. Progress stays on your device. Works offline after the first visit.',
    scan: 'Scan to open the app', questions: 'Questions? Contact your child’s teacher:',
    print_both: 'Print in English and Spanish', print_one: 'Print this language only', back: '← Teacher Guide',
  },
  es: {
    kicker: 'Safety Superheroes · Para las familias', title: 'Una nota para las familias',
    lead: 'Nuestra clase está aprendiendo habilidades de seguridad con Safety Superheroes, una app gratuita con lecciones tranquilas para estudiantes neurodivergentes y para todos los niños, en inglés y español.',
    week_h: 'La lección de esta semana', week_practice: 'Para practicar en casa:',
    learn_h: 'Lo que su hija o hijo está aprendiendo',
    learn: ['Qué hacer si un desconocido le habla, y quiénes son las personas que pueden ayudar', 'Seguridad en la calle, con el fuego, en el agua y en casa', 'Los límites del cuerpo, los secretos que se deben contar y cómo pedir ayuda', 'Seguridad en internet, el acoso y cómo calmar las emociones fuertes'],
    home_h: 'Pruébenlo en casa (10 minutos)',
    home: ['Escaneen el código o escriban la dirección de abajo. Funciona en un teléfono, una tableta, una Chromebook o una computadora.', 'Abran la lección que está aprendiendo en la escuela.', 'Lean juntos un cuento de héroes. Toquen “Léeme” para escucharlo en voz alta, en inglés o en español.', 'Hagan el Reto de héroe: una cosa pequeña para practicar esta semana.'],
    help_h: 'Pequeñas formas de ayudar',
    help: ['Digan juntos el lema del héroe de la lección, en casa o en el carro.', 'Represéntenlo con juguetes o actuando: “¿Qué harías si…?”', 'Noten las decisiones seguras y elógienlas en voz alta.', 'Si un tema causa inquietud, paren y tomen un descanso. El Modo calma y “Necesito un descanso” están en cada página.'],
    privacy_h: 'Gratis y privada',
    privacy: 'Sin cuentas, sin inicio de sesión, sin anuncios, sin rastreo. El progreso se queda en su dispositivo. Funciona sin conexión después de la primera visita.',
    scan: 'Escaneen para abrir la app', questions: '¿Preguntas? Comuníquense con la escuela:',
    print_both: 'Imprimir en inglés y español', print_one: 'Imprimir solo este idioma', back: '← Guía para docentes',
  },
};
function tgnSheet(lang){
  const N = TGN[lang] || TGN.en, url = tgAppUrl();
  const qr = typeof cwQr === 'function' ? cwQr(url) : '';
  const list = a => `<ul>${a.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`;
  return `
    <article class="tg-sheet tg-note" lang="${lang}">
      <p class="tg-kicker">${escapeHtml(N.kicker)}</p>
      <h1>${escapeHtml(N.title)}</h1>
      <p class="tg-lead">${escapeHtml(N.lead)}</p>
      <section class="tg-box tg-box--yellow tg-note-week"><h2>⭐ ${escapeHtml(N.week_h)}</h2>
        <p class="tg-fill"><span class="tg-line"></span></p>
        <p class="tg-fill"><strong>${escapeHtml(N.week_practice)}</strong> <span class="tg-line"></span></p></section>
      <div class="tg-grid">
        <section class="tg-box tg-box--blue"><h2>📚 ${escapeHtml(N.learn_h)}</h2>${list(N.learn)}</section>
        <section class="tg-box tg-box--green"><h2>🏠 ${escapeHtml(N.home_h)}</h2><ol>${N.home.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ol></section>
      </div>
      <div class="tg-grid">
        <section class="tg-box tg-box--orange"><h2>💚 ${escapeHtml(N.help_h)}</h2>${list(N.help)}</section>
        <section class="tg-box tg-box--plain tg-note-open"><h2>🔒 ${escapeHtml(N.privacy_h)}</h2><p>${escapeHtml(N.privacy)}</p>
          <div class="tg-note-qr">${qr ? `<div class="tg-qr" aria-hidden="true">${qr}</div>` : ''}<p><strong>${escapeHtml(N.scan)}</strong><br><span class="tg-url">${escapeHtml(url)}</span></p></div></section>
      </div>
      <p class="tg-fill tg-note-ask">${escapeHtml(N.questions)} <span class="tg-line"></span></p>
    </article>`;
}
function renderFamilyNote(root, both){
  const lang = getLang() === 'es' ? 'es' : 'en', other = lang === 'es' ? 'en' : 'es', N = TGN[lang];
  root.innerHTML = `
    <div class="tg-toolbar no-print">
      <a class="btn btn-ghost" href="teacher.html">${escapeHtml(N.back)}</a>
      <button type="button" class="btn btn-primary" data-tg-print>🖨️ ${escapeHtml(tgT('print'))}</button>
      <a class="btn btn-secondary" href="teacher.html?note=family${both ? '' : '&both=1'}">${escapeHtml(both ? N.print_one : N.print_both)}</a>
    </div>
    <div class="tg-notes">${tgnSheet(lang)}${both ? tgnSheet(other) : ''}</div>`;
  root.querySelector('[data-tg-print]').addEventListener('click', () => window.print());
}

function initTeacherPage(){
  const root = document.querySelector('[data-teacher-root]');
  if (!root) return;
  const qs = new URLSearchParams(location.search), id = qs.get('id');
  const render = () => {
    if (qs.get('note') === 'family') { renderFamilyNote(root, qs.get('both') === '1'); return; }
    if (!id || !getTopicMeta(id)) { renderTeacherOverview(root); return; }
    root.innerHTML = `<p>${escapeHtml(t('practice_ws_loading'))}</p>`;
    loadPracticeExtras(id).then(() => renderTeacherLesson(root, id))
      .catch(() => { root.innerHTML = `<p>${escapeHtml(t('worksheet_not_found'))}</p>`; });
  };
  render();
  window.addEventListener('safetylib:langchange', render);
}
