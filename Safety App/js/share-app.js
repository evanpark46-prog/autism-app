/* ==========================================================================
   Safety Superheroes — "Share this app" card
   Fills every [data-share-app] on the page with: the app's link, Copy link,
   Share… (phones), a QR code, and a one-page printable flyer for a school
   office, a clinic or a family newsletter. The link is built from the page's
   own address, so it keeps working if the site moves.
   Needs js/vendor/qrcode.min.js for the QR code (skipped quietly without it).
   ========================================================================== */
(function(){
  const S = {
    en: {
      title: 'Share Safety Superheroes',
      lead: 'Know a family, teacher or therapist who could use it? It’s free, with no sign-up and no ads.',
      copy: 'Copy link', copied: 'Copied!', share: 'Share…', print: '🖨️ Print a flyer',
      qr_alt: 'QR code that opens Safety Superheroes',
      f_tag: 'Calm, free safety lessons for neurodivergent learners',
      f_points: ['31 safety lessons: strangers, crossing the street, fire, water, getting lost, body safety, online safety and more',
        'Picture stories, flashcards, games, songs and short movies with questions',
        'Three reading levels, from Pre-K to teens',
        'English and Spanish on every screen, with read-aloud',
        'Calm design: break space, big text, symbols, no timers',
        'Free teacher guide, lesson plans and class practice links'],
      f_free: 'Free · No sign-up · No ads · Works on any phone, tablet or computer',
      f_scan: 'Scan to open', f_or: 'or go to',
    },
    es: {
      title: 'Comparte Safety Superheroes',
      lead: '¿Conoces a una familia, un maestro o un terapeuta a quien le sirva? Es gratis, sin registrarse y sin anuncios.',
      copy: 'Copiar enlace', copied: '¡Copiado!', share: 'Compartir…', print: '🖨️ Imprimir un volante',
      qr_alt: 'Código QR que abre Safety Superheroes',
      f_tag: 'Lecciones de seguridad tranquilas y gratuitas para estudiantes neurodivergentes',
      f_points: ['31 lecciones de seguridad: desconocidos, cruzar la calle, fuego, agua, perderse, seguridad del cuerpo, seguridad en internet y más',
        'Cuentos con dibujos, tarjetas, juegos, canciones y películas cortas con preguntas',
        'Tres niveles de lectura, desde preescolar hasta adolescentes',
        'Inglés y español en cada pantalla, con lectura en voz alta',
        'Diseño tranquilo: espacio para descansar, letra grande, símbolos, sin cronómetros',
        'Guía gratuita para maestros, planes de clase y enlaces de práctica'],
      f_free: 'Gratis · Sin registrarse · Sin anuncios · Funciona en cualquier teléfono, tableta o computadora',
      f_scan: 'Escanea para abrir', f_or: 'o visita',
    },
  };
  const L = () => (typeof getLang === 'function' && getLang() === 'es') ? 'es' : 'en';
  const T = k => (S[L()] || S.en)[k];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const appUrl = () => { const u = new URL('index.html', location.href); u.search = ''; u.hash = ''; return u.href; };
  const niceUrl = u => { try { return decodeURI(u).replace(/^https?:\/\//, '').replace(/index\.html$/, ''); } catch (e) { return u; } };
  function qrSvg(text, cell){
    if (typeof qrcode !== 'function') return '';
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    return q.createSvgTag({ cellSize: cell, margin: 2, scalable: true });
  }
  function flyerHtml(url){
    return `<div class="sa-flyer" aria-hidden="true">
      <div class="sa-flyer__head"><img src="img/icon-192.png" alt="" width="72" height="72"><h1>Safety Superheroes</h1></div>
      <p class="sa-flyer__tag">${esc(T('f_tag'))}</p>
      <ul>${T('f_points').map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="sa-flyer__qr"><div class="sa-flyer__code">${qrSvg(url, 8)}</div>
        <p><strong>${esc(T('f_scan'))}</strong><br>${esc(T('f_or'))}<br><span class="sa-flyer__url">${esc(niceUrl(url))}</span></p></div>
      <p class="sa-flyer__free">${esc(T('f_free'))}</p>
    </div>`;
  }
  function render(el){
    const url = appUrl();
    el.innerHTML = `<section class="section sa-card" aria-labelledby="sa-title-${el.dataset.saId}">
      <h2 id="sa-title-${el.dataset.saId}">${esc(T('title'))}</h2>
      <p>${esc(T('lead'))}</p>
      <div class="sa-card__row">
        <div class="sa-card__qr" role="img" aria-label="${esc(T('qr_alt'))}">${qrSvg(url, 4)}</div>
        <div class="sa-card__body">
          <p class="sa-card__url"><a href="${esc(url)}">${esc(niceUrl(url))}</a></p>
          <p class="sa-card__btns">
            <button type="button" class="btn btn-primary" data-sa-copy>${esc(T('copy'))}</button>
            ${navigator.share ? `<button type="button" class="btn btn-secondary" data-sa-share>${esc(T('share'))}</button>` : ''}
            <button type="button" class="btn btn-secondary" data-sa-print>${esc(T('print'))}</button>
          </p>
          <p class="sa-card__status" role="status" aria-live="polite"></p>
        </div>
      </div>
    </section>`;
    const status = el.querySelector('.sa-card__status');
    el.querySelector('[data-sa-copy]').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(url); }
      catch (e) { const ta = document.createElement('textarea'); ta.value = url; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) { /* */ } ta.remove(); }
      status.textContent = T('copied'); setTimeout(() => { status.textContent = ''; }, 2500);
    });
    const sh = el.querySelector('[data-sa-share]');
    if (sh) sh.addEventListener('click', () => navigator.share({ title: 'Safety Superheroes', text: T('f_tag'), url }).catch(() => {}));
    el.querySelector('[data-sa-print]').addEventListener('click', () => {
      let f = document.querySelector('body > .sa-flyer-wrap');
      if (!f) { f = document.createElement('div'); f.className = 'sa-flyer-wrap'; document.body.appendChild(f); }
      f.innerHTML = flyerHtml(url);
      document.body.classList.add('sa-printing');
      const done = () => { document.body.classList.remove('sa-printing'); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      setTimeout(() => window.print(), 60);
    });
  }
  function renderAll(){ document.querySelectorAll('[data-share-app]').forEach((el, i) => { el.dataset.saId = i; render(el); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAll); else renderAll();
  window.addEventListener('safetylib:langchange', renderAll);
})();
