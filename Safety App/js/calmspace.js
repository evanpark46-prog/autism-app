/* ==========================================================================
   Safety Superheroes — Break space ("I need a break")
   An always-reachable button that opens a quiet break room and returns the
   learner to exactly where they were. The learner picks what their body
   needs; a hero shows every move, one step at a time, with a big visual
   countdown (no clocks to read) and the same recorded voice as the lessons
   ("Read to me", off by default, remembered).

     🌬 Breathe        balloon breathing, paced by a growing circle
     🙆 Stretch        reach up, lean like a tree, big star, self-hug
     💃 Wiggle         shake hands, march, hero jumps, freeze
     💪 Squeeze        palm press, lemon squeeze, turtle shoulders (squeeze
                       then let go: heavy-work / muscle relaxation)
     👀 Look & notice  5-4-3-2-1 grounding, tap a dot for each thing found
     🌙 Quiet rest     a slow starry sky with a 1-3 minute visual timer

   After an activity: "How does your body feel now?" Ready / a bit more /
   still upset (shows an "I need help" card to hand or show a grown-up).
   No score, nothing to get right. Calm Mode and reduced motion: the hero
   still changes pose (instantly, no gliding) and nothing drifts or bounces.
   Escape or "Back to where I was" closes it from anywhere; focus returns.
   Text lives in BREAK_UI / BREAK_ACTS (tools/build-voice-list.js records it).
   ========================================================================== */

const BREAK_UI = {
  en: {
    btn: 'I need a break', title: 'Break time', pick: 'What does your body need?',
    back_to_app: 'Back to where I was', menu: 'Pick a different break', next: 'Next', prev: 'Back',
    pause: 'Pause', play: 'Keep going', voice_on: 'Read to me: on', voice_off: 'Read to me: off',
    step: 'Step {n} of {total}', count_label: '{n} seconds left',
    feel_q: 'How does your body feel now?', feel_ready: 'Ready to go back', feel_more: 'I want more break',
    feel_upset: 'I still feel upset', upset_title: 'It is okay to still feel upset.',
    upset_text: 'Show this card to a grown-up. They can help you.', help_card: 'I need help, please.',
    rest_pick: 'How long do you want to rest?', rest_min: '{n} min', rest_text: 'Rest. Watch the stars. Breathe slowly.',
    rest_done: 'Rest time is over. Take your time.', water: 'Tip: a drink of water can help too.',
    notice_tap: 'Tap a dot each time you find one.', breathe_in: 'Breathe in…', breathe_out: 'Breathe out…',
    breathe_static: 'Breathe in slowly. Then breathe out slowly.', done: 'All done! Great job taking care of your body.',
  },
  es: {
    btn: 'Necesito un descanso', title: 'Hora del descanso', pick: '¿Qué necesita tu cuerpo?',
    back_to_app: 'Volver a donde estaba', menu: 'Elegir otro descanso', next: 'Siguiente', prev: 'Atrás',
    pause: 'Pausa', play: 'Seguir', voice_on: 'Leer en voz alta: sí', voice_off: 'Leer en voz alta: no',
    step: 'Paso {n} de {total}', count_label: 'Quedan {n} segundos',
    feel_q: '¿Cómo se siente tu cuerpo ahora?', feel_ready: 'Listo para volver', feel_more: 'Quiero más descanso',
    feel_upset: 'Todavía me siento mal', upset_title: 'Está bien sentirse mal todavía.',
    upset_text: 'Muéstrale esta tarjeta a un adulto. Te puede ayudar.', help_card: 'Necesito ayuda, por favor.',
    rest_pick: '¿Cuánto tiempo quieres descansar?', rest_min: '{n} min', rest_text: 'Descansa. Mira las estrellas. Respira despacio.',
    rest_done: 'Se acabó el descanso. Tómate tu tiempo.', water: 'Consejo: tomar agua también puede ayudar.',
    notice_tap: 'Toca un punto cada vez que encuentres uno.', breathe_in: 'Inhala…', breathe_out: 'Exhala…',
    breathe_static: 'Inhala despacio. Luego exhala despacio.', done: '¡Listo! Muy bien, cuidaste tu cuerpo.',
  },
};

/* Poses for the break hero. Angles in degrees, 0 = hanging straight down;
   positive moves a limb OUT to its own side (the code mirrors the right
   side). [upper, lower]: lower is relative to upper. lean tilts the upper
   body (+ = toward the viewer's right). y lifts/drops the whole hero so the
   feet stay on the floor. shrug raises both shoulders, lift raises one foot. */
const BREAK_POSES = {
  stand:   { la: [8, 0], ra: [8, 0], ll: [0, 0], rl: [0, 0] },
  relax:   { la: [4, 0], ra: [4, 0], ll: [0, 0], rl: [0, 0], head: 4 },
  up:      { la: [152, 0], ra: [152, 0], ll: [0, 0], rl: [0, 0], y: -6 },
  treeL:   { la: [150, 0], ra: [165, 0], ll: [0, 0], rl: [0, 0], lean: -16 },
  treeR:   { la: [165, 0], ra: [150, 0], ll: [0, 0], rl: [0, 0], lean: 16 },
  star:    { la: [118, 0], ra: [118, 0], ll: [24, 0], rl: [24, 0], y: 3 },
  hug:     { la: [28, -118], ra: [28, -118], ll: [0, 0], rl: [0, 0] },
  shakeA:  { la: [35, -55], ra: [35, -55], ll: [0, 0], rl: [0, 0] },
  shakeB:  { la: [40, -30], ra: [40, -30], ll: [0, 0], rl: [0, 0] },
  marchL:  { la: [18, -20], ra: [-6, 0], ll: [0, 0], rl: [0, 0], liftL: 1 },
  marchR:  { la: [-6, 0], ra: [18, -20], ll: [0, 0], rl: [0, 0], liftR: 1 },
  jackOut: { la: [150, 0], ra: [150, 0], ll: [22, 0], rl: [22, 0], y: -10 },
  jackIn:  { la: [10, 0], ra: [10, 0], ll: [0, 0], rl: [0, 0] },
  press:   { la: [42, -104], ra: [42, -104], ll: [0, 0], rl: [0, 0], squeeze: 1 },
  fists:   { la: [24, -48], ra: [24, -48], ll: [0, 0], rl: [0, 0], squeeze: 1 },
  turtle:  { la: [10, 0], ra: [10, 0], ll: [0, 0], rl: [0, 0], shrug: 1, head: 7 },
  breathe: { la: [26, -70], ra: [26, -70], ll: [0, 0], rl: [0, 0] },
  look:    { la: [8, 0], ra: [80, -120], ll: [0, 0], rl: [0, 0] },
};

/* Each step: text {en, es}, the pose(s) (two poses take turns every `beat`
   ms), and how many seconds the countdown runs. */
const BREAK_ACTS = {
  breathe: { icon: '🌬️', color: '#16a3b0', title: { en: 'Breathe', es: 'Respirar' },
    desc: { en: 'Slow balloon breaths', es: 'Respiraciones de globo' }, kind: 'breathe', cycles: 5,
    intro: { en: 'Pretend your belly is a balloon. Breathe in to fill it up. Breathe out to let it go.', es: 'Imagina que tu barriga es un globo. Inhala para inflarlo. Exhala para soltarlo.' } },
  stretch: { icon: '🙆', color: '#2b8a3e', title: { en: 'Stretch', es: 'Estirarse' },
    desc: { en: 'Reach, lean and hug', es: 'Estirar, inclinar y abrazar' }, kind: 'moves', steps: [
      { pose: 'up', secs: 6, text: { en: 'Reach up high to the sky. Stretch your fingers.', es: 'Estira los brazos hacia el cielo. Abre los dedos.' } },
      { pose: 'treeL', secs: 5, text: { en: 'Lean to one side like a tree in the wind.', es: 'Inclínate hacia un lado como un árbol con viento.' } },
      { pose: 'treeR', secs: 5, text: { en: 'Now lean to the other side.', es: 'Ahora inclínate hacia el otro lado.' } },
      { pose: 'star', secs: 5, text: { en: 'Make a big star. Arms out, feet apart.', es: 'Haz una estrella grande. Brazos abiertos, pies separados.' } },
      { pose: 'hug', secs: 6, text: { en: 'Give yourself a big hug. Squeeze gently.', es: 'Date un abrazo grande. Aprieta suavecito.' } },
      { pose: 'relax', secs: 4, text: { en: 'Let your arms hang down. Nice and loose.', es: 'Deja caer los brazos. Suaves y flojitos.' } },
    ] },
  wiggle: { icon: '💃', color: '#e8590c', title: { en: 'Wiggle', es: 'Moverse' },
    desc: { en: 'Shake, march and jump', es: 'Sacudir, marchar y saltar' }, kind: 'moves', steps: [
      { pose: ['shakeA', 'shakeB'], beat: 260, secs: 6, text: { en: 'Shake your hands. Shake, shake, shake!', es: 'Sacude las manos. ¡Sacude, sacude, sacude!' } },
      { pose: ['marchL', 'marchR'], beat: 600, secs: 8, text: { en: 'March in place like a hero on patrol.', es: 'Marcha en tu lugar como un héroe de patrulla.' } },
      { pose: ['jackOut', 'jackIn'], beat: 700, secs: 8, text: { en: 'Do hero jumps. Arms up, feet out. Then back in.', es: 'Haz saltos de héroe. Brazos arriba, pies afuera. Luego juntos.' } },
      { pose: 'stand', secs: 5, text: { en: 'Freeze like a statue. Very still.', es: 'Congélate como una estatua. Muy quieto.' } },
      { pose: 'breathe', secs: 5, text: { en: 'Feel your heart. Take one slow breath.', es: 'Siente tu corazón. Respira una vez despacio.' } },
    ] },
  squeeze: { icon: '💪', color: '#7048e8', title: { en: 'Squeeze', es: 'Apretar' },
    desc: { en: 'Squeeze tight, then let go', es: 'Apretar fuerte y soltar' }, kind: 'moves', steps: [
      { pose: 'press', secs: 5, text: { en: 'Press your hands together. Push hard!', es: 'Junta las manos. ¡Empuja fuerte!' } },
      { pose: 'relax', secs: 4, text: { en: 'Let go. Feel your arms relax.', es: 'Suelta. Siente tus brazos relajarse.' } },
      { pose: 'fists', secs: 5, text: { en: 'Pretend you have a lemon in each hand. Squeeze them tight!', es: 'Imagina que tienes un limón en cada mano. ¡Apriétalos fuerte!' } },
      { pose: 'relax', secs: 4, text: { en: 'Drop the lemons. Wiggle your fingers.', es: 'Suelta los limones. Mueve los dedos.' } },
      { pose: 'turtle', secs: 5, text: { en: 'Be a turtle. Pull your shoulders up to your ears.', es: 'Sé una tortuga. Sube los hombros hasta las orejas.' } },
      { pose: 'relax', secs: 4, text: { en: 'Now let your shoulders drop down. Ahh.', es: 'Ahora baja los hombros. Ahh.' } },
    ] },
  notice: { icon: '👀', color: '#1c7ed6', title: { en: 'Look & notice', es: 'Mirar y notar' },
    desc: { en: 'Find things around you', es: 'Encuentra cosas a tu alrededor' }, kind: 'notice', steps: [
      { n: 5, sym: '👁️', text: { en: 'Find 5 things you can see.', es: 'Encuentra 5 cosas que puedes ver.' } },
      { n: 4, sym: '✋', text: { en: 'Find 4 things you can touch.', es: 'Encuentra 4 cosas que puedes tocar.' } },
      { n: 3, sym: '👂', text: { en: 'Listen for 3 things you can hear.', es: 'Escucha 3 cosas que puedes oír.' } },
      { n: 2, sym: '👃', text: { en: 'Find 2 things you can smell.', es: 'Encuentra 2 cosas que puedes oler.' } },
      { n: 1, sym: '⭐', text: { en: 'Think of 1 thing you like about you.', es: 'Piensa en 1 cosa que te gusta de ti.' } },
    ] },
  rest: { icon: '🌙', color: '#364fc7', title: { en: 'Quiet rest', es: 'Descanso tranquilo' },
    desc: { en: 'Watch the stars, rest', es: 'Mira las estrellas, descansa' }, kind: 'rest' },
};

/* ---------- the hero figure ---------- */
// Joint positions in the SVG (viewBox 0 0 200 270).
const BH_J = { ls: [80, 112], rs: [120, 112], le: [80, 146], re: [120, 146], lh: [91, 176], rh: [109, 176], lk: [91, 211], rk: [109, 211], hip: [100, 176] };

function breakHeroSvg(){
  const skin = '#f2c199', suit = '#5b4fb0', suitDark = '#3f3590', cape = '#e8590c', mask = '#2f2a63', boot = '#2f2a63';
  const arm = (s) => {
    const sh = BH_J[s + 's'], el = BH_J[s + 'e'];
    return `<g class="bh-arm bh-${s}a" style="transform-origin:${sh[0]}px ${sh[1]}px">
      <rect x="${sh[0] - 7.5}" y="${sh[1] - 4}" width="15" height="${el[1] - sh[1] + 8}" rx="7.5" fill="${suit}"/>
      <g class="bh-fore bh-${s}f" style="transform-origin:${el[0]}px ${el[1]}px">
        <rect x="${el[0] - 7}" y="${el[1] - 3}" width="14" height="31" rx="7" fill="${suit}"/>
        <rect x="${el[0] - 7.5}" y="${el[1] + 18}" width="15" height="9" rx="4" fill="#ffd43b"/>
        <circle class="bh-hand" cx="${el[0]}" cy="${el[1] + 32}" r="8" fill="${skin}" style="transform-origin:${el[0]}px ${el[1] + 32}px"/>
      </g></g>`;
  };
  const leg = (s) => {
    const h = BH_J[s + 'h'], k = BH_J[s + 'k'];
    return `<g class="bh-leg bh-${s}l" style="transform-origin:${h[0]}px ${h[1]}px">
      <rect x="${h[0] - 9}" y="${h[1] - 4}" width="18" height="${k[1] - h[1] + 8}" rx="9" fill="${suitDark}"/>
      <g class="bh-shin bh-${s}s" style="transform-origin:${k[0]}px ${k[1]}px">
        <rect x="${k[0] - 8.5}" y="${k[1] - 3}" width="17" height="34" rx="8" fill="${boot}"/>
        <ellipse cx="${k[0] + (s === 'l' ? -5 : 5)}" cy="${k[1] + 32}" rx="13" ry="7" fill="${boot}"/>
      </g></g>`;
  };
  return `<svg class="bh" viewBox="0 0 200 270" focusable="false" aria-hidden="true">
    <ellipse class="bh-shadow" cx="100" cy="252" rx="46" ry="8" fill="rgba(20,30,60,.12)"/>
    <g class="bh-all">
      ${leg('l')}${leg('r')}
      <g class="bh-upper" style="transform-origin:${BH_J.hip[0]}px ${BH_J.hip[1]}px">
        <path class="bh-cape" d="M82 108 C62 140 58 182 66 208 C88 200 112 200 134 208 C142 182 138 140 118 108 Z" fill="${cape}"/>
        <rect x="78" y="104" width="44" height="78" rx="20" fill="${suit}"/>
        <rect x="80" y="166" width="40" height="10" rx="5" fill="#ffd43b"/>
        <path d="M100 124l5 10.5 11.5 1.2-8.6 7.8 2.5 11.3-10.4-6.1-10.4 6.1 2.5-11.3-8.6-7.8 11.5-1.2Z" fill="#ffd43b"/>
        <g class="bh-shoulders">${arm('l')}${arm('r')}</g>
        <g class="bh-head">
          <rect x="93" y="92" width="14" height="16" rx="6" fill="${skin}"/>
          <circle cx="100" cy="72" r="31" fill="${skin}"/>
          <path d="M69 70c0-22 14-34 31-34s31 12 31 34c-6-9-14-15-22-16-8 6-25 7-40 16Z" fill="#6b3f1f"/>
          <path d="M72 70c6-6 50-6 56 0 1 9-4 13-9 13-6-4-32-4-38 0-5 0-10-4-9-13Z" fill="${mask}"/>
          <ellipse class="bh-eye" cx="88" cy="73" rx="5" ry="5.5" fill="#fff"/><ellipse class="bh-eye" cx="112" cy="73" rx="5" ry="5.5" fill="#fff"/>
          <circle cx="89" cy="74" r="2.8" fill="#1c1740"/><circle cx="113" cy="74" r="2.8" fill="#1c1740"/>
          <circle cx="82" cy="88" r="4.5" fill="#ff8fa3" opacity=".5"/><circle cx="118" cy="88" r="4.5" fill="#ff8fa3" opacity=".5"/>
          <path d="M91 89c5 5 13 5 18 0" stroke="#a8734a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    </g></svg>`;
}

function breakApplyPose(svg, name){
  const p = BREAK_POSES[name] || BREAK_POSES.stand;
  const q = (sel) => svg.querySelector(sel);
  const rot = (sel, deg) => { const el = q(sel); if (el) el.style.transform = `rotate(${deg}deg)`; };
  rot('.bh-la', p.la[0]); rot('.bh-lf', p.la[1]);
  rot('.bh-ra', -p.ra[0]); rot('.bh-rf', -p.ra[1]);
  rot('.bh-ll', p.ll[0]); rot('.bh-ls', p.ll[1]);
  rot('.bh-rl', -p.rl[0]); rot('.bh-rs', -p.rl[1]);
  q('.bh-upper').style.transform = `rotate(${p.lean || 0}deg)`;
  q('.bh-all').style.transform = `translateY(${p.y || 0}px)`;
  q('.bh-shoulders').style.transform = `translateY(${p.shrug ? -9 : 0}px)`;
  q('.bh-head').style.transform = `translateY(${p.head || 0}px)`;
  q('.bh-ll').style.transform += p.liftL ? ' translateY(-16px)' : '';
  q('.bh-rl').style.transform += p.liftR ? ' translateY(-16px)' : '';
  svg.querySelectorAll('.bh-hand').forEach(h => { h.style.transform = p.squeeze ? 'scale(.82)' : 'scale(1)'; });
}

/* ---------- the break room ---------- */
function breakLang(){ return (typeof getLang === 'function' && getLang() === 'es') ? 'es' : 'en'; }
function breakT(key, vars){
  let s = (BREAK_UI[breakLang()] || BREAK_UI.en)[key] || BREAK_UI.en[key] || key;
  if (vars) for (const k of Object.keys(vars)) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
function breakTx(o){ return o ? (o[breakLang()] || o.en) : ''; }
function breakEsc(s){ return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function breakStill(){
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.getAttribute('data-calm-mode') === 'on';
}
function breakVoiceOn(){ try { return localStorage.getItem('safetylib_break_voice') === 'on'; } catch (e) { return false; } }
function breakSay(text){ if (breakVoiceOn() && typeof tourSay === 'function') tourSay(text); }
// Break use, kept on this device only (shown to grown-ups in the progress report).
function breakLog(what){
  try {
    const d = JSON.parse(localStorage.getItem('safetylib_breaks_v1') || '{}');
    d[what] = (d[what] || 0) + 1; if (what !== 'upset') d.total = (d.total || 0) + 1; d.last = new Date().toISOString();
    localStorage.setItem('safetylib_breaks_v1', JSON.stringify(d));
  } catch (e) {}
}
function breakHush(){ if (typeof tourStopVoice === 'function') tourStopVoice(); }

function initCalmSpace(){
  if (document.querySelector('[data-calmspace-btn]')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'calmspace-btn';
  btn.setAttribute('data-calmspace-btn', '');
  btn.setAttribute('aria-haspopup', 'dialog');
  document.body.appendChild(btn);

  const overlay = document.createElement('div');
  overlay.className = 'calmspace-overlay';
  overlay.setAttribute('data-calmspace-overlay', '');
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'break-title');
  document.body.appendChild(overlay);

  const S = { act: null, i: 0, timer: 0, beat: 0, paused: false, left: 0, lastFocus: null, found: 0, restEnd: 0 };

  function paintBtn(){ btn.innerHTML = `<span aria-hidden="true">🌿</span> <span>${breakEsc(breakT('btn'))}</span>`; }

  function clearTimers(){ clearInterval(S.timer); clearInterval(S.beat); S.timer = S.beat = 0; }

  function shell(inner, opts){
    opts = opts || {};
    const v = breakVoiceOn();
    overlay.innerHTML = `<div class="break-card${opts.wide ? ' break-card--wide' : ''}" ${opts.act ? `style="--act:${opts.act.color}"` : ''}>
      <div class="break-top">
        <h2 id="break-title" class="break-title">${opts.act ? `<span aria-hidden="true">${opts.act.icon}</span> ${breakEsc(breakTx(opts.act.title))}` : `<span aria-hidden="true">🌿</span> ${breakEsc(breakT('title'))}`}</h2>
        <button type="button" class="break-voice" data-break-voice aria-pressed="${v}">${v ? '🔊' : '🔈'} <span>${breakEsc(breakT(v ? 'voice_on' : 'voice_off'))}</span></button>
      </div>
      ${inner}
      <div class="break-foot">
        ${opts.act ? `<button type="button" class="break-link" data-break-menu>← ${breakEsc(breakT('menu'))}</button>` : '<span></span>'}
        <button type="button" class="btn btn-primary break-exit" data-break-close>${breakEsc(breakT('back_to_app'))}</button>
      </div>
      <p class="visually-hidden" aria-live="polite" data-break-live></p>
    </div>`;
    overlay.querySelector('[data-break-close]').addEventListener('click', close);
    const m = overlay.querySelector('[data-break-menu]'); if (m) m.addEventListener('click', menu);
    overlay.querySelector('[data-break-voice]').addEventListener('click', e => {
      const on = !breakVoiceOn();
      try { localStorage.setItem('safetylib_break_voice', on ? 'on' : 'off'); } catch (err) {}
      const b = e.currentTarget; b.setAttribute('aria-pressed', on); b.innerHTML = `${on ? '🔊' : '🔈'} <span>${breakEsc(breakT(on ? 'voice_on' : 'voice_off'))}</span>`;
      if (on){ const say = overlay.querySelector('[data-break-say]'); if (say) tourSay(say.textContent); } else breakHush();
    });
  }
  function live(text){ const l = overlay.querySelector('[data-break-live]'); if (l) l.textContent = text; }

  function menu(){
    clearTimers(); breakHush(); S.act = null;
    const cards = Object.entries(BREAK_ACTS).map(([id, a]) => `
      <button type="button" class="break-choice" data-act="${id}" style="--act:${a.color}">
        <span class="break-choice__icon" aria-hidden="true">${a.icon}</span>
        <span class="break-choice__name">${breakEsc(breakTx(a.title))}</span>
        <span class="break-choice__desc">${breakEsc(breakTx(a.desc))}</span>
      </button>`).join('');
    shell(`<p class="break-lead" data-break-say>${breakEsc(breakT('pick'))}</p><div class="break-grid">${cards}</div>
      <p class="break-tip">💧 ${breakEsc(breakT('water'))}</p>`, { wide: true });
    overlay.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => start(b.dataset.act)));
    const first = overlay.querySelector('[data-act]'); if (first) first.focus();
  }

  function start(id){
    S.act = BREAK_ACTS[id]; S.i = 0; S.paused = false;
    breakLog(id);
    if (S.act.kind === 'moves') moveStep();
    else if (S.act.kind === 'breathe') breathe();
    else if (S.act.kind === 'notice') noticeStep();
    else restPick();
  }

  // Big visual countdown: a ring of dots that empty one per second.
  function countHtml(total){
    return `<div class="break-count" data-break-count role="img" aria-label="${breakEsc(breakT('count_label', { n: total }))}">
      <span class="break-count__n" data-break-n>${total}</span>
      <span class="break-count__dots">${Array.from({ length: total }, () => '<i class="is-full"></i>').join('')}</span></div>`;
  }
  function runCount(total, onDone){
    S.left = total;
    const tick = () => {
      if (S.paused) return;
      S.left--;
      const n = overlay.querySelector('[data-break-n]'), dots = overlay.querySelectorAll('.break-count__dots i'), box = overlay.querySelector('[data-break-count]');
      if (n) n.textContent = Math.max(0, S.left);
      if (dots[S.left]) dots[S.left].classList.remove('is-full');
      if (box) box.setAttribute('aria-label', breakT('count_label', { n: Math.max(0, S.left) }));
      if (S.left <= 0){ clearInterval(S.timer); S.timer = 0; setTimeout(onDone, 700); }
    };
    clearInterval(S.timer); S.timer = setInterval(tick, 1000);
  }
  function stepNav(n, total){
    return `<div class="break-nav">
      <button type="button" class="break-btn" data-break-prev ${n === 0 ? 'disabled' : ''}>← ${breakEsc(breakT('prev'))}</button>
      <button type="button" class="break-btn" data-break-pause aria-pressed="${S.paused}">${S.paused ? '▶ ' + breakEsc(breakT('play')) : '⏸ ' + breakEsc(breakT('pause'))}</button>
      <button type="button" class="break-btn break-btn--go" data-break-next>${breakEsc(breakT('next'))} →</button>
    </div><p class="break-step">${breakEsc(breakT('step', { n: n + 1, total }))}</p>`;
  }
  function wireNav(onPrev, onNext){
    overlay.querySelector('[data-break-prev]').addEventListener('click', onPrev);
    overlay.querySelector('[data-break-next]').addEventListener('click', onNext);
    overlay.querySelector('[data-break-pause]').addEventListener('click', e => {
      S.paused = !S.paused; const b = e.currentTarget;
      b.setAttribute('aria-pressed', S.paused);
      b.innerHTML = S.paused ? '▶ ' + breakEsc(breakT('play')) : '⏸ ' + breakEsc(breakT('pause'));
      overlay.querySelector('.break-card').classList.toggle('is-paused', S.paused);
      if (S.paused) breakHush();
    });
  }

  function moveStep(){
    clearTimers();
    const a = S.act, st = a.steps[S.i], poses = [].concat(st.pose), text = breakTx(st.text);
    shell(`<div class="break-stage">
        <div class="break-hero">${breakHeroSvg()}</div>
        <div class="break-say"><p class="break-instr" data-break-say>${breakEsc(text)}</p>${countHtml(st.secs)}</div>
      </div>${stepNav(S.i, a.steps.length)}`, { act: a, wide: true });
    const svg = overlay.querySelector('.bh');
    svg.classList.toggle('is-still', breakStill());
    breakApplyPose(svg, poses[0]);
    if (poses.length > 1){
      let k = 0;
      S.beat = setInterval(() => { if (!S.paused){ k = 1 - k; breakApplyPose(svg, poses[k]); } }, Math.max(breakStill() ? 900 : 0, st.beat || 1500));
    }
    live(text); breakSay(text);
    const go = d => { S.i += d; if (S.i >= a.steps.length) return feel(); if (S.i < 0) S.i = 0; moveStep(); };
    wireNav(() => go(-1), () => go(1));
    overlay.querySelector('[data-break-next]').focus();
    runCount(st.secs, () => go(1));
  }

  function breathe(){
    clearTimers();
    const a = S.act, still = breakStill();
    shell(`<p class="break-lead" data-break-say>${breakEsc(breakTx(a.intro))}</p>
      <div class="break-balloon${still ? ' is-still' : ''}" data-balloon aria-hidden="true">
        <div class="break-balloon__ring"></div><div class="break-hero break-hero--small">${breakHeroSvg()}</div></div>
      <p class="break-phase" data-phase aria-live="polite">${breakEsc(still ? breakT('breathe_static') : breakT('breathe_in'))}</p>
      <div class="break-cycles" aria-hidden="true">${Array.from({ length: a.cycles }, () => '<i></i>').join('')}</div>
      <div class="break-nav"><button type="button" class="break-btn" data-break-pause aria-pressed="false">⏸ ${breakEsc(breakT('pause'))}</button>
        <button type="button" class="break-btn break-btn--go" data-break-next>${breakEsc(breakT('next'))} →</button></div>`, { act: a, wide: true });
    const svg = overlay.querySelector('.bh'); breakApplyPose(svg, 'breathe'); svg.classList.toggle('is-still', still);
    const box = overlay.querySelector('[data-balloon]'), phase = overlay.querySelector('[data-phase]'), dots = overlay.querySelectorAll('.break-cycles i');
    overlay.querySelector('[data-break-next]').addEventListener('click', feel);
    overlay.querySelector('[data-break-pause]').addEventListener('click', e => {
      S.paused = !S.paused; e.currentTarget.setAttribute('aria-pressed', S.paused);
      e.currentTarget.innerHTML = S.paused ? '▶ ' + breakEsc(breakT('play')) : '⏸ ' + breakEsc(breakT('pause'));
      box.classList.toggle('is-paused', S.paused);
    });
    overlay.querySelector('[data-break-next]').focus();
    breakSay(breakTx(a.intro));
    let half = 0, done = 0;
    const flip = () => {
      if (S.paused) return;
      const inhale = half % 2 === 0;
      box.classList.toggle('is-in', inhale); box.classList.toggle('is-out', !inhale);
      if (!still) phase.textContent = inhale ? breakT('breathe_in') : breakT('breathe_out');
      if (!inhale){ if (dots[done]) dots[done].classList.add('is-done'); done++; }
      half++;
      if (done >= a.cycles){ clearInterval(S.timer); S.timer = 0; setTimeout(feel, 4200); }
    };
    setTimeout(() => { if (S.act === a){ flip(); S.timer = setInterval(flip, 4500); } }, 2500);
  }

  function noticeStep(){
    clearTimers();
    const a = S.act, st = a.steps[S.i], text = breakTx(st.text);
    S.found = 0;
    shell(`<div class="break-notice">
        <span class="break-notice__sym" aria-hidden="true">${st.sym}</span>
        <p class="break-instr" data-break-say>${breakEsc(text)}</p>
        <p class="break-hint">${breakEsc(breakT('notice_tap'))}</p>
        <div class="break-dots">${Array.from({ length: st.n }, (_, k) => `<button type="button" class="break-dot" data-dot aria-pressed="false" aria-label="${k + 1}">${k + 1}</button>`).join('')}</div>
      </div>${stepNav(S.i, a.steps.length).replace(/<button type="button" class="break-btn" data-break-pause[^>]*>.*?<\/button>/, '')}`, { act: a, wide: true });
    const go = d => { S.i += d; if (S.i >= a.steps.length) return feel(); if (S.i < 0) S.i = 0; noticeStep(); };
    overlay.querySelector('[data-break-prev]').addEventListener('click', () => go(-1));
    overlay.querySelector('[data-break-next]').addEventListener('click', () => go(1));
    overlay.querySelectorAll('[data-dot]').forEach(d => d.addEventListener('click', () => {
      const on = d.getAttribute('aria-pressed') !== 'true';
      d.setAttribute('aria-pressed', on); d.classList.toggle('is-on', on);
      S.found = overlay.querySelectorAll('[data-dot].is-on').length;
      if (S.found === st.n){ overlay.querySelector('.break-notice').classList.add('is-complete'); setTimeout(() => { if (S.act === a && overlay.querySelector('.break-notice.is-complete')) go(1); }, 1400); }
    }));
    live(text); breakSay(text);
    overlay.querySelector('[data-dot]').focus();
  }

  function restPick(){
    clearTimers();
    const a = S.act;
    shell(`<p class="break-lead" data-break-say>${breakEsc(breakT('rest_pick'))}</p>
      <div class="break-mins">${[1, 2, 3].map(n => `<button type="button" class="break-min" data-min="${n}"><span aria-hidden="true">${'🌙'.repeat(n)}</span>${breakEsc(breakT('rest_min', { n }))}</button>`).join('')}</div>`, { act: a });
    overlay.querySelectorAll('[data-min]').forEach(b => b.addEventListener('click', () => rest(+b.dataset.min)));
    overlay.querySelector('[data-min]').focus();
    breakSay(breakT('rest_pick'));
  }
  function rest(mins){
    clearTimers();
    const a = S.act, total = mins * 60, still = breakStill();
    const stars = Array.from({ length: 26 }, (_, k) => `<i style="left:${(k * 37) % 100}%;top:${(k * 53) % 88}%;animation-delay:${(k % 7) * 0.9}s"></i>`).join('');
    shell(`<div class="break-sky${still ? ' is-still' : ''}" aria-hidden="true">${stars}<span class="break-moon">🌙</span></div>
      <p class="break-lead" data-break-say>${breakEsc(breakT('rest_text'))}</p>
      <div class="break-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${total}" aria-label="${breakEsc(breakT('rest_pick'))}"><span data-bar></span></div>
      <div class="break-nav"><button type="button" class="break-btn" data-break-pause aria-pressed="false">⏸ ${breakEsc(breakT('pause'))}</button>
        <button type="button" class="break-btn break-btn--go" data-break-next>${breakEsc(breakT('next'))} →</button></div>`, { act: a, wide: true });
    const bar = overlay.querySelector('[data-bar]'), pb = overlay.querySelector('.break-bar');
    overlay.querySelector('[data-break-next]').addEventListener('click', feel);
    overlay.querySelector('[data-break-pause]').addEventListener('click', e => {
      S.paused = !S.paused; e.currentTarget.setAttribute('aria-pressed', S.paused);
      e.currentTarget.innerHTML = S.paused ? '▶ ' + breakEsc(breakT('play')) : '⏸ ' + breakEsc(breakT('pause'));
    });
    overlay.querySelector('[data-break-pause]').focus();
    breakSay(breakT('rest_text'));
    let left = total;
    S.timer = setInterval(() => {
      if (S.paused) return;
      left--; bar.style.width = (left / total * 100) + '%'; pb.setAttribute('aria-valuenow', left);
      if (left <= 0){ clearInterval(S.timer); S.timer = 0; live(breakT('rest_done')); breakSay(breakT('rest_done')); setTimeout(feel, 2500); }
    }, 1000);
  }

  function feel(){
    clearTimers();
    const a = S.act;
    shell(`<p class="break-done">🌟 ${breakEsc(breakT('done'))}</p>
      <p class="break-lead" data-break-say>${breakEsc(breakT('feel_q'))}</p>
      <div class="break-feel">
        <button type="button" class="break-face" data-feel="ready"><span aria-hidden="true">😊</span>${breakEsc(breakT('feel_ready'))}</button>
        <button type="button" class="break-face" data-feel="more"><span aria-hidden="true">🙂</span>${breakEsc(breakT('feel_more'))}</button>
        <button type="button" class="break-face" data-feel="upset"><span aria-hidden="true">😟</span>${breakEsc(breakT('feel_upset'))}</button>
      </div>`, { act: a, wide: true });
    breakSay(breakT('done') + ' ' + breakT('feel_q'));
    overlay.querySelector('[data-feel="ready"]').addEventListener('click', close);
    overlay.querySelector('[data-feel="more"]').addEventListener('click', menu);
    overlay.querySelector('[data-feel="upset"]').addEventListener('click', () => {
      breakLog('upset');
      shell(`<p class="break-lead" data-break-say>${breakEsc(breakT('upset_title'))} ${breakEsc(breakT('upset_text'))}</p>
        <div class="break-helpcard"><span aria-hidden="true">✋</span><strong>${breakEsc(breakT('help_card'))}</strong></div>`, { act: a });
      breakSay(breakT('upset_title') + ' ' + breakT('upset_text') + ' ' + breakT('help_card'));
      overlay.querySelector('[data-break-menu]').focus();
    });
    overlay.querySelector('[data-feel="ready"]').focus();
  }

  function open(){
    S.lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add('break-open');
    menu();
  }
  function close(){
    clearTimers(); breakHush();
    overlay.hidden = true; overlay.innerHTML = '';
    document.documentElement.classList.remove('break-open');
    if (S.lastFocus && typeof S.lastFocus.focus === 'function') S.lastFocus.focus();
  }

  paintBtn();
  btn.addEventListener('click', open);
  document.addEventListener('keydown', e => {
    if (overlay.hidden) return;
    if (e.key === 'Escape'){ close(); return; }
    if (e.key === 'Tab'){   // keep focus inside the break room
      const f = [...overlay.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('safetylib:langchange', () => { paintBtn(); if (!overlay.hidden) menu(); });
}
