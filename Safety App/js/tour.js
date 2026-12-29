/* ==========================================================================
   Safety Superheroes — Guided tour ("Help" / "Show me around")
   A superhero guide (Captain Caution) walks through the page one step at a
   time: the part being explained is lit up, everything else is dimmed, and
   the hero explains it in a speech bubble (read aloud for kids).
   Two versions: a short kid tour and a fuller grown-up guide.
   - Help button in every page header starts it.
   - Home shows a one-time welcome card offering it.
   - index.html?tour=kid | ?tour=adult starts it straight away.
   - The parents page gets a Quick start box and "jump to" links.
   Calm Mode / reduced motion: no movement, the light just appears.
   ========================================================================== */

const TOUR_SEEN_KEY = 'safetylib_tour_seen';
const TOUR_GUIDE = { id: 'stranger-safety', theme: 'blue', name: { en: 'Captain Caution', es: 'Capitán Cautela' } };

const TOUR_UI = {
  en: {
    help: 'Help', help_aria: 'Help: show me how this page works',
    grownups_aria: 'For grown-ups',
    choose: 'Hi! I’m Captain Caution. I can show you how this page works. Who is the tour for?',
    choose_kid: 'Me!', choose_kid_sub: 'Kid tour', choose_adult: 'A grown-up', choose_adult_sub: 'Parent or teacher guide',
    back: 'Back', next: 'Next', done: 'Done', close: 'End the tour',
    step: 'Step {n} of {total}', voice_on: 'Reading out loud: on', voice_off: 'Reading out loud: off',
    welcome: 'Hi! I’m Captain Caution. New here? I can show you how everything works, one step at a time.',
    welcome_kid: 'Show me around', welcome_adult: 'Grown-up guide', welcome_no: 'No thanks',
    qs_title: 'Quick start: 3 steps',
    qs_1: 'On Home, choose the learner’s age.',
    qs_2: 'Open the lesson Today’s plan suggests and do its parts in order, left to right.',
    qs_3: 'Do step 4, Real life, the same day. After that, Today’s plan on Home schedules short reviews and the next lesson.',
    qs_tour: 'Show me how the app works (1-minute tour)',
    jump: 'On this page:'
  },
  es: {
    help: 'Ayuda', help_aria: 'Ayuda: muéstrame cómo funciona esta página',
    grownups_aria: 'Para adultos',
    choose: '¡Hola! Soy el Capitán Cautela. Te puedo enseñar cómo funciona esta página. ¿Para quién es el recorrido?',
    choose_kid: '¡Para mí!', choose_kid_sub: 'Recorrido para niños', choose_adult: 'Un adulto', choose_adult_sub: 'Guía para padres o maestros',
    back: 'Atrás', next: 'Siguiente', done: 'Listo', close: 'Terminar el recorrido',
    step: 'Paso {n} de {total}', voice_on: 'Leer en voz alta: sí', voice_off: 'Leer en voz alta: no',
    welcome: '¡Hola! Soy el Capitán Cautela. ¿Es tu primera vez? Te puedo enseñar cómo funciona todo, paso a paso.',
    welcome_kid: 'Enséñame', welcome_adult: 'Guía para adultos', welcome_no: 'No, gracias',
    qs_title: 'Inicio rápido: 3 pasos',
    qs_1: 'En Inicio, elija la edad del estudiante.',
    qs_2: 'Abra la lección que sugiere el plan de hoy y haga sus partes en orden, de izquierda a derecha.',
    qs_3: 'Haga el paso 4, Vida real, el mismo día. Después, el plan de hoy en Inicio programa repasos cortos y la siguiente lección.',
    qs_tour: 'Muéstreme cómo funciona la app (recorrido de 1 minuto)',
    jump: 'En esta página:'
  }
};

/* Steps. sel = what to light up (first visible match); no sel = centered.
   kid / adult = what the hero says; a missing version skips the step. */
const TOUR_COMMON_END = [
  { sel: '[data-calmspace-btn]',
    kid: { en: 'Feeling like it’s too much? Tap this button any time to take a calm break.', es: '¿Sientes que es demasiado? Toca este botón cuando quieras para tomar un descanso tranquilo.' },
    adult: { en: 'The “I need a break” button is on every page. It opens a quiet breathing screen, then brings the learner back to the same spot.', es: 'El botón “Necesito un descanso” está en todas las páginas. Abre una pantalla tranquila para respirar y luego regresa al estudiante al mismo lugar.' } },
  { sel: '[data-tour-help]',
    kid: { en: 'Tap Help and I’ll show you again. You’ve got this, hero!', es: 'Toca Ayuda y te lo enseño otra vez. ¡Tú puedes, héroe!' },
    adult: { en: 'Open Help on any page for a tour of that page. Lesson pages explain the three parts and how the flashcards adapt.', es: 'Abra Ayuda en cualquier página para un recorrido de esa página. Las páginas de lección explican las tres partes y cómo se adaptan las tarjetas.' } }
];

const TOUR_STEPS = {
  home: [
    { kid: { en: 'I’ll show you how this app works. Tap Next to start.', es: 'Te voy a enseñar cómo funciona esta app. Toca Siguiente para empezar.' },
      adult: { en: 'I’ll walk you through how Safety Superheroes works and where the settings are. It takes about a minute. Use Back and Next, or the arrow keys.', es: 'Le mostraré cómo funciona Safety Superheroes y dónde están los ajustes. Toma un minuto. Use Atrás y Siguiente, o las flechas del teclado.' } },
    { sel: '[data-today-plan] .today-card',
      kid: { en: 'This is your plan for today. Do these, then you are all done!', es: 'Este es tu plan de hoy. ¡Haz esto y terminaste!' },
      adult: { en: 'Today’s plan picks what to do each day: one new lesson at a time in the recommended order, short reviews 1, 3, 7, 14 and 30 days after a lesson, and a real-life practice. About 10 to 15 minutes.', es: 'El plan de hoy elige qué hacer cada día: una lección nueva a la vez en el orden recomendado, repasos cortos 1, 3, 7, 14 y 30 días después, y una práctica en la vida real. Unos 10 a 15 minutos.' } },
    { sel: '.age-gate',
      kid: { en: 'First, tap who is learning today.', es: 'Primero, toca quién va a aprender hoy.' },
      adult: { en: 'Choose the learner’s age group. Home then shows the lessons that fit that age. You can change it any time.', es: 'Elija el grupo de edad del estudiante. Inicio mostrará las lecciones para esa edad. Puede cambiarlo cuando quiera.' } },
    { sel: '[data-topic-grid] .mission-board, [data-topic-grid]',
      kid: { en: 'These are your missions, in order. Start at the flag. Tap a hero to start a lesson.', es: 'Estas son tus misiones, en orden. Empieza en la bandera. Toca un héroe para empezar una lección.' },
      adult: { en: 'The mission board follows the recommended order: five steps, starting with the biggest risks and the skills other lessons build on. The flag shows what is next. Nothing is locked. Cards groups lessons by topic instead, and Heroes shows each lesson’s hero.', es: 'El tablero de misiones sigue el orden recomendado: cinco pasos, empezando por los riesgos más grandes y las habilidades en que se basan las demás lecciones. La bandera muestra lo que sigue. Nada está bloqueado. Tarjetas agrupa las lecciones por tema, y Héroes muestra el héroe de cada lección.' } },
    { sel: '.hq-own-path',
      adult: { en: 'Build my own practice path: open it to pick a goal, like going somewhere safely, and get a short set of lessons in a sensible order.', es: 'Crear mi propia ruta de práctica: ábrala para elegir una meta, como ir a algún lugar con seguridad, y reciba un grupo corto de lecciones en un orden lógico.' } },
    { sel: '[data-emotion-card]',
      kid: { en: 'Tap a face to show how you feel. Any feeling is okay.', es: 'Toca una carita para decir cómo te sientes. Todos los sentimientos están bien.' },
      adult: { en: 'The feelings check-in lets the learner say how they feel before starting. Close it with ✕ if it isn’t useful.', es: 'El registro de sentimientos permite al estudiante decir cómo se siente antes de empezar. Ciérrelo con ✕ si no le sirve.' } },
    { sel: '.site-nav',
      kid: { en: 'These buttons go to more fun things: Review, Stories, Words and Games. Home brings you back here.', es: 'Estos botones llevan a más cosas divertidas: Repaso, Cuentos, Palabras y Juegos. Inicio te trae de vuelta aquí.' },
      adult: { en: 'The menu: activities for learners first, then the pages for grown-ups (👪).', es: 'El menú: primero las actividades para el estudiante y después las páginas para adultos (👪).' } },
    { sel: '[data-profile-open]',
      kid: { en: 'Tap the star to make the app yours. Pick your name and picture.', es: 'Toca la estrella para hacer la app tuya. Elige tu nombre y tu dibujo.' },
      adult: { en: 'My Profile keeps the learner’s name and picture on this device only. It also has “Help me learn my way” options for learners who are deaf or blind, use AAC, or have motor or attention differences.', es: 'Mi perfil guarda el nombre y el dibujo del estudiante solo en este dispositivo. También tiene opciones de “Ayúdame a aprender a mi manera” para estudiantes sordos o ciegos, que usan CAA, o con diferencias motoras o de atención.' } },
    { sel: '.display-settings__btn',
      adult: { en: 'Display holds the sensory settings: Calm Mode (no music, less motion), text size, heading style, voice speed and voice, and Symbol Support (pictures next to words).', es: 'Pantalla tiene los ajustes sensoriales: Modo calma (sin música, menos movimiento), tamaño del texto, estilo de títulos, velocidad y tipo de voz, y Apoyo con símbolos (dibujos junto a las palabras).' } },
    { sel: '.music-btn',
      adult: { en: 'Background music stays off until you turn it on here. Calm Mode keeps it off.', es: 'La música de fondo está apagada hasta que la encienda aquí. El Modo calma la mantiene apagada.' } },
    { sel: '.lang-switch',
      adult: { en: 'Switch between English and Spanish any time. Lessons, voices and songs all switch.', es: 'Cambie entre inglés y español cuando quiera. Las lecciones, las voces y las canciones cambian también.' } },
    { sel: '[data-nav-grownups]',
      adult: { en: 'Parents & Educators has the teacher guide, printable worksheets, certificates, tips for different needs, and a progress view for this device.', es: 'Padres y Educadores tiene la guía para maestros, hojas imprimibles, certificados, consejos para diferentes necesidades y el progreso en este dispositivo.' } }
  ],
  topic: [
    { sel: '[data-topic-hero]',
      kid: { en: 'This is today’s lesson. Its hero will help you.', es: 'Esta es la lección de hoy. Su héroe te va a ayudar.' },
      adult: { en: 'Each lesson page shows its hero and the lesson goal. The ☆ star saves the lesson as a favorite.', es: 'Cada página de lección muestra su héroe y la meta de la lección. La estrella ☆ guarda la lección como favorita.' } },
    { sel: '.mode-tabs',
      adult: { en: 'Do the parts in order, left to right. The numbers show the order, and the last one, Real life, happens away from the screen. You can still open any part.', es: 'Haga las partes en orden, de izquierda a derecha. Los números muestran el orden, y la última, Vida real, pasa lejos de la pantalla. Puede abrir cualquier parte.' } },
    { sel: '#tab-video',
      kid: { en: 'Watch the video. It stops and asks you questions.', es: 'Mira el video. Se detiene y te hace preguntas.' },
      adult: { en: 'Video: it pauses at checkpoints to ask a question. A wrong answer gets a short, gentle explanation and another try. There is no failing.', es: 'Video: se detiene en puntos de control para hacer una pregunta. Una respuesta incorrecta recibe una explicación corta y amable, y otro intento. No se puede fallar.' } },
    { sel: '#tab-flashcards',
      kid: { en: 'Flashcards: practice saying the safe words. We say each one a few times. That’s how heroes learn!', es: 'Tarjetas: practica decir las palabras seguras. Decimos cada una varias veces. ¡Así aprenden los héroes!' },
      adult: { en: 'The flashcards repeat and adapt. Each phrase is practiced a few times in a row, help fades as the learner gets it (the hero climbs the ladder), and hard phrases come back sooner. A session stops after about 30 tries. Mark each try ⭐ alone, 🤝 with help, or 🔁 not yet, under Grown-up tools.', es: 'Las tarjetas repiten y se adaptan. Cada frase se practica varias veces seguidas, la ayuda disminuye cuando el estudiante lo logra (el héroe sube la escalera) y las frases difíciles regresan antes. Una sesión termina después de unos 30 intentos. Marque cada intento ⭐ solo, 🤝 con ayuda o 🔁 todavía no, en Herramientas para adultos.' } },
    { sel: '#tab-story',
      film: {
        kid: { en: 'Hero Movie: watch the story and help the hero choose.', es: 'Película de héroes: mira la historia y ayuda al héroe a elegir.' },
        adult: { en: 'Hero Movie: an interactive episode that pauses for the learner to choose. Right answers continue with the lesson song; wrong ones get a gentle rewind and a tip.', es: 'Película de héroes: un episodio interactivo que se detiene para que el estudiante elija. Las respuestas correctas siguen con la canción; las incorrectas reciben un repaso amable y un consejo.' } },
      kid: { en: 'Safety Scenario: read a story and pick what the hero should do.', es: 'Escenario de seguridad: lee un cuento y elige qué debe hacer el héroe.' },
      adult: { en: 'Safety Scenario: a short illustrated story with a decision point. Every choice gets a calm explanation.', es: 'Escenario de seguridad: un cuento corto ilustrado con una decisión. Cada opción recibe una explicación tranquila.' } },
    { sel: '#tab-reallife',
      kid: { en: 'Real life: do it for real with your grown-up!', es: 'Vida real: ¡hazlo de verdad con tu adulto!' },
      adult: { en: 'Real life: practice the lesson in the real place, then tap how it went. A lesson counts as mastered once the learner does it on their own in real life.', es: 'Vida real: practique la lección en el lugar real y luego toque cómo le fue. Una lección cuenta como dominada cuando el estudiante lo hace solo en la vida real.' } },
    { sel: 'main a[href^="worksheet.html"]',
      adult: { en: 'Print a worksheet with this lesson’s questions, for practice away from the screen.', es: 'Imprima una hoja con las preguntas de esta lección, para practicar lejos de la pantalla.' } }
  ],
  parents: [
    { kid: { en: 'This page is for grown-ups. Tap Home at the top to go back to your lessons.', es: 'Esta página es para adultos. Toca Inicio arriba para volver a tus lecciones.' },
      adult: { en: 'This page is for parents and teachers. Here’s what’s on it.', es: 'Esta página es para padres y maestros. Esto es lo que contiene.' } },
    { sel: '[data-quickstart]',
      adult: { en: 'Start here: three steps to get going with a learner.', es: 'Empiece aquí: tres pasos para comenzar con un estudiante.' } },
    { sel: '[data-jump]',
      adult: { en: 'Jump straight to any section of this page.', es: 'Vaya directo a cualquier sección de esta página.' } },
    { sel: '.hero-actions',
      adult: { en: 'The Teacher Guide has lesson plans. You can also print class certificates and worksheets.', es: 'La Guía para maestros tiene planes de lección. También puede imprimir certificados y hojas de trabajo.' } },
    { sel: '#every-learner',
      adult: { en: 'Making it work for every learner: what the app already does, plus real-life tips, for different disabilities.', es: 'Para cada estudiante: lo que la app ya hace, y consejos para la vida real, para diferentes discapacidades.' } }
  ],
  generic: [
    { kid: { en: 'Here are the buttons that are on every page.', es: 'Estos son los botones que están en todas las páginas.' },
      adult: { en: 'Here are the controls that are on every page.', es: 'Estos son los controles que están en todas las páginas.' } },
    { sel: '.site-nav',
      kid: { en: 'These buttons take you to other parts of the app. Home brings you back to your lessons.', es: 'Estos botones te llevan a otras partes de la app. Inicio te regresa a tus lecciones.' },
      adult: { en: 'The menu: activities for learners first, then the pages for grown-ups (👪).', es: 'El menú: primero las actividades para el estudiante y después las páginas para adultos (👪).' } },
    { sel: '.display-settings__btn',
      adult: { en: 'Display holds Calm Mode, text size, voice speed and Symbol Support.', es: 'Pantalla tiene el Modo calma, el tamaño del texto, la velocidad de la voz y el Apoyo con símbolos.' } }
  ]
};

function tourLang(){ return (typeof getLang === 'function' && getLang() === 'es') ? 'es' : 'en'; }
function tourT(key, vars){
  let s = (TOUR_UI[tourLang()] || TOUR_UI.en)[key] || TOUR_UI.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
function tourEsc(s){ return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function tourStore(key, val){ try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } }
function tourCalm(){
  return document.documentElement.getAttribute('data-calm-mode') === 'on'
    || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function tourGuideSvg(){
  const kids = typeof useKidHeroes === 'function' ? useKidHeroes() : false;
  if (!kids && typeof animalHeroSvg === 'function') return animalHeroSvg(TOUR_GUIDE.id, TOUR_GUIDE.theme, '', { backdrop: true });
  return typeof kidHeroSvg === 'function' ? kidHeroSvg(TOUR_GUIDE.id, TOUR_GUIDE.theme, '', { backdrop: true }) : '<span style="font-size:2.4rem">🦸</span>';
}
function tourVisible(el){
  if (!el || el.closest('[hidden]')) return false;
  const r = el.getBoundingClientRect();
  if (r.width < 4 || r.height < 4) return false;
  const cs = getComputedStyle(el);
  return cs.visibility !== 'hidden' && cs.display !== 'none';
}
function tourFind(sel){
  if (!sel) return null;
  for (const part of sel.split(',')){
    const el = Array.from(document.querySelectorAll(part.trim())).find(tourVisible);
    if (el) return el;
  }
  return null;
}

/* ---------- read aloud ----------
   Same warm recorded voice as the lessons (Kokoro, tools/voice/generate.py):
   each sentence is looked up in the safety-voice clips via js/voice-audio.js.
   Falls back to the device voice only if a recording is missing. */
let tourAudio = null, tourRun = 0;
function tourStopVoice(){
  tourRun++;
  if (tourAudio){ try { tourAudio.pause(); } catch (e) {} tourAudio.onended = tourAudio.onerror = null; }
  try { if (typeof stopSpeaking === 'function') stopSpeaking(); } catch (e) {}
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
}
function tourRate(){ return typeof getSpeechRateMultiplier === 'function' ? getSpeechRateMultiplier() : 1; }
function tourPlayClip(url){
  return new Promise(res => {
    tourAudio = tourAudio || new Audio();
    tourAudio.onended = () => res(true);
    tourAudio.onerror = () => res(false);
    tourAudio.src = url;
    tourAudio.preservesPitch = true;
    tourAudio.playbackRate = Math.max(0.5, Math.min(2, tourRate()));
    const p = tourAudio.play();
    if (p && p.catch) p.catch(() => res(false));
  });
}
async function tourSay(text){
  tourStopVoice();
  const run = tourRun, lang = tourLang();
  if (typeof speechSentences === 'function' && typeof loadVoiceManifest === 'function'){
    const sents = speechSentences(cleanForSpeech(text));
    try { await loadVoiceManifest(lang); } catch (e) {}
    if (run !== tourRun) return;
    const keys = typeof recordedKeys === 'function' ? recordedKeys(lang, sents) : null;
    if (keys){
      for (let i = 0; i < keys.length; i++){
        if (i + 1 < keys.length) fetchVoiceClip(lang, keys[i + 1]).catch(() => {});
        let url;
        try { url = await fetchVoiceClip(lang, keys[i]); } catch (e) { url = null; }
        if (run !== tourRun) return;
        if (!url){ tourTts(sents.slice(i).map(s => s.text).join(' ')); return; }
        const ok = await tourPlayClip(url);
        if (run !== tourRun || !ok) return;
        await new Promise(r => setTimeout(r, 120));
      }
      return;
    }
  }
  tourTts(text);
}
function tourTts(text){
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return;
  const lang = tourLang();
  const u = new SpeechSynthesisUtterance(typeof cleanForSpeech === 'function' ? cleanForSpeech(text) : text);
  u.lang = lang === 'es' ? 'es-US' : 'en-US';
  const voices = window.speechSynthesis.getVoices() || [];
  const v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith(lang) && /natural|google|aria|jenny|paulina|sabina/i.test(x.name))
    || voices.find(x => x.lang && x.lang.toLowerCase().startsWith(lang));
  if (v) u.voice = v;
  u.rate = 0.95 * tourRate();
  window.speechSynthesis.speak(u);
}

/* ---------- the tour ---------- */
const tourState = { open: false, mode: null, steps: [], i: 0, voice: false, lastFocus: null, el: null, raf: 0 };

function tourPageSteps(){
  const page = document.body.dataset.page;
  const base = TOUR_STEPS[page] || TOUR_STEPS.generic;
  return base.concat(TOUR_COMMON_END);
}

function tourBuild(){
  if (tourState.el) return tourState.el;
  const el = document.createElement('div');
  el.className = 'tour';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-labelledby', 'tour-name');
  el.setAttribute('aria-describedby', 'tour-text');
  el.innerHTML = `
    <div class="tour__block" data-tour-block></div>
    <div class="tour__spot" data-tour-spot hidden></div>
    <div class="tour__card" data-tour-card>
      <div class="tour__hero" aria-hidden="true">${tourGuideSvg()}</div>
      <div class="tour__bubble">
        <p class="tour__name" id="tour-name"></p>
        <p class="tour__text" id="tour-text" aria-live="polite"></p>
        <div class="tour__choose" data-tour-choose hidden></div>
        <div class="tour__foot" data-tour-foot>
          <div class="tour__dots" aria-hidden="true"></div>
          <div class="tour__btns">
            <button type="button" class="tour__voice" data-tour-voice aria-pressed="false"></button>
            <button type="button" class="btn btn-secondary tour__back" data-tour-back></button>
            <button type="button" class="btn btn-primary tour__next" data-tour-next></button>
          </div>
        </div>
      </div>
      <button type="button" class="tour__close" data-tour-close>✕</button>
    </div>`;
  document.body.appendChild(el);
  el.querySelector('[data-tour-next]').addEventListener('click', () => tourGo(tourState.i + 1));
  el.querySelector('[data-tour-back]').addEventListener('click', () => tourGo(tourState.i - 1));
  el.querySelector('[data-tour-close]').addEventListener('click', () => tourClose());
  el.querySelector('[data-tour-voice]').addEventListener('click', () => {
    tourState.voice = !tourState.voice;
    if (tourState.voice) tourSay(el.querySelector('.tour__text').textContent); else tourStopVoice();
    tourVoiceBtn();
  });
  el.querySelector('[data-tour-block]').addEventListener('click', e => e.preventDefault());
  el.addEventListener('keydown', e => {
    if (e.key === 'Escape'){ e.preventDefault(); tourClose(); }
    else if (e.key === 'ArrowRight' && tourState.mode){ e.preventDefault(); tourGo(tourState.i + 1); }
    else if (e.key === 'ArrowLeft' && tourState.mode){ e.preventDefault(); tourGo(tourState.i - 1); }
    else if (e.key === 'Tab'){
      const f = Array.from(el.querySelectorAll('button')).filter(b => !b.hidden && !b.closest('[hidden]') && b.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', tourSchedulePlace);
  window.addEventListener('scroll', tourSchedulePlace, { passive: true });
  tourState.el = el;
  return el;
}

function tourVoiceBtn(){
  const b = tourState.el && tourState.el.querySelector('[data-tour-voice]');
  if (!b) return;
  b.textContent = tourState.voice ? '🔊' : '🔈';
  b.setAttribute('aria-pressed', String(tourState.voice));
  b.setAttribute('aria-label', tourT(tourState.voice ? 'voice_on' : 'voice_off'));
  b.title = tourT(tourState.voice ? 'voice_on' : 'voice_off');
}

function tourStart(mode){
  tourBuild();
  if (tourState.open && mode === undefined) return;
  tourState.lastFocus = tourState.open ? tourState.lastFocus : document.activeElement;
  tourState.open = true;
  document.documentElement.classList.add('is-touring');
  tourState.el.hidden = false;
  tourState.el.classList.toggle('is-calm', tourCalm());
  if (mode === 'kid' || mode === 'adult') tourBegin(mode);
  else tourChooser();
}

function tourChooser(){
  const el = tourState.el;
  tourState.mode = null; tourState.steps = []; tourState.i = 0;
  tourState.voice = true;
  el.classList.remove('is-adult');
  el.querySelector('#tour-name').textContent = TOUR_GUIDE.name[tourLang()];
  el.querySelector('.tour__text').textContent = tourT('choose');
  el.querySelector('[data-tour-foot]').hidden = true;
  const ch = el.querySelector('[data-tour-choose]');
  ch.hidden = false;
  ch.innerHTML = `
    <button type="button" class="tour__pick" data-tour-pick="kid"><span class="tour__pick-ico" aria-hidden="true">🧒</span><strong>${tourEsc(tourT('choose_kid'))}</strong><small>${tourEsc(tourT('choose_kid_sub'))}</small></button>
    <button type="button" class="tour__pick" data-tour-pick="adult"><span class="tour__pick-ico" aria-hidden="true">🧑‍🏫</span><strong>${tourEsc(tourT('choose_adult'))}</strong><small>${tourEsc(tourT('choose_adult_sub'))}</small></button>`;
  ch.querySelectorAll('[data-tour-pick]').forEach(b => b.addEventListener('click', () => tourBegin(b.dataset.tourPick)));
  el.querySelector('[data-tour-close]').setAttribute('aria-label', tourT('close'));
  tourSpot(null);
  tourPlace();
  tourSay(tourT('choose'));
  ch.querySelector('button').focus();
}

function tourBegin(mode){
  const el = tourState.el;
  tourState.mode = mode;
  tourState.voice = mode === 'kid';
  el.classList.toggle('is-adult', mode === 'adult');
  el.querySelector('[data-tour-choose]').hidden = true;
  el.querySelector('[data-tour-foot]').hidden = false;
  // Only keep steps that have words for this audience and something to show.
  tourState.steps = tourPageSteps().filter(s => s[mode] && (!s.sel || tourFind(s.sel)));
  tourGo(0);
}

// A lesson with a Hero Movie uses the step's film wording for the movie tab.
function tourStepText(step){
  const tab = document.getElementById('tab-story');
  const film = step.film && tab && tab.textContent.indexOf('🎬') !== -1;
  return (film ? step.film : step)[tourState.mode];
}

function tourGo(i){
  const steps = tourState.steps;
  if (i < 0) return;
  if (i >= steps.length){ tourClose(true); return; }
  tourState.i = i;
  const step = steps[i], lang = tourLang(), el = tourState.el;
  const src = tourStepText(step);
  const text = src[lang] || src.en;
  el.querySelector('#tour-name').textContent = TOUR_GUIDE.name[lang] + ' · ' + tourT('step', { n: i + 1, total: steps.length });
  el.querySelector('.tour__text').textContent = text;
  el.querySelector('.tour__dots').innerHTML = steps.map((_, k) => `<span class="${k === i ? 'is-on' : k < i ? 'is-done' : ''}"></span>`).join('');
  const back = el.querySelector('[data-tour-back]'), next = el.querySelector('[data-tour-next]');
  back.textContent = '◀ ' + tourT('back');
  back.disabled = i === 0;
  next.textContent = i === steps.length - 1 ? tourT('done') + ' ✓' : tourT('next') + ' ▶';
  el.querySelector('[data-tour-close]').setAttribute('aria-label', tourT('close'));
  tourVoiceBtn();
  const target = tourFind(step.sel);
  tourState.target = target;
  if (target) tourScrollTo(target);
  tourPlace();
  if (tourState.voice) tourSay(text); else tourStopVoice();
  next.focus({ preventScroll: true });
}

function tourScrollTo(target){
  const hdr = target.closest('.site-header');
  if (getComputedStyle(target).position === 'fixed' || (hdr && getComputedStyle(hdr).position === 'sticky')) return;
  const r = target.getBoundingClientRect();
  const header = document.querySelector('.site-header');
  const hb = header && getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().bottom : 0;
  const card = tourState.el.querySelector('[data-tour-card]').getBoundingClientRect();
  const room = innerHeight - hb - card.height - 32;
  if (r.top >= hb + 8 && r.bottom <= hb + 8 + room) return; // already in clear view
  const top = window.scrollY + r.top - hb - 16;
  window.scrollTo({ top: Math.max(0, top), behavior: tourCalm() ? 'auto' : 'smooth' });
}

function tourSpot(rect){
  const spot = tourState.el.querySelector('[data-tour-spot]');
  const block = tourState.el.querySelector('[data-tour-block]');
  if (!rect){ spot.hidden = true; block.classList.add('is-dim'); return; }
  block.classList.remove('is-dim');
  spot.hidden = false;
  const pad = 8;
  const top = Math.max(4, rect.top - pad), left = Math.max(4, rect.left - pad);
  const bottom = Math.min(innerHeight - 4, rect.bottom + pad), right = Math.min(innerWidth - 4, rect.right + pad);
  Object.assign(spot.style, { top: top + 'px', left: left + 'px', width: Math.max(0, right - left) + 'px', height: Math.max(0, bottom - top) + 'px' });
}

function tourSchedulePlace(){
  if (!tourState.open) return;
  cancelAnimationFrame(tourState.raf);
  tourState.raf = requestAnimationFrame(tourPlace);
}

function tourPlace(){
  if (!tourState.open) return;
  const el = tourState.el, card = el.querySelector('[data-tour-card]');
  const t = tourState.mode ? tourState.target : null;
  if (!t || !t.isConnected){ tourSpot(null); card.dataset.pos = 'center'; return; }
  const r = t.getBoundingClientRect();
  tourSpot(r);
  // Card sits at the bottom of the screen (always the same place), unless
  // that would cover the part being explained -- then it moves to the top.
  card.dataset.pos = 'bottom';
  const c = card.getBoundingClientRect();
  const overlap = !(r.bottom < c.top - 4 || r.top > c.bottom + 4 || r.right < c.left || r.left > c.right);
  const visibleH = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
  if (overlap && (r.top + Math.min(visibleH, 160) > c.top)) card.dataset.pos = 'top';
}

function tourClose(finished){
  if (!tourState.open) return;
  tourState.open = false;
  tourStopVoice();
  document.documentElement.classList.remove('is-touring');
  tourState.el.hidden = true;
  tourStore(TOUR_SEEN_KEY, finished ? 'done' : 'closed');
  const w = document.querySelector('[data-tour-welcome]');
  if (w) w.remove();
  const f = tourState.lastFocus;
  if (f && f.focus && f.isConnected) f.focus({ preventScroll: true });
}

/* ---------- Help button, welcome card, parents page extras ---------- */
function tourHelpButton(){
  const bar = document.querySelector('.site-header__bar');
  if (!bar || bar.querySelector('[data-tour-help]')) return;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'help-btn';
  b.setAttribute('data-tour-help', '');
  b.addEventListener('click', () => tourStart());
  const lang = bar.querySelector('.lang-switch');
  bar.insertBefore(b, lang || null);
}

function tourWelcome(){
  if (document.body.dataset.page !== 'home' || tourStore(TOUR_SEEN_KEY)) return;
  const hero = document.querySelector('main .hero');
  if (!hero || document.querySelector('[data-tour-welcome]')) return;
  const card = document.createElement('section');
  card.className = 'tour-welcome';
  card.setAttribute('data-tour-welcome', '');
  hero.parentNode.insertBefore(card, hero.nextSibling);
  card.addEventListener('click', e => {
    const b = e.target.closest('[data-welcome]');
    if (!b) return;
    if (b.dataset.welcome === 'no'){ tourStore(TOUR_SEEN_KEY, 'no'); card.remove(); return; }
    tourStart(b.dataset.welcome);
  });
}

function tourParents(){
  if (document.body.dataset.page !== 'parents') return;
  const hero = document.querySelector('main .hero');
  if (!hero) return;
  if (!document.querySelector('[data-quickstart]')){
    const qs = document.createElement('section');
    qs.className = 'section quickstart';
    qs.setAttribute('data-quickstart', '');
    qs.id = 'quick-start';
    hero.parentNode.insertBefore(qs, hero.nextSibling);
    const jump = document.createElement('nav');
    jump.className = 'jump-links';
    jump.setAttribute('data-jump', '');
    qs.parentNode.insertBefore(jump, qs.nextSibling);
  }
}

function tourRenderText(){
  const lang = tourLang();
  const help = document.querySelector('[data-tour-help]');
  if (help){
    help.innerHTML = `<span aria-hidden="true">❓</span> <span class="help-btn__label">${tourEsc(tourT('help'))}</span>`;
    help.setAttribute('aria-label', tourT('help_aria'));
  }
  document.querySelectorAll('[data-nav-grownups]').forEach(g => { g.setAttribute('role', 'group'); g.setAttribute('aria-label', tourT('grownups_aria')); });
  const w = document.querySelector('[data-tour-welcome]');
  if (w){
    w.innerHTML = `
      <div class="tour-welcome__hero" aria-hidden="true">${tourGuideSvg()}</div>
      <div class="tour-welcome__bubble">
        <p class="tour-welcome__name">${tourEsc(TOUR_GUIDE.name[lang])}</p>
        <p class="tour-welcome__text">${tourEsc(tourT('welcome'))}</p>
        <div class="tour-welcome__btns">
          <button type="button" class="btn btn-primary" data-welcome="kid">🧒 ${tourEsc(tourT('welcome_kid'))}</button>
          <button type="button" class="btn btn-secondary" data-welcome="adult">🧑‍🏫 ${tourEsc(tourT('welcome_adult'))}</button>
          <button type="button" class="btn btn-ghost" data-welcome="no">${tourEsc(tourT('welcome_no'))}</button>
        </div>
      </div>`;
  }
  const qs = document.querySelector('[data-quickstart]');
  if (qs){
    qs.innerHTML = `
      <h2>${tourEsc(tourT('qs_title'))}</h2>
      <ol class="quickstart__steps">
        <li><span class="quickstart__n" aria-hidden="true">1</span><span>${tourEsc(tourT('qs_1'))}</span></li>
        <li><span class="quickstart__n" aria-hidden="true">2</span><span>${tourEsc(tourT('qs_2'))}</span></li>
        <li><span class="quickstart__n" aria-hidden="true">3</span><span>${tourEsc(tourT('qs_3'))}</span></li>
      </ol>
      <p><a class="btn btn-primary" href="index.html?tour=adult">▶ ${tourEsc(tourT('qs_tour'))}</a></p>`;
  }
  const jump = document.querySelector('[data-jump]');
  if (jump){
    jump.setAttribute('aria-label', tourT('jump'));
    const secs = Array.from(document.querySelectorAll('main section.section[id]')).filter(s => s.id !== 'quick-start');
    jump.innerHTML = `<span class="jump-links__label">${tourEsc(tourT('jump'))}</span>`
      + secs.map(s => { const h = s.querySelector('h2'); return h ? `<a href="#${s.id}">${tourEsc(h.textContent)}</a>` : ''; }).join('');
  }
  if (tourState.open){
    if (tourState.mode) tourGo(tourState.i); else tourChooser();
  }
}

function initTour(){
  tourHelpButton();
  tourWelcome();
  tourParents();
  // Let the page's own text (data-i18n) settle first so jump links read it.
  setTimeout(tourRenderText, 0);
  window.addEventListener('safetylib:langchange', () => setTimeout(tourRenderText, 0));
  const m = /[?&]tour=(kid|adult|1)\b/.exec(location.search);
  if (m) setTimeout(() => tourStart(m[1] === '1' ? undefined : m[1]), 700);
}
