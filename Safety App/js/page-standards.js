/* ==========================================================================
   Safety Superheroes — Standards and evidence (standards.html)
   For school and special-education administrators: how the lessons align
   with the National Health Education Standards (2024 and 2007), California
   and Texas health standards, the CASEL 5, the NCAEP (2020) evidence-based
   practices for autism, and the authorities behind each safety rule.
   Per-lesson data: js/standards-data.js (tools/build-standards.js).
   Standards text is quoted in its original English.
   ========================================================================== */
const STD_UI = {
  en: {
    kicker: 'Safety Superheroes · For schools', title: 'Standards and evidence', print: '🖨️ Print or save as PDF',
    lead: 'Every lesson maps to national and state health-education standards and social-emotional learning competencies, and the app teaches with practices rated evidence-based by the National Clearinghouse on Autism Evidence and Practice (NCAEP). Each safety rule comes from the agency that sets the guidance for that hazard.',
    s_lessons: 'lessons, each at 3 reading levels', s_nhes: 'National Health Education Standards, 2024 and 2007 editions', s_ca: 'California Health Education Content Standards covered', s_casel: 'CASEL competencies built across lessons', s_ebp: 'NCAEP evidence-based practices used',
    how: 'How the app teaches', how_lead: 'These teaching methods are rated evidence-based by the National Clearinghouse on Autism Evidence and Practice (NCAEP, 2020). Together they follow Behavioral Skills Training (instruction, modeling, rehearsal and feedback), the method used most in safety-skills research.',
    th_practice: 'Evidence-based practice', th_where: 'Where Safety Superheroes uses it',
    rules: 'Where the safety rules come from', laws: 'School requirements it supports',
    honest: 'An honest note', honest_body: 'Safety Superheroes is built on evidence-based practices. The app itself has not yet been tested in a controlled study. Research on safety skills shows that learners can know the right answer on a screen and still need practice in real places, so every lesson includes a real-life practice step with a grown-up, and the teacher materials support practice at school.',
    lessons: 'Lesson by lesson', search: 'Find a lesson', behaviors: 'What the learner practices', nhes24: 'NHES 2024', nhes07: 'NHES 2007', ca: 'California', tx: 'Texas (TEKS)', casel: 'CASEL 5', sources: 'Guidance and research',
    refs: 'Research cited', ack: 'National Health Education Standards, © SHAPE America – Society of Health and Physical Educators, 2024. Standards text is quoted in its original English. Standard-to-lesson matches are our alignment; a district may map some differently.',
    back: '← Teacher Guide',
  },
  es: {
    kicker: 'Safety Superheroes · Para escuelas', title: 'Estándares y evidencia', print: '🖨️ Imprimir o guardar como PDF',
    lead: 'Cada lección se alinea con estándares nacionales y estatales de educación para la salud y con competencias de aprendizaje socioemocional, y la app enseña con prácticas consideradas basadas en evidencia por el National Clearinghouse on Autism Evidence and Practice (NCAEP). Cada regla de seguridad viene de la agencia que da la guía para ese peligro.',
    s_lessons: 'lecciones, cada una en 3 niveles de lectura', s_nhes: 'Estándares Nacionales de Educación para la Salud, ediciones 2024 y 2007', s_ca: 'estándares de salud de California cubiertos', s_casel: 'competencias CASEL trabajadas en las lecciones', s_ebp: 'prácticas basadas en evidencia de NCAEP',
    how: 'Cómo enseña la app', how_lead: 'Estos métodos están calificados como basados en evidencia por el National Clearinghouse on Autism Evidence and Practice (NCAEP, 2020). Juntos siguen el Entrenamiento de Habilidades Conductuales (instrucción, modelado, ensayo y retroalimentación), el método más usado en la investigación sobre habilidades de seguridad.',
    th_practice: 'Práctica basada en evidencia', th_where: 'Dónde la usa Safety Superheroes',
    rules: 'De dónde vienen las reglas de seguridad', laws: 'Requisitos escolares que apoya',
    honest: 'Una nota honesta', honest_body: 'Safety Superheroes está construida sobre prácticas basadas en evidencia. La app en sí todavía no se ha evaluado en un estudio controlado. La investigación muestra que un estudiante puede saber la respuesta en la pantalla y aun así necesitar práctica en lugares reales; por eso cada lección incluye un paso de práctica en la vida real con un adulto, y los materiales para maestros apoyan la práctica en la escuela.',
    lessons: 'Lección por lección', search: 'Buscar una lección', behaviors: 'Lo que practica el estudiante', nhes24: 'NHES 2024', nhes07: 'NHES 2007', ca: 'California', tx: 'Texas (TEKS)', casel: 'CASEL 5', sources: 'Guías e investigación',
    refs: 'Investigación citada', ack: 'National Health Education Standards, © SHAPE America – Society of Health and Physical Educators, 2024. Los estándares y las conductas se muestran en su idioma original (inglés). La correspondencia entre estándares y lecciones es nuestra alineación; un distrito puede asignar algunos de otra forma.',
    back: '← Guía para maestros',
  },
};
const STD_EBP = [
  ['Social Narratives', 'Narrativas sociales', 'Every lesson’s illustrated story: the situation, the choice, what happens, and the safe response; Hero Stories books.', 'El cuento ilustrado de cada lección: la situación, la decisión, lo que pasa y la respuesta segura; los libros de Cuentos de héroes.'],
  ['Modeling and Video Modeling', 'Modelado y videomodelado', 'Alex and the hero model each safe response; Hero Movies and lesson videos with question stops.', 'Alex y el héroe modelan cada respuesta segura; Películas de héroes y videos con pausas para preguntas.'],
  ['Visual Supports', 'Apoyos visuales', 'A picture for every step, symbol support, the same layout everywhere, big text and visual timers.', 'Un dibujo para cada paso, apoyo con símbolos, el mismo diseño en todas partes, letra grande y temporizadores visuales.'],
  ['Prompting and Time Delay', 'Ayudas y demora de tiempo', 'Say It flashcards fade the help step by step until the learner says the safety phrase alone.', 'Las tarjetas de práctica quitan la ayuda paso a paso hasta que el estudiante dice la frase sin ayuda.'],
  ['Reinforcement', 'Refuerzo', 'Immediate, kind feedback after each choice; badges, stickers and certificates.', 'Retroalimentación inmediata y amable después de cada decisión; insignias, calcomanías y certificados.'],
  ['Social Skills Training', 'Entrenamiento en habilidades sociales', 'Practice cards with a line to say and a step to do (rehearsal with feedback).', 'Tarjetas de práctica con una frase para decir y un paso para hacer (ensayo con retroalimentación).'],
  ['Task Analysis', 'Análisis de tareas', 'Skills broken into short steps: Stay–Safe–Side, Drop–Cover–Hold On, Stop–Stay–Find a helper.', 'Habilidades divididas en pasos cortos: Quédate–Seguro–De lado, Agáchate–Cúbrete–Sujétate, Para–Quédate–Busca ayuda.'],
  ['Self-Management', 'Autocontrol', 'The {t:selfregulation-safety} lesson, feelings check-in and the break space.', 'La lección {t:selfregulation-safety}, el registro de sentimientos y el espacio de descanso.'],
  ['Music-Mediated Intervention', 'Intervención mediada por música', 'A song for each lesson’s rule in the Hero Jukebox.', 'Una canción para la regla de cada lección en la Rocola de héroes.'],
  ['Parent-Implemented Intervention', 'Intervención aplicada por los padres', 'Each lesson’s real-life practice step with a grown-up; take-home sheets.', 'El paso de práctica en la vida real con un adulto en cada lección; hojas para llevar a casa.'],
  ['Antecedent-Based Intervention', 'Intervención basada en antecedentes', 'Calm Mode, adjustable voice speed and text size, three levels, breaks any time.', 'Modo calma, velocidad de voz y tamaño de letra ajustables, tres niveles y descansos cuando se necesiten.'],
  ['Technology-Aided Instruction', 'Instrucción apoyada por tecnología', 'The app itself, on phones, tablets, Chromebooks and computers.', 'La app misma, en teléfonos, tabletas, Chromebooks y computadoras.'],
];
const STD_RULES = [
  ['Fire', 'Incendios', 'NFPA, U.S. Fire Administration, Ready.gov'],
  ['Earthquakes', 'Terremotos', 'Earthquake Country Alliance (Drop, Cover, and Hold On)'],
  ['Water', 'Agua', 'American Red Cross (“Reach or throw, don’t go”), NOAA / National Weather Service (rip currents)'],
  ['Weather', 'Clima', 'National Weather Service (“When thunder roars, go indoors”, “Turn around, don’t drown”)'],
  ['Streets and bikes', 'Calles y bicicletas', 'Safe Kids Worldwide, NHTSA'],
  ['People I don’t know, getting lost, online', 'Desconocidos, perderse, internet', 'National Center for Missing & Exploited Children (KidSmartz, NetSmartz)'],
  ['Bullying', 'Acoso', 'StopBullying.gov'],
  ['Seizures', 'Convulsiones', 'CDC, Epilepsy Foundation (Stay, Safe, Side)'],
  ['Choking and first aid', 'Atragantamiento y primeros auxilios', 'American Red Cross'],
  ['Scams and money', 'Estafas y dinero', 'Federal Trade Commission'],
  ['Healthy relationships', 'Relaciones sanas', 'CDC, love is respect'],
];
const STD_LAWS = [
  ['Body-safety instruction (Erin’s Law)', 'Enseñanza de seguridad del cuerpo (Ley de Erin)', 'Many states require age-appropriate lessons on recognizing abuse and telling a trusted adult. {t:body-boundaries-safety}, {t:secrets-safety}, {t:reporting-safety} and {t:privacy-safety} support this. Check your state’s requirements.', 'Muchos estados exigen lecciones apropiadas para la edad sobre reconocer el abuso y contarle a un adulto de confianza. {t:body-boundaries-safety}, {t:secrets-safety}, {t:reporting-safety} y {t:privacy-safety} apoyan esto. Revise los requisitos de su estado.'],
  ['IEP goals (IDEA)', 'Metas del IEP (IDEA)', 'Lessons can support functional and safety goals, for example “goes to a safe helper when separated” or “exits with the class when the fire alarm sounds”. Real-life checks in each lesson help with data collection.', 'Las lecciones pueden apoyar metas funcionales y de seguridad, por ejemplo “busca un ayudante seguro si se separa” o “sale con la clase cuando suena la alarma”. Los registros de práctica real ayudan a recoger datos.'],
  ['Disability-based bullying (Section 504 / ADA)', 'Acoso por discapacidad (Sección 504 / ADA)', 'The bullying, cyberbullying, bystander and self-advocacy lessons help students recognize, report and respond to bullying.', 'Las lecciones de acoso, ciberacoso, testigos y autodefensa ayudan a reconocer, reportar y responder al acoso.'],
  ['Student privacy (COPPA / FERPA)', 'Privacidad estudiantil (COPPA / FERPA)', 'No accounts, no data collection, nothing uploaded. Progress stays on the device; families choose whether to share a progress report.', 'Sin cuentas, sin recopilar datos, nada se sube. El progreso se queda en el dispositivo; las familias deciden si comparten un informe.'],
  ['Accessibility', 'Accesibilidad', 'Read-aloud for everything, keyboard use, captions, Calm Mode, high contrast, big text and a dyslexia-friendly font. A formal WCAG 2.1 AA review is planned.', 'Lectura en voz alta de todo, uso con teclado, subtítulos, Modo calma, alto contraste, letra grande y letra fácil de leer. Está prevista una revisión formal WCAG 2.1 AA.'],
];
const STD_REFS = [
  ['Steinbrenner, J. R., Hume, K., Odom, S. L., et al. (2020). Evidence-Based Practices for Children, Youth, and Young Adults with Autism. NCAEP, UNC Frank Porter Graham Child Development Institute.', 'https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf'],
  ['Gunby, K. V., Carr, J. E., & LeBlanc, L. A. (2010). Teaching abduction-prevention skills to children with autism. Journal of Applied Behavior Analysis, 43(1), 107–112.', 'https://doi.org/10.1901/jaba.2010.43-107'],
  ['Johnson, B. M., Miltenberger, R. G., et al. (2006). A preliminary evaluation of two behavioral skills training procedures for teaching abduction-prevention skills to schoolchildren. JABA, 39(1), 25–34.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1389609/'],
  ['Dixon, D. R., Bergstrom, R., Smith, M. N., & Tarbox, J. (2010). A review of research on procedures for teaching safety skills to persons with developmental disabilities. Research in Developmental Disabilities, 31(5), 985–994.', 'https://pubmed.ncbi.nlm.nih.gov/20427149/'],
  ['Godish, D., Miltenberger, R., & Sanchez, S. (2017). Teaching safety skills to individuals with autism spectrum disorder using video modeling. Advances in Neurodevelopmental Disorders.', 'https://link.springer.com/article/10.1007/s41252-017-0026-4'],
  ['Anderson, C., Law, J. K., Daniels, A., et al. (2012). Occurrence and family impact of elopement in children with autism spectrum disorders. Pediatrics, 130(5), 870–877.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4524545/'],
  ['Guan, J., & Li, G. (2017). Injury mortality in individuals with autism. American Journal of Public Health, 107(5), 791–793.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5388960/'],
  ['SHAPE America (2024). National Health Education Standards.', 'https://shapeamerica.org/standards/health/new-he-standards/'],
  ['California Department of Education. Health Education Content Standards for California Public Schools.', 'https://www.cde.ca.gov/be/st/ss/documents/healthstandmar08.pdf'],
  ['CASEL. What is the CASEL Framework?', 'https://casel.org/fundamentals-of-sel/what-is-the-casel-framework/'],
];

function stdT(k){ const L = STD_UI[getLang()] || STD_UI.en; return L[k] != null ? L[k] : STD_UI.en[k]; }
function stdTitles(s, lang){ return String(s).replace(/\{t:([a-z-]+)\}/g, (m, id) => { try { return getTopicSummary(id, lang).title; } catch (e) { return id; } }); }
function stdEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

function renderStandards(root){
  const lang = getLang(), es = lang === 'es', A = typeof STANDARDS_ALIGNMENT !== 'undefined' ? STANDARDS_ALIGNMENT : {};
  const order = (typeof LEARNING_PHASES !== 'undefined' ? LEARNING_PHASES.flatMap(p => p.topics) : Object.keys(A)).filter(id => A[id]);
  Object.keys(A).forEach(id => { if (!order.includes(id)) order.push(id); });
  const ca = new Set(); order.forEach(id => A[id].ca.forEach(c => ca.add(c.c)));
  const title = id => { try { return getTopicSummary(id, lang).title; } catch (e) { return id; } };
  const codes = (list, show) => list.length ? `<ul class="std-codes">${list.map(x => `<li><strong>${stdEsc(x.c)}</strong>${show(x)} ${stdEsc(x.t)}</li>`).join('')}</ul>` : '';
  const lessonHtml = id => {
    const x = A[id], n24 = x.nhes.filter(n => n.e === '2024'), n07 = x.nhes.filter(n => n.e !== '2024');
    const block = (h, body) => body ? `<div class="std-block"><h4>${stdEsc(h)}</h4>${body}</div>` : '';
    return `<details class="std-lesson" data-std-lesson="${stdEsc((title(id) + ' ' + id).toLowerCase())}">
      <summary><span class="std-lesson__hero">${typeof heroBadgeHtml === 'function' && typeof getTopicMeta === 'function' && getTopicMeta(id) ? heroBadgeHtml(id, lang, getTopicMeta(id).theme, 40) : ''}</span>
        <span class="std-lesson__title">${stdEsc(title(id))}</span>
        <span class="std-lesson__counts">NHES ${x.nhes.length} · CA ${x.ca.length}${x.tx.length ? ' · TX ' + x.tx.length : ''}</span></summary>
      <div class="std-lesson__body" lang="en">
        ${block(stdT('behaviors'), `<ul>${x.behaviors.map(b => `<li>${stdEsc(b)}</li>`).join('')}</ul>`)}
        <div class="std-cols">
          ${block(stdT('nhes24'), codes(n24, n => n.g ? ` <span class="std-g">(${stdEsc(n.g)})</span>` : ''))}
          ${block(stdT('nhes07'), codes(n07, n => n.g ? ` <span class="std-g">(${stdEsc(n.g)})</span>` : ''))}
          ${block(stdT('ca'), codes(x.ca, n => n.g ? ` <span class="std-g">(${es ? 'grado' : 'grade'} ${stdEsc(n.g)})</span>` : ''))}
          ${block(stdT('tx'), codes(x.tx, () => ''))}
        </div>
        ${block(stdT('casel'), `<p class="std-chips">${x.casel.map(c => `<span class="std-chip">${stdEsc(c)}</span>`).join('')}</p>`)}
        ${block(stdT('sources'), `<ul>${x.sources.map(s => `<li><a href="${stdEsc(s.u)}" target="_blank" rel="noopener">${stdEsc(s.n)}</a></li>`).join('')}</ul>`)}
      </div></details>`;
  };
  root.innerHTML = `
    <div class="tg-toolbar no-print"><a class="btn btn-ghost" href="teacher.html">${stdEsc(stdT('back'))}</a>
      <button type="button" class="btn btn-primary" data-std-print>${stdEsc(stdT('print'))}</button></div>
    <article class="std">
      <p class="tg-kicker">${stdEsc(stdT('kicker'))}</p>
      <h1>${stdEsc(stdT('title'))}</h1>
      <p class="std-lead">${stdEsc(stdT('lead'))}</p>
      <div class="std-stats">
        <div class="std-stat"><b>${order.length}</b><span>${stdEsc(stdT('s_lessons'))}</span></div>
        <div class="std-stat"><b>NHES</b><span>${stdEsc(stdT('s_nhes'))}</span></div>
        <div class="std-stat"><b>${ca.size}</b><span>${stdEsc(stdT('s_ca'))}</span></div>
        <div class="std-stat"><b>5</b><span>${stdEsc(stdT('s_casel'))}</span></div>
        <div class="std-stat"><b>${STD_EBP.length}</b><span>${stdEsc(stdT('s_ebp'))}</span></div>
      </div>
      <section class="std-sec"><h2>🧠 ${stdEsc(stdT('how'))}</h2><p>${stdEsc(stdT('how_lead'))}</p>
        <div class="std-table-wrap" tabindex="0" role="region" aria-label="${stdEsc(stdT('th_practice'))}"><table class="std-table"><thead><tr><th scope="col">${stdEsc(stdT('th_practice'))}</th><th scope="col">${stdEsc(stdT('th_where'))}</th></tr></thead>
        <tbody>${STD_EBP.map(r => `<tr><th scope="row">${stdEsc(es ? r[1] : r[0])}</th><td>${stdEsc(stdTitles(es ? r[3] : r[2], lang))}</td></tr>`).join('')}</tbody></table></div></section>
      <div class="std-two">
        <section class="std-sec"><h2>📏 ${stdEsc(stdT('rules'))}</h2><ul class="std-rules">${STD_RULES.map(r => `<li><strong>${stdEsc(es ? r[1] : r[0])}:</strong> ${stdEsc(r[2])}</li>`).join('')}</ul></section>
        <section class="std-sec"><h2>🏫 ${stdEsc(stdT('laws'))}</h2><ul class="std-rules">${STD_LAWS.map(r => `<li><strong>${stdEsc(es ? r[1] : r[0])}:</strong> ${stdEsc(stdTitles(es ? r[3] : r[2], lang))}</li>`).join('')}</ul></section>
      </div>
      <section class="std-sec std-honest"><h2>🤝 ${stdEsc(stdT('honest'))}</h2><p>${stdEsc(stdT('honest_body'))}</p></section>
      <section class="std-sec"><h2>📚 ${stdEsc(stdT('lessons'))}</h2>
        <label class="std-search no-print"><span class="visually-hidden">${stdEsc(stdT('search'))}</span><input type="search" data-std-search placeholder="🔎 ${stdEsc(stdT('search'))}"></label>
        <div class="std-lessons">${order.map(lessonHtml).join('')}</div></section>
      <section class="std-sec"><h2>🔬 ${stdEsc(stdT('refs'))}</h2><ol class="std-refs">${STD_REFS.map(r => `<li>${stdEsc(r[0])} <a href="${stdEsc(r[1])}" target="_blank" rel="noopener">${stdEsc(r[1].replace(/^https?:\/\//, ''))}</a></li>`).join('')}</ol>
        <p class="std-ack">${stdEsc(stdT('ack'))}</p></section>
    </article>`;
  root.querySelector('[data-std-print]').addEventListener('click', () => { root.querySelectorAll('details').forEach(d => { d.open = true; }); window.print(); });
  root.querySelector('[data-std-search]').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    root.querySelectorAll('[data-std-lesson]').forEach(d => { d.hidden = q && !d.dataset.stdLesson.includes(q); });
  });
}
function initStandardsPage(){
  const root = document.querySelector('[data-standards-root]');
  if (!root) return;
  renderStandards(root);
  window.addEventListener('safetylib:langchange', () => renderStandards(root));
}
