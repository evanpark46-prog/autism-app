/* ==========================================================================
   Safety Superheroes — Hero Movie FILM player
   Plays a hand-painted film episode as clips (video/<id>/<clip>.<lang>.mp4),
   framed like a TV episode so it flows as one show:
     show opener (title card + the lesson song's intro as theme music)
     clip -> freeze on its last frame -> the question appears ON the picture
       right: safe chime + the lesson's song refrain (the "strategy song",
              sung again after every right answer) -> the next clip
       wrong: that answer's consequence clip -> the hero-rescue clip ->
              "Let's rewind!" -> the hero says the tip over the frozen
              moment -> the question again (that answer crossed out); no
              extra tap needed
     ending: sticker + the refrain once more + the Hero Tip
   Two stacked <video>s crossfade so a clip change never flashes black, and
   the clips that can come next are fetched ahead of time.
   Captions are WebVTT tracks; Slow mode plays at 0.85x. Data: js/film-data.js.
   Film files live on their own GitHub Pages site (repo safety-films) so the
   main site stays under the 1 GB Pages limit. FILM_HOST is put in front of
   each episode's base path; set window.FILM_HOST = '' to use local files.
   The videos are cross-origin, so they need crossorigin="anonymous" or the
   browser will not load their caption tracks.
   ========================================================================== */

const FILM_HOST = (typeof window !== 'undefined' && typeof window.FILM_HOST === 'string') ? window.FILM_HOST : 'https://evanpark46-prog.github.io/safety-films/';

class FilmPlayer {
  constructor(root, id){
    this.root = root; this.id = id; this.ep = FILM_EPISODES[id];
    this.lang = getLang() === 'es' ? 'es' : 'en';
    this.U = (typeof MOVIE_UI !== 'undefined' && (MOVIE_UI[this.lang] || MOVIE_UI.en)) || {};
    const o = typeof movieOpts === 'function' ? movieOpts() : {};
    this.slow = !!o.slow; this.cc = o.cc !== false;
    this.stars = 0; this.done = 0; this.front = 0;
    this.reduced = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.getAttribute('data-calm-mode') === 'on';
  }
  t(k, d){ return this.U[k] || d; }
  start(){
    const U = this.U, title = this.ep.title[this.lang] || this.ep.title.en;
    this.root.innerHTML = `<section class="film${this.reduced ? ' is-calm' : ''}" aria-label="${mvEsc(title)}">
      <div class="film__stage">
        <video class="film__v is-on" playsinline preload="auto" crossorigin="anonymous"></video>
        <video class="film__v" playsinline preload="auto" crossorigin="anonymous"></video>
        <div class="film__banner" data-banner hidden></div>
        <div class="film__overlay" data-overlay hidden></div>
        <div class="film__ask" data-ask hidden></div>
        <div class="film__open" data-open hidden></div>
        <div class="film__sing" data-sing hidden></div>
        <button type="button" class="film__big-play" data-bigplay hidden aria-label="${this.t('play', 'Play')}">▶</button>
      </div>
      <div class="film__controls">
        <button type="button" class="movie-btn" data-pause aria-pressed="false">⏸ <span>${this.t('pause', 'Pause')}</span></button>
        <button type="button" class="movie-btn" data-replay>⟲ <span>${this.t('repeat', 'Repeat')}</span></button>
        <button type="button" class="movie-btn" data-slow aria-pressed="${this.slow}">🐢 <span>${this.t('slow', 'Slow')}</span></button>
        <button type="button" class="movie-btn" data-cc aria-pressed="${this.cc}">💬 <span>${this.t('captions', 'Captions')}</span></button>
        <span class="movie__dots" data-dots>${this.ep.questions.map(() => '<i></i>').join('')}</span>
      </div>
      <div class="film__end" data-end hidden></div>
    </section>`;
    const $ = s => this.root.querySelector(s);
    this.v = Array.from(this.root.querySelectorAll('.film__v'));
    this.el = { banner: $('[data-banner]'), overlay: $('[data-overlay]'), ask: $('[data-ask]'), end: $('[data-end]'), open: $('[data-open]'), sing: $('[data-sing]'), dots: $('[data-dots]'), bigplay: $('[data-bigplay]'), stage: $('.film__stage') };
    $('[data-pause]').addEventListener('click', e => this.togglePause(e.currentTarget));
    $('[data-replay]').addEventListener('click', () => this.replay());
    $('[data-slow]').addEventListener('click', e => { this.slow = !this.slow; e.currentTarget.setAttribute('aria-pressed', this.slow); this.cur().playbackRate = this.slow ? 0.85 : 1; this.saveOpts(); });
    $('[data-cc]').addEventListener('click', e => { this.cc = !this.cc; e.currentTarget.setAttribute('aria-pressed', this.cc); this.v.forEach(v => this.applyCC(v)); this.saveOpts(); });
    this.el.bigplay.addEventListener('click', () => { this.el.bigplay.hidden = true; this.cur().play().catch(() => {}); });
    this.song = new FilmSong(this.id, this.lang);
    this.prefetch([this.ep.start]);
    // Give the song a moment to load so the opener has its theme music.
    Promise.race([this.song.load(), new Promise(r => setTimeout(r, 1500))])
      .then(() => this.opener()).then(() => this.playClip(this.ep.start));
  }
  // The show opener: a title card over the lesson song's intro (or a chime),
  // like a TV show's theme. Tap to skip; short and still in Calm Mode.
  opener(){
    const ep = this.ep, o = this.el.open, title = ep.title[this.lang] || ep.title.en;
    const hero = typeof movieHeroFull === 'function' ? movieHeroFull(this.id, ep.theme) : '';
    o.innerHTML = `<div class="film-open${this.reduced ? ' is-calm' : ''}">
      <div class="film-open__sky" aria-hidden="true"><span></span><span></span><span></span></div>
      <p class="film-open__show">${mvEsc(this.t('showName', this.lang === 'es' ? 'Superhéroes de la Seguridad' : 'Safety Superheroes'))}</p>
      <div class="film-open__hero" aria-hidden="true">${hero}</div>
      <p class="film-open__ep">${mvEsc((this.lang === 'es' ? 'Episodio ' : 'Episode ') + (ep.n || 1))}</p>
      <h2 class="film-open__title">${mvEsc(title)}</h2>
    </div>`;
    o.hidden = false;
    requestAnimationFrame(() => o.classList.add('is-in'));
    const ms = this.reduced ? 2200 : 4600;
    const theme = this.song.intro(ms / 1000);
    if (!theme && typeof MovieSfx !== 'undefined') MovieSfx.sparkle();
    return new Promise(res => {
      let done = false;
      const finish = () => { if (done) return; done = true; this.song.stop(); o.classList.remove('is-in'); setTimeout(() => { o.hidden = true; o.innerHTML = ''; res(); }, 300); };
      setTimeout(finish, ms);
      o.addEventListener('click', finish, { once: true });
    });
  }
  // Warm the browser cache for clips that may play next, so the story never
  // stops to load.
  prefetch(clips){
    this.fetched = this.fetched || new Set();
    clips.filter(Boolean).forEach(c => {
      const url = this.src(c, 'mp4');
      if (this.fetched.has(url)) return;
      this.fetched.add(url);
      const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'video'; l.crossOrigin = 'anonymous'; l.href = url;   // same CORS mode as the <video>, so the prefetched copy is reused
      document.head.appendChild(l);
    });
  }
  nextClipsAfter(clip){
    const q = this.ep.questions.find(x => x.after === clip);
    if (!q) return [];
    const right = q.choices.filter(c => c.ok).map(c => c.next);
    const wrong = q.choices.filter(c => !c.ok).map(c => c.next);
    return right.concat(wrong.slice(0, 1), [this.ep.rescue]);
  }
  saveOpts(){ if (typeof saveMovieOpts === 'function') saveMovieOpts(Object.assign(movieOpts(), { slow: this.slow, cc: this.cc })); }
  cur(){ return this.v[this.front]; }
  src(clip, ext){ return `${FILM_HOST}${this.ep.base}${clip}.${this.lang}.${ext}`; }
  applyCC(v){ for (const tr of v.textTracks) tr.mode = this.cc ? 'showing' : 'hidden'; }
  // load a clip into the hidden video, crossfade to it, play; resolves when it ends
  playClip(clip){
    this.clip = clip;
    return new Promise(resolve => {
      const next = this.v[1 - this.front], prev = this.v[this.front];
      next.querySelectorAll('track').forEach(t => t.remove());
      next.src = this.src(clip, 'mp4');
      const tr = document.createElement('track'); tr.kind = 'captions'; tr.srclang = this.lang; tr.label = this.lang === 'es' ? 'Español' : 'English'; tr.src = this.src(clip, 'vtt'); tr.default = true;
      next.appendChild(tr);
      next.playbackRate = this.slow ? 0.85 : 1;
      const go = () => {
        next.removeEventListener('canplay', go);
        this.applyCC(next);
        next.classList.add('is-on'); prev.classList.remove('is-on');
        this.front = 1 - this.front;
        setTimeout(() => { if (!prev.classList.contains('is-on')) { prev.pause(); } }, 320);
        next.onended = () => resolve();
        next.play().catch(() => { this.el.bigplay.hidden = false; });
        this.prefetch(this.nextClipsAfter(clip));
      };
      next.addEventListener('canplay', go);
      next.load();
    }).then(() => this.afterClip(clip));
  }
  replay(){ const v = this.cur(); this.el.ask.hidden = true; v.currentTime = 0; v.play().catch(() => {}); }
  togglePause(btn){
    const v = this.cur(); if (v.paused) { v.play().catch(() => {}); btn.innerHTML = `⏸ <span>${this.t('pause', 'Pause')}</span>`; btn.setAttribute('aria-pressed', 'false'); }
    else { v.pause(); btn.innerHTML = `▶ <span>${this.t('play', 'Play')}</span>`; btn.setAttribute('aria-pressed', 'true'); }
  }
  // ---------- voice for questions + tips (recorded clips when available, else device voice) ----------
  // Resolves when the line has been said (or after a length-based guess if
  // the device can't tell us).
  speak(who, text){
    if (typeof voiceKey !== 'function') return Promise.resolve();
    const key = voiceKey(who + ': ' + text);
    const guess = 1200 + String(text).split(/\s+/).length * 420;
    return new Promise(done => {
      let over = false;
      const end = () => { if (!over) { over = true; done(); } };
      const fallback = setTimeout(end, guess + 4000);
      const fin = () => { clearTimeout(fallback); setTimeout(end, 250); };
      const tryTTS = () => {
        if (!window.speechSynthesis) { setTimeout(fin, guess); return; }
        const u = new SpeechSynthesisUtterance(text.replace(/[“”]/g, '')); u.lang = this.lang === 'es' ? 'es-ES' : 'en-US'; u.rate = this.slow ? 0.8 : 0.92;
        u.onend = fin; u.onerror = fin;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
      };
      fetch(`audio/movie/${this.lang}/index.json`).then(r => r.ok ? r.json() : []).then(list => {
        if (!list.includes(key)) return tryTTS();
        this.vo && this.vo.pause(); this.vo = new Audio(`audio/movie/${this.lang}/${key}.mp3`); this.vo.playbackRate = this.slow ? 0.9 : 1;
        this.vo.onended = fin; this.vo.onerror = tryTTS;
        this.vo.play().catch(tryTTS);
      }).catch(tryTTS);
    });
  }
  hush(){ if (this.vo) this.vo.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  // ---------- the question ----------
  ask(q, crossed){
    const box = this.el.ask, qt = q.q[this.lang] || q.q.en;
    box.innerHTML = `<div class="film-ask comic-panel"><p class="movie-ask__kicker">${this.t('yourTurn', 'Your turn! What should Alex do?')}</p>
      <p class="movie-ask__q"><button type="button" class="movie-ask__listen" data-listen aria-label="${this.t('listen', 'Listen')}">🔊</button> ${mvEsc(qt)}</p>
      <div class="movie-ask__choices">${q.choices.map((c, i) => `<button type="button" class="movie-choice film-choice${crossed.has(i) ? ' is-crossed' : ''}" data-i="${i}" ${crossed.has(i) ? 'disabled aria-disabled="true"' : ''}>
        <span class="movie-choice__icon" aria-hidden="true">${c.icon || '•'}</span><span class="movie-choice__text">${mvEsc(c[this.lang] || c.en)}</span>${crossed.has(i) ? '<span class="movie-choice__x" aria-hidden="true">✗</span>' : ''}</button>`).join('')}</div></div>`;
    box.hidden = false; box.classList.remove('is-leaving');
    this.el.stage.classList.add('is-asking');
    requestAnimationFrame(() => box.classList.add('is-in'));
    const firstOpen = box.querySelector('.film-choice:not([disabled])'); if (firstOpen) firstOpen.focus({ preventScroll: true });
    this.el.stage.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth', block: 'nearest' });
    this.speak('narrator', qt);
    box.querySelector('[data-listen]').addEventListener('click', () => this.speak('narrator', qt));
    return new Promise(res => box.querySelectorAll('.film-choice').forEach(b => b.addEventListener('click', () => {
      if (b.disabled) return;
      this.hush();
      const i = +b.dataset.i, c = q.choices[i];
      b.classList.add(c.ok ? 'is-right' : 'is-wrong');
      box.classList.remove('is-in'); box.classList.add('is-leaving');
      setTimeout(() => { box.hidden = true; box.classList.remove('is-leaving'); this.el.stage.classList.remove('is-asking'); res({ c, i }); }, 180);
    }))).then(async ({ c, i }) => {
      const first = crossed.size === 0;
      if (c.ok) {
        if (first) this.stars++;
        const d = this.el.dots.children[this.done++]; if (d) d.className = first ? 'is-star' : 'is-done';
        this.banner('safe'); if (typeof MovieSfx !== 'undefined') MovieSfx.safe();
        // The strategy song: the refrain is sung after every right answer.
        await new Promise(r => setTimeout(r, 700));
        await this.singRefrain();
        this.banner(null);
        return this.playClip(c.next);
      }
      this.crossed = this.crossed || {}; this.crossed[q.after] = new Set([...crossed, i]);
      this.banner('next');
      return this.playClip(c.next);   // afterClip() then runs rescue -> tip -> ask again
    });
  }
  banner(kind){
    const b = this.el.banner;
    if (!kind) { b.classList.remove('is-in'); setTimeout(() => (b.hidden = true), 160); return; }
    b.className = 'film__banner movie__banner movie__banner--' + kind;
    b.innerHTML = kind === 'safe' ? `<span class="movie__mark">✓</span> ${this.t('safe', 'Safe choice!')}`
      : kind === 'rewind' ? `<span class="movie__mark">⏪</span> ${mvEsc(this.t('rewind', this.lang === 'es' ? '¡Regresamos el tiempo!' : 'Let’s rewind!'))}`
      : `<span class="movie__mark">✗</span> ${this.t('whatNext', 'What happens next?')}`;
    b.hidden = false; requestAnimationFrame(() => b.classList.add('is-in'));
  }
  // The hero says the tip over the frozen moment, then the question comes
  // back by itself ("Try again" skips ahead).
  tipCard(tip){
    const o = this.el.overlay, text = tip[this.lang] || tip.en;
    o.innerHTML = `<div class="movie-tip film-tip film-tip--bubble comic-panel" role="status" aria-label="${this.t('tip', 'Hero Tip')}"><div class="movie-tip__head">${typeof movieHeroHead === 'function' ? movieHeroHead(this.id, this.ep.theme) : ''}</div>
      <p class="movie-tip__kicker">⏪ ${mvEsc(this.t('rewind', this.lang === 'es' ? '¡Regresamos el tiempo!' : 'Let’s rewind!'))} 💡 ${this.t('tip', 'Hero Tip')}</p><p class="movie-tip__text">${mvEsc(text)}</p>
      <button type="button" class="btn btn-primary movie-bigbtn" data-again>↺ ${this.t('tryAgain', 'Try again')}</button></div>`;
    o.hidden = false; requestAnimationFrame(() => o.classList.add('is-in'));
    const btn = o.querySelector('[data-again]');
    return new Promise(r => {
      let gone = false;
      const close = () => { if (gone) return; gone = true; this.hush(); o.classList.remove('is-in'); setTimeout(() => { o.hidden = true; o.innerHTML = ''; r(); }, 180); };
      btn.addEventListener('click', close);
      this.speak('hero', text).then(() => setTimeout(close, 900));
    });
  }
  // Sings the lesson song's refrain with the words on screen (skipped
  // quietly when the lesson has no song yet).
  singRefrain(){
    const words = this.song.refrainText();
    if (!words) return Promise.resolve();
    const box = this.el.sing;
    box.innerHTML = `<div class="film-sing comic-panel"><span class="film-sing__note" aria-hidden="true">🎵</span><span class="film-sing__words">${words.map(w => `<span>${mvEsc(w)}</span>`).join('')}</span></div>`;
    box.hidden = false; requestAnimationFrame(() => box.classList.add('is-in'));
    return this.song.refrain().then(() => {
      box.classList.remove('is-in'); setTimeout(() => { box.hidden = true; box.innerHTML = ''; }, 220);
    });
  }
  ending(){
    const ep = this.ep, box = this.el.end, tip = ep.heroTip[this.lang] || ep.heroTip.en, n = ep.questions.length;
    if (typeof trackEvent === 'function') trackEvent(this.id, 'level_complete', { level: 0, film: true });   // a finished film counts as a finished lesson (badges, certificate)
    if (typeof saveMovieProgress === 'function') saveMovieProgress(this.id, { done: true, stars: Math.max(this.stars, ((movieProgress()[this.id]) || {}).stars || 0), sticker: true });
    box.innerHTML = `<div class="movie-end film-end comic-panel">
      <div class="movie-end__sticker"><span class="movie-end__badge">${typeof movieHeroFull === 'function' ? movieHeroFull(this.id, ep.theme) : ''}</span><span class="movie-end__ribbon">${mvEsc(ep.sticker[this.lang] || ep.sticker.en)}</span></div>
      <p class="movie-end__kicker">🎉 ${this.t('sticker', 'New sticker!')}</p>
      <p class="movie-end__stars" aria-label="${this.t('stars', 'First-try safe choices')}">${'⭐'.repeat(this.stars)}${'☆'.repeat(Math.max(0, n - this.stars))}</p>
      <div class="movie-tip movie-tip--inline"><p class="movie-tip__kicker">💡 ${this.t('tip', 'Hero Tip')}</p><p class="movie-tip__text">${mvEsc(tip)}</p></div>
      <div class="movie-end__btns"><button type="button" class="btn btn-primary" data-again>↺ ${this.t('again', 'Watch again')}</button>
        <a class="btn btn-secondary" href="topic.html?id=${this.id}">${this.t('back', 'Back to the lesson')}</a></div></div>`;
    box.hidden = false; requestAnimationFrame(() => box.classList.add('is-in'));
    box.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth', block: 'nearest' });
    if (typeof MovieSfx !== 'undefined') MovieSfx.sparkle();
    box.querySelector('[data-again]').addEventListener('click', () => { this.hush(); this.song.stop(); new FilmPlayer(this.root, this.id).start(); });
    // Sing it once more over the last frame, then the hero's tip.
    this.singRefrain().then(() => this.speak('hero', tip));
  }
}
// wrong-answer flow lives here so afterClip stays simple: consequence -> rescue -> tip -> ask again
FilmPlayer.prototype.afterClip = async function (clip){
  const q = this.ep.questions.find(x => x.after === clip);
  if (q) return this.ask(q, new Set());
  if (clip === this.ep.end) return this.ending();
  for (const qq of this.ep.questions) {
    const c = qq.choices.find(ch => !ch.ok && ch.next === clip);
    if (!c) continue;
    this.banner(null);
    await this.playClipRaw(this.ep.rescue);
    this.banner('rewind');
    await this.showFreeze(qq.after);      // back to the moment of the question (time was rewound!)
    await this.tipCard(c.tip);
    this.banner(null);
    return this.ask(qq, (this.crossed && this.crossed[qq.after]) || new Set());
  }
};
// show the last frame of a clip, paused (used to return to the question after the rewind)
FilmPlayer.prototype.showFreeze = function (clip){
  return new Promise(resolve => {
    const next = this.v[1 - this.front], prev = this.v[this.front];
    next.querySelectorAll('track').forEach(t => t.remove());
    next.onended = null; next.src = this.src(clip, 'mp4'); next.muted = true;
    const onMeta = () => { next.removeEventListener('loadedmetadata', onMeta); next.currentTime = Math.max(0, next.duration - 0.08); };
    const onSeek = () => { next.removeEventListener('seeked', onSeek); next.pause(); next.muted = false; next.classList.add('is-on'); prev.classList.remove('is-on'); this.front = 1 - this.front; setTimeout(resolve, 320); };
    next.addEventListener('loadedmetadata', onMeta); next.addEventListener('seeked', onSeek);
    next.load();
  });
};
// play a clip without running afterClip (used for the rescue clip)
FilmPlayer.prototype.playClipRaw = function (clip){
  const save = this.afterClip; this.afterClip = async () => {};
  return this.playClip(clip).then(() => { this.afterClip = save; });
};

/* The lesson's Hero Jukebox song inside the film (js/songs-data.js +
   js/song-core.js): its band intro is the show's theme, and its refrain is
   the "strategy song" sung after each right answer and at the end. The
   refrain is song.refrain = { verse, lines: [first, last] } or, by default,
   the last two lines of the first verse. No song yet = no singing. */
class FilmSong {
  constructor(id, lang){
    this.id = id; this.lang = lang;
    this.song = typeof songFor === 'function' ? songFor(id) : null;
    if (this.song && (typeof songTimeline !== 'function' || typeof SONG_TUNES === 'undefined' || !SONG_TUNES[this.song.tune])) this.song = null;
    this.srcs = [];
  }
  load(){
    if (!this.song || this.loading) return this.loading || Promise.resolve(false);
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve(false);
    try { this.T = songTimeline(this.song, this.lang); } catch (e) { this.song = null; return Promise.resolve(false); }
    this.ctx = new AC();
    this.gain = this.ctx.createGain(); this.gain.connect(this.ctx.destination);
    const base = `audio/songs/${this.song.id}/`;
    const get = f => fetch(`${base}${f}?v=${this.song.v}`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(buf => new Promise((res, rej) => { const p = this.ctx.decodeAudioData(buf, res, rej); if (p && p.then) p.then(res, rej); }));
    this.loading = Promise.all([get('band.mp3'), get(`lead-${this.lang}.mp3`)])
      .then(([band, lead]) => { this.band = band; this.lead = lead; return true; })
      .catch(() => { this.song = null; return false; });
    return this.loading;
  }
  span(){
    const T = this.T, r = this.song.refrain || {};
    const verse = r.verse || 0;
    const lines = T.lines.filter(l => l.verse === verse);
    const [a, b] = r.lines || [lines.length - 2, lines.length - 1];
    const from = lines[Math.max(0, a)], to = lines[Math.min(lines.length - 1, b)];
    return from && to ? { from, to, lines: lines.slice(Math.max(0, a), Math.min(lines.length - 1, b) + 1) } : null;
  }
  refrainText(){
    if (!this.song || !this.T || !this.band) return null;
    const sp = this.span();
    return sp ? sp.lines.map(l => (typeof songLineText === 'function' ? songLineText(this.T, l) : l.text)) : null;
  }
  // Plays [from, to] seconds of the band + singer, with short fades.
  playRange(from, to, withLead){
    this.stop();
    const ctx = this.ctx;
    if (ctx.state === 'suspended') ctx.resume();
    const at = ctx.currentTime + 0.05, dur = Math.max(0.2, to - from);
    this.gain.gain.cancelScheduledValues(at);
    this.gain.gain.setValueAtTime(0.0001, at);
    this.gain.gain.exponentialRampToValueAtTime(0.9, at + 0.12);
    this.gain.gain.setValueAtTime(0.9, at + dur - 0.35);
    this.gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    this.srcs = [this.band].concat(withLead ? [this.lead] : []).map(buf => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(this.gain); s.start(at, Math.max(0, from), dur); return s;
    });
    return new Promise(res => { this.srcs[0].onended = () => res(); });
  }
  intro(seconds){
    if (!this.band) return false;
    this.playRange(0, Math.min(seconds, this.band.duration), false);
    return true;
  }
  refrain(){
    if (!this.band) return Promise.resolve();
    const sp = this.span();
    if (!sp) return Promise.resolve();
    const spb = 60 / this.T.bpm;
    return this.playRange(Math.max(0, sp.from.b0 * spb - 0.1), sp.to.b1 * spb + 0.45, true);
  }
  stop(){
    this.srcs.forEach(s => { try { s.onended = null; s.stop(); } catch (e) {} try { s.disconnect(); } catch (e) {} });
    this.srcs = [];
  }
}
