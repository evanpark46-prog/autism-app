// Original stories in Hero Stories (one per grade band): shelf row, each reads to the end with its pictures, progress kept apart.
// usage: [LESSONS=a,b] [JOBS=3] node tools/dev/book-extra-test.js [en|es]  -> tools/dev/out/book-extra/*.png
const ROOT = require('path').resolve(__dirname, '../..');
const { chromium } = require(ROOT + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en', OUT = path.resolve(__dirname, 'out/book-extra');
fs.mkdirSync(OUT, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const missing = new Set();
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(ROOT, p), (err, buf) => { if (err) { missing.add(p); res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(buf); });
});
const wait = ms => new Promise(r => setTimeout(r, ms));
server.listen(0, async () => {
  const port = server.address().port, base = `http://localhost:${port}`;
  let browser; for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel }); break; } catch (e) { /* next */ } }
  const errors = [], problems = [];
    const LESSONS = {
      'stranger-safety': [['ask-mom', 0, /Alex (Asks Mom|le pregunta a mamá)/], ['check-first', 1, /Alex (Checks First|pregunta primero)/], ['code-word', 2, /Alex (Knows the Code Word|sabe la palabra clave)/]],
      'fire-safety': [['hot-stay-back', 0, /(Hot Means Stay Back|Caliente quiere decir)/], ['fire-drill', 1, /(Fire Drill|simulacro de incendio)/], ['two-ways-out', 2, /(Two Ways Out|Dos salidas)/]],
      'lost-safety': [['stop-and-stay', 0, /(Stops and Stays|se detiene y espera)/], ['meeting-spot', 1, /(Big Clock|reloj grande)/], ['field-trip', 2, /(Three Whistles|Tres silbidos)/]],
      'water-safety': [['wait-for-grown-up', 0, /(Wait for a Grown-Up|Espera a un adulto)/], ['inside-the-buoys', 1, /(Inside the Buoys|Dentro de las boyas)/], ['reach-or-throw', 2, /(Reach or Throw|Alcanza o lanza)/]],
      'emergency-safety': [['is-it-an-emergency', 0, /(Is It an Emergency|Es una emergencia)/], ['alex-makes-the-call', 1, /(Makes the Call|hace la llamada)/], ['be-the-one-who-calls', 2, /(One Who Calls|quien llama)/]],
      'elopement-safety': [['ask-first', 0, /(Ask First|Primero pregunto)/], ['break-card', 1, /(Break Card|tarjeta de descanso)/], ['check-in-plan', 2, /(Check-In Plan|plan para avisar)/]],
      'street-safety': [['stop-at-the-curb', 0, /(Stop at the Curb|Me detengo en la orilla)/], ['alex-rides-the-bus', 1, /(Alex Rides the Bus|Alex va en el autob)/], ['eyes-up', 2, /(Eyes Up, Phone Down|Ojos arriba)/]],
      'selfregulation-safety': [['blow-out-the-candle', 0, /(Blow Out the Candle|Apaga la vela)/], ['hard-homework', 1, /(Hard Homework|tarea difícil)/], ['change-of-plans', 2, /(Change of Plans|Cambio de planes)/]],
      'safehelper-safety': [['helper-in-the-vest', 0, /(Helper in the Vest|ayudante del chaleco)/], ['help-for-grandma', 1, /(Help for Grandma|Ayuda para la abuela)/], ['you-choose-the-helper', 2, /(You Choose the Helper|escoges al ayudante)/]],
      'body-boundaries-safety': [['hug-high-five-or-wave', 0, /(Hug, High-Five, or Wave|Abrazo, chócala o saludo)/], ['stop-means-stop', 1, /(Stop Means Stop|Alto quiere decir alto)/], ['my-safety-hand', 2, /(My Safety Hand|Mi mano de seguridad)/]],
      'home-safety': [['whos-at-the-door', 0, /(Who’s at the Door|Quién está en la puerta)/], ['safety-detectives', 1, /(Safety Detectives|Detectives de seguridad)/], ['the-one-hour-plan', 2, /(The One-Hour Plan|El plan de una hora)/]],
      'bike-safety': [['eyes-ears-mouth', 0, /(Eyes, Ears, Mouth|Ojos, orejas, boca)/], ['abc-quick-check', 1, /(The ABC Quick Check|La revisión rápida de la bici)/], ['ride-right', 2, /(Ride Right|Anda por la derecha)/]],
      'firstaid-safety': [['the-first-aid-kit', 0, /(Where’s the First Aid Kit|Dónde está el botiquín)/], ['lean-forward-pinch', 1, /(Lean Forward, Pinch|Inclínate y aprieta)/], ['the-allergy-plan', 2, /(The Allergy Plan|El plan de alergia)/]],
      'earthquake-safety': [['be-a-turtle', 0, /(Be a Turtle|Sé una tortuga)/], ['the-shake-drill', 1, /(The Shake Drill|El simulacro de terremoto)/], ['ready-before-the-shake', 2, /(Ready Before the Shake|Un plan antes del terremoto)/]],
      'rainyweather-safety': [['when-thunder-roars', 0, /(When Thunder Roars|Cuando truena)/], ['the-rainy-walk', 1, /(The Rainy Walk|Una caminata bajo la lluvia)/], ['flood-warning', 2, /(Flood Warning|Aviso de inundación)/]],
      'medical-safety': [['my-checkup', 0, /(My Checkup|Mi chequeo)/], ['the-dentist-plan', 1, /(The Dentist Plan|El plan para el dentista)/], ['my-questions-list', 2, /(My Questions List|Mi lista de preguntas)/]],
      'seizure-safety': [['storytime', 0, /(Storytime|La hora del cuento)/], ['stay-safe-side', 1, /(Stay, Safe, Side|Quédate, Seguro, de Lado)/], ['help-dont-film', 2, /(Help, Don’t Film|Ayuda, no grabes)/]],
      'secrets-safety': [['surprise-or-secret', 0, /(Surprise or Secret\?|¿Sorpresa o secreto\?)/], ['telling-not-tattling', 1, /(Telling, Not Tattling|Avisar no es acusar)/], ['just-between-us', 2, /(Just Between Us|Solo entre nosotros)/]],
      'reporting-safety': [['small-problem-big-problem', 0, /(Small Problem, Big Problem|Problema chico, problema grande)/], ['the-broken-swing', 1, /(The Broken Swing|El columpio roto)/], ['no-badge', 2, /(No Badge|Sin gafete)/]],
      'awareness-safety': [['i-spy-at-the-store', 0, /(I Spy at the Store|Veo, veo en la tienda)/], ['the-noticing-walk', 1, /(The Noticing Walk|Paseo con ojos atentos)/], ['look-around', 2, /(Look Around|Mira a tu alrededor)/]],
      'plan-safety': [['ask-first', 0, /(Where, What, Who\?|¿Dónde, qué y quién\?)/], ['the-plan-card', 1, /(The Plan Card|La tarjeta del plan)/], ['change-of-plans', 2, /(New Plan\? Check In!|¿Plan nuevo\? ¡Avisa!)/]],
      'privacy-safety': [['knock-knock', 0, /(Knock, Knock!|¡Toc, toc!)/], ['ask-before-you-share', 1, /(Ask Before You Share|Pregunta antes de compartir)/], ['check-the-background', 2, /(Check the Background|Revisa el fondo)/]],
      'online-safety': [['stop-and-show', 0, /(Stop and Show|Para y enseña)/], ['free-coins', 1, /(Free Coins\?|¿Monedas gratis\?)/], ['red-flags-in-the-chat', 2, /(Red Flags in the Chat|Señales de alerta en el chat)/]],
      'cyberbullying-safety': [['the-mean-message', 0, /(The Mean Message|El mensaje feo)/], ['dont-pass-it-on', 1, /(Don’t Pass It On|No lo compartas)/], ['the-poll', 2, /(The Poll|La encuesta)/]],
      'bullying-safety': [['oops-or-on-purpose', 0, /(Oops or On Purpose\?|¿Sin querer o a propósito\?)/], ['my-headphones', 1, /(My Headphones|Mis audífonos)/], ['write-it-down', 2, /(Write It Down|Escríbelo)/]],
      'selfadvocacy-safety': [['can-you-help-me', 0, /(Can You Help Me\?|¿Me ayudas\?)/], ['one-step-at-a-time', 1, /(One Step at a Time|Paso a paso)/], ['extra-time', 2, /(Extra Time|Tiempo extra)/]],
      'peer-pressure-safety': [['not-on-the-wall', 0, /(Not on the Wall!|¡En la pared no!)/], ['the-cookie-jar', 1, /(The Cookie Jar|El frasco de galletas)/], ['the-x-plan', 2, /(The X Plan|El plan X)/]],
      'citizenship-safety': [['the-lost-teddy', 0, /(The Lost Teddy|El osito perdido)/], ['papers-everywhere', 1, /(Papers Everywhere|Papeles por todas partes)/], ['i-can-be-the-somebody', 2, /(I Can Be the Somebody|Puedo ser ese alguien)/]],
      'rights-safety': [['i-like-what-i-like', 0, /(I Like What I Like|Me gusta lo que me gusta)/], ['i-can-tell-you', 1, /(I Can Tell You|Yo le puedo decir)/], ['i-get-to-go-too', 2, /(I Get to Go Too|Yo también voy)/]],
      'money-safety': [['double-your-money', 0, /(Double Your Money\?|¿Duplicar tu dinero\?)/], ['one-dollar-headphones', 1, /(One-Dollar Headphones|Audífonos de un dólar)/], ['the-easy-job', 2, /(The Easy Job|El trabajo fácil)/]],
      'dating-safety': [['no-thanks', 0, /(No Thanks|No, gracias)/], ['too-fast', 1, /(Too Fast|Demasiado rápido)/], ['is-ruby-okay', 2, /(Is Ruby Okay\?|¿Ruby está bien\?)/]],
    };
    const only = process.env.LESSONS ? process.env.LESSONS.split(',') : Object.keys(LESSONS);
  const testLesson = async (tag, w, h, lesson) => {
    const errors = [], problems = [];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(tag + ': ' + e.message));
    await p.addInitScript(l => { try { localStorage.setItem('safetylib_lang', l); localStorage.setItem('safetylib_tour_seen', '1'); localStorage.setItem('safetylib_ageband', 'all'); } catch (e) { /* */ } }, lang);
    {
      const STORIES = LESSONS[lesson];
      await p.goto(`${base}/storybook.html`, { waitUntil: 'load' }); await wait(700);
      const row = await p.$$eval('a[href*="&story="]', (as, l) => as.filter(a => a.href.includes('id=' + l + '&')).map(a => a.getAttribute('href')), lesson);
      const want = STORIES.map(([s, b]) => `storybook.html?id=${lesson}&story=${s}&level=${b}`);
      if (row.join('|') !== want.join('|')) problems.push(`${tag} ${lesson}: shelf row is ${row.join(', ')}`);
      const grades = await p.$$eval('a.sb-shelf-book--story', (as, l) => as.filter(a => a.href.includes('id=' + l + '&')).map(a => a.textContent.replace(/\s+/g, ' ').trim()), lesson);
      // Labels follow the lesson's ageBands: toddler lessons show Pre-K / 1st / 4th, youth–teen lessons show 1st / 4th / Teens.
      const young = /(Pre-K|Preescolar)/.test(grades[0] || '') && /1/.test(grades[1] || '') && /4/.test(grades[2] || '');
      const older = /1/.test(grades[0] || '') && /4/.test(grades[1] || '') && /(Teens|Adolescentes)/.test(grades[2] || '');
      // Teen-only lessons: all three say Teens, each with its own difficulty note.
      const teenOnly = grades.length === 3 && grades.every(x => /(Teens|Adolescentes)/.test(x)) && new Set(grades).size === 3;
      if (!young && !older && !teenOnly) problems.push(`${tag} ${lesson}: grade labels ${JSON.stringify(grades)}`);
      const spine = await p.$(`a[href*="id=${lesson}&story=${STORIES[1][0]}"]`);
      if (spine) { await spine.scrollIntoViewIfNeeded(); await wait(200); await p.screenshot({ path: path.join(OUT, `${lang}-${tag}-${lesson}-shelf.png`) }); }
      for (const [story, lv, re] of STORIES) {
        // the level in the link is ignored: an original story always opens at its own grade band
        await p.goto(`${base}/storybook.html?id=${lesson}&story=${story}&level=${(lv + 1) % 3}`, { waitUntil: 'load' }); await wait(900);
        const title = await p.title();
        if (!re.test(title)) problems.push(`${tag} ${story}: title "${title}"`);
        const head = await p.$eval('.sb-toolbar__title, .sb-cover__level', e => e.textContent).catch(() => '');
        if (/Book \d|Libro \d/.test(head)) problems.push(`${tag} ${story}: shows a book number "${head.trim()}"`);
        const fresh = await p.$('.sb-resume [data-sb-restart], .sb-resume button:last-child'); if (fresh) { await fresh.click(); await wait(300); }
        let shots = 0, guard = 0, imgs = new Set();
        while (guard++ < 80) {
          for (let k = 0; k < 10; k++) { const c = await p.$('.sb-choices:not([data-done]) [data-choice]:not([disabled])'); if (!c || !(await c.isVisible())) break; await c.click().catch(() => {}); await wait(90); }
          await p.waitForFunction(() => [...document.querySelectorAll('.sb img')].every(i => i.complete), null, { timeout: 4000 }).catch(() => {});
          for (const src of await p.$$eval('.sb img', is => is.filter(i => i.complete && i.naturalWidth > 0).map(i => i.getAttribute('src')))) imgs.add(src);
          if (shots < 2 && guard % 6 === 2) { await p.screenshot({ path: path.join(OUT, `${lang}-${tag}-${story}-${shots++}.png`) }); }
          const next = await p.$('[data-sb-next]:not([disabled])');
          if (!next || !(await next.isVisible())) break;
          const before = await p.$eval('[data-sb-status]', e => e.textContent).catch(() => '');
          await next.click().catch(() => {});
          await p.waitForFunction(b => { const e = document.querySelector('[data-sb-status]'); return !e || e.textContent !== b; }, before, { timeout: 1500 }).catch(() => {});
          await wait(60);
          const after = await p.$eval('[data-sb-status]', e => e.textContent).catch(() => '');
          if (before === after && guard > 3) break;
        }
        const pics = [...imgs].filter(s => s.includes(`${lesson}--${story}/`));
        if (pics.length < 8) problems.push(`${tag} ${story}: only ${pics.length} story pictures shown`);
      }
      // progress kept apart from the lesson book
      const marks = await p.evaluate(() => JSON.parse(localStorage.getItem('safetylib_bookmarks_v1') || '{}'));
      const keys = Object.keys(marks);
      for (const [story, lv] of STORIES) if (!keys.includes(`${lesson}--${story}:${lv}`)) problems.push(`${tag}: no bookmark '${lesson}--${story}:${lv}' (${keys.join(',')})`);
      if (keys.some(k => k === `${lesson}:0`)) problems.push(`${tag}: the ${lesson} lesson book got a bookmark`);
    }
    await ctx.close();
    return { errors, problems };
  };
  // lessons don't depend on each other: a few run side by side, each in its own clean browser profile (JOBS=n)
  const units = [['desk', 1280, 900], ['phone', 390, 844]].flatMap(v => only.map(l => [...v, l])), total = units.length; let done = 0;
  await Promise.all(Array.from({ length: Math.min(+(process.env.JOBS || 3), total) }, async () => {
    while (units.length) {
      const u = units.shift(), name = `${u[0]} ${u[3]}`; let r;
      try { r = await testLesson(...u); }
      catch (e) { console.log(`  ${name}: ${e.message.split('\n')[0]} -> trying once more`); try { r = await testLesson(...u); } catch (e2) { r = { errors: [], problems: [`${name}: stopped twice, ${e2.message.split('\n')[0]}`] }; } }
      errors.push(...r.errors); problems.push(...r.problems);
      console.log(`${++done}/${total} ${name}${r.problems.length ? '  PROBLEM ' + r.problems.join('; ') : ''}`);
    }
  }));
  await browser.close(); server.close();
  console.log('missing files:', [...missing].filter(m => !/favicon/.test(m)).join(', ') || 'none');
  console.log('problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
  console.log('errors:', errors.length ? '\n  ' + errors.join('\n  ') : 'none');
});
