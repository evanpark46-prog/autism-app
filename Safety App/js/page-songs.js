/* ==========================================================================
   Safety Superheroes — Hero Jukebox page (songs.html)
   Jukebox view: pick a lesson's song. Stage view (songs.html?id=<lesson>):
   an animated sing-along. The lesson hero bops to the beat, a big picture
   shows what each line means, and the words light up syllable by syllable
   with a bouncing ball.

   Audio: two stems decoded with Web Audio and started on the same clock,
   so they stay locked together: the band (band.mp3) and the lead
   (lead-<lang>.mp3: the singing voice over the flute tune). "I'll sing it!"
   turns the lead down to a whisper so the learner (or grown-up) carries the
   melody. "Slower" swaps in the ~80% speed recordings (band-slow.mp3 ...),
   keeping your place in the song. Timing comes from
   songTimeline() in js/song-core.js, the same code that wrote the notes.
   ========================================================================== */

const SONGS_PROGRESS_KEY = 'safetylib_songs_v1';
const SONGS_SPEED_KEY = 'safetylib_song_speed';
function songSlowPref(){ try { return localStorage.getItem(SONGS_SPEED_KEY) === 'slow'; } catch (e) { return false; } }
const SONG_MELODY_FULL = 1.0;
const SONG_MELODY_SOFT = 0.12;

const SONG_UI = {
  en: {
    title: 'Hero Jukebox', lead: 'Sing the safety rules! Every lesson gets its own song to a tune you already know.',
    pick: 'Pick a song', tune: 'To the tune of', soon: 'More songs are on the way: one for every lesson!',
    back: '← Jukebox', play: 'Play', pause: 'Pause', restart: 'Start over', singIt: 'I’ll sing it!', singItOn: 'I’m singing!',
    repeat: 'Play again', repeatOn: 'Playing again', slower: 'Slower', slowerOn: 'Slower: on', switching: 'Changing the speed…', loading: 'Warming up the jukebox…', ready: 'Get ready to sing!',
    verse: 'Verse', done: 'Great singing!', doneSub: 'You sang the whole song.', again: 'Sing again', other: 'Pick another song',
    words: 'All the words', grownups: 'Tips for grown-ups', loadFail: 'The song couldn’t load. Check your internet connection and try again.',
    tryAgain: 'Try again', sung: 'Sung {n}×', lesson: 'Lesson', openLesson: 'Go to the lesson',
    tips: [
      'Listen together first. After a few times, tap “I’ll sing it!” so the singer gets quiet and your child leads.',
      'Need more time for the words? Tap “Slower”. Your choice is remembered.',
      'Leave a gap: sing “No, go…” and wait. Let your child fill in the last word.',
      'Add moves: hand up for NO, point away for GO, hands by your mouth for TELL. Movement helps the words stick.',
      'Sing it again later, in the real place: at the park, in the store, on the walk home.',
    ],
    credit: 'Tune: traditional (public domain). New words and music arrangement: Safety Superheroes. Singing voice: made from the app’s Kokoro reading voice. Instruments: GeneralUser GS soundfont by S. Christian Collins.',
  },
  es: {
    title: 'Rocola de Héroes', lead: '¡Canta las reglas de seguridad! Cada lección tiene su propia canción con una melodía que ya conoces.',
    pick: 'Elige una canción', tune: 'Con la melodía de', soon: '¡Vienen más canciones: una para cada lección!',
    back: '← Rocola', play: 'Tocar', pause: 'Pausa', restart: 'Empezar otra vez', singIt: '¡Yo la canto!', singItOn: '¡Estoy cantando!',
    repeat: 'Repetir', repeatOn: 'Repitiendo', slower: 'Más lento', slowerOn: 'Más lento: sí', switching: 'Cambiando la velocidad…', loading: 'Preparando la rocola…', ready: '¡Prepárate para cantar!',
    verse: 'Estrofa', done: '¡Qué bien cantaste!', doneSub: 'Cantaste toda la canción.', again: 'Cantar otra vez', other: 'Elegir otra canción',
    words: 'Toda la letra', grownups: 'Consejos para adultos', loadFail: 'La canción no se pudo cargar. Revisa tu conexión a internet e inténtalo otra vez.',
    tryAgain: 'Intentar otra vez', sung: 'Cantada {n}×', lesson: 'Lección', openLesson: 'Ir a la lección',
    tips: [
      'Primero escuchen juntos. Después de unas veces, toquen “¡Yo la canto!” para que la voz baje y su hijo dirija.',
      '¿Necesitan más tiempo para las palabras? Toquen “Más lento”. Se recuerda su elección.',
      'Dejen un espacio: canten “Di que…” y esperen. Que su hijo complete la última palabra.',
      'Agreguen movimientos: mano arriba para NO, señalar lejos para VE, manos junto a la boca para CUENTA. El movimiento ayuda a recordar.',
      'Vuelvan a cantarla después, en el lugar real: en el parque, en la tienda, de camino a casa.',
    ],
    credit: 'Melodía: tradicional (dominio público). Letra nueva y arreglo musical: Safety Superheroes. Voz cantada: hecha con la voz de lectura Kokoro de la app. Instrumentos: soundfont GeneralUser GS de S. Christian Collins.',
  },
};
const sui = (k, vars) => {
  const L = SONG_UI[getLang()] || SONG_UI.en;
  let s = L[k] != null ? L[k] : SONG_UI.en[k];
  if (vars && typeof s === 'string') Object.keys(vars).forEach(v => { s = s.replace(`{${v}}`, vars[v]); });
  return s;
};

function songProgress(){ try { return JSON.parse(localStorage.getItem(SONGS_PROGRESS_KEY) || '{}') || {}; } catch (e) { return {}; } }
function songMarkSung(id){
  const p = songProgress(); p[id] = (p[id] || 0) + 1;
  try { localStorage.setItem(SONGS_PROGRESS_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
}
function songCalm(){
  return (typeof getCalmMode === 'function' && getCalmMode()) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function songMeta(id){
  const meta = typeof getTopicMeta === 'function' ? getTopicMeta(id) : null;
  const sum = typeof getTopicSummary === 'function' ? getTopicSummary(id, getLang()) : null;
  const hero = typeof heroFor === 'function' ? heroFor(id) : null;
  const heroName = hero ? (hero[getLang()] || hero.en).name : '';
  const emblem = hero && typeof heroEmblemInner === 'function' ? heroEmblemInner(hero.emblem) : '';
  return { theme: (meta && meta.theme) || 'orange', lesson: (sum && sum.title) || id, heroName, emblem };
}
const SONG_BASE = (() => {
  const s = document.currentScript && document.currentScript.src;
  return s ? new URL('../audio/songs/', s).href : 'audio/songs/';
})();

/* ---- the jukebox illustration ---------------------------------------------- */
function jukeboxSvg(topicId, theme){
  const head = typeof animalHeroSvg === 'function' ? animalHeroSvg(topicId, theme, '', { headOnly: true }) : '';
  const lights = [];
  for (let i = 0; i < 15; i++){
    const a = Math.PI + (i / 14) * Math.PI, x = 160 + Math.cos(a) * 128, y = 150 + Math.sin(a) * 118;
    lights.push(`<circle class="jb-light" style="animation-delay:${(i * 0.12).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${['#ff5d8f', '#ffd23f', '#4fc3f7', '#7ee36b'][i % 4]}" stroke="#2b2b2b" stroke-width="2"/>`);
  }
  const bubbles = (x) => [0, 1, 2, 3].map(i => `<circle class="jb-bubble" style="animation-delay:${(i * 0.7).toFixed(1)}s" cx="${x}" cy="300" r="${4 + (i % 2) * 2}" fill="#fff" opacity=".8"/>`).join('');
  return `<svg class="jukebox" viewBox="0 0 320 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true">
    <defs>
      <linearGradient id="jbBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8431f"/><stop offset=".5" stop-color="#e2683a"/><stop offset="1" stop-color="#b8431f"/></linearGradient>
      <linearGradient id="jbNeon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5d8f"/><stop offset=".33" stop-color="#ffd23f"/><stop offset=".66" stop-color="#4fc3f7"/><stop offset="1" stop-color="#7ee36b"/></linearGradient>
      <linearGradient id="jbTube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf3f"/><stop offset=".5" stop-color="#ff7a3c"/><stop offset="1" stop-color="#ff4f8b"/></linearGradient>
      <radialGradient id="jbGlass" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#3b2d6b"/><stop offset="1" stop-color="#160f33"/></radialGradient>
      <clipPath id="jbTubeL"><rect x="34" y="150" width="22" height="190" rx="11"/></clipPath>
      <clipPath id="jbTubeR"><rect x="264" y="150" width="22" height="190" rx="11"/></clipPath>
    </defs>
    <ellipse cx="160" cy="388" rx="138" ry="10" fill="#2a1650" opacity=".18"/>
    <path d="M22 384 V150 A138 128 0 0 1 298 150 V384 Z" fill="url(#jbBody)" stroke="#2b2b2b" stroke-width="5" stroke-linejoin="round"/>
    <path class="jb-neon" d="M44 340 V152 A116 106 0 0 1 276 152 V340" fill="none" stroke="url(#jbNeon)" stroke-width="10" stroke-linecap="round"/>
    <path d="M44 340 V152 A116 106 0 0 1 276 152 V340" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    ${lights.join('')}
    <rect x="34" y="150" width="22" height="190" rx="11" fill="url(#jbTube)" stroke="#2b2b2b" stroke-width="3"/>
    <rect x="264" y="150" width="22" height="190" rx="11" fill="url(#jbTube)" stroke="#2b2b2b" stroke-width="3"/>
    <g clip-path="url(#jbTubeL)">${bubbles(45)}</g><g clip-path="url(#jbTubeR)">${bubbles(275)}</g>
    <path d="M76 214 V150 A84 80 0 0 1 244 150 V214 Z" fill="url(#jbGlass)" stroke="#2b2b2b" stroke-width="4"/>
    <g class="jb-record" style="transform-origin:160px 168px">
      <circle cx="160" cy="168" r="52" fill="#1b1b22" stroke="#000" stroke-width="2"/>
      <circle cx="160" cy="168" r="44" fill="none" stroke="#33333d" stroke-width="2"/><circle cx="160" cy="168" r="36" fill="none" stroke="#33333d" stroke-width="2"/>
      <path d="M122 140 a50 50 0 0 1 30 -20" stroke="#fff" stroke-width="3" opacity=".25" fill="none" stroke-linecap="round"/>
      <circle cx="160" cy="168" r="27" fill="#ffd23f" stroke="#2b2b2b" stroke-width="2"/>
      ${head.replace(' width="100%" height="100%"', ' x="136" y="144" width="48" height="48"')}
    </g>
    <path d="M226 116 l18 -6 l6 50 l-16 12" fill="#c9ced8" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round" class="jb-arm"/>
    <rect x="70" y="222" width="180" height="34" rx="10" fill="#fff6dd" stroke="#2b2b2b" stroke-width="3"/>
    <text x="160" y="246" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="20" fill="#c8460a">${escapeHtml(sui('title').toUpperCase())}</text>
    <g class="jb-speaker" style="transform-origin:160px 316px">
      <rect x="82" y="266" width="156" height="102" rx="18" fill="#8a2f14" stroke="#2b2b2b" stroke-width="3"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M96 ${280 + i * 18} h128" stroke="#ffcf3f" stroke-width="5" stroke-linecap="round" opacity=".9"/>`).join('')}
      <circle cx="160" cy="316" r="26" fill="none" stroke="#ffcf3f" stroke-width="5" opacity=".7"/>
    </g>
    <g class="jb-notes" fill="#2b2b2b">
      <g class="jb-note" style="animation-delay:0s"><path d="M290 110 v-26 l14 -4 v24" fill="none" stroke="#2b2b2b" stroke-width="3"/><ellipse cx="286" cy="110" rx="6" ry="4.5"/><ellipse cx="300" cy="104" rx="6" ry="4.5"/></g>
      <g class="jb-note" style="animation-delay:1.1s"><path d="M24 96 v-24" fill="none" stroke="#2b2b2b" stroke-width="3"/><ellipse cx="20" cy="96" rx="6" ry="4.5"/></g>
    </g>
  </svg>`;
}

/* ---- jukebox view ------------------------------------------------------------- */
function renderJukebox(root){
  const prog = songProgress();
  const first = SONGS[0];
  const fm = songMeta(first.id);
  const cards = SONGS.map((song, i) => {
    const m = songMeta(song.id);
    const tune = SONG_TUNES[song.tune];
    const head = typeof animalHeroSvg === 'function' ? animalHeroSvg(song.id, m.theme, m.emblem, { headOnly: true }) : '';
    const n = prog[song.id] || 0;
    return `<a class="song-strip comic-panel" href="songs.html?id=${encodeURIComponent(song.id)}" data-song-pick="${song.id}" data-theme="${m.theme}">
      <span class="song-strip__code" aria-hidden="true">${String.fromCharCode(65 + Math.floor(i / 9))}${(i % 9) + 1}</span>
      <span class="song-strip__hero" aria-hidden="true">${head}</span>
      <span class="song-strip__text">
        <strong class="song-strip__title">${escapeHtml(song.title[getLang()] || song.title.en)}</strong>
        <span class="song-strip__lesson">${escapeHtml(sui('lesson'))}: ${escapeHtml(m.lesson)}</span>
        <span class="song-strip__tune">🎵 ${escapeHtml(sui('tune'))} ${escapeHtml(tune.name[getLang()] || tune.name.en)}</span>
      </span>
      ${n ? `<span class="song-strip__badge">⭐ ${escapeHtml(sui('sung', { n }))}</span>` : ''}
      <span class="song-strip__play" aria-hidden="true">▶</span>
    </a>`;
  }).join('');
  root.innerHTML = `
    <section class="hero song-hero">
      <h1>${escapeHtml(sui('title'))}</h1>
      <p>${escapeHtml(sui('lead'))}</p>
    </section>
    <section class="jukebox-wrap">
      <div class="jukebox-art" data-jukebox>${jukeboxSvg(first.id, fm.theme)}</div>
      <div class="jukebox-list">
        <h2>${escapeHtml(sui('pick'))}</h2>
        <div class="song-strips">${cards}</div>
        <p class="note-box mt-lg">${escapeHtml(sui('soon'))}</p>
      </div>
    </section>`;
  if (typeof rainbowize === 'function') rainbowize(root.querySelector('.song-hero h1'));
  root.querySelectorAll('[data-song-pick]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const id = a.dataset.songPick;
    const art = root.querySelector('[data-jukebox]');
    const go = () => { history.pushState({ song: id }, '', `songs.html?id=${encodeURIComponent(id)}`); route(); };
    if (art && !songCalm()){
      art.innerHTML = jukeboxSvg(id, songMeta(id).theme);
      art.classList.add('is-spinning');
      art.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(go, 700);
    } else go();
  }));
}

/* ---- audio player -------------------------------------------------------------- */
const songPlayer = {
  ctx: null, band: null, tune: null, srcs: [], melodyGain: null, master: null,
  t0: 0, offset: 0, playing: false, duration: 0, loadedKey: '',
  ensureCtx(){
    if (this.ctx) return this.ctx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(this.ctx.destination);
    this.melodyGain = this.ctx.createGain(); this.melodyGain.connect(this.master);
    return this.ctx;
  },
  async load(song, lang, slow){
    const suf = slow ? '-slow' : '';
    const key = `${song.id}/${lang}/${song.v}${suf}`;
    if (this.loadedKey === key && this.band && this.tune) return;
    const ctx = this.ensureCtx();
    if (!ctx) throw new Error('no Web Audio');
    const get = (f) => fetch(`${SONG_BASE}${song.id}/${f}?v=${song.v}`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(buf => new Promise((res, rej) => { const p = ctx.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej); }));
    const [band, tune] = await Promise.all([get(`band${suf}.mp3`), get(`lead-${lang}${suf}.mp3`)]);
    this.stop();
    this.band = band; this.tune = tune; this.loadedKey = key;
    this.duration = Math.min(band.duration, tune.duration);
    this.offset = 0;
  },
  now(){ return this.playing ? this.ctx.currentTime - this.t0 : this.offset; },
  play(){
    if (!this.band || this.playing) return;
    const ctx = this.ctx;
    if (ctx.state === 'suspended') ctx.resume();
    if (this.offset >= this.duration - 0.05) this.offset = 0;
    const at = ctx.currentTime + 0.06;
    this.srcs = [[this.band, this.master], [this.tune, this.melodyGain]].map(([buf, dest]) => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(dest); s.start(at, this.offset); return s;
    });
    this.t0 = at - this.offset;
    this.playing = true;
  },
  stop(){
    this.srcs.forEach(s => { try { s.stop(); } catch (e) { /* ignore */ } try { s.disconnect(); } catch (e) { /* ignore */ } });
    this.srcs = [];
  },
  pause(){ if (!this.playing) return; this.offset = this.now(); this.stop(); this.playing = false; },
  seek(sec){
    const was = this.playing;
    this.pause();
    this.offset = Math.max(0, Math.min(this.duration - 0.1, sec));
    if (was) this.play();
  },
  setMelody(level){
    if (!this.melodyGain) return;
    const g = this.melodyGain.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(level, t + 0.25);
  },
  release(){
    this.pause();
    if (this.ctx){ try { this.ctx.close(); } catch (e) { /* ignore */ } }
    this.ctx = null; this.band = null; this.tune = null; this.loadedKey = ''; this.melodyGain = null; this.master = null;
  },
};

/* ---- stage view ------------------------------------------------------------------- */
let songStage = null;   // live state for the stage view
let songBgMusicWasOn = false;

function pauseBackgroundMusic(){
  if (typeof musicPlaying !== 'undefined' && musicPlaying && typeof stopMusic === 'function'){ stopMusic(); songBgMusicWasOn = true; }
  if (typeof stopSpeaking === 'function') stopSpeaking();
}
function resumeBackgroundMusic(){
  if (songBgMusicWasOn && typeof startMusic === 'function' && typeof isMusicOn === 'function' && isMusicOn()) startMusic();
  songBgMusicWasOn = false;
}

function renderStage(root, song){
  const lang = getLang();
  const m = songMeta(song.id);
  const tune = SONG_TUNES[song.tune];
  const prevSt = songStage;
  const slow = prevSt && prevSt.song === song && prevSt.slow != null ? prevSt.slow : songSlowPref();
  const T = songTimeline(song, lang, { slow });
  const hero = typeof animalHeroSvg === 'function' ? animalHeroSvg(song.id, m.theme, m.emblem, {}) : '';
  const prev = songStage;
  const keep = prev && prev.song === song ? { soft: prev.soft, repeat: prev.repeat } : { soft: false, repeat: false };

  const verseMarks = T.parts.filter(p => p.kind === 'verse').map(p =>
    `<button type="button" class="song-progress__mark" data-seek-beat="${p.b0}" style="left:${(p.b0 / T.totalBeats * 100).toFixed(2)}%" aria-label="${escapeHtml(sui('verse'))} ${p.verse + 1}">${p.verse + 1}</button>`).join('');

  const allWords = song.verses.map((v, vi) => {
    const lines = T.lines.filter(l => l.verse === vi).map(l => `<li>${escapeHtml(songLineText(T, l))}</li>`).join('');
    return `<div class="song-words__verse"><h4>${escapeHtml(sui('verse'))} ${vi + 1}</h4><ol>${lines}</ol></div>`;
  }).join('');

  root.innerHTML = `
    <section class="song-stage" data-theme="${m.theme}">
      <div class="song-stage__top">
        <a class="song-back" href="songs.html" data-song-back>${escapeHtml(sui('back'))}</a>
        <div class="song-stage__titles">
          <h1 class="song-stage__title">${escapeHtml(song.title[lang] || song.title.en)}</h1>
          <p class="song-stage__tune">🎵 ${escapeHtml(sui('tune'))} ${escapeHtml(tune.name[lang] || tune.name.en)} · ${escapeHtml(m.lesson)}</p>
        </div>
      </div>
      <div class="song-screen comic-panel" data-song-screen>
        <div class="song-screen__curtain song-screen__curtain--l" aria-hidden="true"></div>
        <div class="song-screen__curtain song-screen__curtain--r" aria-hidden="true"></div>
        <div class="song-singer" data-song-hero aria-hidden="true">${hero}
          <div class="song-singer__notes"><span>♪</span><span>♫</span><span>♪</span></div>
        </div>
        <div class="song-pic" data-song-pic aria-hidden="true"></div>
        <div class="song-overlay" data-song-overlay>
          <div class="song-title-card">
            <p class="song-title-card__small">${escapeHtml(m.heroName)}</p>
            <p class="song-title-card__big">${escapeHtml(song.title[lang] || song.title.en)}</p>
            <p class="song-title-card__hook">${escapeHtml(song.hook[lang] || song.hook.en)}</p>
          </div>
        </div>
        <div class="song-count" data-song-count aria-hidden="true"></div>
        <button type="button" class="song-bigplay" data-song-bigplay hidden aria-label="${escapeHtml(sui('play'))}"><span aria-hidden="true">▶</span></button>
        <div class="song-end" data-song-end hidden>
          <div class="song-end__card">
            <div class="song-end__stars" aria-hidden="true">⭐⭐⭐</div>
            <p class="song-end__big">${escapeHtml(sui('done'))}</p>
            <p>${escapeHtml(sui('doneSub'))}</p>
            <div class="song-end__btns">
              <button type="button" class="btn btn-primary" data-song-again>🔁 ${escapeHtml(sui('again'))}</button>
              <a class="btn btn-secondary" href="songs.html" data-song-back>🎵 ${escapeHtml(sui('other'))}</a>
              <a class="btn btn-secondary" href="topic.html?id=${encodeURIComponent(song.id)}">📘 ${escapeHtml(sui('openLesson'))}</a>
            </div>
          </div>
        </div>
      </div>
      <div class="song-lyrics comic-panel" data-song-lyrics>
        <div class="song-ball" data-song-ball aria-hidden="true"></div>
        <div class="song-lyrics__rows" data-song-rows><p class="song-line song-line--ready">${escapeHtml(sui('ready'))}</p></div>
        <p class="song-next" data-song-next></p>
      </div>
      <div class="song-progress" data-song-progress>
        <div class="song-progress__bar"><div class="song-progress__fill" data-song-fill></div></div>
        ${verseMarks}
      </div>
      <div class="song-controls">
        <button type="button" class="song-btn song-btn--play" data-song-play aria-label="${escapeHtml(sui('play'))}"><span data-song-play-icon>▶</span></button>
        <button type="button" class="song-btn" data-song-restart>⟲ <span>${escapeHtml(sui('restart'))}</span></button>
        <button type="button" class="song-btn song-btn--toggle" data-song-soft aria-pressed="${keep.soft}">🎤 <span data-song-soft-label>${escapeHtml(sui(keep.soft ? 'singItOn' : 'singIt'))}</span></button>
        <button type="button" class="song-btn song-btn--toggle" data-song-slow aria-pressed="${slow}">🐢 <span data-song-slow-label>${escapeHtml(sui(slow ? 'slowerOn' : 'slower'))}</span></button>
        <button type="button" class="song-btn song-btn--toggle" data-song-repeat aria-pressed="${keep.repeat}">🔁 <span data-song-repeat-label>${escapeHtml(sui(keep.repeat ? 'repeatOn' : 'repeat'))}</span></button>
      </div>
      <p class="song-status" data-song-status role="status">${escapeHtml(sui('loading'))}</p>
      <details class="song-words comic-panel">
        <summary>${escapeHtml(sui('words'))}</summary>
        <div class="song-words__grid">${allWords}</div>
        <h3>${escapeHtml(sui('grownups'))}</h3>
        <ul class="song-tips">${sui('tips').map(tp => `<li>${escapeHtml(tp)}</li>`).join('')}</ul>
        <p class="song-credit">${escapeHtml(sui('credit'))}</p>
      </details>
    </section>`;

  const $ = (s) => root.querySelector(s);
  const st = songStage = {
    song, T, lang, root, slow, soft: keep.soft, repeat: keep.repeat, raf: 0,
    picKey: null, rowKey: null, sylIdx: -1, lineIdx: -1, beatInt: -1, countN: -1, ended: false, ready: false,
    el: { screen: $('[data-song-screen]'), pic: $('[data-song-pic]'), rows: $('[data-song-rows]'), next: $('[data-song-next]'), ball: $('[data-song-ball]'),
      lyrics: $('[data-song-lyrics]'), overlay: $('[data-song-overlay]'), count: $('[data-song-count]'), end: $('[data-song-end]'), fill: $('[data-song-fill]'),
      play: $('[data-song-play]'), playIcon: $('[data-song-play-icon]'), status: $('[data-song-status]'), hero: $('[data-song-hero]') },
    picOpts: { lang, topicId: song.id, theme: m.theme, emblem: m.emblem, song },
    calm: songCalm(),
  };
  root.classList.toggle('is-calm', st.calm);
  setPic(st, 'hero-cheer');
  if (typeof rainbowize === 'function') rainbowize(root.querySelector('.song-stage__title'));

  const bpmSec = 60 / T.bpm;
  const togglePlay = () => {
    if (!st.ready) return;
    if (songPlayer.playing){ songPlayer.pause(); }
    else { pauseBackgroundMusic(); st.el.end.hidden = true; st.ended = false; songPlayer.play(); }
    syncButtons(st);
  };
  st.el.play.addEventListener('click', togglePlay);
  root.querySelector('[data-song-bigplay]').addEventListener('click', togglePlay);
  $('[data-song-restart]').addEventListener('click', () => { if (!st.ready) return; st.el.end.hidden = true; st.ended = false; songPlayer.seek(0); if (!songPlayer.playing){ pauseBackgroundMusic(); songPlayer.play(); } syncButtons(st); });
  $('[data-song-again]').addEventListener('click', () => { st.el.end.hidden = true; st.ended = false; songPlayer.seek(0); pauseBackgroundMusic(); songPlayer.play(); syncButtons(st); });
  $('[data-song-soft]').addEventListener('click', (e) => {
    st.soft = !st.soft;
    e.currentTarget.setAttribute('aria-pressed', String(st.soft));
    $('[data-song-soft-label]').textContent = sui(st.soft ? 'singItOn' : 'singIt');
    songPlayer.setMelody(st.soft ? SONG_MELODY_SOFT : SONG_MELODY_FULL);
  });
  $('[data-song-slow]').addEventListener('click', () => {
    if (!st.ready) return;
    // keep the same place in the song (in beats), then reload at the other speed
    st.resumeBeat = songPlayer.now() * T.bpm / 60;
    st.resumePlay = songPlayer.playing;
    st.slow = !st.slow;
    try { localStorage.setItem(SONGS_SPEED_KEY, st.slow ? 'slow' : 'normal'); } catch (e) { /* ignore */ }
    songPlayer.pause();
    st.el.status.textContent = sui('switching');
    if (st.raf) cancelAnimationFrame(st.raf);
    renderStage(root, song);
  });
  $('[data-song-repeat]').addEventListener('click', (e) => {
    st.repeat = !st.repeat;
    e.currentTarget.setAttribute('aria-pressed', String(st.repeat));
    $('[data-song-repeat-label]').textContent = sui(st.repeat ? 'repeatOn' : 'repeat');
  });
  root.querySelectorAll('[data-seek-beat]').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!st.ready) return;
    st.el.end.hidden = true; st.ended = false;
    songPlayer.seek(Math.max(0, (+b.dataset.seekBeat - T.beatsPerBar) * bpmSec));   // one bar of lead-in
    if (!songPlayer.playing){ pauseBackgroundMusic(); songPlayer.play(); }
    syncButtons(st);
  }));
  $('[data-song-progress]').addEventListener('click', (e) => {
    if (!st.ready || e.target.closest('[data-seek-beat]')) return;
    const r = e.currentTarget.getBoundingClientRect();
    songPlayer.seek(((e.clientX - r.left) / r.width) * T.totalBeats * bpmSec);
  });
  root.querySelectorAll('[data-song-back]').forEach(a => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    history.pushState({}, '', 'songs.html');
    route();
  }));

  songPlayer.load(song, lang, slow).then(() => {
    if (songStage !== st) return;
    st.ready = true;
    songPlayer.setMelody(st.soft ? SONG_MELODY_SOFT : SONG_MELODY_FULL);
    st.el.status.textContent = '';
    if (prev && prev.song === song && prev.resumeBeat != null){
      songPlayer.offset = Math.max(0, prev.resumeBeat * 60 / T.bpm);
      if (prev.resumePlay){ pauseBackgroundMusic(); songPlayer.play(); }
    }
    syncButtons(st);
    frame(st);
  }).catch(err => {
    console.error(err);
    st.el.status.innerHTML = `${escapeHtml(sui('loadFail'))} <button type="button" class="btn btn-secondary" data-song-retry>${escapeHtml(sui('tryAgain'))}</button>`;
    const rb = root.querySelector('[data-song-retry]');
    if (rb) rb.addEventListener('click', () => renderStage(root, song));
  });
  st.raf = requestAnimationFrame(function loop(){ if (songStage !== st) return; frame(st); st.raf = requestAnimationFrame(loop); });
}

function syncButtons(st){
  const on = songPlayer.playing;
  st.el.playIcon.textContent = on ? '❚❚' : '▶';
  st.el.play.setAttribute('aria-label', sui(on ? 'pause' : 'play'));
  st.el.play.classList.toggle('is-playing', on);
  const big = st.root.querySelector('[data-song-bigplay]');
  if (big) big.hidden = on || !st.ready || st.ended;
  st.root.querySelector('.song-stage').classList.toggle('is-playing', on);
}

function setPic(st, key){
  if (st.picKey === key) return;
  st.picKey = key;
  const div = document.createElement('div');
  div.className = 'song-pic__frame' + (st.calm ? '' : ' is-entering');
  div.innerHTML = songPicSvg(key, st.picOpts);
  const old = st.el.pic.querySelectorAll('.song-pic__frame');
  old.forEach(o => { o.classList.add('is-leaving'); setTimeout(() => o.remove(), st.calm ? 0 : 320); });
  st.el.pic.appendChild(div);
  st.actors = [...div.querySelectorAll('.sp-actor')];
  st.tiles = [...div.querySelectorAll('[data-tile]')];
  requestAnimationFrame(() => div.classList.remove('is-entering'));
}

function renderRow(st, lineIdx){
  const { T } = st;
  const line = T.lines[lineIdx];
  const rows = SONG_TUNES[st.song.tune].rows || 1;
  const startLi = Math.floor(line.li / rows) * rows;
  const key = `${line.verse}:${startLi}`;
  if (st.rowKey === key) return;
  st.rowKey = key;
  const rowLines = T.lines.filter(l => l.verse === line.verse && l.li >= startLi && l.li < startLi + rows);
  st.el.rows.innerHTML = rowLines.map(l => {
    let html = '', word = '';
    for (let i = l.syl[0]; i < l.syl[1]; i++){
      const s = T.syl[i];
      word += `<span class="song-syl" data-syl="${i}">${escapeHtml(s.text)}</span>`;
      if (s.wordEnd){ html += `<span class="song-word">${word}</span> `; word = ''; }
    }
    return `<p class="song-line" data-line="${T.lines.indexOf(l)}">${html.trim()}</p>`;
  }).join('');
  st.sylEls = {};
  st.curLine = null;
  st.el.rows.querySelectorAll('[data-syl]').forEach(e => { st.sylEls[e.dataset.syl] = e; });
  // preview of the next row
  const last = rowLines[rowLines.length - 1];
  const nextLines = T.lines.filter(l => (l.verse === last.verse && l.li > last.li && l.li < last.li + 1 + rows) || (l.verse === last.verse + 1 && last.li + 1 >= SONG_TUNES[st.song.tune].lines.length && l.li < rows));
  st.el.next.textContent = nextLines.slice(0, rows).map(l => songLineText(T, l)).join('  ');
}

function frame(st){
  const { T } = st;
  const sec = songPlayer.now();
  const beat = sec * T.bpm / 60;
  const playing = songPlayer.playing;

  // end of song
  if (playing && sec >= songPlayer.duration - 0.05){
    songPlayer.pause();
    songPlayer.offset = 0;
    if (!st.ended){
      st.ended = true;
      songMarkSung(st.song.id);
      if (typeof trackEvent === 'function') trackEvent(st.song.id, 'song_complete', { lang: st.lang });
      if (st.repeat){ songPlayer.seek(0); songPlayer.play(); st.ended = false; }
      else { st.el.end.hidden = false; resumeBackgroundMusic(); }
    }
    syncButtons(st);
  }

  st.el.fill.style.width = `${Math.min(100, beat / T.totalBeats * 100).toFixed(2)}%`;
  const part = T.parts.find(p => beat >= p.b0 && beat < p.b1) || T.parts[T.parts.length - 1];
  st.el.overlay.classList.toggle('is-shown', part.kind === 'intro' || (!playing && sec < 0.05 && !st.ended));

  // count-in numbers
  let countN = -1;
  if (part.kind === 'count' && playing) countN = Math.floor(beat - part.b0) + 1;
  if (countN !== st.countN){
    st.countN = countN;
    st.el.count.textContent = countN > 0 ? String(countN) : '';
    st.el.count.classList.remove('is-pop'); void st.el.count.offsetWidth;
    if (countN > 0) st.el.count.classList.add('is-pop');
  }

  // which line / syllable
  let li = T.lines.findIndex(l => beat >= l.b0 && beat < l.b1);
  const upcoming = li === -1 ? T.lines.findIndex(l => l.b0 > beat) : li;
  const showLi = li !== -1 ? li : (upcoming !== -1 && T.lines[upcoming].b0 - beat <= T.beatsPerBar ? upcoming : -1);
  if (showLi !== -1){
    renderRow(st, showLi);
    const pl = T.lines[showLi];
    setPic(st, pl.pic || 'hero-cheer');
  } else if (part.kind === 'outro' || part.kind === 'end'){
    if (st.rowKey !== 'outro'){ st.rowKey = 'outro'; st.el.rows.innerHTML = `<p class="song-line song-line--ready">🎉 ${escapeHtml(st.song.hook[st.lang] || st.song.hook.en)}</p>`; st.el.next.textContent = ''; st.sylEls = {}; }
    setPic(st, 'hero-cheer');
  } else if (part.kind === 'intro' && st.rowKey !== 'intro'){
    st.rowKey = 'intro'; st.el.rows.innerHTML = `<p class="song-line song-line--ready">${escapeHtml(sui('ready'))}</p>`; st.el.next.textContent = T.lines[0] ? songLineText(T, T.lines[0]) : ''; st.sylEls = {};
    setPic(st, 'hero-cheer');
  }

  let si = -1;
  for (let i = 0; i < T.syl.length; i++){ if (T.syl[i].b <= beat + 0.02) si = i; else break; }
  const cur = si >= 0 ? T.syl[si] : null;
  const active = cur && beat < cur.b + cur.d + 0.25 && li !== -1;
  if (si !== st.sylIdx || active !== st.wasActive){
    const prevI = st.sylIdx;
    st.sylIdx = si; st.wasActive = active;
    if (st.sylEls){
      Object.keys(st.sylEls).forEach(k => {
        const e = st.sylEls[k], i = +k;
        e.classList.toggle('is-sung', i < si || (i === si && !active));
        e.classList.toggle('is-now', i === si && active);
      });
    }
    void prevI;
  }

  // NO / GO / TELL tiles light up on their word
  if (st.tiles && st.tiles.length){
    const line = li !== -1 ? T.lines[li] : null;
    let lit = -1;
    if (line && line.hl && active && cur.line === li) lit = line.hl[cur.i];
    st.tiles.forEach((t, i) => { t.classList.toggle('is-lit', i === lit); t.classList.toggle('is-dim', lit !== -1 && i !== lit); });
  }

  // the line being sung (or about to be) stays bright; the other one fades
  const curLine = li !== -1 ? li : upcoming;
  if (curLine !== st.curLine){
    st.curLine = curLine;
    st.el.rows.querySelectorAll('[data-line]').forEach(p => p.classList.toggle('is-current', +p.dataset.line === curLine));
  }
  // bouncing ball
  const ball = st.el.ball;
  let target = null, from = null, p = 1;
  if (active && st.sylEls && st.sylEls[si]){
    target = st.sylEls[si];
    from = st.sylEls[si - 1] || null;
    p = Math.min(1, (beat - cur.b) / Math.min(0.5, cur.d));
  } else if (upcoming !== -1 && st.sylEls){
    const ns = T.lines[upcoming].syl[0];
    if (st.sylEls[ns] && T.syl[ns].b - beat <= 1){ target = st.sylEls[ns]; from = null; p = (beat % 1); }
  }
  if (target){
    const box = st.el.lyrics.getBoundingClientRect(), tb = target.getBoundingClientRect();
    const tx = tb.left - box.left + tb.width / 2, ty = tb.top - box.top;
    let x = tx, lift;
    if (from && from.isConnected){ const fb = from.getBoundingClientRect(); const fx = fb.left - box.left + fb.width / 2; const e = p < 1 ? p : 1; x = fx + (tx - fx) * e; }
    lift = st.calm ? 6 : 6 + Math.sin(Math.PI * Math.min(1, p)) * 22;
    ball.style.transform = `translate(${x.toFixed(1)}px, ${(ty - lift).toFixed(1)}px)`;
    ball.classList.add('is-shown');
  } else ball.classList.remove('is-shown');

  // everyone bops to the beat
  if (!st.calm){
    const frac = beat - Math.floor(beat);
    const bop = playing ? Math.pow(Math.abs(Math.cos(Math.PI * frac)), 3) : 0;
    const dy = (-6 * bop).toFixed(1);
    (st.actors || []).forEach((a, i) => a.setAttribute('transform', `translate(0 ${i % 2 ? (dy * 0.7).toFixed(1) : dy})`));
    if (st.el.hero) st.el.hero.style.transform = `translateY(${(-8 * bop).toFixed(1)}px) rotate(${(playing ? Math.sin(beat * Math.PI) * 4 : 0).toFixed(1)}deg)`;
  }
}

/* ---- routing --------------------------------------------------------------------- */
let songRoot = null;
function route(){
  const id = new URLSearchParams(location.search).get('id');
  const song = id && songFor(id);
  if (songStage && songStage.raf) cancelAnimationFrame(songStage.raf);
  if (song){
    renderStage(songRoot, song);
    document.title = `${song.title[getLang()] || song.title.en} — ${sui('title')} — Safety Superheroes`;
  } else {
    if (songStage){ songPlayer.release(); songStage = null; resumeBackgroundMusic(); }
    renderJukebox(songRoot);
    document.title = `${sui('title')} — Safety Superheroes`;
  }
  window.scrollTo(0, 0);
}

function initSongsPage(){
  songRoot = document.querySelector('[data-songs-root]');
  if (!songRoot) return;
  route();
  window.addEventListener('popstate', route);
  window.addEventListener('safetylib:langchange', () => {
    if (songStage){ songStage.resumeBeat = null; songPlayer.pause(); }
    route();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && songPlayer.playing){ songPlayer.pause(); if (songStage) syncButtons(songStage); } });
  window.addEventListener('pagehide', () => songPlayer.release());
}
