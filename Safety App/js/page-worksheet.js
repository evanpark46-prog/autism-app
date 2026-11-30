/* ==========================================================================
   Safety Superheroes — Printable worksheets (worksheet.html)
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* Printable worksheets (derived from each topic's video checkpoints)    */
/* ---------------------------------------------------------------------- */

function renderWorksheetChooser(){
  const grid = document.querySelector('[data-worksheet-grid]');
  if (!grid) return;
  const lang = getLang();
  grid.innerHTML = TOPICS.map(meta => {
    const content = getTopicSummary(meta.id, lang);
    return `
      <a class="topic-card" data-theme="${meta.theme}" href="worksheet.html?id=${encodeURIComponent(meta.id)}">
        <div class="topic-card__icon"><img src="${meta.image}" alt="" loading="lazy" decoding="async" width="64" height="64"></div>
        <h3>${escapeHtml(content.title)}</h3>
        <p>${escapeHtml(content.tagline)}</p>
      </a>`;
  }).join('');
}

function renderWorksheet(id){
  const root = document.querySelector('[data-worksheet-root]');
  if (!root) return;
  const meta = getTopicMeta(id);
  if (!meta){
    root.innerHTML = `
      <p>${t('worksheet_not_found')}</p>
      <p><a href="worksheet.html">${t('worksheet_choose_another')}</a></p>`;
    return;
  }

  const content = getTopicSummary(id, getLang());
  const checkpoints = (content.video && content.video.checkpoints) || [];

  const questionsHtml = checkpoints.map((cp, i) => `
    <div class="worksheet-question">
      <p class="worksheet-question__text"><strong>${i + 1}.</strong> ${escapeHtml(cp.question)}</p>
      <div class="worksheet-choices">
        ${cp.choices.map(c => `
          <label class="worksheet-choice">
            <span class="worksheet-checkbox" aria-hidden="true">☐</span> ${escapeHtml(c.text)}
          </label>`).join('')}
      </div>
    </div>`).join('');

  const answerKeyHtml = checkpoints.map((cp, i) => {
    const correct = cp.choices.find(c => c.correct);
    return `<li>${escapeHtml(cp.question)} — <strong>${escapeHtml(correct ? correct.text : '')}</strong></li>`;
  }).join('');

  root.innerHTML = `
    <div class="worksheet-page">
      <div class="worksheet-toolbar no-print">
        <a href="topic.html?id=${encodeURIComponent(id)}" class="btn btn-ghost">${t('worksheet_back_to_topic')}</a>
        <button type="button" class="btn btn-primary" data-worksheet-print>${t('worksheet_print_btn')}</button>
      </div>
      <div class="worksheet-sheet">
        <div class="worksheet-fields">
          <span>${t('worksheet_name_label')} _______________________</span>
          <span>${t('worksheet_date_label')} _______________________</span>
        </div>
        <h1>${escapeHtml(content.title)}</h1>
        <p class="worksheet-instructions">${t('worksheet_instructions')}</p>
        ${checkpoints.length ? questionsHtml : `<p class="worksheet-empty">${t('worksheet_no_checkpoints')}</p>`}
        <p class="worksheet-writing-prompt">${t('worksheet_writing_prompt')}</p>
        <div class="worksheet-writing-lines">
          <div class="worksheet-line"></div>
          <div class="worksheet-line"></div>
          <div class="worksheet-line"></div>
        </div>
      </div>
      ${checkpoints.length ? `
      <div class="worksheet-answer-key no-print">
        <h2>${t('worksheet_answer_key_heading')}</h2>
        <ol>${answerKeyHtml}</ol>
      </div>` : ''}
    </div>`;

  const printBtn = root.querySelector('[data-worksheet-print]');
  if (printBtn) printBtn.addEventListener('click', () => window.print());
}

/* ---------------------------------------------------------------------- */
/* Practice-at-home worksheet for one story level (?id=X&level=N)         */
/* Auto-built from the level's story steps, "what happens next" outcome   */
/* chains, flashcards, recap and practicePrompt -- no per-topic authoring. */
/* ---------------------------------------------------------------------- */

const PRACTICE_TALK_MAX = 5;

function practiceSituationText(step){
  if (step.type === 'dialogue'){
    return step.lines.map(l => `${l.speaker ? l.speaker + ': ' : ''}${l.text}`).join('\n');
  }
  const before = step.type === 'sequence' && step.stepsSoFar
    ? step.stepsSoFar.map((s, i) => `${i + 1}. ${s}`).join('\n') + '\n'
    : '';
  return before + (step.text || '');
}

function renderPracticeWorksheet(id, levelIdx){
  const root = document.querySelector('[data-worksheet-root]');
  if (!root) return;
  const meta = getTopicMeta(id);
  const content = meta && getTopicContent(id, getLang());
  const level = content && content.story && content.story.levels[levelIdx];
  if (!level){
    root.innerHTML = `
      <p>${t('worksheet_not_found')}</p>
      <p><a href="worksheet.html">${t('worksheet_choose_another')}</a></p>`;
    return;
  }

  const choiceSteps = level.steps.filter(s => s.choices && s.choices.some(c => c.correct));
  const talkItems = [];
  choiceSteps.forEach(step => {
    const wrong = step.choices.find(c => !c.correct && c.outcome);
    if (wrong && talkItems.length < PRACTICE_TALK_MAX) talkItems.push({ step, wrong });
  });
  const cards = (level.flashcards && level.flashcards.length ? level.flashcards : (content.flashcards || [])).slice(0, 8);
  const recap = level.recap || [];
  const lines = n => `<div class="worksheet-writing-lines">${'<div class="worksheet-line"></div>'.repeat(n)}</div>`;
  const multiline = s => escapeHtml(s).replace(/\n/g, '<br>');

  const situationsHtml = choiceSteps.map((step, i) => `
    <div class="worksheet-question">
      <p class="worksheet-question__text"><strong>${i + 1}.</strong> ${multiline(practiceSituationText(step))}</p>
      <div class="worksheet-choices">
        ${step.choices.map(c => `
          <div class="worksheet-choice"><span class="worksheet-checkbox" aria-hidden="true">☐</span> ${escapeHtml(c.text)}</div>`).join('')}
      </div>
    </div>`).join('');

  const talkHtml = talkItems.map(({ wrong }, i) => `
    <div class="worksheet-question">
      <p class="worksheet-question__text"><strong>${String.fromCharCode(65 + i)}.</strong> ${escapeHtml(t('practice_ws_what_if', { choice: wrong.text }))}</p>
      <ol class="practice-ws-chain">
        <li>${escapeHtml(t('practice_ws_first'))} ____________________________</li>
        <li>${escapeHtml(t('practice_ws_then'))} ____________________________</li>
        <li>${escapeHtml(t('practice_ws_so'))} ____________________________</li>
      </ol>
    </div>`).join('');

  const sayHtml = cards.map(card => `
    <div class="practice-ws-say">
      <span class="worksheet-checkbox" aria-hidden="true">☐</span>
      <div><div class="practice-ws-say__front">${escapeHtml(card.front)}</div>
      <div class="practice-ws-say__back">${escapeHtml(card.back)}</div></div>
    </div>`).join('');

  const answerKeyHtml = `
    <h2>${t('practice_ws_key_heading')}</h2>
    <h3>${t('practice_ws_part1')}</h3>
    <ol>${choiceSteps.map(step => {
      const right = step.choices.find(c => c.correct);
      return `<li><strong>${escapeHtml(right.text)}</strong>${right.feedback ? ` — ${escapeHtml(right.feedback)}` : ''}</li>`;
    }).join('')}</ol>
    ${talkItems.length ? `<h3>${t('practice_ws_part2')}</h3>
    <ol type="A">${talkItems.map(({ wrong }) => `
      <li><em>${escapeHtml(wrong.text)}</em>
        <ol class="practice-ws-chain">${wrong.outcome.map(b => `<li>${escapeHtml(b)}</li>`).join('')}</ol>
        <p class="practice-ws-lesson">${escapeHtml(wrong.feedback || '')}</p>
      </li>`).join('')}</ol>` : ''}`;

  root.innerHTML = `
    <div class="worksheet-page">
      <div class="worksheet-toolbar no-print">
        <a href="topic.html?id=${encodeURIComponent(id)}" class="btn btn-ghost">${t('worksheet_back_to_topic')}</a>
        <label class="practice-ws-keytoggle"><input type="checkbox" data-print-key checked> ${t('practice_ws_print_key')}</label>
        <button type="button" class="btn btn-primary" data-worksheet-print>${t('worksheet_print_btn')}</button>
      </div>
      <div class="worksheet-sheet">
        <div class="worksheet-fields">
          <span>${t('worksheet_name_label')} _______________________</span>
          <span>${t('worksheet_date_label')} _______________________</span>
        </div>
        <p class="practice-ws-kicker">${t('practice_ws_kicker')} · ${t(`level${levelIdx + 1}_label`)} — ${t(`level${levelIdx + 1}_desc`)}</p>
        <h1>${escapeHtml(content.title)}</h1>
        <div class="practice-ws-howto">
          <strong>${t('practice_ws_howto_heading')}</strong>
          <ol>
            <li>${t('practice_ws_howto_1')}</li>
            <li>${t('practice_ws_howto_2')}</li>
            <li>${t('practice_ws_howto_3')}</li>
          </ol>
        </div>

        <h2>${t('practice_ws_part1')}</h2>
        <p class="worksheet-instructions">${t('practice_ws_part1_lead')}</p>
        ${situationsHtml}

        ${talkItems.length ? `
        <h2>${t('practice_ws_part2')}</h2>
        <p class="worksheet-instructions">${t('practice_ws_part2_lead')}</p>
        ${talkHtml}` : ''}

        ${cards.length ? `
        <h2>${t('practice_ws_part3')}</h2>
        <p class="worksheet-instructions">${t('practice_ws_part3_lead')}</p>
        <div class="practice-ws-say-grid">${sayHtml}</div>` : ''}

        <h2>${t('practice_ws_part4')}</h2>
        ${content.practicePrompt ? `<p class="practice-ws-prompt">${escapeHtml(content.practicePrompt)}</p>` : ''}
        <div class="practice-ws-adults">
          <strong>${t('practice_ws_my_adults')}</strong>
          <ol>${[0, 1, 2].map(i => {
            const adults = typeof trustedAdults === 'function' ? trustedAdults() : [];
            return `<li>${adults[i] ? escapeHtml(adults[i]) : '______________________'}</li>`;
          }).join('')}</ol>
        </div>
        <ul class="practice-ws-checklist">${recap.map(r => `<li><span class="worksheet-checkbox" aria-hidden="true">☐</span> ${escapeHtml(r)}</li>`).join('')}</ul>
        <p class="worksheet-writing-prompt">${t('worksheet_writing_prompt')}</p>
        ${lines(3)}
      </div>
      <div class="worksheet-answer-key practice-ws-key" data-practice-key>${answerKeyHtml}</div>
    </div>`;

  const keyEl = root.querySelector('[data-practice-key]');
  const toggle = root.querySelector('[data-print-key]');
  const syncKey = () => keyEl.classList.toggle('no-print', !toggle.checked);
  toggle.addEventListener('change', syncKey);
  syncKey();
  root.querySelector('[data-worksheet-print]').addEventListener('click', () => window.print());
  if (typeof trackEvent === 'function') trackEvent(id, 'practice_worksheet', { level: levelIdx });
}

function practiceWorksheetLinksHtml(id){
  return `
    <div class="practice-ws-links no-print">
      <h2>${t('practice_ws_links_heading')}</h2>
      <p>${t('practice_ws_links_lead')}</p>
      <div class="hero-actions">
        ${[0, 1, 2].map(i => `<a class="btn btn-secondary" href="worksheet.html?id=${encodeURIComponent(id)}&level=${i}">${t(`level${i + 1}_label`)}</a>`).join('')}
      </div>
    </div>`;
}

/* ---------------------------------------------------------------------- */
/* Fun Practice & Review worksheet (?id=X&fun=N)                          */
/* Hero Review Tips, Safe or Not Safe?, Word Match, Fill in the blank,     */
/* Read & Answer (the story + its reading questions), a riddle, a drawing */
/* box and a Hero Challenge star chart. Content: content/practice/<id>.js */
/* and content/book-q/<id>.js (see js/practice-extras.js).                */
/* ---------------------------------------------------------------------- */
const FUN_UI = {
  en: {
    kicker: 'Fun Practice & Review',
    tips: 'Hero Review Tips',
    motto: 'Say it like a hero:',
    sort: 'Safe or Not Safe?',
    sort_lead: 'Circle 👍 if it is safe. Circle 👎 if it is not safe.',
    match: 'Word Match',
    match_lead: 'Draw a line from each word to what it means. Or write the letter.',
    blank: 'Fill in the Blank',
    blank_lead: 'Use the words in the box.',
    bank: 'Word box',
    read: 'Read & Answer',
    read_lead: 'Read the story (or listen to a grown-up read it). Then check the best answer.',
    part: 'Part',
    look: 'Hint: look at part',
    riddle: 'Hero Riddle',
    riddle_answer: 'Answer (turn the page upside down):',
    draw: 'Draw It!',
    challenge: 'Hero Challenge',
    challenge_lead: 'Try these at home. Color a star for each one you do!',
    signed: 'Grown-up’s initials:',
    key: 'Answer key',
    print_key: 'Print the answer key',
    safe: 'Safe', notsafe: 'Not safe',
    said: '{name} said:',
    chose: '{name} chose:',
    fun_links: 'Fun Practice & Review sheets',
    fun_links_lead: 'Extra practice problems, review tips, a riddle and a home challenge.',
  },
  es: {
    kicker: 'Práctica divertida y repaso',
    tips: 'Consejos de héroe para repasar',
    motto: 'Dilo como un héroe:',
    sort: '¿Seguro o no seguro?',
    sort_lead: 'Encierra 👍 si es seguro. Encierra 👎 si no es seguro.',
    match: 'Une las palabras',
    match_lead: 'Traza una línea de cada palabra a lo que significa. O escribe la letra.',
    blank: 'Completa la oración',
    blank_lead: 'Usa las palabras del recuadro.',
    bank: 'Recuadro de palabras',
    read: 'Lee y responde',
    read_lead: 'Lee el cuento (o escucha mientras un adulto lo lee). Luego marca la mejor respuesta.',
    part: 'Parte',
    look: 'Pista: mira la parte',
    riddle: 'Adivinanza de héroe',
    riddle_answer: 'Respuesta (voltea la hoja):',
    draw: '¡Dibújalo!',
    challenge: 'Reto de héroe',
    challenge_lead: 'Inténtalo en casa. ¡Colorea una estrella por cada reto que hagas!',
    signed: 'Iniciales de un adulto:',
    key: 'Respuestas',
    print_key: 'Imprimir las respuestas',
    safe: 'Seguro', notsafe: 'No seguro',
    said: '{name} dijo:',
    chose: '{name} eligió:',
    fun_links: 'Hojas de práctica divertida y repaso',
    fun_links_lead: 'Más ejercicios, consejos para repasar, una adivinanza y un reto para casa.',
  },
};
function funT(key, vars){
  const s = (FUN_UI[getLang()] || FUN_UI.en)[key] || FUN_UI.en[key] || key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m)) : s;
}
// How much of each activity a level gets (the youngest get fewer, shorter items).
const FUN_SIZES = [
  { sort: 6, match: 4, blank: 3, read: 3 },
  { sort: 8, match: 5, blank: 5, read: 4 },
  { sort: 8, match: 6, blank: 5, read: 4 },
];
// The level's story as numbered parts (one per page of the book), for Read & Answer.
function funStoryParts(level, name){
  const parts = [];
  level.steps.forEach((step, i) => {
    const right = (step.choices || []).find(c => c.correct);
    let text = '';
    if (step.type === 'narrative') text = step.text || '';
    else if (step.type === 'dialogue') {
      text = (step.lines || []).map(l => `${l.speaker}: “${l.text}”`).join(' ');
    } else if ((step.type === 'decision' || step.type === 'sequence') && right) {
      const q = right.text.match(/[“"]([^”"]+)[”"]/), said = q ? q[1] : '';
      text = (step.text ? step.text.replace(/[^.!?]*\?\s*$/, '').trim() + ' ' : '') +
        (said ? `${funT('said', { name })} “${said}”` : `${funT('chose', { name })} ${right.text}`);
    }
    if (text.trim()) parts.push({ step: i, text: text.trim() });
  });
  return parts;
}

function renderFunWorksheet(id, levelIdx){
  const root = document.querySelector('[data-worksheet-root]');
  if (!root) return;
  const lang = getLang();
  const content = getTopicContent(id, lang);
  const level = content && content.story && content.story.levels[levelIdx];
  const X = PRACTICE_EXTRAS[id];
  if (!level || !X){
    root.innerHTML = `<p>${t('worksheet_not_found')}</p><p><a href="worksheet.html">${t('worksheet_choose_another')}</a></p>`;
    return;
  }
  const size = FUN_SIZES[levelIdx] || FUN_SIZES[1];
  const L = v => escapeHtml(pxL(v, lang));
  const seed = `${id}:${levelIdx}`;
  const name = (typeof personalizeText === 'function' ? personalizeText('Alex') : 'Alex');
  const P = s => escapeHtml(typeof personalizeText === 'function' ? personalizeText(s) : s);

  // Safe or Not Safe?
  const sortItems = pxShuffle(X.safeOrNot || [], seed).slice(0, size.sort);
  const sortHtml = sortItems.map((it, i) => `
    <div class="fun-sort__row"><span class="fun-num">${i + 1}.</span><span class="fun-sort__text">${P(pxL(it, lang))}</span>
      <span class="fun-sort__pick" aria-hidden="true"><span class="fun-circle">👍</span><span class="fun-circle">👎</span></span></div>`).join('');
  // Word Match
  const words = (X.vocab || []).slice(0, size.match);
  const means = pxShuffle(words.map((w, i) => ({ i, mean: w.mean })), seed + 'm');
  const letter = k => String.fromCharCode(65 + k);
  const matchHtml = `<div class="fun-match">${words.map((w, i) => `
      <div class="fun-match__word"><span class="fun-blank-box"></span> <strong>${L(w.word)}</strong> <span class="fun-dot">●</span></div>
      <div class="fun-match__mean"><span class="fun-dot">●</span> <strong>${letter(i)}.</strong> ${L(means[i].mean)}</div>`).join('')}</div>`;
  // Fill in the blank
  const blanks = (X.fillBlank || []).slice(0, size.blank);
  const bank = pxShuffle(blanks.map(b => pxL(b.answer, lang)), seed + 'b');
  const blankHtml = `<div class="fun-bank"><strong>${funT('bank')}:</strong> ${bank.map(w => `<span class="fun-bank__word">${escapeHtml(w)}</span>`).join('')}</div>
    ${blanks.map((b, i) => `<p class="fun-blank"><span class="fun-num">${i + 1}.</span> ${P(pxL(b, lang)).replace('___', '<span class="fun-line"></span>')}</p>`).join('')}`;
  // Read & Answer
  const parts = funStoryParts(level, name);
  const partNo = {}; parts.forEach((p, k) => { partNo[p.step] = k + 1; });
  const qset = BOOK_QUESTIONS[id] && BOOK_QUESTIONS[id].levels && BOOK_QUESTIONS[id].levels[levelIdx];
  const allQ = qset ? [...(qset.questions || []), ...(qset.recap || [])].filter(q => q.kind !== 'predict' && partNo[q.look] != null) : [];
  const kinds = new Set(); const readQs = [];
  for (const q of allQ) if (readQs.length < size.read && !kinds.has(q.kind)) { readQs.push(q); kinds.add(q.kind); }
  for (const q of allQ) if (readQs.length < size.read && !readQs.includes(q)) readQs.push(q);
  const pageRef = s => s.replace(/\{page:(\d+)\}/g, (m, k) => (partNo[k] != null ? partNo[k] : m));
  const readHtml = parts.length && readQs.length ? `
    <div class="fun-story">${parts.map((p, k) => `<p><span class="fun-part">${funT('part')} ${k + 1}</span> ${P(p.text)}</p>`).join('')}</div>
    ${readQs.map((q, i) => `
      <div class="worksheet-question">
        <p class="worksheet-question__text"><strong>${i + 1}.</strong> ${P(pageRef(pxL(q.q, lang)))} <span class="fun-hint">(${funT('look')} ${partNo[q.look]})</span></p>
        <div class="worksheet-choices">${pxShuffle(q.choices, seed + i).map(c => `
          <div class="worksheet-choice"><span class="worksheet-checkbox" aria-hidden="true">☐</span> ${c.icon ? `<span aria-hidden="true">${c.icon}</span> ` : ''}${P(pageRef(pxL(c, lang)))}</div>`).join('')}</div>
      </div>`).join('')}` : '';
  // Answer key
  const keyHtml = `
    <h2>${funT('key')}</h2>
    <h3>${funT('sort')}</h3>
    <ol>${sortItems.map(it => `<li>${it.safe ? '👍 ' + funT('safe') : '👎 ' + funT('notsafe')}</li>`).join('')}</ol>
    <h3>${funT('match')}</h3>
    <ol>${words.map(w => `<li>${L(w.word)} → ${letter(means.findIndex(m => m.mean === w.mean))}</li>`).join('')}</ol>
    <h3>${funT('blank')}</h3>
    <ol>${blanks.map(b => `<li>${L(b.answer)}</li>`).join('')}</ol>
    ${readQs.length ? `<h3>${funT('read')}</h3><ol>${readQs.map(q => { const ok = q.choices.find(c => c.ok); return `<li>${P(pageRef(pxL(ok, lang)))}${q.why ? ` — <em>${P(pageRef(pxL(q.why, lang)))}</em>` : ''}</li>`; }).join('')}</ol>` : ''}
    ${X.riddle ? `<h3>${funT('riddle')}</h3><p>${L(X.riddle.a)}</p>` : ''}`;

  root.innerHTML = `
    <div class="worksheet-page fun-ws">
      <div class="worksheet-toolbar no-print">
        <a href="worksheet.html?id=${encodeURIComponent(id)}" class="btn btn-ghost">${t('worksheet_back_to_topic')}</a>
        <label class="practice-ws-keytoggle"><input type="checkbox" data-print-key> ${funT('print_key')}</label>
        <button type="button" class="btn btn-primary" data-worksheet-print>${t('worksheet_print_btn')}</button>
      </div>
      <div class="worksheet-sheet">
        <div class="worksheet-fields">
          <span>${t('worksheet_name_label')} _______________________</span>
          <span>${t('worksheet_date_label')} _______________________</span>
        </div>
        <p class="practice-ws-kicker">${funT('kicker')} · ${t(`level${levelIdx + 1}_label`)} — ${t(`level${levelIdx + 1}_desc`)}</p>
        <h1>${escapeHtml(content.title)}</h1>

        <div class="fun-tips">
          <h2>⭐ ${funT('tips')}</h2>
          <ul>${(X.tips || []).map(tp => `<li><span class="fun-tips__icon" aria-hidden="true">${tp.icon || '⭐'}</span> ${P(pxL(tp, lang))}</li>`).join('')}</ul>
          ${X.motto ? `<p class="fun-motto">${funT('motto')} <strong>“${L(X.motto)}”</strong></p>` : ''}
        </div>

        <h2>${funT('sort')}</h2>
        <p class="worksheet-instructions">${funT('sort_lead')}</p>
        <div class="fun-sort">${sortHtml}</div>

        ${words.length ? `<h2>${funT('match')}</h2><p class="worksheet-instructions">${funT('match_lead')}</p>${matchHtml}` : ''}

        ${blanks.length ? `<h2>${funT('blank')}</h2><p class="worksheet-instructions">${funT('blank_lead')}</p>${blankHtml}` : ''}

        ${readHtml ? `<h2>${funT('read')}</h2><p class="worksheet-instructions">${funT('read_lead')}</p>${readHtml}` : ''}

        <div class="fun-row">
          ${X.riddle ? `<div class="fun-box"><h2>🧩 ${funT('riddle')}</h2><p>${P(pxL(X.riddle.q, lang))}</p>
            <p class="fun-riddle-a"><span>${funT('riddle_answer')}</span> <span class="fun-upside">${L(X.riddle.a)}</span></p></div>` : ''}
          ${X.draw ? `<div class="fun-box fun-box--draw"><h2>🖍️ ${funT('draw')}</h2><p>${P(pxL(X.draw, lang))}</p><div class="fun-draw-area"></div></div>` : ''}
        </div>

        ${(X.challenge || []).length ? `
        <div class="fun-challenge">
          <h2>🏅 ${funT('challenge')}</h2>
          <p class="worksheet-instructions">${funT('challenge_lead')}</p>
          <ul>${X.challenge.map(c => `<li><span class="fun-star" aria-hidden="true">☆</span> <span aria-hidden="true">${c.icon || ''}</span> ${P(pxL(c, lang))}</li>`).join('')}</ul>
          <p class="fun-signed">${funT('signed')} ________</p>
        </div>` : ''}
      </div>
      <div class="worksheet-answer-key practice-ws-key" data-practice-key>${keyHtml}</div>
    </div>`;

  const keyEl = root.querySelector('[data-practice-key]');
  const toggle = root.querySelector('[data-print-key]');
  const syncKey = () => keyEl.classList.toggle('no-print', !toggle.checked);
  toggle.addEventListener('change', syncKey); syncKey();
  root.querySelector('[data-worksheet-print]').addEventListener('click', () => window.print());
  if (typeof trackEvent === 'function') trackEvent(id, 'fun_worksheet', { level: levelIdx });
}

function funWorksheetLinksHtml(id){
  return `
    <div class="practice-ws-links no-print">
      <h2>${funT('fun_links')}</h2>
      <p>${funT('fun_links_lead')}</p>
      <div class="hero-actions">
        ${[0, 1, 2].map(i => `<a class="btn btn-primary" href="worksheet.html?id=${encodeURIComponent(id)}&fun=${i}">⭐ ${t(`level${i + 1}_label`)}</a>`).join('')}
      </div>
    </div>`;
}

function initWorksheetPage(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const levelParam = params.get('level');
  const intro = document.querySelector('[data-worksheet-intro]');
  const grid = document.querySelector('[data-worksheet-grid]');
  const root = document.querySelector('[data-worksheet-root]');

  if (!id){
    if (root) root.innerHTML = '';
    renderWorksheetChooser();
    window.addEventListener('safetylib:langchange', renderWorksheetChooser);
    return;
  }

  if (intro) intro.hidden = true;
  if (grid) grid.hidden = true;

  const funParam = params.get('fun');
  if (funParam !== null && /^[0-2]$/.test(funParam) && getTopicMeta(id)){
    const levelIdx = Number(funParam);
    if (root) root.innerHTML = `<p>${t('practice_ws_loading')}</p>`;
    loadPracticeExtras(id)
      .then(() => {
        renderFunWorksheet(id, levelIdx);
        window.addEventListener('safetylib:langchange', () => renderFunWorksheet(id, levelIdx));
      })
      .catch(() => { if (root) root.innerHTML = `<p>${t('worksheet_not_found')}</p>`; });
    return;
  }

  if (levelParam !== null && /^[0-2]$/.test(levelParam) && getTopicMeta(id)){
    const levelIdx = Number(levelParam);
    if (root) root.innerHTML = `<p>${t('practice_ws_loading')}</p>`;
    ensureTopicContentLoaded(id)
      .then(() => {
        renderPracticeWorksheet(id, levelIdx);
        window.addEventListener('safetylib:langchange', () => renderPracticeWorksheet(id, levelIdx));
      })
      .catch(() => { if (root) root.innerHTML = `<p>${t('worksheet_not_found')}</p>`; });
    return;
  }

  const renderVideoSheet = () => {
    renderWorksheet(id);
    if (root && getTopicMeta(id)) root.insertAdjacentHTML('afterbegin', funWorksheetLinksHtml(id) + practiceWorksheetLinksHtml(id));
  };
  renderVideoSheet();
  window.addEventListener('safetylib:langchange', renderVideoSheet);
}

